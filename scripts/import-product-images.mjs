/**
 * Adds Amazon product photos to src/data/product-images.ts from pasted text.
 *
 * Paste anything that pairs an ASIN with its Amazon image URL, one product per line, e.g.
 *   B079D9B82W  https://m.media-amazon.com/images/I/71abcDEF12L._AC_SL1500_.jpg
 * Run: node scripts/import-product-images.mjs images.txt   (add --dry to only check)
 *
 * Each URL is normalised to the 1500px version and checked before it is added;
 * ASINs that already have a photo are skipped. Placeholders on the site are
 * swapped for these photos automatically at render time.
 */
import fs from 'node:fs';

const [, , input, flag] = process.argv;
const FILE = 'src/data/product-images.ts';
const src = fs.readFileSync(FILE, 'utf8');
const text = fs.readFileSync(input, 'utf8');
const found = [];
for (const line of text.split(/\r?\n/)) {
  const asin = (line.match(/\b(B0[A-Z0-9]{8})\b/) || [])[1];
  // Also accepts the longer form Amazon sometimes serves: /images/W/<experiment>/images/I/<id>.
  const id = (line.match(/m\.media-amazon\.com\/images\/(?:W\/[^/\s]+\/images\/)?I\/([A-Za-z0-9+%\-]+)\./) || [])[1];
  if (asin && id) found.push({ asin, url: `https://m.media-amazon.com/images/I/${decodeURIComponent(id)}._AC_SL1500_.jpg`, note: line.replace(/https?:\S+/g, '').replace(asin, '').replace(/[|\t,;]+/g, ' ').trim().slice(0, 60) });
}
const add = [];
for (const p of found) {
  if (src.split(/\r?\n/).some((l) => l.trimStart().startsWith(`${p.asin}:`))) { console.log(`skip  ${p.asin} (already has a photo)`); continue; }
  const res = await fetch(p.url, { method: 'HEAD' });
  const ok = res.ok && /^image\//.test(res.headers.get('content-type') || '');
  console.log(`${ok ? 'ok   ' : 'FAIL '} ${p.asin} ${res.status} ${p.url}`);
  if (ok) add.push(p);
}
console.log(`${found.length} found, ${add.length} to add`);
if (flag === '--dry' || !add.length) process.exit(0);
const lines = add.map((p) => `  ${p.asin}: '${p.url}',${p.note ? ` // ${p.note.replace(/'/g, '')}` : ''}`).join('\n');
fs.writeFileSync(FILE, src.replace(/\n};\s*$/, `\n${lines}\n};\n`));
console.log(`added ${add.length} photos to ${FILE}`);
