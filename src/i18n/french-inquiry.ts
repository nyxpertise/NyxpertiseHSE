import en from './en.json';
import { frenchPath, isEnglishPath } from './paths';

const toFrench = new Map<string, string>();
for (const [french, english] of Object.entries(en)) {
  if (french.startsWith('jsx:')) continue;
  if (french === english || !toFrench.has(english))
    toFrench.set(english, french);
}

function french(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  return (
    toFrench.get(value) ??
    value
      .split(' — ')
      .map((part) => toFrench.get(part) ?? part)
      .join(' — ')
  );
}

/**
 * The firm reads its requests in French: the choices made on the English pages
 * are put back in French. What the visitor typed stays as it is.
 */
export function frenchInquiry(input: unknown): unknown {
  if (!input || typeof input !== 'object') return input;
  const inquiry = input as Record<string, unknown>;
  const { page, source } = inquiry;
  const english = typeof page === 'string' && isEnglishPath(page);
  if (!english) return { ...inquiry, language: 'fr' };
  const result: Record<string, unknown> = { ...inquiry, language: 'en' };
  for (const field of ['service', 'subservice', 'sector', 'city', 'need'])
    result[field] = french(inquiry[field]);
  result.page = frenchPath(page);
  if (typeof source === 'string' && source) result.source = frenchPath(source);
  if (Array.isArray(inquiry.details))
    result.details = inquiry.details.map((detail: unknown) => {
      if (!detail || typeof detail !== 'object') return detail;
      const { label, value } = detail as Record<string, unknown>;
      return { label: french(label), value: french(value) };
    });
  return result;
}
