// Writes the English site from the French one: same components, with the texts
// of src/i18n/en.json and links under /en. Runs before `dev`, `build` and tests.
// Never edit src/en or src/app/(en): change the French file or en.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = path.join(root, 'src');
const dictionary = JSON.parse(
  fs.readFileSync(path.join(src, 'i18n/en.json'), 'utf8'),
);
const FRENCH_APP = 'app/(fr)/';
const ENGLISH_APP = 'app/(en)/';
// Shared by both languages: server code, e-mails and environment.
const shared =
  /^(en\/|proxy\.ts$|i18n\/(?!locale)|services\/|features\/inquiries\/|types\/|config\/(env|redirects|former-site)|lib\/(rate-limit|validations\/environment)|app\/(?!\(fr\)\/))/;
const segments = fs
  .readdirSync(path.join(src, FRENCH_APP), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('['))
  .map((entry) => entry.name);
const pagePath = new RegExp(`^/(?:$|#|(?:${segments.join('|')})(?:[/?#]|$))`);
const french = /[éèàêâôîûùçœ«»]|\b(?:le|la|les|des|une|vos|votre|pour|avec)\b/i;

const walk = (folder) =>
  fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(folder, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
const relative = (file) => path.relative(src, file).replaceAll('\\', '/');
const files = walk(src).map(relative);
const translated = new Set(
  files.filter((file) => /\.tsx?$/.test(file) && !shared.test(file)),
);

const clean = (text) => text.replace(/[ \t\r\n]+/g, ' ').trim();
const link = (text) => (text === '/' ? '/en' : `/en${text}`);
const missing = new Map();
function translate(text, file, jsx = false) {
  const key = clean(text);
  const value = (jsx && dictionary[`jsx:${key}`]) || dictionary[key];
  if (value === undefined && french.test(key) && !/^(https?:|\/)/.test(key))
    missing.set(key, file);
  return value;
}

/** '@/content/x' becomes '@/en/content/x' when an English copy exists. */
function moduleName(name, file) {
  let target;
  if (name.startsWith('@/')) target = name.slice(2);
  else if (name.startsWith('.'))
    target = path.posix.join(path.posix.dirname(file), name);
  else return name;
  const copy = ['.ts', '.tsx', '/index.ts'].some((end) =>
    translated.has(target + end),
  );
  if (!copy) return `@/${target}`;
  return name.startsWith('.') ? name : `@/en/${target}`;
}

function convert(file) {
  const text = fs.readFileSync(path.join(src, file), 'utf8');
  const source = ts.createSourceFile(
    file,
    text,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const lead = (node) => text.slice(node.getFullStart(), node.getStart());

  function literal(node) {
    const { parent } = node;
    if (
      (ts.isImportDeclaration(parent) || ts.isExportDeclaration(parent)) &&
      parent.moduleSpecifier === node
    )
      return JSON.stringify(moduleName(node.text, file));
    if (
      ts.isCallExpression(parent) &&
      parent.expression.kind === ts.SyntaxKind.ImportKeyword
    )
      return JSON.stringify(moduleName(node.text, file));
    const sharedId =
      ts.isCallExpression(parent) &&
      parent.expression.getText() === 'absoluteUrl' &&
      node.text === '/';
    const value =
      pagePath.test(node.text) && !sharedId
        ? link(node.text)
        : translate(node.text, file);
    if (value === undefined || value === node.text) return undefined;
    const quoted = JSON.stringify(value);
    return ts.isJsxAttribute(parent) && /["\\&]/.test(value)
      ? `{${quoted}}`
      : quoted;
  }
  function template(node) {
    const parts = node.templateSpans.map((span) => render(span.expression));
    const key =
      node.head.text +
      node.templateSpans
        .map((span, index) => `{${index}}${span.literal.text}`)
        .join('');
    const value = /styles\./.test(node.getText())
      ? undefined
      : translate(key, file);
    if (value !== undefined)
      return `\`${value
        .replace(/[`\\]|\$\{/g, '\\$&')
        .replace(/\{(\d)\}/g, (_, index) => `\${${parts[index].trim()}}`)}\``;
    if (node.head.text === '/' || !pagePath.test(node.head.text))
      return undefined;
    const head = node.head.getText();
    return (
      `\`/en${head.slice(1)}` +
      node.templateSpans
        .map((span, index) => parts[index] + span.literal.getText())
        .join('')
    );
  }
  function jsxText(node) {
    const value = translate(node.text, file, true);
    if (value === undefined || value === clean(node.text)) return undefined;
    const before = /^\s*/.exec(node.text)[0];
    const after = /\s*$/.exec(node.text)[0];
    const space = (gap, edge) =>
      gap && !gap.includes('\n') && !edge ? ' ' : '';
    return `{${JSON.stringify(
      space(before, value.startsWith(' ')) +
        value +
        space(after, value.endsWith(' ')),
    )}}`;
  }
  function render(node) {
    let result;
    if (ts.isJsxText(node)) result = jsxText(node);
    else if (
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node)
    )
      result = literal(node);
    else if (ts.isTemplateExpression(node)) result = template(node);
    if (result !== undefined)
      return ts.isJsxText(node) ? result : lead(node) + result;
    let output = '';
    let position = node.getFullStart();
    ts.forEachChild(node, (child) => {
      output += text.slice(position, child.getFullStart()) + render(child);
      position = child.end;
    });
    return output + text.slice(position, node.end);
  }
  return render(source) + text.slice(source.end);
}

const outputs = new Map();
for (const file of translated) {
  let target = `en/${file}`;
  if (file.startsWith(FRENCH_APP)) {
    const page = file.slice(FRENCH_APP.length);
    target =
      page === 'layout.tsx' ? ENGLISH_APP + page : `${ENGLISH_APP}en/${page}`;
  }
  const code =
    file === 'i18n/locale.ts'
      ? fs
          .readFileSync(path.join(src, file), 'utf8')
          .replace("= 'fr' as", "= 'en' as")
      : convert(file);
  outputs.set(target, code);
}
for (const file of files)
  if (/^(en|app\/\(en\))\//.test(file) && !outputs.has(file))
    fs.rmSync(path.join(src, file));
for (const [file, code] of outputs) {
  const target = path.join(src, file);
  if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === code)
    continue;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, code);
}
console.log(`English site: ${outputs.size} files.`);
if (missing.size) {
  console.warn(
    `${missing.size} text(s) still in French on /en. Add them to src/i18n/en.json:`,
  );
  for (const [key, file] of missing) console.warn(`- ${file}: ${key}`);
  if (process.argv.includes('--check')) process.exitCode = 1;
}
