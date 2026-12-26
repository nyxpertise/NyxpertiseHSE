import { expect, it } from 'vitest';
import { POST } from '@/app/mcp/route';
import { GET } from '@/app/.well-known/mcp/server-card.json/route';
import { modernVersion } from '@/lib/mcp/server';
import { tools } from '@/lib/mcp/tools';

async function send(
  method: string,
  params: Record<string, unknown> = {},
  headers: Record<string, string> = {},
) {
  const response = await POST(
    new Request('http://localhost/mcp', {
      method: 'POST',
      headers,
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    }),
  );
  return { status: response.status, body: await response.json() };
}

function sendModern(
  method: string,
  params: Record<string, unknown> = {},
  headers: Record<string, string> = {},
) {
  return send(
    method,
    {
      ...params,
      _meta: {
        'io.modelcontextprotocol/protocolVersion': modernVersion,
        'io.modelcontextprotocol/clientCapabilities': {},
      },
    },
    {
      'MCP-Protocol-Version': modernVersion,
      'Mcp-Method': method,
      ...(params.name ? { 'Mcp-Name': String(params.name) } : {}),
      ...headers,
    },
  );
}

it('answers the clients of the current protocol', async () => {
  const discover = await sendModern('server/discover');
  expect(discover.body.result).toMatchObject({
    resultType: 'complete',
    capabilities: { tools: {} },
    cacheScope: 'public',
  });
  const list = await sendModern('tools/list');
  expect(list.body.result.tools).toEqual(tools);
  const found = await sendModern('tools/call', {
    name: 'search_pages',
    arguments: { query: 'ISO 9001', language: 'en' },
  });
  expect(found.body.result.content[0].text).toContain(
    '/en/certifications/iso-9001)',
  );
  expect((await sendModern('initialized')).status).toBe(404);
  expect(
    (await sendModern('tools/list', {}, { 'Mcp-Method': 'ping' })).body.error
      .code,
  ).toBe(-32020);
});

it('answers the older clients', async () => {
  const start = await send('initialize', { protocolVersion: '2025-06-18' });
  expect(start.body.result).toMatchObject({
    protocolVersion: '2025-06-18',
    serverInfo: { name: 'nyxpertise-hse' },
  });
  const found = await send('tools/call', {
    name: 'search_pages',
    arguments: { query: 'metallurgie' },
  });
  expect(found.body.result.content[0].text).toContain(
    '/secteurs/industrie-metallurgie)',
  );
  const contact = await send('tools/call', { name: 'get_contact' });
  expect(contact.body.result.content[0].text).toContain('/demande-devis');
});

it('refuses bad requests', async () => {
  const wrong = await send('tools/call', {
    name: 'search_pages',
    arguments: { query: 5 },
  });
  expect(wrong.body.result.isError).toBe(true);
  expect((await send('tools/call', { name: 'other' })).body.error.code).toBe(
    -32602,
  );
  const old = await send('tools/list', {}, { 'MCP-Protocol-Version': '1900' });
  expect([old.status, old.body.error.code]).toEqual([400, -32022]);
  const foreign = await send('ping', {}, { Origin: 'https://other-site.test' });
  expect(foreign.status).toBe(403);
  const post = (body: string) =>
    POST(new Request('http://localhost/mcp', { method: 'POST', body }));
  expect((await post('{')).status).toBe(400);
  expect((await post('[]')).status).toBe(400);
  expect((await post('x'.repeat(20_001))).status).toBe(413);
  expect(
    (await post('{"jsonrpc":"2.0","method":"notifications/initialized"}'))
      .status,
  ).toBe(202);
});

it('publishes a card that matches the server', async () => {
  const card = await GET().json();
  expect(card).toMatchObject({
    name: 'nyxpertise-hse',
    version: '1.0.0',
    capabilities: { tools: {} },
  });
  expect(new URL(card.url).pathname).toBe('/mcp');
  expect(card.tools.map(({ name }: { name: string }) => name)).toEqual(
    tools.map(({ name }) => name),
  );
});
