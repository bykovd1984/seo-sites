import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Guards against two irreversible SEO mistakes: losing a published URL and
// publishing two guides for the same search query. Data: tests/seo-guard.json.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const guard = read('tests/seo-guard.json');
const articles = read('content/catalog.json').articles;
const slugs = articles.map(a => a.slug);
const urlOf = slug => `/guides/${slug}/`;

const FILLER = new Set(['a', 'an', 'and', 'the', 'to', 'on', 'in', 'at', 'for', 'of', 'my', 'your', 'how', 'what', 'does', 'do', 'is', 'with']);
// Same intent regardless of word order, plurals, accents or filler words.
const intentKey = text => [...new Set(text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/['’]/g, '').split(/[^a-z0-9]+/)
  .filter(word => word && !FILLER.has(word))
  .map(word => word.length > 3 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word))]
  .sort().join(' ');

const duplicates = (items, keyOf) => {
  const seen = new Map(), found = [];
  for (const [id, value] of items) {
    const key = keyOf(value);
    if (seen.has(key)) found.push(`${seen.get(key)} / ${id}: "${value}"`);
    else seen.set(key, id);
  }
  return found;
};

test('published guide URLs keep resolving and every new guide URL is frozen', () => {
  const frozen = guard.frozenUrls;
  assert.equal(new Set(frozen).size, frozen.length, 'frozenUrls contains duplicates');
  const current = new Set(slugs.map(urlOf));
  const lost = frozen.filter(url => !current.has(url));
  assert.deepEqual(lost, [], `Published URLs no longer resolve: ${lost.join(', ')}. Keep the slug, or add a 301 redirect before removing it from tests/seo-guard.json.`);
  const unfrozen = [...current].filter(url => !frozen.includes(url));
  assert.deepEqual(unfrozen, [], `Add the new guide URLs to frozenUrls in tests/seo-guard.json: ${unfrozen.join(', ')}`);
});

test('every guide records a researched primary query and no two guides target the same query', () => {
  const recorded = guard.primaryQueries;
  for (const [slug, entry] of Object.entries(recorded)) {
    assert.ok(slugs.includes(slug), `primaryQueries names an unknown guide: ${slug}`);
    assert.ok(entry.query?.trim() && entry.source?.trim(), `${slug} needs both a query and the research source it came from`);
  }
  const missing = slugs.filter(slug => !recorded[slug]);
  assert.deepEqual(missing, [], `Record a primary query and its research source in tests/seo-guard.json for: ${missing.join(', ')}`);
  const clashes = duplicates(Object.entries(recorded).map(([slug, entry]) => [slug, entry.query]), intentKey);
  assert.deepEqual(clashes, [], `Guides compete for the same query: ${clashes.join('; ')}`);
});

test('guide titles and descriptions are distinct', () => {
  const titleClashes = duplicates(articles.map(a => [a.slug, a.title]), intentKey);
  assert.deepEqual(titleClashes, [], `Guides share a title: ${titleClashes.join('; ')}`);
  const descriptionClashes = duplicates(articles.map(a => [a.slug, a.description]), text => text.trim().toLowerCase());
  assert.deepEqual(descriptionClashes, [], `Guides share a meta description: ${descriptionClashes.join('; ')}`);
});
