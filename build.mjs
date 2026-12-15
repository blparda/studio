// Generator strony: node build.mjs  →  wynik w folderze public/
import fs from 'node:fs';
import path from 'node:path';
import { site } from './src/config.mjs';
import { serviceExtra, services as servicesBase, clients, homeFaq, works, versus, videos, serviceVideos, videoCats, homeVideos, homeBackstage, pickVideos, finishedFirst } from './src/content.mjs';
import { formHidden, page, esc, abs, img, telLink, mailHref, mailLink, heroContact, player, wave, faqHtml, faqSchema, crumbs, quoteSection, strip, videoGrid, nb } from './src/layout.mjs';

// Usługi wzbogacone o unikalne sekcje (content.mjs → serviceExtra)
const services = servicesBase.map((s) => {
  const x = serviceExtra[s.key] || {};
  const faq = [...s.faq, ...(x.faqMore || [])].map((f) => (x.faqPriceLink && /cen/i.test(f.q) ? { ...f, a: f.a + ' Więcej: <a href="/cennik/">od czego zależy cena nagrania</a>.' } : f));
  return { ...s, ...x, faq };
});
const OUT = 'public';
// Google wymaga pełnej daty z godziną i strefą (ISO 8601) w danych strukturalnych
const isoDate = (d) => (/T/.test(d) ? d : `${d}T08:00:00+01:00`);

// Czcionka Bricolage Grotesque leży w repozytorium (src/assets/fonts/) – bez Google Fonts, bez pobierania przy budowaniu.
fs.rmSync(OUT, { recursive: true, force: true });
const pages = [];
function emit(p, html, opts = {}) {
  const file = p.endsWith('/') ? path.join(OUT, p, 'index.html') : path.join(OUT, p);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!opts.skipSitemap) pages.push({ path: p, priority: opts.priority ?? 0.6, lastmod: opts.lastmod });
}

// ---------- Artykuły ----------
const posts = fs
  .readdirSync('src/blog')
  .filter((f) => f.endsWith('.html'))
  .map((f) => {
    const raw = fs.readFileSync(path.join('src/blog', f), 'utf8');
    const m = raw.match(/^\s*<!--([\s\S]*?)-->/);
    if (!m) throw new Error('Brak nagłówka JSON w ' + f);
    const meta = JSON.parse(m[1]);
    const html = raw.slice(m[0].length).trim();
    const words = strip(html).split(' ').length;
    return { slug: f.replace(/\.html$/, ''), ...meta, html, minutes: Math.max(3, Math.round(words / 200)) };
  })
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title, 'pl'));
const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));

const relatedList = (slugs) => {
  const items = slugs.map((s) => postBySlug[s]).filter(Boolean);
  if (!items.length) return '';
  return `<section><div class="wrap narrow"><h2>Przydatne poradniki</h2><ul class="post-list">${items
    .map((p) => `<li><h3><a href="/blog/${p.slug}/">${esc(p.title)}</a></h3><p>${esc(p.excerpt)}</p></li>`)
    .join('')}</ul></div></section>`;
};

const steps = `<ol class="steps">
  <li><h3>Wyślij tekst lub opisz projekt</h3><p>Przez formularz, e-mail albo telefon. Do wyceny tekst nie jest obowiązkowy.</p></li>
  <li><h3>Dostajesz wycenę</h3><p>Cena zależy od pola eksploatacji, długości tekstu i okresu licencji. Ceny netto + 23% VAT, wystawiam fakturę VAT.</p></li>
  <li><h3>Nagrywam</h3><p>Samodzielnie albo z Tobą na łączu – przez Source-Connect, Cleanfeed lub SessionLinkPRO.</p></li>
  <li><h3>Odbierasz gotowe pliki</h3><p>Zwykle tego samego lub następnego dnia, w formacie, którego potrzebujesz.</p></li>
</ol>`;

const versusRows = (rows) => `<table class="versus">
  <thead><tr><th scope="col">Co się liczy</th><th scope="col">Lektor AI</th><th scope="col">Nagranie u mnie</th></tr></thead>
  <tbody>${rows.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-label="Lektor AI">${b}</td><td data-label="Nagranie u mnie">${c}</td></tr>`).join('')}</tbody>
