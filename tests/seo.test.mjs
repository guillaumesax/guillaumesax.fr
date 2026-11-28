import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const home = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const scripts = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
const graph = JSON.parse(scripts[0][1])['@graph'];
const personId = 'https://guillaumesax.fr/#guillaume';
const metas = [...home.matchAll(/<meta\s+[^>]*>/g)].map(([tag]) => tag);
const meta = name => metas.filter(tag => tag.includes(`name="${name}"`) || tag.includes(`property="${name}"`));

test('Un seul graphe et une seule identité permanente', () => {
  assert.equal(scripts.length, 1);
  assert.equal(graph.filter(entity => entity['@type'] === 'Person').length, 1);
  assert.equal(new Set(graph.map(entity => entity['@id'])).size, graph.length);
  const person = graph.find(entity => entity['@id'] === personId);
  for (const key of ['name', 'alternateName', 'jobTitle', 'description', 'url', 'image', 'knowsAbout', 'sameAs', 'workLocation']) assert.ok(person[key], key);
  assert.equal(person.name, 'Guillaume Sax');
  assert.equal(person.workLocation.address.addressLocality, 'Montélimar');
  assert.ok(person.sameAs.includes('https://www.mariages.net/musique-mariage/guillaume-sax--e351893'));
});

test('Toutes les références locales du graphe sont résolues', () => {
  const ids = new Set(graph.map(entity => entity['@id']));
  function visit(value) {
    if (!value || typeof value !== 'object') return;
    if (value['@id']) assert.ok(ids.has(value['@id']), value['@id']);
    Object.values(value).forEach(visit);
  }
  visit(graph);
  assert.equal(graph.find(entity => entity['@type'] === 'Service').provider['@id'], personId);
  assert.equal(graph.find(entity => entity['@type'] === 'WebPage').mainEntity['@id'], personId);
});

test('Les images structurées représentent la personne et existent dans le build', () => {
  const images = graph.filter(entity => entity['@type'] === 'ImageObject');
  assert.equal(images.length, 3);
  for (const image of images) {
    assert.equal(image.about['@id'], personId);
    assert.ok(existsSync(new URL(`../dist${new URL(image.contentUrl).pathname}`, import.meta.url)));
    assert.ok(image.width * image.height > 50000);
  }
});

test('Métadonnées uniques et canonique cohérente', () => {
  for (const name of ['description', 'robots', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'twitter:card', 'twitter:image', 'twitter:image:alt', 'twitter:title', 'twitter:description']) assert.equal(meta(name).length, 1, name);
  assert.equal([...home.matchAll(/<link rel="canonical"/g)].length, 1);
  assert.match(home, /rel="canonical" href="https:\/\/guillaumesax.fr\/"/);
  assert.equal([...home.matchAll(/<h1\b/g)].length, 1);
});

test('Identité et contact accessibles dans le HTML initial', () => {
  const body = home.split('<body>')[1];
  assert.ok(body.includes('Saxophoniste professionnel et enseignant passionné'));
  assert.ok(body.includes('Guillaume Sax, saxophoniste professionnel à Montélimar'));
  assert.ok(body.includes('https://filedn.eu/lCrcyhrkkvYjfBEUTex82pz/assets/img/IMG_7950.jpeg'));
  assert.ok(body.includes('mailto:contact@guillaumesax.fr'));
  assert.ok(body.includes('id="contact"'));
  assert.ok(body.includes('alt="Guillaume Sax'));
  assert.ok(!body.includes('wixsite.com'));
});

test('Sitemap limité aux pages indexables avec les images visibles', () => {
  const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), ['https://guillaumesax.fr/']);
  for (const image of [...sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)]) assert.ok(home.includes(new URL(image[1]).pathname));
});

test('Exploration et pages client conservent leur politique', () => {
  assert.equal(readFileSync(new URL('../dist/robots.txt', import.meta.url), 'utf8'), 'User-agent: *\nAllow: /\n\nSitemap: https://guillaumesax.fr/sitemap.xml\n');
  for (const route of ['technique', 'musiques', 'contrat-prestation']) {
    const html = readFileSync(new URL(`../dist/${route}/index.html`, import.meta.url), 'utf8');
    assert.match(html, /name="robots" content="noindex,/);
  }
});
