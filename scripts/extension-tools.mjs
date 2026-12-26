import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';
const require = createRequire(import.meta.url);
const root = process.cwd();
const cache = new Map();
export function loadTs(relative) {
  const filename = path.resolve(root, relative);
  if (cache.has(filename)) return cache.get(filename);
  const result = { exports: {} };
  cache.set(filename, result.exports);
  const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const localRequire = (id) => {
    if (id === 'server-only') return {};
    if (id.startsWith('@/') || id.startsWith('.')) {
      let resolved = id.startsWith('@/')
        ? path.join(root, 'src', id.slice(2))
        : path.resolve(path.dirname(filename), id);
      if (!path.extname(resolved)) resolved += '.ts';
      return loadTs(resolved);
    }
    return require(id);
  };
  new Function('require', 'exports', 'module', source)(
    localRequire,
    result.exports,
    result,
  );
  return result.exports;
}
if (process.argv.includes('--pages')) {
  const { editorialPages } = loadTs('src/content/extended-pages.ts');
  for (const item of editorialPages) {
    const file = path.join(root, 'src/app/(fr)', item.path, 'page.tsx');
    if (fs.existsSync(file)) throw new Error(`Page déjà présente : ${file}`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      `import { EditorialPage } from '@/features/content/components/editorial-page';\nimport { getEditorialPage } from '@/content/extended-pages';\nimport { createMetadata } from '@/lib/seo/metadata';\nconst page = getEditorialPage('${item.path}')!;\nexport const metadata = createMetadata({ title: page.title, description: page.description, path: page.path, noIndex: page.noIndex });\nexport default function Page() { return <EditorialPage page={page} />; }\n`,
    );
  }
  console.log(`${editorialPages.length} pages éditoriales créées.`);
}
