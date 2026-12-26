import { siteConfig } from '@/config/site.config';
import { capabilities, serverInfo, supportedVersions } from '@/lib/mcp/server';
import { tools } from '@/lib/mcp/tools';
import { absoluteUrl } from '@/lib/seo/metadata';

export const dynamic = 'force-static';

/** Tells AI assistants where the MCP server of the site is (SEP-1649 draft). */
export function GET() {
  const url = absoluteUrl('/mcp');
  return Response.json({
    ...serverInfo,
    description: siteConfig.description,
    url,
    serverInfo,
    protocolVersion: supportedVersions[0],
    supportedVersions,
    transport: { type: 'streamable-http', endpoint: url },
    capabilities,
    authentication: { required: false, schemes: [] },
    tools: tools.map(({ name, title, description, inputSchema }) => ({
      name,
      title,
      description,
      inputSchema,
    })),
  });
}
