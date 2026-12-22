import { readFile, unlink, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const dist = new URL('../dist/', import.meta.url);
const entry = new URL('.prerender.mjs', dist);
const pages = [
  { file: 'index.html', language: 'en', isBioWound: false },
  { file: 'en/index.html', language: 'en', isBioWound: false },
  { file: 'ms/index.html', language: 'ms', isBioWound: false },
  { file: 'biowound/index.html', language: 'en', isBioWound: true },
  { file: 'ms/biowound/index.html', language: 'ms', isBioWound: true },
];

const bundle = await build({
  build: { ssr: 'src/prerender.tsx', write: false },
});
const chunks = bundle.output.filter(({ type }) => type === 'chunk');
const [chunk] = chunks;
if (chunks.length !== 1 || !chunk.isEntry) {
  throw new Error('Expected one prerender entry chunk');
}

// Keep the temporary module inside the project so Node can resolve React.
await writeFile(entry, chunk.code);
try {
  const { renderPage } = await import(entry.href);
  for (const { file, language, isBioWound } of pages) {
    const target = new URL(file, dist);
    const html = await readFile(target, 'utf8');
    if (!html.includes('<div id="root"></div>') || !html.includes('</head>')) {
      throw new Error(`Missing page template markup in ${file}`);
    }

    const { markup, structuredData } = renderPage(language, isBioWound);
    if (markup.includes('file://')) {
      throw new Error(`Local file URL in prerendered ${file}`);
    }
    const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
    const output = html
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
      .replace('</head>', () => `  <script type="application/ld+json">${json}</script>\n  </head>`);
    await writeFile(target, output);
    console.log(`Prerendered ${file}`);
  }
} finally {
  await unlink(entry);
}