</table>`;
const versusTable = `<table class="versus">
  <thead><tr><th scope="col">Co się liczy</th><th scope="col">Lektor AI</th><th scope="col">Nagranie u mnie</th></tr></thead>
  <tbody>${versus.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-label="Lektor AI">${b}</td><td data-label="Nagranie u mnie">${c}</td></tr>`).join('')}</tbody>
</table>`;

const studioBlock = `<ul class="ticks">
  <li>Mikrofon Sennheiser MKH 416 – ulubiony model m.in. Joe Cipriano (NBC, ABC) i Bena Patricka Johnsona (CBS, FOX)</li>
  <li>Przedwzmacniacz Double Triode Limiter od IGS Audio</li>
  <li>Sesje zdalne na żywo: Source-Connect, Cleanfeed, SessionLinkPRO</li>
  <li>Postprodukcja, mastering i kompresja pod emisję</li>
  <li>Licencjonowana biblioteka muzyki i efektów</li>
</ul>`;

// ---------- Strona główna ----------
{
  const body = `
<section class="hero">
  <div class="wrap">
    <div>
      <h1>${nb('Nagrania lektorskie z prawdziwym, niskim głosem')}</h1>
      <p class="lead">${nb('Jestem Błażej Łukasz Parda, lektor radiowy i telewizyjny od ponad 15 lat. Nagrywam dla firm i agencji: reklamy, zapowiedzi na infolinię, e-learning, narracje i zwiastuny – po polsku i angielsku. Zwykle oddaję nagranie tego samego lub następnego dnia, pilne – nawet w ok. 4 godziny w dni robocze.')}</p>
      <div class="actions"><a class="btn btn-primary" href="#wycena">Wyceń nagranie</a>${mailLink('hero', 'strona główna')}<a class="btn btn-ghost only-m" href="#probki">Posłuchaj dema</a></div>
      ${heroContact('hero')}
      <p class="hero-proof">Mój głos słychać m.in. w <strong>zwiastunie „Spider-Man: Bez drogi do domu”</strong>, reklamach <strong>Klarny, BIC i BNP Paribas</strong> oraz na antenie <strong>RMF FM i Polskiego Radia</strong>.</p>
    </div>
    ${player(site.albums.portfolio, 'Posłuchaj dema', 'reklamy, narracje, zwiastuny', 'probki')}
  </div>
  <div class="wrap wave-wrap">${wave()}</div>
</section>

<section id="reklamy-wideo"><div class="wrap">
  <h2>Reklamy z moim głosem</h2>
  <p class="lead">Spoty i filmy emitowane w telewizji i internecie. Kliknij miniaturę, żeby obejrzeć.</p>
  ${videoGrid(pickVideos(homeVideos))}
  <p style="margin-top:1.5rem"><a href="/portfolio/">Zobacz portfolio</a></p>
</div></section>

<div class="clients"><div class="wrap">
  <p>Mój głos słychać w realizacjach dla:</p>
  <ul>${clients.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</div></div>

<section id="uslugi" class="alt"><div class="wrap">
  <h2>Co nagrywam</h2>
  <p class="lead">Wybierz rodzaj nagrania, żeby posłuchać próbek i zobaczyć, jak pracuję.</p>
  <ul class="services">${services
    .filter((s) => s.inHomeList !== false)
    .map((s) => `<li><h3><a href="/${s.slug}/">${esc(s.listTitle)}</a></h3><p>${esc(s.listText)}</p><a class="more" href="/${s.slug}/" aria-label="${esc(s.listTitle)}: próbki i szczegóły">Próbki i szczegóły</a></li>`)
    .join('')}</ul>
</div></section>

<section id="ai"><div class="wrap">
  <h2>Lektor AI czy człowiek?</h2>
  <p class="lead">Syntezator przeczyta tekst. Ja go zinterpretuję – tak, żeby słuchacz uwierzył marce i zapamiętał, co ma zrobić.</p>
  ${versusTable}
  <p style="margin-top:1.5rem"><a href="/blog/lektor-ai-czy-prawdziwy-lektor/">Kiedy AI wystarczy, a kiedy warto zapłacić za człowieka</a></p>
</div></section>

<section class="alt"><div class="wrap">
  <h2>Jak wygląda współpraca</h2>
  ${steps}
</div></section>

<section><div class="wrap split">
  <div>
    <h2>Studio, które brzmi jak w radiu</h2>
    <p>Nagrywam we własnym, profesjonalnym studiu. Dzięki sesjom zdalnym pracuję z agencjami, studiami i firmami z całej Polski i zagranicy – bez dojazdów i bez czekania na termin w wynajętym studiu.</p>
    ${studioBlock}
    <p><a href="/o-mnie/">Więcej o mnie i o studiu</a></p>
  </div>
  <div>
    <h2>Wybrane realizacje</h2>
    <div class="works" style="grid-template-columns:1fr">${works.map((w) => `<div><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p></div>`).join('')}</div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <h2>Za kulisami: tak powstaje nagranie</h2>
  <p class="lead">Zajrzyj do mojego studia podczas nagrań reklam – od fintechu po perfumy.</p>
  ${videoGrid(pickVideos(homeBackstage))}
  <p style="margin-top:1.5rem"><a href="/portfolio/#kulisy">Więcej filmów zza kulis</a></p>
</div></section>

<section><div class="wrap narrow">
  <h2>Najczęstsze pytania</h2>
  ${faqHtml(homeFaq)}
</div></section>

${quoteSection('', '', { topic: 'strona główna' })}
`;
  emit('/', page({ path: '/', mailTopic: 'strona główna', title: 'Nagrania lektorskie – Błażej Łukasz Parda, niski męski głos', description: 'Lektor radiowy i TV z niskim, ciepłym męskim głosem. Ponad 15 lat doświadczenia: reklamy, infolinie, e-learning, filmy. Pilne nawet w ok. 4 h (dni robocze).', body, alt: { pl: '/', en: '/en/' }, schema: [faqSchema(homeFaq), { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, alternateName: ['blparda', 'Błażej Parda lektor'], inLanguage: ['pl-PL', 'en'] }] }), { priority: 1.0 });
}

// ---------- Podstrony usług ----------
for (const s of services) {
  const p = `/${s.slug}/`;
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: s.nav, path: p }]);
  const others = services.filter((o) => o.slug !== s.slug && o.inHomeList !== false);
  const body = `
<section class="page-hero"><div class="wrap split" style="align-items:center">
  <div>
    ${c.html}
    <h1>${nb(esc(s.h1))}</h1>
    <p class="lead">${nb(esc(s.lead))}</p>
    <div class="actions"><a class="btn btn-primary" href="#wycena">${esc(s.cta || 'Wyceń nagranie')}</a><a class="btn btn-ghost only-m" href="#probki">Posłuchaj próbek</a>${mailLink('service_hero', s.mailTopic)}</div>
    ${heroContact('service_hero')}
    <p class="hero-proof">${esc(s.proof)}${s.key === 'infolinia' ? ' <a style="color:#ffd39a" href="/blog/zapowiedzi-na-infolinie-przyklady/">Zobacz gotowe wzory zapowiedzi</a>' : ''}</p>
  </div>
  ${player(site.albums[s.album], s.playerTitle || 'Posłuchaj próbek', s.key === 'infolinia' ? 'centrala PL i EN' : s.album === 'narracja' ? 'narracja PL i EN' : 'reklamy, narracje, zwiastuny', 'probki')}
</div></section>

${(() => {
  const vids = finishedFirst(pickVideos(serviceVideos[s.key] || []));
  return vids.length ? `<section class="alt"><div class="wrap">
  <h2>Zobacz i posłuchaj: realizacje z moim głosem</h2>
  ${videoGrid(vids)}
  <p style="margin-top:1.5rem"><a href="/portfolio/">Całe portfolio wideo</a></p>
