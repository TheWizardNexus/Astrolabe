import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import test from 'node:test';

const root = fileURLToPath(new URL('..', import.meta.url));
const htmlPages = ['index.html', 'map.html', 'twin-enterprise-landscape.html'];
const publicFragments = [...htmlPages, 'src/astrolabe.fragment.html'];

function read(relPath) {
  return readFileSync(join(root, relPath), 'utf8');
}

test('required public site files and assets exist', () => {
  for (const relPath of [
    ...publicFragments,
    'robots.txt',
    'sitemap.xml',
    '.nojekyll',
    'assets/astrolabe-home-hero.png',
    'assets/astrolabe-home-hero.webp',
    'assets/astrolabe-mark.svg',
    'assets/astrolabe-og.jpg',
    'assets/astrolabe-readme-header.png',
  ]) {
    assert.ok(existsSync(join(root, relPath)), `Missing required file: ${relPath}`);
  }
});

for (const file of publicFragments) {
  test(`${file} has zero buyer-facing GitHub, contact.html, local, or SKU clutter`, () => {
    const content = read(file);
    assert.doesNotMatch(content, /github\.com/i, `${file} must not contain github.com links or references`);
    assert.doesNotMatch(content, /github\.io/i, `${file} must not contain github.io links or references`);
    assert.doesNotMatch(content, /thewizardnexus\.com\/contact\.html/i, `${file} must not contain consulting contact.html links`);
    assert.doesNotMatch(content, /\bSKU\b/, `${file} must not contain raw SKU strings`);
    assert.doesNotMatch(content, /127\.0\.0\.1/, `${file} must not contain 127.0.0.1 URLs`);
    assert.doesNotMatch(content, /\.local\b/i, `${file} must not contain .local URLs`);
    assert.doesNotMatch(content, /&amp;amp;/, `${file} must not contain double-encoded &amp;amp; entities`);
  });
}

for (const page of ['index.html', 'map.html']) {
  test(`${page} preserves canonical, OpenGraph, JSON-LD, and product-first CTAs`, () => {
    const content = read(page);
    assert.match(content, /<link rel="canonical" href="https:\/\/astrolabe\.thewizardnexus\.com\//);
    assert.match(content, /property="og:url" content="https:\/\/astrolabe\.thewizardnexus\.com\//);
    assert.match(content, /application\/ld\+json/);
    assert.match(content, /href="https:\/\/roshi\.thewizardnexus\.com\/"/);
  });
}

const precrisisOnionUrls = [
  'https://wayfinder.precrisis.ai/',
  'https://psychedelic-concierge.precrisis.ai/',
  'https://pastoral-care.precrisis.ai/',
  'https://christian-therapy.precrisis.ai/',
  'https://biblical-therapy.precrisis.ai/',
  'https://military.precrisis.ai/',
  'https://veterans-va.precrisis.ai/',
  'https://schools.precrisis.ai/'
];

for (const file of ['index.html', 'map.html', 'src/astrolabe.fragment.html']) {
  test(`${file} maps the PreCrisis 4-Layer Onion architecture and all 7 verticals + Capstone`, () => {
    const content = read(file);
    assert.match(content, /precrisisOnion/);
    assert.match(content, /Powered by TWiN/);
    assert.match(content, /DBOPFS/);
    for (const url of precrisisOnionUrls) {
      assert.ok(content.includes(url), `${file} must link canonical live vertical URL ${url}`);
    }
  });
}

for (const page of ['index.html', 'map.html']) {
  test(`${page} graph references resolve cleanly with zero missing nodes`, () => {
    const html = read(page);
    const scriptMatch = html.match(/<script>\s*\(\(\) => \{\s*const root = document\.getElementById\('astrolabe'\);([\s\S]*?)const nodeById =/);
    assert.ok(scriptMatch, `${page} must contain the Astrolabe graph definition`);
    const graphBuilder = new Function(`
      const root = { dataset: {} };
      ${scriptMatch[1]}
      return { groups, nodes, projectLinks, relations };
    `);
    const { groups, nodes, projectLinks, relations } = graphBuilder();
    const nodeIds = new Set(nodes.map(n => n.id));
    assert.equal(nodeIds.size, nodes.length, `${page} must not contain duplicate node IDs`);
    for (const group of groups) {
      for (const id of group.ids) {
        assert.ok(nodeIds.has(id), `${page} group ${group.id} references missing node ${id}`);
      }
    }
    for (const rel of relations) {
      assert.ok(nodeIds.has(rel.from), `${page} relation from missing node ${rel.from}`);
      assert.ok(nodeIds.has(rel.to), `${page} relation to missing node ${rel.to}`);
    }
    for (const id of Object.keys(projectLinks)) {
      assert.ok(nodeIds.has(id), `${page} projectLinks references missing node ${id}`);
    }
  });
}
