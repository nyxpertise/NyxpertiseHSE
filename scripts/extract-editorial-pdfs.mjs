import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const canvas = require('../.playwright/pdf-tools/node_modules/@napi-rs/canvas');
globalThis.DOMMatrix = canvas.DOMMatrix;
globalThis.ImageData = canvas.ImageData;
globalThis.Path2D = canvas.Path2D;
const pdfjs = await import('../.playwright/pdf-tools/node_modules/pdfjs-dist/legacy/build/pdf.mjs');
const folder = '.playwright/editorial-sources';
const legacy = JSON.parse(fs.readFileSync(`${folder}/legacy.json`, 'utf8'));
const inputs = [{ id: 'P2', file: 'C:/Users/Youcode/Downloads/NYXPERTISE_HSE_Presentation2.pdf' }, ...legacy.documents.filter((entry) => entry.localFile).map((entry, index) => ({ id: `D${index + 1}`, file: entry.localFile, url: entry.url }))];
for (const input of inputs) {
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(input.file)), useSystemFonts: true, standardFontDataUrl: path.resolve('.playwright/pdf-tools/node_modules/pdfjs-dist/standard_fonts').replaceAll('\\', '/') + '/' }).promise;
  const pages = [];
  const thumbs = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    let lastY; let text = '';
    const positions = [];
    for (const item of content.items) {
      if (!('str' in item)) continue;
      if (lastY !== undefined && Math.abs(lastY - item.transform[5]) > 3) text += '\n';
      text += item.str + ' ';
      lastY = item.transform[5];
      positions.push({ text: item.str, x: item.transform[4], y: item.transform[5] });
    }
    const annotations = await page.getAnnotations();
    pages.push({ page: pageNumber, text: text.trim(), positions, links: annotations.filter((entry) => entry.url).map((entry) => entry.url) });
    const viewport = page.getViewport({ scale: 320 / page.getViewport({ scale: 1 }).width });
    const surface = canvas.createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    await page.render({ canvasContext: surface.getContext('2d'), viewport }).promise;
    thumbs.push(surface);
    if (input.id === 'P2') fs.writeFileSync(`${folder}/P2-${pageNumber}.png`, surface.toBuffer('image/png'));
  }
  const metadata = await pdf.getMetadata();
  fs.writeFileSync(`${folder}/${input.id}.json`, JSON.stringify({ ...input, pageCount: pdf.numPages, metadata: metadata.info, pages }, null, 2));
  fs.writeFileSync(`${folder}/${input.id}.txt`, pages.map((page) => `\n# ${input.id} — PAGE ${page.page}\n${page.text}`).join('\n'));
  const cellWidth = 330, cellHeight = Math.max(...thumbs.map((thumb) => thumb.height)) + 28;
  const sheet = canvas.createCanvas(cellWidth * 4, cellHeight * Math.ceil(thumbs.length / 4));
  const context = sheet.getContext('2d'); context.fillStyle = 'white'; context.fillRect(0, 0, sheet.width, sheet.height);
  for (let index = 0; index < thumbs.length; index++) { const x = index % 4 * cellWidth; const y = Math.floor(index / 4) * cellHeight; context.drawImage(thumbs[index], x, y + 23); context.fillStyle = '#111'; context.font = '16px sans-serif'; context.fillText(`${input.id} — ${index + 1}`, x + 5, y + 18); }
  fs.writeFileSync(`${folder}/${input.id}-sheet.png`, sheet.toBuffer('image/png'));
  console.log(JSON.stringify({ id: input.id, pages: pdf.numPages, metadata: metadata.info, text: pages.map((page) => ({ page: page.page, words: page.text.split(/\s+/).length, first: page.text.slice(0, 150) })) }));
  await pdf.cleanup();
}
