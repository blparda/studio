// Generator strony: node build.mjs  →  wynik w folderze public/
import fs from 'node:fs';
import path from 'node:path';
import { site } from './src/config.mjs';
import { services, clients, homeFaq, works, versus, videos, serviceVideos, videoCats, homeVideos, homeBackstage, pickVideos, finishedFirst } from './src/content.mjs';
import { page, esc, abs, telLink, player, wave, faqHtml, faqSchema, crumbs, quoteSection, strip, videoGrid } from './src/layout.mjs';

const OUT = 'public';
const filmy = (n) => `${n} ${n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'filmy' : 'filmów'}`;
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
  <li><h3>Dostajesz wycenę</h3><p>Zależną od pola eksploatacji, długości tekstu i okresu licencji. Ceny netto + 23% VAT.</p></li>
  <li><h3>Nagrywam</h3><p>Samodzielnie albo z Tobą na łączu — przez Source-Connect, Cleanfeed lub SessionLinkPRO.</p></li>
  <li><h3>Odbierasz gotowe pliki</h3><p>Zwykle tego samego lub następnego dnia, w formacie, którego potrzebujesz.</p></li>
</ol>`;

const versusTable = `<table class="versus">
  <thead><tr><th scope="col">Co się liczy</th><th scope="col">Lektor AI</th><th scope="col">Nagranie u mnie</th></tr></thead>
  <tbody>${versus.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-label="Lektor AI">${b}</td><td data-label="Nagranie u mnie">${c}</td></tr>`).join('')}</tbody>
</table>`;

const studioBlock = `<ul class="ticks">
  <li>Mikrofon Sennheiser MKH 416 — model wybierany przez czołowych lektorów amerykańskich stacji NBC, ABC, CBS i FOX</li>
  <li>Lampowy przedwzmacniacz Double Triode Limiter od IGS Audio</li>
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
      <h1>Nagrania lektorskie z prawdziwym, niskim głosem</h1>
      <p class="lead">Jestem Błażej Łukasz Parda, lektor radiowy i telewizyjny od ponad 15 lat. Nagrywam reklamy, zapowiedzi na infolinię, e-learning, narracje i zwiastuny — po polsku i angielsku. Pilne nagranie nawet w 4 godziny.</p>
      <div class="actions"><a class="btn btn-primary" href="#wycena">Wyślij tekst do wyceny</a>${telLink('hero')}</div>
      <p class="hero-proof">Mój głos słychać m.in. w <strong>zwiastunie „Spider-Man: Bez drogi do domu”</strong>, reklamach <strong>BIC, Milki i Allegro</strong> oraz na antenie <strong>RMF FM i Polskiego Radia</strong>.</p>
    </div>
    ${player(site.albums.portfolio, 'Posłuchaj demo', 'reklamy, narracje, zwiastuny')}
  </div>
  <div class="wrap wave-wrap">${wave()}</div>
</section>

<div class="clients"><div class="wrap">
  <p>Nagrywałem dla marek i stacji:</p>
  <ul>${clients.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</div></div>

<section id="reklamy-wideo"><div class="wrap">
  <h2>Reklamy z moim głosem</h2>
  <p class="lead">Spoty i filmy, które marki emitują w telewizji i internecie. Kliknij, żeby obejrzeć.</p>
  ${videoGrid(pickVideos(homeVideos))}
  <p style="margin-top:1.5rem"><a href="/portfolio/">Zobacz całe portfolio: ${filmy(videos.length)}</a></p>
</div></section>

<section id="uslugi" class="alt"><div class="wrap">
  <h2>Co nagrywam</h2>
  <p class="lead">Wybierz rodzaj nagrania, żeby posłuchać próbek i zobaczyć, jak pracuję.</p>
  <ul class="services">${services
    .map((s) => `<li><h3><a href="/${s.slug}/">${esc(s.listTitle)}</a></h3><p>${esc(s.listText)}</p><a class="more" href="/${s.slug}/" aria-label="${esc(s.listTitle)}: próbki i szczegóły">Próbki i szczegóły</a></li>`)
    .join('')}</ul>
</div></section>

<section id="ai"><div class="wrap">
  <h2>Lektor AI czy człowiek?</h2>
  <p class="lead">Syntezator przeczyta tekst. Ja go zinterpretuję — tak, żeby słuchacz uwierzył marce i zapamiętał, co ma zrobić.</p>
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
    <p>Nagrywam we własnym, profesjonalnym studiu. Dzięki sesjom zdalnym pracuję z agencjami, studiami i firmami z całej Polski i zagranicy — bez dojazdów i bez czekania na termin w wynajętym studiu.</p>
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
  <p class="lead">Zajrzyj do mojego studia podczas nagrań dla Klarny, BIC i Wise.</p>
  ${videoGrid(pickVideos(homeBackstage))}
  <p style="margin-top:1.5rem"><a href="/portfolio/#kulisy">Więcej filmów zza kulis</a></p>
</div></section>

<section><div class="wrap narrow">
  <h2>Najczęstsze pytania</h2>
  ${faqHtml(homeFaq)}
</div></section>

${quoteSection()}
`;
  emit('/', page({ path: '/', title: 'Nagrania lektorskie – Błażej Łukasz Parda, niski męski głos', description: 'Lektor radiowy i TV z niskim, ciepłym męskim głosem. Ponad 15 lat doświadczenia: reklamy, infolinie, e-learning, filmy. Pilne nagrania nawet w 4 h.', body, alt: { pl: '/', en: '/en/' }, schema: [faqSchema(homeFaq), { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, inLanguage: 'pl-PL' }] }), { priority: 1.0 });
}

