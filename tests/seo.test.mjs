import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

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
  const service = graph.find(entity => entity['@type'] === 'Service');
  assert.deepEqual(service.areaServed.map(area => area.name), ['Drôme', 'Ardèche', 'Provence']);
  assert.ok(home.replaceAll('&#x27;', "'").includes("Vin d'honneur, cérémonie, soirée, entreprise – Drôme, Ardèche, Provence"));
  assert.ok(!home.includes('partout en France'));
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
  const website = graph.find(entity => entity['@type'] === 'WebSite');
  const person = graph.find(entity => entity['@id'] === personId);
  assert.equal(website.mainEntity['@id'], personId);
  assert.equal(website.url, 'https://guillaumesax.fr/');
  assert.equal(person.url, website.url);
  assert.equal(person.mainEntityOfPage['@id'], 'https://guillaumesax.fr/#webpage');
});

test('Les images structurées représentent la personne et existent dans le build', () => {
  const images = graph.filter(entity => entity['@type'] === 'ImageObject');
  assert.equal(images.length, 4);
  for (const image of images) {
    assert.equal(image.about['@id'], personId);
    assert.ok(existsSync(new URL(`../dist${new URL(image.contentUrl).pathname}`, import.meta.url)));
    assert.ok(image.width * image.height > 50000);
  }
  const biographyImage = readFileSync(new URL('../dist/images/guillaume-sax-cocktail.jpg', import.meta.url));
  assert.equal(
    createHash('sha256').update(biographyImage).digest('hex'),
    '62053ba400e9a2770a4bda04363618099926f65ba7f5ff58f546364cffb584c2',
    'La photo biographique doit rester identique à la photographie d’origine',
  );
});

test('Métadonnées uniques et canonique cohérente', () => {
  for (const name of ['description', 'robots', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'twitter:card', 'twitter:image', 'twitter:image:alt', 'twitter:title', 'twitter:description']) assert.equal(meta(name).length, 1, name);
  assert.equal([...home.matchAll(/<link rel="canonical"/g)].length, 1);
  assert.match(home, /rel="canonical" href="https:\/\/guillaumesax.fr\/"/);
  assert.equal([...home.matchAll(/<h1\b/g)].length, 1);
  const portraitUrl = 'https://guillaumesax.fr/images/guillaume-sax-portrait.jpg';
  assert.ok(meta('og:image')[0].includes(portraitUrl));
  assert.ok(meta('twitter:image')[0].includes(portraitUrl));
  assert.ok(meta('og:image:width')[0].includes('content="853"'));
  assert.ok(meta('og:image:height')[0].includes('content="1280"'));
  assert.ok(meta('og:title')[0].includes('Site officiel'));
  const person = graph.find(entity => entity['@id'] === personId);
  const page = graph.find(entity => entity['@type'] === 'WebPage');
  assert.equal(page.primaryImageOfPage['@id'], person.image['@id']);
});

test('Identité, contact et présentation d’origine dans le HTML initial', () => {
  const body = home.split('<body>')[1];
  assert.ok(body.includes('Saxophoniste professionnel et enseignant passionné'));
  assert.ok(body.includes('Guillaume Sax, saxophoniste professionnel à Montélimar'));
  assert.ok(body.includes('Professeur de Saxophone au Conservatoire Montélimar Agglomération'));
  assert.match(body, /<figure\b/);
  assert.match(body, /<figcaption\b/);
  assert.ok(body.includes('src="/images/guillaume-sax-cocktail.jpg"'));
  assert.ok(body.includes('width="3648" height="5472"'));
  assert.ok(body.includes('class="relative m-0 aspect-[3/4] overflow-hidden shadow-2xl group"'));
  assert.ok(body.includes('Une ambiance magique pour votre cocktail'));
  assert.ok(body.includes('mailto:contact@guillaumesax.fr'));
  assert.ok(body.includes('id="contact"'));
  assert.ok(body.includes('alt="Guillaume Sax'));
  assert.ok(!body.includes('filedn.eu'));
  assert.ok(!body.includes('wixsite.com'));
});

test('Sitemap limité aux pages indexables avec les images de la page et de la personne', () => {
  const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [
    'https://guillaumesax.fr/',
    'https://guillaumesax.fr/portfolio-en/',
  ]);
  const pageImages = new Set([...home.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(match => match[1]));
  const person = graph.find(entity => entity['@id'] === personId);
  const portrait = graph.find(entity => entity['@id'] === person.image['@id']);
  pageImages.add(new URL(portrait.contentUrl).pathname);
  const sitemapImages = [...sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(match => match[1]);
  assert.equal(sitemapImages.length, 3);
  assert.equal(new Set(sitemapImages).size, sitemapImages.length);
  for (const image of sitemapImages) {
    assert.ok(pageImages.has(new URL(image).pathname), image);
  }
});

test('Exploration et pages client conservent leur politique', () => {
  assert.equal(readFileSync(new URL('../dist/robots.txt', import.meta.url), 'utf8'), 'User-agent: *\nAllow: /\n\nSitemap: https://guillaumesax.fr/sitemap.xml\n');
  for (const route of ['technique', 'musiques', 'contrat-prestation']) {
    const html = readFileSync(new URL(`../dist/${route}/index.html`, import.meta.url), 'utf8');
    assert.match(html, /name="robots" content="noindex,/);
  }
});
