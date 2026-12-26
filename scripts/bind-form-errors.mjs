import fs from 'node:fs';
import ts from 'typescript';
for (const file of [
  'src/components/forms/inquiry-form.tsx',
  'src/features/home/components/hero-project-form.tsx',
]) {
  const text = fs.readFileSync(file, 'utf8');
  const source = ts.createSourceFile(
    file,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const edits = [];
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxElement(node)) {
      const opening = ts.isJsxElement(node) ? node.openingElement : node;
      if (
        ['input', 'select', 'textarea'].includes(
          opening.tagName.getText(source),
        )
      ) {
        const attrs = opening.attributes.properties;
        const name = attrs.find(
          (a) => ts.isJsxAttribute(a) && a.name.getText(source) === 'name',
        )?.initializer;
        if (name) {
          const fixed = ts.isStringLiteral(name) ? name.text : null;
          const expression = fixed
            ? JSON.stringify(fixed)
            : name.getText(source).slice(1, -1);
          if (
            fixed !== 'website' &&
            (fixed || expression === 'question.id') &&
            !attrs.some(
              (a) =>
                ts.isJsxAttribute(a) &&
                a.name.getText(source) === 'type' &&
                a.initializer?.getText(source) === '"hidden"',
            )
          ) {
            const id = `\`\${id}-\${${expression}}-error\``;
            if (
              !attrs.some(
                (a) =>
                  ts.isJsxAttribute(a) &&
                  a.name.getText(source) === 'aria-invalid',
              )
            ) {
              const described = attrs.some(
                (a) =>
                  ts.isJsxAttribute(a) &&
                  a.name.getText(source) === 'aria-describedby',
              );
              edits.push({
                pos: opening.tagName.end,
                text: ` aria-invalid={!!errors[${expression}] || undefined}${described ? '' : ` aria-describedby={errors[${expression}] ? ${id} : undefined}`}`,
              });
              if (fixed) {
                const anchor =
                  fixed === 'consent' && ts.isJsxElement(node.parent)
                    ? node.parent.end
                    : node.end;
                edits.push({
                  pos: anchor,
                  text: `\n<FieldError error={errors[${expression}]} id={${id}} />`,
                });
              }
            }
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  let result = text;
  for (const edit of edits.sort((a, b) => b.pos - a.pos))
    result = result.slice(0, edit.pos) + edit.text + result.slice(edit.pos);
  fs.writeFileSync(file, result);
  console.log(file, edits.length);
}