// ---------- Podstrony usług ----------
for (const s of services) {
  const p = `/${s.slug}/`;
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: s.nav, path: p }]);
  const others = services.filter((o) => o.slug !== s.slug);
  const body = `
<section class="page-hero"><div class="wrap split" style="align-items:center">
  <div>
    ${c.html}
    <h1>${esc(s.h1)}</h1>
    <p class="lead">${esc(s.lead)}</p>
    <div class="actions"><a class="btn btn-primary" href="#wycena">Zapytaj o wycenę</a>${telLink('service_hero')}</div>
  </div>
  ${player(site.albums[s.album], 'Posłuchaj próbek', s.key === 'infolinia' ? 'centrala PL i EN' : s.album === 'narracja' ? 'narracja PL i EN' : 'reklamy, zwiastuny, dubbing')}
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
    <h2>Nagrywam m.in.</h2>
    <ul class="ticks">${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    <p class="muted">Termin: zwykle tego samego lub następnego dnia, pilne nawet w około 4 godziny.</p>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <h2>Jak wygląda współpraca</h2>
  ${steps}
</div></section>

<section><div class="wrap">
  <h2>Lektor AI czy człowiek?</h2>
  <p class="lead">Syntezator przeczyta tekst. Ja go zinterpretuję — tak, żeby słuchacz uwierzył marce.</p>
  ${versusTable}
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

${quoteSection(s.formType)}
`;
  const serviceSchema = { '@type': 'Service', name: s.h1, serviceType: s.nav, description: s.description, provider: { '@id': abs('/#studio') }, areaServed: { '@type': 'Country', name: 'Polska' }, url: abs(p) };
  emit(p, page({ path: p, title: s.title, description: s.description, body, schema: [c.schema, serviceSchema, faqSchema(s.faq)] }), { priority: 0.9 });
}

