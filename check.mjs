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

  // Formularz wyceny – jedyna konwersja główna. 15.12.2026: ukryte pole tekstowe (pułapka na spam) było wypełniane
  // przez autouzupełnianie Chrome i zapytania przepadały bez komunikatu. Te testy mają złapać taki błąd przed publikacją.
  const forms = [...h.matchAll(/<form class="qf"[\s\S]*?<\/form>/g)].map((m) => m[0]);
  if (!forms.length && !/href="\/(kontakt\/#wycena|en\/#quote)"/.test(h)) errors.push(`${rel}: brak formularza i brak przycisku do formularza`);
  if (/firma_www/.test(h)) errors.push(`${rel}: wróciło pole-pułapka firma_www`);
  for (const f of forms) {
    if (!/action="https:\/\/api\.web3forms\.com\/submit" method="post"/.test(f)) errors.push(`${rel}: formularz bez action/method (nie zadziała bez JS)`);
    if (!/name="access_key" value="[0-9a-f-]{36}"/.test(f)) errors.push(`${rel}: formularz bez klucza Web3Forms`);
    if (!/name="email" type="email"[^>]*required/.test(f)) errors.push(`${rel}: pole e-mail bez type=email/required`);
    if (!/type="submit"/.test(f) || !/class="status/.test(f)) errors.push(`${rel}: formularz bez przycisku lub miejsca na komunikat`);
    if (!/data-tel="\+?\d+"/.test(f) || !/data-mail="[^"]+@[^"]+"/.test(f)) errors.push(`${rel}: formularz bez data-tel/data-mail (komunikaty awaryjne)`);
    // każde ukryte pole inne niż checkbox „botcheck” i pola type=hidden to ryzyko autouzupełniania
    for (const m of f.matchAll(/<(?:div|p|span)[^>]*class="[^"]*\bhp\b[^"]*"[\s\S]*?<\/(?:div|p|span)>/g)) if (/<(?:input(?![^>]*type="checkbox")|textarea|select)/.test(m[0])) errors.push(`${rel}: ukryte pole tekstowe w formularzu (pułapka) – autouzupełnianie może je wypełnić`);
    for (const m of f.matchAll(/<(?:input|textarea|select)\b[^>]*>/g)) if (!/type="(?:hidden|checkbox)"/.test(m[0]) && (/\shidden(?=[\s>=])/.test(m[0]) || /style="[^"]*(?:display:\s*none|visibility:\s*hidden|left:\s*-\d{3,})/.test(m[0]))) errors.push(`${rel}: pole formularza ukryte atrybutem lub stylem – autouzupełnianie może je wypełnić`);
    for (const m of f.matchAll(/<(?:div|p|span|label)\b[^>]*(?:\shidden(?=[\s>=])|style="[^"]*(?:display:\s*none|visibility:\s*hidden|left:\s*-\d{3,}))[^>]*>[\s\S]*?<\/(?:div|p|span|label)>/g)) if (/<(?:input(?![^>]*type="(?:checkbox|hidden)")|textarea|select)/.test(m[0])) errors.push(`${rel}: pole formularza w ukrytym elemencie – autouzupełnianie może je wypełnić`);
    for (const m of f.matchAll(/<input[^>]*class="[^"]*\bhp\b[^"]*"[^>]*>/g)) if (!/type="checkbox"/.test(m[0])) errors.push(`${rel}: ukryte pole tekstowe w formularzu (pułapka)`);
    // strona usługi przekazuje rodzaj nagrania – lista musi go zawierać i mieć go wybranego
    const dt = (f.match(/^<form[^>]*data-type="([^"]*)"/) || [])[1];
    if (dt && !f.includes(`<option value="${dt}" selected>`)) errors.push(`${rel}: „Rodzaj nagrania” nie ma wybranej opcji „${dt}”`);
  }
}

