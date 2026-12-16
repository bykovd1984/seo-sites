import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Guards against two irreversible SEO mistakes: losing a published URL and
// publishing two articles for the same search query. URLs: tests/seo-guard.json;
// primary keywords: each article's seo.json.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const guard = read('tests/seo-guard.json');
const catalog = read('content/catalog.json');
const articles = catalog.map(entry => ({ slug: entry.slug, seoPath: entry.seoPath, seo: read(entry.seoPath) }));
const urlOf = slug => `/poradniki/${slug}`;

// Same intent regardless of word order, letter case or Polish diacritics.
const intentKey = text => [...new Set(text.normalize('NFKD').replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/Ł/g, 'l')
  .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean))].sort().join(' ');

const duplicates = (items, keyOf) => {
  const seen = new Map(), found = [];
  for (const [id, value] of items) {
    const key = keyOf(value);
    if (seen.has(key)) found.push(`${seen.get(key)} / ${id}: "${value}"`);
    else seen.set(key, id);
  }
  return found;
};

test('published article URLs keep resolving and every new article URL is frozen', () => {
  const frozen = guard.frozenUrls;
  assert.equal(new Set(frozen).size, frozen.length, 'frozenUrls contains duplicates');
  const current = new Set(articles.map(a => urlOf(a.slug)));
  const lost = frozen.filter(url => !current.has(url));
  assert.deepEqual(lost, [], `Published URLs no longer resolve: ${lost.join(', ')}. Keep the slug, or add a 301 redirect before removing it from tests/seo-guard.json.`);
  const unfrozen = [...current].filter(url => !frozen.includes(url));
  assert.deepEqual(unfrozen, [], `Add the new article URLs to frozenUrls in tests/seo-guard.json: ${unfrozen.join(', ')}`);
});

test('every article has a primary keyword and no two articles target the same keyword', () => {
  const missing = articles.filter(a => !a.seo.primary_keyword?.keyword?.trim()).map(a => a.seoPath);
  assert.deepEqual(missing, [], `Set primary_keyword.keyword from saved research in: ${missing.join(', ')}`);
  const clashes = duplicates(articles.map(a => [a.slug, a.seo.primary_keyword.keyword]), intentKey);
  assert.deepEqual(clashes, [], `Articles compete for the same keyword: ${clashes.join('; ')}`);
});

test('article titles and meta descriptions are distinct', () => {
  const titleClashes = duplicates(articles.map(a => [a.slug, a.seo.title]), intentKey);
  assert.deepEqual(titleClashes, [], `Articles share a title: ${titleClashes.join('; ')}`);
  const descriptionClashes = duplicates(articles.map(a => [a.slug, a.seo.meta_description]), text => text.trim().toLowerCase());
  assert.deepEqual(descriptionClashes, [], `Articles share a meta description: ${descriptionClashes.join('; ')}`);
});
