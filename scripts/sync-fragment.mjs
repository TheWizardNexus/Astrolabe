import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const sourcePath = path.join(root, 'index.html');
const fragmentPath = path.join(root, 'src', 'astrolabe.fragment.html');
const map = fs.readFileSync(sourcePath, 'utf8').replaceAll('\r\n', '\n');
const sectionStart = map.indexOf('<section id="astrolabe"');
const sectionTail = sectionStart >= 0 ? map.slice(sectionStart) : '';
const sectionEndMatch = sectionTail.match(/<\/footer>\s*<\/section>/);
const styleMatch = map.match(/<style>\s*#astrolabe \{[\s\S]*?<\/style>/);
const scriptMatch = map.match(/<script>\s*\(\(\) => \{\s*const root = document\.getElementById\('astrolabe'\);[\s\S]*?applyFilters\(\);\s*\}\)\(\);\s*<\/script>/);

if (sectionStart < 0 || !sectionEndMatch || !styleMatch || !scriptMatch) {
  throw new Error('Could not locate the Astrolabe fragment inside index.html.');
}

const section = sectionTail.slice(0, sectionEndMatch.index + sectionEndMatch[0].length);
const fragment = `${section}\n\n${styleMatch[0]}\n\n${scriptMatch[0]}\n`;

if (process.argv.includes('--check')) {
  const current = fs.readFileSync(fragmentPath, 'utf8').replaceAll('\r\n', '\n');
  if (current !== fragment) {
    console.error('src/astrolabe.fragment.html is out of sync with index.html.');
    process.exitCode = 1;
  } else {
    console.log('Astrolabe fragment is synchronized.');
  }
} else {
  fs.writeFileSync(fragmentPath, fragment);
  console.log('Updated src/astrolabe.fragment.html from index.html.');
}
