import ExcelJS from 'exceljs';
import { describe, expect, it, vi } from 'vitest';
import { inquirySchema } from '@/lib/validations/inquiry';
import { inquiryWorkbook, workbookName } from '@/services/inquiry-workbook';

const { sendMail } = vi.hoisted(() => ({ sendMail: vi.fn(async () => ({})) }));
vi.mock('nodemailer', () => ({ createTransport: () => ({ sendMail }) }));

const inquiry = inquirySchema.parse({
  name: 'Test Person',
  company: 'Société Exemple',
  email: 'visitor@example.com',
  phone: '+212 6 00 00 00 00',
  service: 'Formation professionnelle',
  details: [{ label: 'Nombre de participants', value: '12' }],
  message: '=HYPERLINK("http://example.com")\nDeuxième ligne du message.',
  page: '/',
  consent: true,
});
const received = new Date('2026-12-18T13:05:00Z');

async function cells(buffer: Buffer) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer as unknown as ArrayBuffer);
  const sheet = workbook.getWorksheet('Demande')!;
  const values: string[] = [];
  sheet.eachRow((row) =>
    row.eachCell((cell) => {
      if (cell.formula) throw new Error('formula found');
      values.push(cell.text);
    }),
  );
  return values;
}

describe('Excel copy of a request', () => {
  it('contains every answer as plain text, never a formula', async () => {
    const values = await cells(
      await inquiryWorkbook(inquiry, 'devis', 'Ordinateur · Chrome', received),
    );
    for (const text of [
      'Demande de devis',
      'Test Person · Société Exemple',
      'visitor@example.com',
      '+212 6 00 00 00 00',
      'Formation professionnelle',
      'Nombre de participants',
      '12',
      'Ordinateur · Chrome',
    ])
      expect(values).toContain(text);
    expect(values.join('\n')).toContain('=HYPERLINK("http://example.com")');
    expect(values.join('\n')).toContain('14:05');
  });
  it('names the file after the request, the day and the company', () => {
    expect(workbookName(inquiry, 'devis', received)).toBe(
      'demande-de-devis-2026-12-18-societe-exemple.xlsx',
    );
  });
  it('is attached to the e-mail', async () => {
    vi.stubEnv('SMTP_USER', 'sender@example.com');
    vi.stubEnv('SMTP_PASSWORD', 'secret');
    vi.resetModules();
    const { deliverInquiry } = await import('@/services/email');
    expect(await deliverInquiry(inquiry, 'devis')).toBe(true);
    const [mail] = sendMail.mock.calls.at(-1) as unknown as [
      { attachments: { filename: string; content: Buffer }[] },
    ];
    expect(mail.attachments).toHaveLength(1);
    expect(mail.attachments[0]!.filename).toMatch(
      /^demande-de-devis-.*\.xlsx$/,
    );
    expect(mail.attachments[0]!.content.length).toBeGreaterThan(4000);
    vi.unstubAllEnvs();
  });
});
