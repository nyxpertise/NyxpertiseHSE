import { NextResponse, userAgent, type NextRequest } from 'next/server';
import { createHash } from 'node:crypto';
import { env } from '@/config/env';
import { inquirySchema } from '@/lib/validations/inquiry';
import { frenchInquiry } from '@/i18n/french-inquiry';
import { allowInquiry } from '@/lib/rate-limit';
import { deliverInquiry } from '@/services/email';
/** "Téléphone — Android, Chrome", or '' when the browser does not say. */
function visitorDevice(request: NextRequest) {
  const { device, os, browser } = userAgent(request);
  if (!os.name && !browser.name) return '';
  const type =
    device.type === 'mobile'
      ? 'Téléphone'
      : device.type === 'tablet'
        ? 'Tablette'
        : device.type
          ? 'Autre appareil'
          : 'Ordinateur';
  return `${type} — ${[os.name, browser.name].filter(Boolean).join(', ')}`;
}
export async function handleInquiry(
  request: NextRequest,
  kind: 'contact' | 'devis' | 'demande-demo',
) {
  const headers = { 'Cache-Control': 'no-store' };
  const respond = (status: number) =>
    NextResponse.json(
      { ok: status === 200 },
      {
        status,
        headers: {
          ...headers,
          ...(status === 429 ? { 'Retry-After': '600' } : {}),
        },
      },
    );
  const origin = request.headers.get('origin');
  if (
    origin &&
    origin !== request.nextUrl.origin &&
    origin !== new URL(env.SITE_URL).origin
  )
    return respond(403);
  if (
    request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase() !==
    'application/json'
  )
    return respond(415);
  if (Number(request.headers.get('content-length') ?? 0) > 16_384)
    return respond(413);
  // Only trust forwarding headers supplied/overwritten by the hosting proxy.
  const ip =
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';
  const key = createHash('sha256').update(ip).digest('hex');
  if (!allowInquiry(key)) return respond(429);
  try {
    const reader = request.body?.getReader();
    if (!reader) return respond(400);
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > 16_384) {
        await reader.cancel();
        return respond(413);
      }
      chunks.push(chunk.value);
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    let input: unknown;
    try {
      input = JSON.parse(raw);
    } catch {
      return respond(400);
    }
    const parsed = inquirySchema.safeParse(frenchInquiry(input));
    if (!parsed.success) return respond(400);
    if (kind === 'demande-demo' && !parsed.data.need) return respond(400);
    if (kind === 'demande-demo') {
      parsed.data.requestType = 'demo';
      parsed.data.service = 'LEGANYX';
    }
    const sent = await deliverInquiry(
      parsed.data,
      kind,
      visitorDevice(request),
    );
    return respond(sent ? 200 : 503);
  } catch {
    return respond(503);
  }
}
