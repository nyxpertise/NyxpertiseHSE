import 'server-only';
import { createTransport } from 'nodemailer';
import { env } from '@/config/env';
import type { Inquiry } from '@/lib/validations/inquiry';
import {
  inquiryHtml,
  inquirySubject,
  inquiryText,
} from '@/services/inquiry-email';
import { inquiryWorkbook, workbookName } from '@/services/inquiry-workbook';

const XLSX =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

/** The request as an Excel file; the e-mail still leaves if this fails. */
async function attachment(
  inquiry: Inquiry,
  kind: 'contact' | 'devis' | 'demande-demo',
  device: string,
) {
  const received = new Date();
  try {
    return [
      {
        filename: workbookName(inquiry, kind, received),
        content: await inquiryWorkbook(inquiry, kind, device, received),
        contentType: XLSX,
      },
    ];
  } catch {
    console.error('Inquiry workbook not created');
    return [];
  }
}
export async function deliverInquiry(
  inquiry: Inquiry,
  kind: 'contact' | 'devis' | 'demande-demo',
  device = '',
): Promise<boolean> {
  if (!env.SMTP_USER || !env.SMTP_PASSWORD) return false;
  const implicitTls = env.SMTP_PORT === 465;
  const transport = createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: implicitTls,
    requireTLS: !implicitTls,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 10_000,
  });
  const attachments = await attachment(inquiry, kind, device);
  try {
    await transport.sendMail({
      // The inbox shows the visitor's company. Gmail shows "me" instead when
      // the sending and receiving addresses are the same.
      from: {
        name: inquiry.company.replace(/[\r\n]+/g, ' '),
        address: env.SMTP_USER,
      },
      to: env.CONTACT_TO_EMAIL ?? env.SMTP_USER,
      replyTo: inquiry.email,
      subject: inquirySubject(inquiry, kind),
      text: inquiryText(inquiry, device),
      html: inquiryHtml(inquiry, device),
      attachments,
    });
    return true;
  } catch (error) {
    // Log only the technical code: the message may contain personal data.
    const code = error instanceof Error && 'code' in error ? error.code : '';
    console.error('Inquiry e-mail not sent:', code || 'unknown error');
    return false;
  }
}