</div></section>` : '';
})()}

<section><div class="wrap split">
  <div class="prose">
    ${s.intro}
    <h2>${esc(s.extraTitle)}</h2>
    ${s.extra}
  </div>
  <div>
    <h2>${esc(s.bulletsTitle || 'Nagrywam m.in.')}</h2>
    <ul class="ticks">${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    <p class="muted">${esc(s.termNote || 'Termin: zwykle tego samego lub następnego dnia, pilne – nawet w ok. 4 godziny w dni robocze.')}</p>
    <p class="muted">Studio: mikrofon Sennheiser MKH 416, przedwzmacniacz IGS Audio Double Triode Limiter, sesje zdalne na żywo.</p>
  </div>
</div></section>

${s.more ? `<section class="alt"><div class="wrap split">${s.more}</div></section>` : ''}

<section${s.more ? '' : ' class="alt"'}><div class="wrap">
  <h2>Jak wygląda współpraca</h2>
  ${steps}
</div></section>

<section${s.more ? ' class="alt"' : ''}><div class="wrap">
  <h2>${esc(s.versusTitle || 'Lektor AI czy człowiek?')}</h2>
  <p class="lead">${esc(s.versusLead || 'Syntezator przeczyta tekst. Ja go zinterpretuję – tak, żeby słuchacz uwierzył marce.')}</p>
  ${versusRows([...(s.versus || []), versus[0], versus[1], versus[4]])}
  <p style="margin-top:1.5rem"><a href="/blog/lektor-ai-czy-prawdziwy-lektor/">Kiedy AI wystarczy, a kiedy warto postawić na człowieka</a></p>
</div></section>

<section class="alt"><div class="wrap narrow">
  <h2>Pytania i odpowiedzi</h2>
  ${faqHtml(s.faq)}
</div></section>

${relatedList(s.related)}

<section class="alt"><div class="wrap">
  <h2>Inne nagrania</h2>
  <ul class="services">${others.map((o) => `<li><h3><a href="/${o.slug}/">${esc(o.listTitle)}</a></h3><p>${esc(o.listText)}</p><a class="more" href="/${o.slug}/" aria-label="${esc(o.listTitle)}: szczegóły">Szczegóły</a></li>`).join('')}</ul>
</div></section>

${quoteSection(s.formType, s.quoteHeading, { placeholder: s.msgPlaceholder, topic: s.mailTopic, term: s.termNote })}
`;
  const serviceSchema = { '@type': 'Service', name: s.h1, serviceType: s.nav, description: s.description, provider: { '@id': abs('/#studio') }, areaServed: [{ '@type': 'Country', name: 'Polska' }, 'Worldwide'], url: abs(p) };
  emit(p, page({ path: p, title: s.title, description: s.description, mailTopic: s.mailTopic, body, schema: [c.schema, serviceSchema, faqSchema(s.faq)] }), { priority: 0.9 });
}

