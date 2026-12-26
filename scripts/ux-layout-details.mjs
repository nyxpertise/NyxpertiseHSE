import fs from 'node:fs';
import ts from 'typescript';
const form = 'src/components/forms/inquiry-form.tsx';
let text = fs.readFileSync(form, 'utf8');
let source = ts.createSourceFile(
  form,
  text,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);
let edits = [];
function visit(node) {
  if (
    ts.isJsxElement(node) &&
    node.openingElement.attributes.properties.some(
      (a) =>
        ts.isJsxAttribute(a) &&
        a.name.getText(source) === 'className' &&
        a.initializer?.getText(source) === '"form-grid"',
    )
  ) {
    const fields = node.children.filter(ts.isJsxElement);
    const first = fields.slice(0, 4);
    if (
      first.every((f, i) =>
        f
          .getText(source)
          .includes(`name="${['role', 'city', 'sector', 'standard'][i]}"`),
      )
    ) {
      const target = fields.find((f) =>
        f.getText(source).includes('name="message"'),
      );
      const content = text.slice(first[0].getStart(source), first[3].end);
      edits.push(
        { start: first[0].getStart(source), end: first[3].end, value: '' },
        {
          start: target.getStart(source),
          end: target.getStart(source),
          value: content + '\n',
        },
      );
    }
  }
  ts.forEachChild(node, visit);
}
visit(source);
for (const e of edits.sort((a, b) => b.start - a.start))
  text = text.slice(0, e.start) + e.value + text.slice(e.end);
fs.writeFileSync(form, text);
const cert = 'src/app/certifications/[slug]/page.tsx';
text = fs.readFileSync(cert, 'utf8');
source = ts.createSourceFile(
  cert,
  text,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);
let notice, firstProse;
function find(node) {
  if (ts.isJsxElement(node)) {
    const cls = node.openingElement.attributes.properties
      .find(
        (a) => ts.isJsxAttribute(a) && a.name.getText(source) === 'className',
      )
      ?.initializer?.getText(source);
    if (
      cls === '"notice"' &&
      node.getText(source).includes('L’accompagnement est réalisé')
    )
      notice = node;
    if (cls === '"prose"') firstProse ??= node;
  }
  ts.forEachChild(node, find);
}
find(source);
if (
  notice &&
  firstProse &&
  notice.getStart(source) > firstProse.getStart(source)
) {
  const content = notice.getText(source);
  text = text.slice(0, notice.getStart(source)) + text.slice(notice.end);
  text =
    text.slice(0, firstProse.getStart(source)) +
    content +
    '\n' +
    text.slice(firstProse.getStart(source));
  fs.writeFileSync(cert, text);
}
console.log('Ordre des champs et information sur les rôles harmonisés.');
