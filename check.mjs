// Kontrola jakości: node check.mjs (po node build.mjs). Kończy się błędem, gdy coś jest nie tak.
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'public';
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html') && !/\/google[0-9a-f]+\.html$/.test(p)) files.push(p);
  }
})(OUT);

const errors = [], warns = [];
const titles = new Map(), descs = new Map();
const exists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  const p = path.join(OUT, clean);
  return fs.existsSync(clean.endsWith('/') ? path.join(p, 'index.html') : p);
};

for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  const rel = '/' + path.relative(OUT, f).replace(/index\.html$/, '');
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const t = title.replace(/&amp;/g, '&'), d = desc.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  const noindex = h.includes('noindex');
  if (!t) errors.push(`${rel}: brak <title>`);
  if (t.length > 65) warns.push(`${rel}: title ${t.length} znaków`);
  if (!noindex && (d.length < 110 || d.length > 160)) warns.push(`${rel}: description ${d.length} znaków`);
  if (!noindex) {
    if (titles.has(t)) errors.push(`${rel}: zduplikowany title z ${titles.get(t)}`); else titles.set(t, rel);
    if (descs.has(d)) errors.push(`${rel}: zduplikowany description`); else descs.set(d, rel);
  }
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${rel}: liczba H1 = ${h1}`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { errors.push(`${rel}: błędny JSON-LD`); }
  }
  for (const m of h.matchAll(/href="(\/[^"]*)"/g)) if (!exists(m[1])) errors.push(`${rel}: martwy link ${m[1]}`);
  for (const m of h.matchAll(/<img (?![^>]*alt=)[^>]*>/g)) errors.push(`${rel}: obraz bez alt`);
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) errors.push(`${rel}: zduplikowane id ${[...new Set(dup)].join(', ')}`);
  for (const m of h.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) errors.push(`${rel}: kotwica #${m[1]} nie istnieje`);
}

console.log(`Sprawdzono ${files.length} plików HTML.`);
warns.forEach((w) => console.log('UWAGA  ' + w));
errors.forEach((e) => console.log('BŁĄD   ' + e));
if (errors.length) process.exit(1);
console.log('OK – brak błędów.');