// ---------- Portfolio ----------
{
  const p = '/portfolio/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Portfolio', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Portfolio lektora: reklamy, filmy i zwiastuny</h1>
  <p class="lead">Wybrane realizacje z moim głosem – tylko niewielka część wszystkich nagrań: reklamy telewizyjne i internetowe, zwiastuny kinowe, dubbing, filmy firmowe i kulisy nagrań w studiu. Do tego próbki audio: spoty, narracje i zapowiedzi na infolinię.</p>
  <div class="actions"><a class="btn btn-primary" href="#wycena">Wyceń nagranie</a>${mailLink('portfolio_hero', 'portfolio')}</div>
  ${heroContact('portfolio_hero')}
</div></section>
<nav class="wrap cat-nav" aria-label="Kategorie portfolio"><ul>${videoCats.map((c) => `<li><a href="#${c.key}">${esc(c.title)}</a></li>`).join('')}<li><a href="#audio">Próbki audio</a></li></ul></nav>
${videoCats
  .map((c, i) => `<section id="${c.key}"${i % 2 ? ' class="alt"' : ''}><div class="wrap">
  <h2>${esc(c.title)}</h2>
  <p class="lead">${esc(c.lead)}</p>
  ${videoGrid(videos.filter((v) => v.cat === c.key))}
</div></section>`)
  .join('\n')}
<section id="audio" class="alt"><div class="wrap">
  <h2>Próbki audio</h2>
  <div class="audio-grid">
    ${player(site.albums.portfolio, 'Reklamy i zwiastuny', 'demo', '', 'pl', 'h3')}
    ${player(site.albums.narracja, 'Narracja PL i EN', 'film, e-learning', '', 'pl', 'h3')}
    ${player(site.albums.infolinia, 'Infolinie PL i EN', 'IVR', '', 'pl', 'h3')}
  </div>
</div></section>
${quoteSection('', '', { topic: 'portfolio' })}
`;
  emit(p, page({ path: p, mailTopic: 'portfolio', title: 'Portfolio lektora – reklamy i filmy | Błażej Łukasz Parda', description: 'Wybrane reklamy i filmy z głosem lektora Błażeja Łukasza Pardy: Klarna, BIC, Spider-Man, DC Liga Super-Pets, Wise, BNP Paribas, Cartoon Network i inne.', body, schema: [c.schema] }), { priority: 0.8 });
}

// ---------- Cennik ----------
{
  const p = '/cennik/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Cena i wycena', path: p }]);
  const faq = [
    { q: 'Dlaczego nie ma stałego cennika?', a: 'Ten sam 30-sekundowy tekst może być reklamą w lokalnym radiu przez miesiąc albo spotem w ogólnopolskiej telewizji przez rok. Cena licencji w obu przypadkach jest inna, dlatego wyceniam każde zlecenie indywidualnie.' },
    { q: 'Czy ceny są netto?', a: 'Tak. Do podanych kwot doliczam 23% VAT i wystawiam fakturę VAT. Jeśli zamawiasz jako osoba prywatna, w wycenie podam od razu kwotę brutto.' },
    { q: 'Ile czeka się na wycenę?', a: 'Gdy od razu podasz rodzaj nagrania, długość tekstu oraz miejsce i czas emisji, mogę podać kwotę bez dopytywania. W dni robocze pracuję w godzinach 10:00–21:00. Pilna sprawa? Zadzwoń: <a href="tel:' + site.phoneHref + '" data-loc="pricing_faq">' + site.phoneShort + '</a>.' },
    { q: 'Czy płacę za poprawki?', a: 'Zasady poprawek ustalamy przy wycenie, zanim zaczniemy nagranie – wiesz z góry, za co płacisz.' },
    { q: 'Czy masz stawkę za minutę albo za stronę?', a: 'Przy dłuższych tekstach – szkoleniach, filmach, audiobookach – liczę według stron (strona A4 to 1800 znaków ze spacjami). Przy reklamach liczy się długość spotu w sekundach, a najbardziej to, gdzie i jak długo będzie emitowany. Dlatego nie podaję jednej stawki za minutę – podaję kwotę za konkretne nagranie. Zobacz też: <a href="/lektor-audiobook/">lektor do audiobooka</a>.' },
  ];
  const body = `
<section class="page-hero"><div class="wrap split" style="align-items:center">
  <div>
    ${c.html}
    <h1>${nb('Ile kosztuje lektor? Jak wyceniam nagrania lektorskie')}</h1>
    <p class="lead">${nb('Nie mam cennika w tabelce: ten sam 30-sekundowy tekst może być reklamą w lokalnym radiu przez miesiąc albo spotem w ogólnopolskiej telewizji przez rok. Dlatego każde nagranie wyceniam indywidualnie i podaję konkretną kwotę netto. Wystarczą trzy informacje: co nagrywamy i jak długi jest tekst, gdzie nagranie będzie emitowane i jak długo. Tekstu nie musisz wysyłać.')}</p>
    <div class="actions"><a class="btn btn-primary" href="#wycena">Wyceń nagranie</a><a class="btn btn-ghost only-m" href="#probki">Posłuchaj próbek</a>${mailLink('pricing_hero', 'cennik')}</div>
    ${heroContact('pricing_hero')}
    <p class="hero-proof">Lektor radiowy i telewizyjny od ponad 15 lat. Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas. Ceny netto + 23% VAT, faktura VAT.</p>
  </div>
  ${player(site.albums.portfolio, 'Posłuchaj dema', 'reklamy, narracje, zwiastuny', 'probki')}
</div></section>

<section><div class="wrap split">
  <div class="prose">
    <h2>Cztery rzeczy, które decydują o cenie</h2>
    <h3>1. Pole eksploatacji</h3>
    <p>Gdzie nagranie zostanie użyte: internet i social media, strona www, radio, telewizja, sklep lub punkt sprzedaży, środki transportu, centrala telefoniczna, szkolenie wewnętrzne. Reklama emitowana w mediach ogólnopolskich kosztuje więcej niż nagranie do szkolenia dla pracowników.</p>
    <h3>2. Długość tekstu</h3>
    <p>Przy dłuższych materiałach liczę według stron. Jedna strona A4 to 1800 znaków ze spacjami. Przy spotach decyduje raczej długość reklamy w sekundach.</p>
    <h3>3. Okres licencji</h3>
    <p>Jak długo nagranie będzie emitowane: kampania miesięczna, roczna czy dłuższa (np. infolinia lub kurs e-learningowy).</p>
    <h3>4. Język</h3>
    <p>Sam nagrywam po polsku i angielsku. Przy innych językach pracuję z lektorami zagranicznymi i cena zależy od wybranego głosu.</p>
    <div class="callout"><p><strong>Wszystkie ceny podaję netto</strong> – doliczam 23% VAT i wystawiam fakturę VAT. Jeśli zamawiasz jako osoba prywatna, w wycenie podam od razu kwotę brutto. Wysłanie tekstu do wyceny nie jest obowiązkowe.</p></div>
  </div>
  <div>
    <h2>Co napisać, żeby dostać wycenę od razu</h2>
    <ul class="ticks">
      <li>Rodzaj nagrania: reklama, infolinia, e-learning, film, zwiastun, audiobook</li>
      <li>Gdzie będzie emitowane i jak długo</li>
      <li>Długość: liczba sekund albo przybliżona liczba znaków lub stron</li>
      <li>Język i ewentualnie drugi lektor</li>
      <li>Czy potrzebujesz muzyki, efektów lub synchronizacji z obrazem</li>
      <li>Termin, na który potrzebujesz plików</li>
    </ul>
    <h2>Dodatkowo mogę przygotować</h2>
    <ul class="ticks">
      <li>Muzykę i efekty z licencjonowanej biblioteki</li>
      <li>Mastering i kompresję pod emisję</li>
      <li>Synchronizację z obrazem lub z obcojęzycznym lektorem</li>
      <li>Tekst reklamy (copywriting)</li>
      <li>Realizację ekspresową – nawet w ok. 4 godziny w dni robocze</li>
    </ul>
  </div>
</div></section>

<section class="alt"><div class="wrap narrow">
  <h2>Pytania o cenę</h2>
  ${faqHtml(faq)}
  <p style="margin-top:1.5rem">Więcej o polach eksploatacji i licencji przeczytasz w poradniku <a href="/blog/ile-kosztuje-lektor/">co składa się na cenę nagrania</a>.</p>
</div></section>

${quoteSection('', '', { topic: 'cennik' })}
`;
  emit(p, page({ path: p, mailTopic: 'cennik', title: 'Lektor – cena. Ile kosztuje nagranie lektorskie?', description: 'Ile kosztuje lektor? Sprawdź, od czego zależy cena nagrania lektorskiego: pole eksploatacji, długość tekstu i okres licencji. Wycena indywidualna.', body, schema: [c.schema, faqSchema(faq)] }), { priority: 0.8 });
}

// ---------- O mnie ----------
{
  const p = '/o-mnie/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'O mnie', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>${nb('Błażej Łukasz Parda – lektor radiowy i telewizyjny')}</h1>
  <p class="lead">Cześć, jestem Błażej. Od ponad 15 lat użyczam głosu reklamom, filmom, infoliniom i zwiastunom. Przeczytałem tysiące tekstów i wciąż lubię moment, w którym zwykły tekst zaczyna brzmieć jak marka.</p>
</div></section>

<section><div class="wrap split">
  <div class="prose">
    <p>Mam niski, ciepły głos, który dobrze sprawdza się tam, gdzie liczy się zaufanie: w reklamach banków, fintechów i marek spożywczych, w zwiastunach kinowych, w e-learningu i na infoliniach. Pracowałem dla stacji radiowych i telewizyjnych, m.in. RMF FM, Radia Eska, Polskiego Radia i TV4.</p>
    <p>Poza samym głosem produkuję też reklamy radiowe – od pomysłu i tekstu, przez muzykę i efekty, po postprodukcję, mastering i kompresję pod emisję. Współpracuję z <a href="/bank-glosow/">bankiem głosów</a>, więc jeśli potrzebujesz innego lektora albo innego języka, pomogę go dobrać.</p>
    <h2>Realizacje, z których jestem dumny</h2>
    <ul>${works.map((w) => `<li><strong>${esc(w.t)}.</strong> ${esc(w.d)}</li>`).join('')}</ul>
    <p>W 2013 roku wygrałem 100 000 zł w konkursie Banku Millennium – tym filmem:</p>
    ${videoGrid([{ yt: '3a95aYH1uWU', brand: 'Bank Millennium', title: 'Film, który wygrał konkurs i 100 000 zł' }])}
    <h2>Studio</h2>
    ${studioBlock}
    <p>Nagrywam zdalnie dla klientów, agencji i studiów z całego świata. Podłączasz się do sesji przez Source-Connect, Cleanfeed albo SessionLinkPRO i słyszysz nagranie na żywo.</p>
  </div>
  <div>
    <img class="portrait" src="${site.portraitSizes[750]}" srcset="${Object.entries(site.portraitSizes).map(([w, u]) => `${u} ${w}w`).join(', ')}" sizes="(max-width: 860px) calc(100vw - 2.5rem), (max-width: 1220px) calc(50vw - 3rem), 34rem" width="750" height="937" alt="Błażej Łukasz Parda – lektor radiowy i telewizyjny" fetchpriority="high">
    <div style="margin-top:2rem">${player(site.albums.portfolio, 'Posłuchaj mnie', 'demo')}</div>
  </div>
</div></section>

<div class="clients"><div class="wrap">
  <p>Mój głos słychać w realizacjach dla:</p>
  <ul>${clients.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</div></div>

${quoteSection('', 'Porozmawiajmy o Twoim nagraniu', { topic: 'o mnie' })}
`;
  emit(p, page({ path: p, mailTopic: 'o mnie', title: 'Błażej Łukasz Parda – lektor radiowy i telewizyjny', description: 'Błażej Łukasz Parda – lektor radiowy i telewizyjny z ponad 15-letnim stażem. Studio z mikrofonem Sennheiser MKH 416, nagrania dla marek z całego świata.', body, schema: [c.schema, { '@type': 'ProfilePage', dateModified: isoDate(site.updated), mainEntity: { '@id': abs('/#person') } }] }), { priority: 0.7 });
}

