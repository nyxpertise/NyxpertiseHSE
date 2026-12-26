import { siteConfig } from '@/config/site.config';
import { answer, failure, type Reply } from '@/lib/mcp/server';

const maximumLength = 20_000;

function respond({ status, body }: Reply) {
  const headers = { 'Cache-Control': 'no-store' };
  return body
    ? Response.json(body, { status, headers })
    : new Response(null, { status, headers });
}

export async function POST(request: Request) {
  // Assistants send no origin; the pages of other sites do.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(siteConfig.url).origin)
    return respond(failure(403, -32600, 'Origin not allowed'));
  if (Number(request.headers.get('content-length')) > maximumLength)
    return respond(failure(413, -32600, 'Request too large'));
  const body = await request.text();
  if (body.length > maximumLength)
    return respond(failure(413, -32600, 'Request too large'));
  let message: unknown;
  try {
    message = JSON.parse(body);
  } catch {
    return respond(failure(400, -32700, 'Invalid JSON'));
  }
  return respond(answer(message, request.headers));
}
