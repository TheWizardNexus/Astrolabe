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