// ---------- Kontakt ----------
{
  const p = '/kontakt/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Kontakt', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Zamów nagranie lektorskie – kontakt i wycena</h1>
  <p class="lead">Zadzwoń, napisz albo wypełnij formularz. W dni robocze pracuję w godzinach 10:00–21:00.</p>
  <div class="actions"><a class="btn btn-primary" href="${esc(mailHref('kontakt'))}" data-loc="contact_hero">Napisz: ${site.email}</a>${telLink('contact_hero', `Zadzwoń: ${site.phone}`)}</div>
</div></section>
${quoteSection('', 'Formularz wyceny', { contact: false, topic: 'kontakt' })}
`;
  emit(p, page({ path: p, mailTopic: 'kontakt', title: 'Kontakt i wycena nagrania lektorskiego – Błażej Łukasz Parda', description: `Zamów nagranie lektorskie lub zapytaj o wycenę: ${site.email}, tel. ${site.phone}. Pracuję w dni robocze 10–21. Pilne nawet w ok. 4 h.`, body, schema: [c.schema, { '@type': 'ContactPage', url: abs(p) }] }), { priority: 0.7 });
}

// ---------- Blog ----------
{
  const p = '/blog/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Poradnik', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Poradnik: jak zamówić dobre nagranie lektorskie</h1>
  <p class="lead">Praktyczne wskazówki z ponad 15 lat pracy lektora: jak napisać tekst do spotu, co nagrać na infolinię, ile kosztuje lektor i kiedy wystarczy AI.</p>
</div></section>
<section><div class="wrap narrow">
  <ul class="post-list">${posts.map((x) => `<li><h2><a href="/blog/${x.slug}/">${esc(x.title)}</a></h2><p>${esc(x.excerpt)}</p></li>`).join('')}</ul>
</div></section>
${quoteSection('', '', { topic: 'poradnik' })}
`;
  emit(p, page({ path: p, mailTopic: 'poradnik', title: 'Poradnik lektorski – teksty, ceny, infolinie – B. Ł. Parda', description: 'Poradniki o nagraniach lektorskich: ile kosztuje lektor, jak napisać spot radiowy, wzory zapowiedzi na infolinię, formaty plików i lektor AI czy człowiek.', body, schema: [c.schema, { '@type': 'ItemList', name: 'Poradnik lektorski', itemListElement: posts.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/blog/${x.slug}/`), name: x.title })) }] }), { priority: 0.6 });

  for (const x of posts) {
    const pp = `/blog/${x.slug}/`;
    const cc = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Poradnik', path: '/blog/' }, { name: x.title, path: pp }]);
    const i0 = posts.indexOf(x);
    const others = [1, 2, 3].map((k) => posts[(i0 + k) % posts.length]);
    const date = new Date(x.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
    const body = `
<section class="page-hero"><div class="wrap narrow">
  ${cc.html}
  <h1>${nb(esc(x.title))}</h1>
  <p class="meta">Błażej Łukasz Parda, lektor · <time datetime="${x.date}">${date}</time> · ${x.minutes} min czytania</p>
</div></section>
<section><div class="wrap narrow">
  <article class="prose">
    ${x.html}
    ${x.faq && x.faq.length ? `<h2>Najczęstsze pytania</h2>${faqHtml(x.faq)}` : ''}
    <div class="author"><img src="${site.avatar}" alt="Błażej Łukasz Parda, lektor" width="64" height="64" loading="lazy"><p><strong>Błażej Łukasz Parda</strong> – lektor radiowy i telewizyjny od ponad 15 lat. Nagrywa reklamy, zapowiedzi na infolinię, e-learning i zwiastuny. <a href="/o-mnie/">Więcej o Błażeju</a></p></div>
  </article>
</div></section>
<section class="alt"><div class="wrap narrow">
  <h2>Czytaj dalej</h2>
  <ul class="post-list">${others.map((o) => `<li><h3><a href="/blog/${o.slug}/">${esc(o.title)}</a></h3><p>${esc(o.excerpt)}</p></li>`).join('')}</ul>
</div></section>
${quoteSection('', '', { topic: 'poradnik' })}
`;
    const article = { '@type': 'BlogPosting', headline: x.title, description: x.description, datePublished: isoDate(x.date), dateModified: isoDate(x.updated || x.date), inLanguage: 'pl-PL', author: { '@id': abs('/#person') }, publisher: { '@id': abs('/#studio') }, image: img(site.ogImage), mainEntityOfPage: abs(pp), keywords: x.keyword };
    const schema = [cc.schema, article];
    if (x.faq && x.faq.length) schema.push(faqSchema(x.faq));
    emit(pp, page({ path: pp, mailTopic: 'poradnik', title: x.seoTitle || x.title, description: x.description, body, schema, ogType: 'article' }), { priority: 0.6, lastmod: x.updated || x.date });
  }
}

// ---------- English ----------
{
  const p = '/en/';
  const faq = [
    { q: 'How fast can you deliver?', a: 'Most standard jobs are delivered the same day or the next day. Rush jobs can be ready in about 4 hours on working days (10:00–21:00 Polish time, CET/CEST).' },
    { q: 'Do I need a final script to get a quote?', a: 'No. Just tell me what we’re recording, roughly how long the script is and where it will be used.' },
    { q: 'Can I direct the session remotely?', a: 'Yes. I work with Source-Connect, Cleanfeed and SessionLinkPRO, so you hear the session live in studio quality and can give direction in real time.' },
    { q: 'How do you price a job?', a: 'It depends on usage (online, social media, radio, TV, in-store, IVR, internal training), script length and licence period – and, for other languages, on the voice. Send me the details and I’ll reply with a quote. Prices are quoted net (excluding VAT).' },
    { q: 'Can you sync Polish narration to an existing English or German video?', a: 'Yes. I can localise your video and sync the Polish voice to the picture or to the original voice-over.' },
    { q: 'Can you provide voices in other languages?', a: 'I record in Polish and English myself. For other languages – from German to Finnish – I work with a network of native voice actors and cast the right voice for your brief.' },
    { q: 'Can you produce a complete radio ad?', a: 'Yes. I can help with the script, add music and sound effects from a licensed library, and deliver a mixed and mastered spot ready for broadcast.' },
    { q: 'What file formats do you deliver?', a: 'Broadcast-ready WAV or MP3 for TV, radio and online, and telephony formats such as u-Law or A-Law WAV, 8 kHz mono for IVR systems – or whatever your project needs.' },
  ];
  // Te same filmy i ta sama kolejność co „Reklamy z moim głosem” na stronie głównej (wymóg właściciela)
  const enVideos = pickVideos(homeVideos);
  const noEn = enVideos.filter((v) => !v.titleEn).map((v) => v.yt || v.vimeo || v.id);
  if (noEn.length) console.warn('EN: brak titleEn dla filmów: ' + noEn.join(', '));
  const opts = ['Commercial (radio / TV / online)', 'Complete radio ad (script, music, mix)', 'Trailer / promo', 'E-learning / corporate film', 'IVR / on-hold messages', 'Dubbing / localisation', 'English voice-over', 'Other'];
  const form = `<form class="qf" data-endpoint="${esc(site.formEndpoint)}" data-mail="${site.email}" data-tel="${site.phoneHref}" data-tel-label="${site.phone}" ${site.formEndpoint ? `action="${esc(site.formEndpoint)}" method="post"` : ''}>
  <div><label for="e-name">Name</label><input id="e-name" name="imie" autocomplete="name" required></div>
  <div><label for="e-mail">Email</label><input id="e-mail" name="email" type="email" autocomplete="email" required></div>
  <div><label for="e-tel">Phone <span>(optional)</span></label><input id="e-tel" name="telefon" type="tel" autocomplete="tel"></div>
  <div><label for="e-type">Type of recording</label><select id="e-type" name="rodzaj">${opts.map((o) => `<option>${o}</option>`).join('')}</select></div>
  <div class="full"><label for="e-when">Deadline <span>(optional)</span></label><input id="e-when" name="termin" placeholder="e.g. tomorrow, 12:00 CET"></div>
  <div class="full"><label for="e-use">Usage <span>(e.g. online ads in Poland, 12 months)</span></label><input id="e-use" name="pole_eksploatacji"></div>
  <div class="full"><label for="e-msg">Script or project description <span>(a short brief is enough)</span></label><textarea id="e-msg" name="wiadomosc" required></textarea></div>
  ${formHidden('en')}
  <p class="consent full">Błażej Łukasz Parda (${site.email}) is the data controller. I use the details you enter only to reply to your enquiry and prepare a quote (Art. 6(1)(b) GDPR). See the <a href="/en/privacy/">privacy policy</a>.</p>
  <p class="status full" role="status" aria-live="polite" tabindex="-1"></p>
  <div class="full"><button class="btn btn-primary" type="submit">Request a quote</button></div>
</form>`;
  const body = `
<section class="hero">
  <div class="wrap">
    <div>
      <h1>Polish voice over: a deep, warm, native male voice</h1>
      <p class="lead">I’m Błażej Łukasz Parda, a Polish radio and TV voice actor with over 15 years of experience. Commercials, trailers, e-learning, IVR and narration in Polish (and English) – recorded in my own studio, with live remote direction for agencies and studios worldwide, and usually delivered the same or the next day.</p>
      <div class="actions"><a class="btn btn-primary" href="#quote">Get a quote</a><a class="btn btn-ghost hide-bar" href="${esc(mailHref('', 'en'))}" data-loc="hero_en">Email: ${site.email}</a></div>
      <p class="hero-proof">Polish trailer voice for <strong>“Spider-Man: No Way Home”</strong> and <strong>“DC League of Super&#8209;Pets”</strong> (Warner Bros.). Brands that have used my voice include <strong>Klarna, BIC, BNP Paribas, DHL Express, L’Oréal, Renault Group and Cartoon Network</strong>.</p>
    </div>
    ${player(site.albums.portfolio, 'Polish demo reel', 'commercials, narration, trailers', 'demos', 'en')}
  </div>
  <div class="wrap wave-wrap">${wave()}</div>
</section>
<section id="videos"><div class="wrap">
  <h2>Commercials featuring my voice</h2>
  <p class="lead">TV and online spots and films I have voiced – all in Polish. Click a thumbnail to play.</p>
  ${videoGrid(enVideos, 'en')}
  <p style="margin-top:1.5rem"><a href="/portfolio/" hreflang="pl">More of my work, including film trailers (page in Polish)</a></p>
</div></section>
<div class="clients"><div class="wrap">
  <p>Brands and broadcasters that have used my voice:</p>
  <ul>${clients.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</div></div>
<section id="services" class="alt"><div class="wrap split">
  <div>
    <h2>What I record</h2>
    <ul class="ticks">
      <li>Radio, TV and online commercials</li>
      <li>Complete radio ads: script help, licensed music, mix and mastering</li>
      <li>Film trailers and promos</li>
      <li>E-learning, explainer videos and corporate films</li>
      <li>IVR and on-hold messages (u-Law/A-Law 8 kHz and other formats)</li>
      <li>Dubbing and character voices</li>
      <li>Localisation: Polish voice synced to an English or German original</li>
      <li>Voice-over in English as well as Polish</li>
      <li>Other languages: native voices from my partner network, from German to Finnish</li>
    </ul>
  </div>
  <div>
    <h2>My studio</h2>
    <ul class="ticks">
      <li>Sennheiser MKH 416 microphone – a favourite of US promo voices such as Joe Cipriano (NBC/ABC) and Ben Patrick Johnson (CBS/FOX)</li>
      <li>IGS Audio Double Triode Limiter preamp</li>
      <li>Live sessions: Source-Connect, Cleanfeed, SessionLinkPRO</li>
      <li>Editing, mastering and broadcast-ready delivery</li>
      <li>Licensed music and sound effects library</li>
    </ul>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <h2>A real voice, not AI</h2>
  <p class="lead">You get interpretation instead of a synthetic read: correct Polish pronunciation of names and numbers, live direction via Source-Connect, consistent sound across updates, and a clear licence covering the media and term you need.</p>
  <div class="audio-grid">
    ${player(site.albums.narracja, 'Narration – Polish and English', 'corporate, e-learning', '', 'en', 'h3')}
    ${player(site.albums.infolinia, 'IVR – Polish and English', 'phone systems', '', 'en', 'h3')}
  </div>
</div></section>
<section><div class="wrap">
  <h2>How it works</h2>
  <ol class="steps">
    <li><h3>Send your script or brief</h3><p>Use the form, email or phone. You don’t need a final script to get a quote.</p></li>
    <li><h3>Get a quote</h3><p>Based on usage, script length and licence period. Prices are net, excluding VAT.</p></li>
    <li><h3>I record</h3><p>On my own or with you on the line via Source-Connect, Cleanfeed or SessionLinkPRO.</p></li>
    <li><h3>Receive your files</h3><p>Usually the same day or the next day, in the format you need.</p></li>
  </ol>
</div></section>
<section id="faq" class="alt"><div class="wrap narrow">
  <h2>FAQ</h2>
  ${faqHtml(faq)}
</div></section>
<section class="quote" id="quote"><div class="wrap split quote-grid">
  <div class="quote-head">
    <h2>Send me your script – or just a brief</h2>
    <p class="lead">Tell me what we’re recording, where it will be used and when you need it. No final script yet? A short description is enough. I’ll reply with a quote and a delivery time.</p>
  </div>
  ${form}
  <div class="quote-contact">
    <ul class="contact-lines">
      <li>Email: <a href="mailto:${site.email}?subject=Polish%20voice-over%20quote" data-loc="quote_en">${site.email}</a></li>
      <li>Phone: <a href="tel:${site.phoneHref}" data-loc="quote_en">${site.phone}</a></li>
    </ul>
    <p class="muted" style="color:#9ea8b8">Working days 10:00–21:00 Polish time (CET/CEST).</p>
  </div>
</div></section>
`;
  const webPage = { '@type': 'WebPage', '@id': abs('/en/#webpage'), url: abs('/en/'), name: 'Polish Voice Over & Polish Voice Actor', inLanguage: 'en', about: { '@id': abs('/#person') }, isPartOf: { '@id': abs('/#website') } };
  emit(p, page({ path: p, lang: 'en', title: 'Polish Voice Over & Polish Voice Actor | Błażej Łukasz Parda', description: 'Native Polish voice actor with a deep, warm male voice and 15+ years in radio and TV. Commercials, trailers, e-learning, IVR. Live sessions. Get a quote.', body, alt: { pl: '/', en: '/en/' }, schema: [faqSchema(faq), webPage] }), { priority: 0.8 });
}

// ---------- Privacy policy (EN) ----------
{
  const p = '/en/privacy/';
  const body = `
<section class="page-hero"><div class="wrap narrow"><h1>Privacy and cookie policy</h1></div></section>
<section><div class="wrap narrow"><div class="prose">
  <h2>Data controller</h2>
  <p>The controller of your personal data is Błażej Łukasz Parda, a sole trader providing voice-over recordings. Contact: <a href="mailto:${site.email}" data-loc="privacy">${site.email}</a>, phone ${site.phone}.</p>
  <h2>What data, why and on what legal basis</h2>
  <ul>
    <li><strong>Enquiries and quotes</strong> (form, email, phone): name, email, phone number and the content of your message – to reply and prepare a quote (Art. 6(1)(b) GDPR).</li>
    <li><strong>Carrying out orders and invoicing</strong>: data needed for the contract and the invoice (Art. 6(1)(b) and (c) GDPR).</li>
    <li><strong>Statistics and advertising</strong>: data from Google Analytics and Google Ads cookies – only with your consent (Art. 6(1)(a) GDPR).</li>
  </ul>
  <p>Providing your data is voluntary, but without an email address or phone number I cannot reply to your enquiry.</p>
  <h2>Recipients</h2>
  <p>Your data may be shared with the providers whose services I use: Cloudflare, Inc. (website hosting), Google (Google Workspace email and, with your consent, Google Analytics and Google Ads), the form-handling provider (if the form sends messages through an external service) and my accounting office (billing data).</p>
  <h2>Transfers outside the EEA</h2>
  <p>Some providers are based in the USA. Data is transferred on the basis of a European Commission decision (EU-US Data Privacy Framework) or standard contractual clauses. How Google uses data from partner sites: <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>.</p>
  <h2>How long I keep data</h2>
  <p>Enquiries that did not lead to an order – up to 12 months. Accounting documents – 5 years from the end of the tax year. Google cookie data – according to the tools’ settings (Google Analytics up to 14 months).</p>
  <h2 id="cookies">Cookies and consent</h2>
  <p>This website uses Google Tag Manager and Google Consent Mode. Until you give consent, Google tools do not set analytics or advertising cookies. Your choice is stored in your browser’s local storage (key <code>consent</code>). After you consent, cookies such as <code>_ga</code>, <code>_ga_*</code> (Google Analytics) and <code>_gcl_au</code> (Google Ads) may be set.</p>
  <p>I also count visits with Cloudflare Web Analytics. It does not set cookies or recognise you between visits – it only collects aggregated data, such as which pages are viewed and where visitors come from.</p>
  <p><strong>You can change or withdraw your consent at any time</strong> by clicking “Cookie settings” in the footer. Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.</p>
  <p>Audio samples are played (after you click) in the Bandcamp player, and videos in the YouTube and Vimeo players. Video thumbnails are loaded from YouTube (Google) and Vimeo servers. These services may process your IP address under their own privacy policies.</p>
  <h2>Your rights</h2>
  <p>You have the right to access, rectify and erase your data, to restrict processing, to data portability, to object and to withdraw consent. You may also lodge a complaint with the President of the Personal Data Protection Office (UODO, Poland) or the data protection authority in your country. For any data protection matters, email <a href="mailto:${site.email}" data-loc="privacy">${site.email}</a>.</p>
  <p lang="pl"><a href="/polityka-prywatnosci/" hreflang="pl">Wersja polska</a></p>
</div></div></section>`;
  emit(p, page({ path: p, lang: 'en', title: 'Privacy and cookie policy | Błażej Łukasz Parda', description: 'How personal data and cookies are processed on the website of Polish voice actor Błażej Łukasz Parda.', body, noindex: true }), { skipSitemap: true });
}

// ---------- Polityka prywatności ----------
{
  const p = '/polityka-prywatnosci/';
  const body = `
<section class="page-hero"><div class="wrap narrow"><h1>Polityka prywatności i plików cookies</h1></div></section>
<section><div class="wrap narrow"><div class="prose">
  <h2>Administrator danych</h2>
  <p>Administratorem danych osobowych jest Błażej Łukasz Parda, prowadzący działalność gospodarczą w zakresie nagrań lektorskich. Kontakt: <a href="mailto:${site.email}" data-loc="privacy">${site.email}</a>, tel. ${site.phone}.</p>
  <h2>Jakie dane, w jakim celu i na jakiej podstawie</h2>
  <ul>
    <li><strong>Zapytania i wyceny</strong> (formularz, e-mail, telefon): imię, e-mail, telefon i treść wiadomości – aby odpowiedzieć i przygotować wycenę (art. 6 ust. 1 lit. b RODO).</li>
    <li><strong>Realizacja zleceń i rozliczenia</strong>: dane potrzebne do umowy i faktury (art. 6 ust. 1 lit. b i c RODO).</li>
    <li><strong>Statystyki i reklama</strong>: dane z plików cookies Google Analytics i Google Ads – wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO).</li>
  </ul>
  <p>Podanie danych jest dobrowolne, ale bez adresu e-mail lub telefonu nie odpowiem na zapytanie.</p>
  <h2>Odbiorcy danych</h2>
  <p>Dane mogą trafić do dostawców, z których usług korzystam: Cloudflare, Inc. (hosting strony), Google (poczta e-mail Google Workspace, a za Twoją zgodą także Google Analytics i Google Ads), dostawcy obsługi formularza (jeśli formularz wysyła wiadomość przez zewnętrzny serwis) oraz biuro rachunkowe (dane rozliczeniowe).</p>
  <h2>Przekazywanie danych poza EOG</h2>
  <p>Część usługodawców ma siedzibę w USA. Dane są przekazywane na podstawie decyzji Komisji Europejskiej (EU-US Data Privacy Framework) lub standardowych klauzul umownych. Jak Google wykorzystuje dane z witryn partnerów: <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>.</p>
  <h2>Jak długo przechowuję dane</h2>
  <p>Zapytania, po których nie doszło do zlecenia – do 12 miesięcy. Dokumenty księgowe – 5 lat od końca roku podatkowego. Dane z cookies Google – zgodnie z ustawieniami narzędzi (Google Analytics do 14 miesięcy).</p>
  <h2 id="cookies">Pliki cookies i zgoda</h2>
  <p>Strona korzysta z Google Tag Manager i trybu zgody Google (Consent Mode). Dopóki nie wyrazisz zgody, narzędzia Google nie zapisują plików cookies analitycznych ani reklamowych. Twój wybór zapisuję w pamięci przeglądarki (klucz <code>consent</code>). Po wyrażeniu zgody mogą zostać zapisane m.in. pliki <code>_ga</code>, <code>_ga_*</code> (Google Analytics) oraz <code>_gcl_au</code> (Google Ads).</p>
  <p>Liczbę odwiedzin mierzę też narzędziem Cloudflare Web Analytics. Nie zapisuje ono plików cookies ani nie rozpoznaje Cię między wizytami – zbiera tylko zbiorcze dane, np. które podstrony są oglądane i skąd przychodzą odwiedzający.</p>
  <p><strong>Zgodę możesz w każdej chwili zmienić lub wycofać</strong>, klikając „Ustawienia cookies” w stopce strony. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania, którego dokonano przed jej wycofaniem.</p>
  <p>Próbki nagrań odtwarzane są (po kliknięciu) w odtwarzaczu serwisu Bandcamp, a filmy – w odtwarzaczach YouTube i Vimeo. Miniatury filmów wyświetlane są z serwerów YouTube (Google) i Vimeo. Te serwisy mogą przetwarzać Twój adres IP zgodnie z własnymi politykami prywatności.</p>
  <p lang="en"><a href="/en/privacy/" hreflang="en">English version</a></p>
  <h2>Twoje prawa</h2>
  <p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, wniesienia sprzeciwu oraz cofnięcia zgody. Przysługuje Ci też skarga do Prezesa Urzędu Ochrony Danych Osobowych. W sprawach danych osobowych napisz na <a href="mailto:${site.email}" data-loc="privacy">${site.email}</a>.</p>
</div></div></section>`;
  emit(p, page({ path: p, title: 'Polityka prywatności i cookies | Błażej Łukasz Parda – lektor', description: 'Zasady przetwarzania danych osobowych i plików cookies na stronie lektora Błażeja Łukasza Pardy.', body, noindex: true }), { skipSitemap: true });
}

// ---------- 404 ----------
emit('/404.html', page({ path: '/404.html', title: 'Nie znaleziono strony | Błażej Łukasz Parda – lektor', description: 'Ta strona nie istnieje.', noindex: true, body: `<section class="page-hero"><div class="wrap"><h1>Tej strony tu nie ma</h1><p class="lead">Adres mógł się zmienić. Zacznij od <a style="color:#ffd39a" href="/">strony głównej</a> albo wybierz rodzaj nagrania:</p><ul class="contact-lines">${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.nav)}</a></li>`).join('')}</ul><p class="lead" lang="en" style="margin-top:2rem">Page not found. Go to the <a style="color:#ffd39a" href="/en/">English page</a>.</p></div></section>` }), { skipSitemap: true });

// ---------- Zasoby, sitemap, robots ----------
fs.cpSync('src/assets', path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync('src/_headers', path.join(OUT, '_headers'));
// Pliki weryfikacyjne itp. kopiowane 1:1 do katalogu głównego
if (fs.existsSync('src/root')) fs.cpSync('src/root', OUT, { recursive: true });
fs.cpSync('src/media', path.join(OUT, 'media'), { recursive: true });
fs.copyFileSync('src/_redirects', path.join(OUT, '_redirects'));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((x) => `  <url><loc>${abs(x.path)}</loc><lastmod>${x.lastmod || site.updated || today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
console.log(`Zbudowano ${pages.length} stron w sitemap + 404 + polityka (${posts.length} artykułów).`);
