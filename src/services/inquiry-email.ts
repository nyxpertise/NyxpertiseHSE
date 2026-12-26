import { pageRoutes } from '@/config/routes.config';
import { sectors } from '@/content/sectors';
import { standardLabel, standardName } from '@/content/standards';
import type { Inquiry } from '@/lib/validations/inquiry';

export type Entry = readonly [label: string, value: string];

export const requestTypes: Record<Inquiry['requestType'], string> = {
  contact: 'Demande de contact',
  devis: 'Demande de devis',
  demo: 'Démonstration LEGANYX',
  'information-inspection': 'Informations inspection',
  'programme-formation': 'Programme de formation',
};
export const consent = 'Consentement au traitement de la demande : oui';
const font = "font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const colors = {
  navy: '#062d59',
  blue: '#0073b9',
  ink: '#142e4a',
  muted: '#607184',
  line: '#e1e8ef',
  pale: '#f4f8fc',
};

const answered = (entries: readonly Entry[]) =>
  entries.filter(([, value]) => value);

export function contactEntries(inquiry: Inquiry) {
  return answered([
    ['Nom', inquiry.name],
    ['Fonction', inquiry.role],
    ['Entreprise', inquiry.company],
    ['E-mail', inquiry.email],
    ['Téléphone', inquiry.phone],
    ['Ville', inquiry.city],
    ['Langue', inquiry.language === 'en' ? 'Anglais' : ''],
  ]);
}
export function requestEntries(inquiry: Inquiry) {
  // Each service asks its own questions: show them as the visitor saw them, and
  // use the generic rows only for what they do not already say.
  const answers = inquiry.details.map(({ label, value }): Entry => [
    label,
    value,
  ]);
  const said = (text: string) =>
    answers.some(([, value]) => value.includes(text));
  const { standard, subservice } = inquiry;
  return answered([
    ['Service', inquiry.service],
    ...answers,
    ['Prestation', said(subservice) ? '' : subservice],
    ['Norme', said(standardLabel(standard)) ? '' : standardName(standard)],
    [
      'Secteur',
      sectors.find((sector) => sector.slug === inquiry.sector)?.title ??
        inquiry.sector,
    ],
    ['Besoin principal', inquiry.need],
  ]);
}
function pageName(path: string) {
  if (!path) return '';
  if (path === '/') return 'Page d’accueil';
  const title = pageRoutes.find((route) => route.path === path)?.title;
  return title ? `${title} (${path})` : path;
}
export function originEntries(inquiry: Inquiry, device: string) {
  const page = inquiry.page || inquiry.source;
  return answered([
    [
      'Formulaire',
      page === '/' ? 'Page d’accueil — Devis express' : pageName(page),
    ],
    [
      'Page précédente',
      inquiry.source === page ? '' : pageName(inquiry.source),
    ],
    ['Appareil', device],
  ]);
}

// Every value comes from a public form: escape it before adding it to HTML.
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function heading(text: string) {
  return `<h2 style="margin:30px 0 10px;${font};font-size:13px;line-height:20px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${colors.blue}">${text}</h2>`;
}
function rows(entries: readonly Entry[]) {
  const cell = `padding:11px 0;border-top:1px solid ${colors.line};vertical-align:top;${font};font-size:15px;line-height:22px`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${colors.line}">${entries
    .map(
      ([label, value]) =>
        `<tr><td width="150" style="${cell};width:150px;padding-right:12px;color:${colors.muted}">${label}</td><td style="${cell};font-weight:600;color:${colors.ink};word-break:break-word">${escapeHtml(value)}</td></tr>`,
    )
    .join('')}</table>`;
}
function button(label: string, href: string, primary: boolean) {
  const look = primary
    ? `background:${colors.blue};color:#ffffff`
    : `background:#ffffff;color:${colors.blue}`;
  return `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border:1px solid ${colors.blue};border-radius:8px;${look};${font};font-size:15px;line-height:20px;font-weight:600;text-decoration:none">${label}</a>`;
}

/** "Demande de devis : Formation professionnelle — Nom (Entreprise)" */
export function inquirySubject(
  inquiry: Inquiry,
  kind: 'contact' | 'devis' | 'demande-demo',
) {
  const type =
    kind === 'demande-demo'
      ? requestTypes.demo
      : kind === 'devis' && inquiry.requestType === 'contact'
        ? requestTypes.devis
        : requestTypes[inquiry.requestType];
  const service =
    inquiry.service && kind !== 'demande-demo' ? ` : ${inquiry.service}` : '';
  return `${type}${service} — ${inquiry.name} (${inquiry.company})`.replace(
    /[\r\n]+/g,
    ' ',
  );
}

export function inquiryText(inquiry: Inquiry, device = '') {
  return [
    requestTypes[inquiry.requestType],
    '',
    ...[
      ...contactEntries(inquiry),
      ...requestEntries(inquiry),
      ...originEntries(inquiry, device),
    ].map(([label, value]) => `${label} : ${value}`),
    '',
    'Message :',
    inquiry.message,
    '',
    consent,
  ].join('\n');
}

export function inquiryHtml(inquiry: Inquiry, device = '') {
  const origin = originEntries(inquiry, device);
  const type = requestTypes[inquiry.requestType];
  const subject = encodeURIComponent(
    inquiry.language === 'en'
      ? 'Your request — NYXPERTISE HSE'
      : 'Votre demande — NYXPERTISE HSE',
  );
  const actions = [
    button(
      'Répondre par e-mail',
      `mailto:${encodeURIComponent(inquiry.email).replace('%40', '@')}?subject=${subject}`,
      true,
    ),
    inquiry.phone &&
      button('Appeler', `tel:${inquiry.phone.replace(/[^\d+]/g, '')}`, false),
  ].join('');
  const message = escapeHtml(inquiry.message).replace(/\r\n|\r|\n/g, '<br>');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${type}</title></head><body style="margin:0;padding:0;background:${colors.pale}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.pale}"><tr><td align="center" style="padding:28px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid ${colors.line};border-radius:14px;border-collapse:separate;overflow:hidden"><tr><td align="left" bgcolor="${colors.navy}" style="padding:26px 28px;background:${colors.navy};border-radius:13px 13px 0 0"><p style="margin:0 0 12px;${font};font-size:13px;line-height:18px;font-weight:700;letter-spacing:1px;color:#7dd3fc">NYXPERTISE HSE</p><h1 style="margin:0;${font};font-size:24px;line-height:31px;font-weight:700;color:#ffffff">${type}</h1><p style="margin:6px 0 0;${font};font-size:15px;line-height:23px;color:#d2e4f5;word-break:break-word">${escapeHtml(inquiry.name)} · ${escapeHtml(inquiry.company)}</p></td></tr><tr><td align="left" style="padding:24px 28px 28px">${actions}${heading('Message')}<div style="padding:16px 18px;background:${colors.pale};border-radius:10px;${font};font-size:16px;line-height:26px;color:${colors.ink};word-break:break-word">${message}</div>${heading('Demande')}${rows(requestEntries(inquiry))}${heading('Coordonnées')}${rows(contactEntries(inquiry))}${origin.length ? `${heading('Origine')}${rows(origin)}` : ''}<p style="margin:22px 0 0;${font};font-size:13px;line-height:20px;color:${colors.muted}">${consent}</p></td></tr></table></td></tr></table></body></html>`;
}