// ---------- Portfolio ----------
{
  const p = '/portfolio/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Portfolio', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Portfolio lektora: reklamy, filmy i zwiastuny</h1>
  <p class="lead">${filmy(videos.length)} z moim głosem: kulisy nagrań w studiu, zwiastuny kinowe, dubbing, reklamy telewizyjne i filmy firmowe. Do tego próbki audio: spoty, narracje i zapowiedzi na infolinię.</p>
  <div class="actions"><a class="btn btn-primary" href="#wycena">Zapytaj o wycenę</a>${telLink('portfolio_hero')}</div>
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
    ${player(site.albums.portfolio, 'Reklamy i zwiastuny', 'demo')}
    ${player(site.albums.narracja, 'Narracja PL i EN', 'film, e-learning')}
    ${player(site.albums.infolinia, 'Infolinie PL i EN', 'IVR')}
  </div>
</div></section>
${quoteSection()}
`;
  emit(p, page({ path: p, title: 'Portfolio lektora – reklamy i filmy | Błażej Łukasz Parda', description: 'Ponad 30 filmów z głosem lektora Błażeja Łukasza Pardy: Klarna, BIC, Spider-Man, DC Liga Super-Pets, Wise, BNP Paribas, Cartoon Network i inne.', body, schema: [c.schema] }), { priority: 0.8 });
}

// ---------- Cennik ----------
{
  const p = '/cennik/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Cennik', path: p }]);
  const faq = [
    { q: 'Dlaczego nie ma stałego cennika?', a: 'Ten sam 30-sekundowy tekst może być reklamą w lokalnym radiu przez miesiąc albo spotem w ogólnopolskiej telewizji przez rok. Cena licencji w obu przypadkach jest inna, dlatego wyceniam każde zlecenie indywidualnie.' },
    { q: 'Czy ceny są netto?', a: 'Tak. Do podanych kwot doliczam 23% VAT.' },
    { q: 'Ile czeka się na wycenę?', a: 'Wycenę przygotowuję po otrzymaniu informacji o rodzaju nagrania, długości tekstu i polu eksploatacji. Im więcej szczegółów podasz od razu, tym szybciej ją dostaniesz.' },
    { q: 'Czy płacę za poprawki?', a: 'Zasady poprawek ustalamy przy wycenie, zanim zaczniemy nagranie — wiesz z góry, za co płacisz.' },
  ];
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Ile kosztuje lektor? Jak wyceniam nagrania lektorskie</h1>
  <p class="lead">Każde nagranie wyceniam indywidualnie — tak, żeby nie przepłacić za licencję, której nie potrzebujesz. Oto, co wpływa na cenę i jak szybko dostać konkretną kwotę.</p>
  <div class="actions"><a class="btn btn-primary" href="#wycena">Poproś o wycenę</a>${telLink('pricing_hero')}</div>
</div></section>

<section><div class="wrap split">
  <div class="prose">
    <h2>Cztery rzeczy, które decydują o cenie</h2>
    <h3>1. Pole eksploatacji</h3>
    <p>Gdzie nagranie zostanie użyte: internet i social media, strona www, radio, telewizja, sklep lub punkt sprzedaży, środki transportu, centrala telefoniczna, szkolenie wewnętrzne. Reklama emitowana w mediach ogólnopolskich kosztuje więcej niż nagranie do szkolenia dla pracowników.</p>
    <h3>2. Długość tekstu</h3>
    <p>Przy dłuższych materiałach liczę według stron. Jedna strona A4 to 1800 znaków ze spacjami. Przy spotach decyduje raczej długość reklamy w sekundach.</p>
    <h3>3. Okres licencji</h3>
    <p>Jak długo nagranie będzie emitowane: kampania miesięczna, roczna czy bezterminowo (np. infolinia lub kurs e-learningowy).</p>
    <h3>4. Język</h3>
    <p>Sam nagrywam po polsku i angielsku. Przy innych językach pracuję z lektorami zagranicznymi i cena zależy od wybranego głosu.</p>
    <div class="callout"><p><strong>Wszystkie ceny podaję netto.</strong> Doliczam 23% VAT. Wysłanie tekstu do wyceny nie jest obowiązkowe.</p></div>
  </div>
  <div>
    <h2>Co napisać, żeby dostać wycenę od razu</h2>
    <ul class="ticks">
      <li>Rodzaj nagrania: reklama, infolinia, e-learning, film, zwiastun</li>
      <li>Gdzie będzie emitowane i jak długo</li>
      <li>Długość: liczba sekund albo przybliżona liczba znaków lub stron</li>
      <li>Język i ewentualnie drugi lektor</li>
      <li>Czy potrzebujesz muzyki, efektów lub synchronizacji z obrazem</li>
      <li>Termin, na który potrzebujesz pliki</li>
    </ul>
    <h2>Dodatkowo mogę przygotować</h2>
    <ul class="ticks">
      <li>Muzykę i efekty z licencjonowanej biblioteki</li>
      <li>Mastering i kompresję pod emisję</li>
      <li>Synchronizację z obrazem lub z obcojęzycznym lektorem</li>
      <li>Tekst reklamy (copywriting)</li>
      <li>Realizację ekspresową — nawet w około 4 godziny</li>
    </ul>
  </div>
</div></section>

<section class="alt"><div class="wrap narrow">
  <h2>Pytania o cenę</h2>
  ${faqHtml(faq)}
  <p style="margin-top:1.5rem">Więcej przeczytasz w poradniku <a href="/blog/ile-kosztuje-lektor/">ile kosztuje nagranie lektorskie</a>.</p>
</div></section>

${quoteSection()}
`;
  emit(p, page({ path: p, title: 'Lektor – cena. Ile kosztuje nagranie lektorskie?', description: 'Ile kosztuje lektor? Sprawdź, od czego zależy cena nagrania lektorskiego: pole eksploatacji, długość tekstu i okres licencji. Wycena indywidualna.', body, schema: [c.schema, faqSchema(faq)] }), { priority: 0.8 });
}

