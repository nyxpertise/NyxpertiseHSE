export type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
export type StructuredData = {
  '@context': 'https://schema.org';
  '@type': string | string[];
  [key: string]: JsonValue;
};

// Escaping '<' prevents user-controlled values from terminating a script element.
export function serializeStructuredData(data: StructuredData): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
