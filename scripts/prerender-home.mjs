import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Render the same homepage components into the published HTML for web crawlers
// and the initial page load. Browser interactions still use the existing entry.
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await server.ssrLoadModule('/App.tsx');
  const markup = renderToString(createElement(App));
  const outputPath = new URL('../dist/index.html', import.meta.url);
  const html = await readFile(outputPath, 'utf8');
  const root = '<div id="root"></div>';

  if (!html.includes(root)) {
    throw new Error('Homepage root element missing from the built HTML.');
  }

  await writeFile(outputPath, html.replace(root, () => `<div id="root">${markup}</div>`));
  console.log('Homepage content rendered into dist/index.html.');
} finally {
  await server.close();
}