// Pliki lokalne, kotwice między stronami, przekierowania, mapa strony, budżet wagi (progi wagi tylko ostrzegają)
{
  const html = Object.fromEntries(files.map((f) => ['/' + path.relative(OUT, f).replace(/index\.html$/, ''), fs.readFileSync(f, 'utf8')]));
  const idsOf = (h) => [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  for (const [rel, h] of Object.entries(html)) {
    const refs = [...h.matchAll(/(?:src|data-mp4|poster)="(\/[^"]+)"/g)].map((m) => m[1]);
    for (const m of h.matchAll(/srcset="([^"]+)"/g)) refs.push(...m[1].split(',').map((x) => x.trim().split(' ')[0]).filter((u) => u.startsWith('/')));
    for (const m of h.matchAll(/<link rel="(?:preload|stylesheet|icon)" href="(\/[^"]+)"/g)) refs.push(m[1]);
    for (const r of new Set(refs)) if (!exists(r)) errors.push(`${rel}: brak pliku ${r}`);
    for (const m of h.matchAll(/<button class="video"[^>]*>/g)) if (!/data-(yt|vimeo|mp4)="(?!undefined)[^"]+"/.test(m[0])) errors.push(`${rel}: film bez identyfikatora`);
    if (/<img (?![^>]*width=)[^>]*>/.test(h)) errors.push(`${rel}: obraz bez width/height (skok układu)`);
    if (/>undefined<|="undefined"|\[object Object\]/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) errors.push(`${rel}: w HTML jest „undefined” albo [object Object]`);
    for (const m of h.matchAll(/href="(\/[^"#]*)#([^"]+)"/g)) { const t = html[m[1]]; if (t && !idsOf(t).includes(m[2])) errors.push(`${rel}: kotwica ${m[1]}#${m[2]} nie istnieje`); }
    const kb = Buffer.byteLength(h) / 1024;
    if (kb > 70) warns.push(`${rel}: HTML ${kb.toFixed(0)} KB (budżet 70 KB)`);
  }
  for (const line of fs.readFileSync(path.join(OUT, '_redirects'), 'utf8').split('\n')) {
    const r = line.trim().split(/\s+/);
    if (!r[0] || r[0].startsWith('#') || !r[1] || !r[1].startsWith('/')) continue;
    const [to, hash] = r[1].split('#');
    if (!html[to]) errors.push(`_redirects: cel ${r[1]} nie istnieje`);
    else if (hash && !idsOf(html[to]).includes(hash)) errors.push(`_redirects: kotwica ${r[1]} nie istnieje`);
  }
  for (const m of fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.blparda\.com([^<]+)<\/loc>/g)) if (!html[m[1]]) errors.push(`sitemap: ${m[1]} nie istnieje`);
  const sz = (f) => fs.statSync(path.join(OUT, f)).size / 1024;
  const crit = sz('assets/style.css') + sz('assets/main.js');
  if (crit > 50) warns.push(`style.css + main.js = ${crit.toFixed(0)} KB (budżet 50 KB)`);
}

// Decyzja właściciela 15.12.2026: na stronie nie ma wzmianek o VAT ani o cenach netto/brutto – tylko „wystawiam fakturę”
for (const f of files) { const t = fs.readFileSync(f, 'utf8'); const m = t.match(/\bVAT\b|\bnetto\b|\bbrutto\b|excluding tax|\bnet price/i); if (m) errors.push(`/${path.relative(OUT, f)}: wzmianka „${m[0]}” – o VAT, netto i brutto nie piszemy`); }

// Skrypt strony nie może zależeć od elementów, których nie ma w HTML (tak formularz przestałby działać całkowicie)
{
  const js = fs.readFileSync(path.join(OUT, 'assets/main.js'), 'utf8');
  const home = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8');
  if (/firma_www|\.hp input/.test(js)) errors.push('main.js: odwołanie do usuniętego pola-pułapki');
  for (const [needle, re] of [["'.menu-toggle'", /class="menu-toggle"/], ["getElementById('consent')", / id="consent"/], ["getElementById('nav')", / id="nav"/], ["'.status'", /class="status/], ["'form.qf'", /<form class="qf"/], ["'[type=submit]'", /type="submit"/], ["'data-tel'", / data-tel="/], ["getElementById('wycena')", / id="wycena"/]])
    if (js.includes(needle) && !re.test(home)) errors.push(`main.js używa ${needle}, a na stronie głównej tego nie ma`);
}

console.log(`Sprawdzono ${files.length} plików HTML.`);
warns.forEach((w) => console.log('UWAGA  ' + w));
errors.forEach((e) => console.log('BŁĄD   ' + e));
if (errors.length) process.exit(1);
console.log('OK – brak błędów.');
