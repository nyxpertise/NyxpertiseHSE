import { beforeEach, describe, expect, it, vi } from 'vitest';
import { inquirySchema } from '@/lib/validations/inquiry';
import {
  inquiryHtml,
  inquirySubject,
  inquiryText,
} from '@/services/inquiry-email';

const { sendMail, createTransport } = vi.hoisted(() => {
  const sendMail = vi.fn();
  return { sendMail, createTransport: vi.fn(() => ({ sendMail })) };
});
vi.mock('nodemailer', () => ({ createTransport }));

const inquiry = inquirySchema.parse({
  name: 'Test Person',
  company: 'Test Company',
  email: 'visitor@example.com',
  message: 'Une demande de devis pour notre entreprise.',
  standard: 'iso-22301',
  consent: true,
});
async function deliver(variables: Record<string, string>) {
  vi.resetModules();
  vi.unstubAllEnvs();
  for (const name of [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASSWORD',
    'CONTACT_TO_EMAIL',
  ])
    vi.stubEnv(name, variables[name]);
  const { deliverInquiry } = await import('@/services/email');
  return deliverInquiry(inquiry, 'devis');
}
const credentials = {
  SMTP_USER: 'sender@example.com',
  SMTP_PASSWORD: 'secret',
};
describe('SMTP delivery', () => {
  beforeEach(() => {
    createTransport.mockClear();
    sendMail.mockReset().mockResolvedValue({});
  });
  it('does not connect without credentials', async () => {
    expect(await deliver({ SMTP_USER: 'sender@example.com' })).toBe(false);
    expect(createTransport).not.toHaveBeenCalled();
  });
  it('uses Gmail and the sender mailbox by default', async () => {
    expect(await deliver(credentials)).toBe(true);
    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
      }),
    );
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: { name: 'Test Company', address: 'sender@example.com' },
        to: 'sender@example.com',
        replyTo: 'visitor@example.com',
        subject: 'Demande de devis — Test Person (Test Company)',
      }),
    );
  });
  it('names the standard and leaves out unanswered fields', async () => {
    await deliver(credentials);
    const text = sendMail.mock.calls[0]?.[0].text;
    expect(text).toContain('Norme : ISO 22301');
    expect(text).not.toMatch(/^(Fonction|Ville|Besoin principal) :/m);
  });
  it('sends a readable HTML version and escapes visitor input', () => {
    const html = inquiryHtml({
      ...inquiry,
      name: '<img src=x onerror="alert(1)">',
      message: 'Première ligne\n<a href="https://evil.example">lien</a>',
    });
    expect(html).toContain('ISO 22301 — ');
    expect(html).toContain('href="mailto:visitor@example.com?subject=');
    expect(html).toContain('Première ligne<br>&lt;a href=');
    expect(html).not.toMatch(/<img|href="https?:/);
  });
  it('tells which page the form comes from and on which device', () => {
    const origin = (page: string, source: string) =>
      inquiryText({ ...inquiry, page, source }, 'Téléphone — Android, Chrome');
    expect(origin('/', '/')).toContain(
      'Formulaire : Page d’accueil — Devis express\nAppareil : Téléphone — Android, Chrome',
    );
    const contact = origin('/contact', '/certifications/iso-9001');
    expect(contact).toMatch(/^Formulaire : .+ \(\/contact\)$/m);
    expect(contact).toMatch(
      /^Page précédente : .+ \(\/certifications\/iso-9001\)$/m,
    );
  });
  it('names the request, the service and the visitor in the subject', () => {
    const service = 'Formation professionnelle';
    expect(
      inquirySubject({ ...inquiry, service, requestType: 'devis' }, 'devis'),
    ).toBe(
      'Demande de devis : Formation professionnelle — Test Person (Test Company)',
    );
    expect(
      inquirySubject(
        { ...inquiry, service: 'LEGANYX', name: 'A\r\nBcc: x' },
        'demande-demo',
      ),
    ).toBe('Démonstration LEGANYX — A Bcc: x (Test Company)');
  });
  it('supports another provider and always requires encryption', async () => {
    await deliver({
      ...credentials,
      SMTP_HOST: 'smtp.example.com',
      SMTP_PORT: '587',
      CONTACT_TO_EMAIL: 'receiver@example.com',
    });
    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        host: 'smtp.example.com',
        secure: false,
        requireTLS: true,
      }),
    );
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({ to: 'receiver@example.com' }),
    );
  });
  it('reports a failure and logs only its technical code', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    sendMail.mockRejectedValue(
      Object.assign(new Error('visitor@example.com'), { code: 'EAUTH' }),
    );
    expect(await deliver(credentials)).toBe(false);
    expect(log).toHaveBeenCalledWith('Inquiry e-mail not sent:', 'EAUTH');
    log.mockRestore();
  });
});
