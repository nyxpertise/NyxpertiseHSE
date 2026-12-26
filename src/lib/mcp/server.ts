import { pageRoutes as french } from '@/config/routes.config';
import { siteConfig } from '@/config/site.config';
import { company } from '@/content/company';
import englishTexts from '@/content/seo/en.json';
import frenchTexts from '@/content/seo/fr.json';
import { pageRoutes as english } from '@/en/config/routes.config';
import { frenchPath } from '@/i18n/paths';
import { tools } from '@/lib/mcp/tools';
import { absoluteUrl } from '@/lib/seo/metadata';

/** A small public MCP server: it only reads what the site already publishes.
 * It answers the clients of the 2026-07-28 protocol, where each request stands
 * alone, and the older ones, which start with `initialize`. */
export const serverInfo = {
  name: 'nyxpertise-hse',
  title: company.name,
  version: '1.0.0',
};
export const capabilities = { tools: {} };
export const modernVersion = '2026-07-28';
const olderVersions = ['2025-11-25', '2025-06-18', '2025-03-26'];
export const supportedVersions = [modernVersion, ...olderVersions];

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

type Texts = Record<string, { title?: string; description?: string }>;

function searchPages(query: string, language: 'fr' | 'en') {
  const texts: Texts = language === 'en' ? englishTexts : frenchTexts;
  const words = [...new Set(plain(query).match(/[\p{L}\p{N}]{2,}/gu) ?? [])];
  return (language === 'en' ? english : french)
    .filter((page) => page.indexable)
    .map((page) => {
      const description =
        texts[frenchPath(page.path)]?.description ?? page.description;
      const title = plain(page.title);
      const rest = plain(description);
      const score = words.reduce(
        (sum, word) =>
          sum + (title.includes(word) ? 3 : rest.includes(word) ? 1 : 0),
        0,
      );
      return { page, description, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(
      ({ page, description }) =>
        `- [${page.title}](${absoluteUrl(page.path)}): ${description}`,
    )
    .join('\n');
}

const text = (value: string, isError = false) => ({
  content: [{ type: 'text', text: value }],
  isError,
});

function callTool(name: unknown, input: unknown) {
  const values = isObject(input) ? input : {};
  if (name === 'get_contact')
    return text(
      [
        company.name,
        `Phone: ${company.phone}`,
        `E-mail: ${company.email}`,
        `Address: ${company.address}, Maroc`,
        `Contact: ${absoluteUrl('/contact')}`,
        `Quote request: ${absoluteUrl('/demande-devis')}`,
      ].join('\n'),
    );
  if (name !== 'search_pages') return null;
  const { query, language = 'fr' } = values;
  if (typeof query !== 'string' || query.length < 2 || query.length > 200)
    return text('"query" must be a text of 2 to 200 characters.', true);
  if (language !== 'fr' && language !== 'en')
    return text('"language" must be "fr" or "en".', true);
  return text(searchPages(query, language) || 'No page found.');
}

type JsonObject = Record<string, unknown>;
export type Reply = { status: number; body?: JsonObject };

export function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function failure(
  status: number,
  code: number,
  message: string,
  id: unknown = null,
  data?: JsonObject,
): Reply {
  return {
    status,
    body: {
      jsonrpc: '2.0',
      id,
      error: { code, message, ...(data && { data }) },
    },
  };
}

const cache = { ttlMs: 3_600_000, cacheScope: 'public' };
const versionKey = 'io.modelcontextprotocol/protocolVersion';
const capabilitiesKey = 'io.modelcontextprotocol/clientCapabilities';

export function answer(message: unknown, headers: Headers): Reply {
  if (
    !isObject(message) ||
    message.jsonrpc !== '2.0' ||
    typeof message.method !== 'string'
  )
    return failure(400, -32600, 'Invalid request');
  const { id, method } = message;
  // A notification expects no answer.
  if (id === undefined) return { status: 202 };
  if (typeof id !== 'string' && typeof id !== 'number')
    return failure(400, -32600, 'Invalid request');

  const params = isObject(message.params) ? message.params : {};
  const meta = isObject(params._meta) ? params._meta : {};
  const header = headers.get('mcp-protocol-version');
  const version = meta[versionKey] ?? header;
  const unsupported = () =>
    failure(400, -32022, 'Unsupported protocol version', id, {
      supported: supportedVersions,
      requested: version,
    });

  const success = (result: JsonObject): Reply => ({
    status: 200,
    body: { jsonrpc: '2.0', id, result },
  });

  if (method === 'initialize') {
    const asked = params.protocolVersion;
    return success({
      protocolVersion:
        typeof asked === 'string' && olderVersions.includes(asked)
          ? asked
          : olderVersions[0],
      capabilities,
      serverInfo,
      instructions: siteConfig.description,
    });
  }

  if (version != null && !supportedVersions.includes(String(version)))
    return unsupported();
  const modern = version === modernVersion;
  if (modern) {
    if (!(versionKey in meta) || !isObject(meta[capabilitiesKey]))
      return failure(400, -32602, 'Missing _meta fields', id);
    if (
      header !== modernVersion ||
      headers.get('mcp-method') !== method ||
      (method === 'tools/call' && headers.get('mcp-name') !== params.name)
    )
      return failure(400, -32020, 'Headers do not match the request', id);
  }
  const complete = (result: JsonObject, cacheable = false) =>
    success(
      modern
        ? {
            resultType: 'complete',
            ...result,
            ...(cacheable && cache),
            _meta: { 'io.modelcontextprotocol/serverInfo': serverInfo },
          }
        : result,
    );

  if (method === 'server/discover' && modern)
    return complete(
      { supportedVersions, capabilities, instructions: siteConfig.description },
      true,
    );
  if (method === 'ping' && !modern) return complete({});
  if (method === 'tools/list') return complete({ tools }, true);
  if (method === 'tools/call') {
    const result = callTool(params.name, params.arguments);
    return result
      ? complete(result)
      : failure(
          modern ? 400 : 200,
          -32602,
          `Unknown tool: ${String(params.name).slice(0, 80)}`,
          id,
        );
  }
  return failure(modern ? 404 : 200, -32601, 'Method not found', id);
}
