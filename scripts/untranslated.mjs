import { existsSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { locales } from '../src/locales.mjs';

const docs = fileURLToPath(new URL('../src/content/docs/', import.meta.url));
const codes = Object.keys(locales).filter((code) => code !== 'root');
const strict = process.argv.includes('--strict');

const pages = readdirSync(docs, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name))
  .map((entry) => relative(docs, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  .filter((page) => !codes.includes(page.split('/')[0]))
  .map((page) => page.replace(/\.mdx?$/, ''))
  .sort();

const translated = (code, page) => ['.md', '.mdx'].some((ext) => existsSync(join(docs, code, page + ext)));

let missing = 0;
console.log(`${pages.length} pages in Persian`);
for (const code of codes) {
  const left = pages.filter((page) => !translated(code, page));
  missing += left.length;
  console.log(`\n${code}: ${pages.length - left.length} translated, ${left.length} not translated`);
  for (const page of left) console.log(`  ${page}`);
}

if (strict && missing > 0) {
  console.error(`\n${missing} pages are not translated`);
  process.exit(1);
}
