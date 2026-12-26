import { z } from 'zod';
const localPath = z
  .string()
  .max(300)
  .regex(/^\/(?!\/)[a-zA-Z0-9/_-]*$/)
  .or(z.literal(''))
  .default('');

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(160),
  email: z.email().max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^\+?[\d\s().-]*$/)
    .refine(
      (value) =>
        !value ||
        (value.replace(/\D/g, '').length >= 7 &&
          value.replace(/\D/g, '').length <= 15),
      'Numéro de téléphone invalide.',
    )
    .default(''),
  service: z.string().trim().max(200).default(''),
  subservice: z.string().trim().max(200).default(''),
  sector: z.string().trim().max(160).default(''),
  role: z.string().trim().max(120).default(''),
  city: z.string().trim().max(120).default(''),
  standard: z
    .string()
    .trim()
    .max(80)
    .regex(
      /^(?:iso-(?:9001|14001|45001|27001|22000|50001|37001|13485|17020|17025|22301|37301|31000|39001|26001))?$/,
    )
    .default(''),
  /** Page that led the visitor to the form. */
  source: localPath,
  /** Page on which the form was filled in. */
  page: localPath,
  /** Answers to the questions specific to the chosen service. */
  details: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(120),
        value: z.string().trim().min(1).max(200),
      }),
    )
    .max(10)
    .default([]),
  requestType: z
    .enum([
      'contact',
      'devis',
      'demo',
      'information-inspection',
      'programme-formation',
    ])
    .default('contact'),
  need: z
    .enum([
      '',
      'Gestion des exigences légales',
      'Suivi des obligations',
      'Registres de conformité',
      'Pilotage de la conformité',
    ])
    .default(''),
  message: z.string().trim().min(20).max(6000),
  /** Language of the page the request came from, set by the server. */
  language: z.enum(['fr', 'en']).optional(),
  consent: z.literal(true),
});
export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryDetail = Inquiry['details'][number];
