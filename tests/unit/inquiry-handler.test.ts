import { describe, it, expect, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { handleInquiry } from '@/features/inquiries/services/handle-inquiry';
import { deliverInquiry } from '@/services/email';
vi.mock('@/services/email', () => ({
  deliverInquiry: vi.fn(async () => false),
}));
const valid = {
  name: 'Test Person',
  company: 'Test Company',
  email: 'test@example.com',
  message: 'Une demande de formation pour notre équipe.',
  consent: true,
};
let sequence = 0;
function request(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest('https://example.com/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-real-ip': `test-${sequence++}`,
      ...headers,
    },
    body: JSON.stringify(body),
  });
}
describe('server-side inquiry handling', () => {
  it('rejects invalid input before delivery', async () => {
    vi.mocked(deliverInquiry).mockClear();
    expect(
      (await handleInquiry(request({ ...valid, email: 'invalid' }), 'contact'))
        .status,
    ).toBe(400);
    expect(deliverInquiry).not.toHaveBeenCalled();
  });
  it('rejects cross-origin requests and oversized payloads', async () => {
    expect(
      (
        await handleInquiry(
          request(valid, { origin: 'https://evil.example' }),
          'contact',
        )
      ).status,
    ).toBe(403);
    expect(
      (
        await handleInquiry(
          request(valid, { 'content-length': '20000' }),
          'contact',
        )
      ).status,
    ).toBe(413);
    expect(
      (
        await handleInquiry(
          request(valid, { 'content-type': 'text/plain' }),
          'contact',
        )
      ).status,
    ).toBe(415);
  });
  it('does not confirm success when delivery is unavailable', async () => {
    vi.mocked(deliverInquiry).mockResolvedValueOnce(false);
    const response = await handleInquiry(request(valid), 'devis');
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ ok: false });
  });
  it.each([
    [
      'Téléphone — iOS, Mobile Safari',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    ],
    [
      'Téléphone — Android, Chrome',
      'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36',
    ],
    [
      'Ordinateur — Windows, Chrome',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
    ],
    ['', 'unknown'],
  ])('recognises the device: %s', async (device, agent) => {
    vi.mocked(deliverInquiry).mockClear();
    await handleInquiry(request(valid, { 'user-agent': agent }), 'contact');
    expect(vi.mocked(deliverInquiry).mock.calls[0]?.[2]).toBe(device);
  });
  it('confirms only a successful delivery', async () => {
    vi.mocked(deliverInquiry).mockResolvedValueOnce(true);
    const response = await handleInquiry(request(valid), 'contact');
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
  });
});