// ---------- O mnie ----------
{
  const p = '/o-mnie/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'O mnie', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Cześć, jestem Błażej — lektor radiowy i telewizyjny</h1>
  <p class="lead">Od ponad 15 lat użyczam głosu reklamom, filmom, infoliniom i zwiastunom. Przeczytałem tysiące tekstów i wciąż lubię moment, w którym zwykły tekst zaczyna brzmieć jak marka.</p>
</div></section>

<section><div class="wrap split">
  <div class="prose">
    <p>Mam niski, ciepły głos, który dobrze sprawdza się tam, gdzie liczy się zaufanie: w reklamach banków i marek spożywczych, w zwiastunach kinowych, w e-learningu i na infoliniach. Pracowałem dla stacji radiowych i telewizyjnych, m.in. RMF FM, Radia Eska, Polskiego Radia i TV4.</p>
    <p>Poza samym głosem produkuję też reklamy radiowe — od pomysłu i tekstu, przez muzykę i efekty, po postprodukcję, mastering i kompresję pod emisję. Współpracuję z bankami głosów w Europie, więc jeśli potrzebujesz innego lektora albo innego języka, pomogę go dobrać.</p>
    <h2>Realizacje, z których jestem dumny</h2>
    <ul>${works.map((w) => `<li><strong>${esc(w.t)}</strong> — ${esc(w.d)}</li>`).join('')}</ul>
    <p>W 2013 roku wygrałem 100 000 zł w konkursie Banku Millennium — tym filmem:</p>
    ${videoGrid([{ yt: '3a95aYH1uWU', brand: 'Bank Millennium', title: 'Film, który wygrał konkurs i 100 000 zł' }])}
    <h2>Studio</h2>
    ${studioBlock}
    <p>Nagrywam zdalnie dla klientów, agencji i studiów z całego świata. Podłączasz się do sesji przez Source-Connect, Cleanfeed albo SessionLinkPRO i słyszysz nagranie na żywo.</p>
  </div>
  <div>
    <img class="portrait" src="${site.portrait}?format=750w" width="750" height="938" alt="Błażej Łukasz Parda w studiu nagraniowym" loading="lazy">
    <div class="player" style="margin-top:2rem;box-shadow:none;border:1px solid var(--line)"><div class="player-head"><h2>Posłuchaj mnie</h2><span>demo</span></div>${'<iframe title="Demo lektora" loading="lazy" style="height:420px;border:0;width:100%" src="https://bandcamp.com/EmbeddedPlayer/album=' + site.albums.portfolio + '/size=large/bgcol=ffffff/linkcol=b02a13/artwork=none/tracklist=true/transparent=true/" seamless></iframe>'}</div>
  </div>
</div></section>

<div class="clients"><div class="wrap">
  <p>Nagrywałem dla marek i stacji:</p>
  <ul>${clients.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</div></div>

${quoteSection('', 'Porozmawiajmy o Twoim nagraniu')}
`;
  emit(p, page({ path: p, title: 'Błażej Łukasz Parda – lektor radiowy i telewizyjny', description: 'Błażej Łukasz Parda – lektor radiowy i telewizyjny z ponad 15-letnim stażem. Studio z mikrofonem Sennheiser MKH 416, nagrania dla marek z całego świata.', body, schema: [c.schema, { '@type': 'ProfilePage', mainEntity: { '@id': abs('/#person') } }] }), { priority: 0.7 });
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
  <div class="actions"><a class="btn btn-primary" href="mailto:${site.email}?subject=Zapytanie%20o%20nagranie" data-loc="contact_hero">Napisz: ${site.email}</a>${telLink('contact_hero', `Zadzwoń: ${site.phone}`)}</div>
</div></section>
${quoteSection('', 'Formularz wyceny')}
`;
  emit(p, page({ path: p, title: 'Kontakt i wycena nagrania lektorskiego – Błażej Łukasz Parda', description: `Zamów nagranie lektorskie lub zapytaj o wycenę: ${site.email}, tel. ${site.phone}. Pracuję w dni robocze 10–21. Pilne nagrania nawet w 4 h.`, body, schema: [c.schema, { '@type': 'ContactPage', url: abs(p) }] }), { priority: 0.7 });
}

// ---------- Blog ----------
{
  const p = '/blog/';
  const c = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Poradnik', path: p }]);
  const body = `
<section class="page-hero"><div class="wrap">
  ${c.html}
  <h1>Poradnik: jak zamówić dobre nagranie lektorskie</h1>
  <p class="lead">Praktyczne wskazówki z 15 lat pracy w studiu: jak napisać tekst do spotu, co nagrać na infolinię, ile kosztuje lektor i kiedy wystarczy AI.</p>
</div></section>
<section><div class="wrap narrow">
  <ul class="post-list">${posts.map((x) => `<li><h2><a href="/blog/${x.slug}/">${esc(x.title)}</a></h2><p>${esc(x.excerpt)}</p></li>`).join('')}</ul>
</div></section>
${quoteSection()}
`;
  emit(p, page({ path: p, title: 'Poradnik lektorski – teksty, ceny, infolinie | B. Ł. Parda', description: 'Poradniki o nagraniach lektorskich: ile kosztuje lektor, jak napisać spot radiowy, wzory zapowiedzi na infolinię, formaty plików i lektor AI czy człowiek.', body, schema: [c.schema, { '@type': 'Blog', name: 'Poradnik lektorski', url: abs(p), blogPost: posts.map((x) => ({ '@type': 'BlogPosting', headline: x.title, url: abs(`/blog/${x.slug}/`) })) }] }), { priority: 0.6 });

  for (const x of posts) {
    const pp = `/blog/${x.slug}/`;
    const cc = crumbs([{ name: 'Strona główna', path: '/' }, { name: 'Poradnik', path: '/blog/' }, { name: x.title, path: pp }]);
    const others = posts.filter((o) => o.slug !== x.slug).slice(0, 3);
    const date = new Date(x.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
    const body = `
<section class="page-hero"><div class="wrap narrow">
  ${cc.html}
  <h1>${esc(x.title)}</h1>
  <p class="meta">Błażej Łukasz Parda, lektor · <time datetime="${x.date}">${date}</time> · ${x.minutes} min czytania</p>
</div></section>
<section><div class="wrap narrow">
  <article class="prose">
    ${x.html}
    ${x.faq && x.faq.length ? `<h2>Najczęstsze pytania</h2>${faqHtml(x.faq)}` : ''}
    <div class="author"><img src="${site.portrait}?format=300w" alt="" width="64" height="64" loading="lazy"><p><strong>Błażej Łukasz Parda</strong> — lektor radiowy i telewizyjny od ponad 15 lat. Nagrywa reklamy, zapowiedzi na infolinię, e-learning i zwiastuny. <a href="/o-mnie/">Więcej o mnie</a></p></div>
  </article>
</div></section>
<section class="alt"><div class="wrap narrow">
  <h2>Czytaj dalej</h2>
  <ul class="post-list">${others.map((o) => `<li><h3><a href="/blog/${o.slug}/">${esc(o.title)}</a></h3><p>${esc(o.excerpt)}</p></li>`).join('')}</ul>
</div></section>
${quoteSection()}
`;
    const article = { '@type': 'BlogPosting', headline: x.title, description: x.description, datePublished: x.date, dateModified: x.updated || x.date, inLanguage: 'pl-PL', author: { '@id': abs('/#person') }, publisher: { '@id': abs('/#studio') }, image: site.portrait, mainEntityOfPage: abs(pp), keywords: x.keyword };
    const schema = [cc.schema, article];
    if (x.faq && x.faq.length) schema.push(faqSchema(x.faq));
    emit(pp, page({ path: pp, title: x.seoTitle || x.title, description: x.description, body, schema, ogType: 'article' }), { priority: 0.6, lastmod: x.updated || x.date });
  }
}

// ---------- English ----------
{
  const p = '/en/';
  const faq = [
    { q: 'How fast can you deliver?', a: 'Most common jobs are delivered the same or the next day. Rush jobs can be ready in about 4 hours on working days (10:00–21:00 CET).' },
    { q: 'Can I direct the session remotely?', a: 'Yes. I work with Source-Connect, Cleanfeed and SessionLinkPRO, so you hear the session live in studio quality.' },
    { q: 'How do you price a job?', a: 'By usage (online, radio, TV, in-store, IVR, internal training), script length, licence period and language. Send me the details and I will reply with a quote. Prices are net; Polish VAT applies where required.' },
    { q: 'Can you sync Polish narration to an existing English or German video?', a: 'Yes, I regularly localise videos and sync the Polish voice to the picture or to the original voice-over.' },
  ];
  const body = `
<section class="hero">
  <div class="wrap">
    <div>
      <h1>Polish voice over: a deep, warm, native male voice</h1>
      <p class="lead">I’m Błażej Łukasz Parda, a Polish radio and TV voice actor with over 15 years of experience. Commercials, trailers, e-learning, IVR and narration — recorded in my own studio and delivered fast.</p>
      <div class="actions"><a class="btn btn-primary" href="#quote">Get a quote</a>${telLink('hero_en', `Call ${site.phone}`)}</div>
      <p class="hero-proof">Polish trailer voice for <strong>“Spider-Man: No Way Home”</strong> and <strong>“DC League of Super-Pets”</strong>. Clients include <strong>BIC, Marvel, Warner Bros., Garmin, Autodesk, Shell and HILTI</strong>.</p>
    </div>
    ${player(site.albums.portfolio, 'Listen to my demo', 'commercials, narration, trailers')}
  </div>
  <div class="wrap wave-wrap">${wave()}</div>
</section>
<section><div class="wrap split">
  <div>
    <h2>What I record</h2>
    <ul class="ticks">
      <li>Radio, TV and online commercials</li>
      <li>Movie trailers and promos</li>
      <li>E-learning, explainer videos and corporate films</li>
      <li>IVR and on-hold messages (u-Law/A-Law 8 kHz and other formats)</li>
      <li>Dubbing and character voices</li>
      <li>Localisation: Polish voice synced to an English or German original</li>
    </ul>
  </div>
  <div>
    <h2>Studio</h2>
    <ul class="ticks">
      <li>Sennheiser MKH 416 microphone</li>
      <li>IGS Audio Double Triode Limiter tube preamp</li>
      <li>Source-Connect, Cleanfeed, SessionLinkPRO</li>
      <li>Editing, mastering and broadcast-ready delivery</li>
      <li>Access to Polish and foreign voices from European voice banks</li>
    </ul>
  </div>
</div></section>
<section class="alt"><div class="wrap narrow">
  <h2>FAQ</h2>
  ${faqHtml(faq)}
</div></section>
<section class="quote" id="quote"><div class="wrap split">
  <div>
    <h2>Send me your script</h2>
    <p class="lead">Tell me what we’re recording, where it will be used and when you need it. I’ll reply with a quote and a delivery time.</p>
    <ul class="contact-lines">
      <li>Email: <a href="mailto:${site.email}?subject=Polish%20voice%20over%20quote" data-loc="quote_en">${site.email}</a></li>
      <li>Phone: <a href="tel:${site.phoneHref}" data-loc="quote_en">${site.phone}</a></li>
    </ul>
  </div>
  <div class="prose" style="color:#c3cad6"><p>Please include: type of recording, usage (online, radio, TV, IVR, internal), licence period, approximate script length or duration, deadline, and whether you need a live directed session.</p><p><a class="btn btn-primary" style="color:#fff" href="mailto:${site.email}?subject=Polish%20voice%20over%20quote" data-loc="quote_en_btn">Email your script</a></p></div>
</div></section>
`;
  emit(p, page({ path: p, lang: 'en', title: 'Polish Voice Over – Native Male Voice Actor | B. Ł. Parda', description: 'Native Polish male voice over artist with 15+ years in radio and TV. Commercials, trailers, IVR, e-learning. Live sessions via Source-Connect. Get a quote.', body, alt: { pl: '/', en: '/en/' }, schema: [faqSchema(faq)] }), { priority: 0.8 });
}

// ---------- Polityka prywatności ----------
{
  const p = '/polityka-prywatnosci/';
  const body = `
<section class="page-hero"><div class="wrap narrow"><h1>Polityka prywatności i plików cookies</h1></div></section>
<section><div class="wrap"><div class="prose">
  <h2>Administrator danych</h2>
  <p>Administratorem danych osobowych jest Błażej Łukasz Parda, prowadzący działalność gospodarczą (dane rejestrowe, w tym NIP i adres, podane są na fakturze i dostępne na życzenie). Kontakt: <a href="mailto:${site.email}">${site.email}</a>, tel. ${site.phone}.</p>
  <h2>Jakie dane i po co</h2>
  <p>Jeśli wysyłasz formularz, e-mail lub dzwonisz, przetwarzam podane przez Ciebie dane (imię, e-mail, telefon, treść wiadomości) wyłącznie po to, aby odpowiedzieć na zapytanie, przygotować wycenę i zrealizować zlecenie (art. 6 ust. 1 lit. b i f RODO). Dane przechowuję przez czas potrzebny do obsługi zapytania i realizacji umowy, a dane rozliczeniowe — przez okres wymagany przepisami podatkowymi.</p>
  <h2>Pliki cookies i narzędzia analityczne</h2>
  <p>Strona korzysta z Google Tag Manager, a za Twoją zgodą także z narzędzi Google (Google Analytics, Google Ads) do mierzenia ruchu i skuteczności reklam. Domyślnie te narzędzia działają w trybie ograniczonym (Google Consent Mode) i nie zapisują plików cookies reklamowych ani analitycznych, dopóki nie wyrazisz zgody. Swój wybór możesz zmienić, czyszcząc dane strony w przeglądarce — przy następnej wizycie zobaczysz ponownie pytanie o zgodę.</p>
  <p>Próbki nagrań odtwarzane są w odtwarzaczu serwisu Bandcamp, a filmy (po kliknięciu) w odtwarzaczach YouTube i Vimeo, a czcionki ładowane są z Google Fonts; usługi te mogą przetwarzać Twój adres IP zgodnie z własnymi politykami prywatności.</p>
  <h2>Twoje prawa</h2>
  <p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu. Przysługuje Ci też skarga do Prezesa Urzędu Ochrony Danych Osobowych. W sprawach danych osobowych napisz na <a href="mailto:${site.email}">${site.email}</a>.</p>
</div></div></section>`;
  emit(p, page({ path: p, title: 'Polityka prywatności i cookies | Błażej Łukasz Parda – lektor', description: 'Zasady przetwarzania danych osobowych i plików cookies na stronie lektora Błażeja Łukasza Pardy.', body, noindex: true }), { skipSitemap: true });
}

// ---------- 404 ----------
emit('/404.html', page({ path: '/404.html', title: 'Nie znaleziono strony | Błażej Łukasz Parda – lektor', description: 'Ta strona nie istnieje.', noindex: true, body: `<section class="page-hero"><div class="wrap"><h1>Tej strony tu nie ma</h1><p class="lead">Adres mógł się zmienić. Zacznij od <a style="color:#ffd39a" href="/">strony głównej</a> albo wybierz rodzaj nagrania:</p><ul class="contact-lines">${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.nav)}</a></li>`).join('')}</ul></div></section>` }), { skipSitemap: true });

// ---------- Zasoby, sitemap, robots ----------
fs.cpSync('src/assets', path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync('src/_headers', path.join(OUT, '_headers'));
fs.cpSync('src/media', path.join(OUT, 'media'), { recursive: true });
fs.copyFileSync('src/_redirects', path.join(OUT, '_redirects'));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((x) => `  <url><loc>${abs(x.path)}</loc><lastmod>${x.lastmod || today}</lastmod><priority>${x.priority.toFixed(1)}</priority></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
fs.writeFileSync(path.join(OUT, 'CNAME'), new URL(site.url).host + '\n');
console.log(`Zbudowano ${pages.length} stron w sitemap + 404 + polityka (${posts.length} artykułów).`);
