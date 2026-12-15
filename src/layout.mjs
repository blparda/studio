import { site } from './config.mjs';
import fs from 'node:fs';
import crypto from 'node:crypto';
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(new URL('./assets/' + f, import.meta.url))).digest('hex').slice(0, 8);
const V = { css: ver('style.css'), js: ver('main.js'), fonts: ver('fonts/fonts.css') };
import { services, videos, albums } from './content.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (p) => site.url + p;
// Twarde spacje po jednoliterowych spójnikach i przyimkach (typografia polska)
export const nb = (s = '') => String(s).replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g, '$1$2\u00a0');

const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
};
export { icon };

// Obrazy z /assets/img/ – adres bezwzględny do og:image i schema.org
export const img = (p) => (p.startsWith('http') ? p : abs(p));

export const telLink = (loc = 'page', label = `Zadzwoń: ${site.phoneShort}`, cls = 'btn btn-ghost') =>
  `<a class="${cls}" href="tel:${site.phoneHref}" data-loc="${loc}">${icon.phone}${label}</a>`;

// Odnośnik e-mail z tematem zależnym od podstrony i krótkim szablonem pytań (nowe linie jako \r\n – tak wymagają programy pocztowe)
export const mailHref = (topic = '', lang = 'pl') => {
  if (lang === 'en') return `mailto:${site.email}?subject=${encodeURIComponent('Polish voice-over quote')}`;
  const body = 'Dzień dobry,\r\nproszę o wycenę nagrania.\r\n\r\nCo nagrywamy i jak długi jest tekst: \r\nGdzie nagranie będzie emitowane: \r\nJak długo będzie emitowane: \r\nNa kiedy potrzebuję plików: \r\n';
  return `mailto:${site.email}?subject=${encodeURIComponent('Zapytanie o wycenę' + (topic ? ' – ' + topic : ''))}&body=${encodeURIComponent(body)}`;
};
// Przycisk e-mail w górnej części stron (na telefonie zastępuje go dolny pasek – klasa hide-bar)
export const mailLink = (loc, topic = '', label = `Napisz: ${site.email}`, cls = 'btn btn-ghost hide-bar') =>
  `<a class="${cls}" href="${esc(mailHref(topic))}" data-loc="${loc}">${icon.mail}${label}</a>`;
// Linia z telefonem pod przyciskami
export const heroContact = (loc) =>
  `<p class="hero-contact">Telefon: <a href="tel:${site.phoneHref}" data-loc="${loc}">${site.phone}</a> – odbieram w dni robocze 10:00–21:00. E-mail możesz wysłać o każdej porze.</p>`;

export function bandcamp(album, title = 'Próbki nagrań', lang = 'pl') {
  const en = lang === 'en';
  const a = Object.values(albums).find((x) => x.id === album);
  const list = a ? (en && a.tracksEn ? a.tracksEn : a.tracks) : [];
  const shown = list.slice(0, 7);
  return `<div class="audio-wrap"><button class="audio-facade" type="button" data-album="${album}" data-title="${esc(title)}" aria-label="${en ? 'Play samples' : 'Odtwórz próbki'}: ${esc(title)}${a ? ` (${en ? (a.titleEn || a.title) : a.title})` : ''}"><span class="play" aria-hidden="true"></span><span>${en ? 'Play samples' : 'Odtwórz próbki'}<small>${en ? 'Bandcamp player' : 'odtwarzacz Bandcamp'}</small></span></button>${
    shown.length ? `<ol class="tracks">${shown.map((t) => `<li>${esc(t)}</li>`).join('')}${list.length > shown.length ? `<li class="more">${en ? 'and more in the player' : 'i więcej w odtwarzaczu'}</li>` : ''}</ol>` : ''
  }</div>`;
}

export function player(album, title, note = 'Odtwarzacz Bandcamp', id = '', lang = 'pl', h = 'h2') {
  return `<div class="player"${id ? ` id="${id}"` : ''}><div class="player-head"><${h}>${esc(title)}</${h}><span>${note}</span></div>${bandcamp(album, title, lang)}</div>`;
}

// Deterministyczna „fala dźwięku” w hero – jedyna animacja na stronie
export function wave(n = 96) {
  let s = 7, out = '';
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    const env = 0.35 + 0.65 * Math.abs(Math.sin(i / 9)) * (0.6 + 0.4 * Math.sin(i / 23 + 1));
    const h = Math.max(6, Math.round(100 * env * (0.45 + 0.55 * r)));
    out += `<i style="height:${h}%;animation-delay:${(i * 9) % 700}ms"></i>`;
  }
  return `<div class="wave" aria-hidden="true">${out}</div>`;
}

// Siatka filmów: podpis „Marka + tytuł” (tytuł nie powtarza marki). Na /en/ tytuł z pola titleEn.
export function videoGrid(list = videos, lang = 'pl') {
  const en = lang === 'en';
  return `<ul class="videos">${list
    .map((v) => {
      const t = en && v.titleEn ? v.titleEn : v.title;
      const src = v.yt ? `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg` : v.thumb;
      const thumb = src ? `<img src="${src}" alt="${esc(v.brand)} – ${esc(t)}" loading="lazy" width="480" height="360">` : '';
      const data = v.yt ? `data-yt="${v.yt}"` : v.mp4 ? `data-mp4="${v.mp4}"` : `data-vimeo="${v.vimeo}"`;
      const label = `${en ? 'Play' : 'Odtwórz'}: ${esc(v.brand)} – ${esc(t)}`;
      return `<li><button class="video" type="button" ${data} aria-label="${label}">${thumb}<span class="play" aria-hidden="true"></span></button><p><strong>${esc(v.brand)}</strong> ${esc(t)}</p></li>`;
    })
    .join('')}</ul>`;
}

export function faqHtml(items) {
  return `<div class="faq">${items.map((f) => `<details><summary>${esc(f.q)}</summary><div><p>${f.a}</p></div></details>`).join('')}</div>`;
}

export const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function faqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
  };
}

export function crumbs(list) {
  const html = `<nav class="crumbs" aria-label="Okruszki"><ol>${list
    .map((c, i) => (i < list.length - 1 ? `<li><a href="${c.path}">${esc(c.name)}</a></li>` : `<li aria-current="page">${esc(c.name)}</li>`))
    .join('')}</ol></nav>`;
  const schema = {
    '@type': 'BreadcrumbList',
    itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
  return { html, schema };
}

export const formHidden = (lang = 'pl') =>
  site.formKey
    ? `<input type="hidden" name="access_key" value="${site.formKey}"><input type="hidden" name="subject" value="${lang === 'en' ? 'New enquiry from blparda.com (EN)' : 'Nowe zapytanie ze strony blparda.com'}"><input type="hidden" name="from_name" value="blparda.com"><input type="checkbox" name="botcheck" class="hp" tabindex="-1" aria-hidden="true">`
    : '';

// Lista „Rodzaj nagrania”: wartość (trafia do e-maila i do pomiaru) → krótki napis na ekranie
const QUOTE_TYPES = [
  ['', '— wybierz —'],
  ['Reklama radiowa / TV / internet', 'Reklama / spot'],
  ['Zapowiedzi na infolinię (IVR)', 'Infolinia (IVR)'],
  ['E-learning / szkolenie', 'E-learning, szkolenie'],
  ['Film / narracja / prezentacja', 'Film / narracja'],
  ['Dubbing / zwiastun', 'Dubbing / zwiastun'],
  ['Audiobook', 'Audiobook'],
  ['Nagranie po angielsku', 'Nagranie po angielsku'],
  ['Bank głosów – inny lektor lub język', 'Inny lektor lub język'],
  ['Inne', 'Inne'],
];

// Formularz wyceny: 2 pola wymagane (opis i e-mail). Nazwy pól są częścią pomiaru i e-maila do właściciela – nie zmieniać.
// UWAGA: żadnych ukrytych pól tekstowych (pułapek) – autouzupełnianie przeglądarki je wypełnia; ochrona przed spamem to checkbox botcheck.
export function quoteForm(defaultType = '', o = {}) {
  if (!QUOTE_TYPES.some(([v]) => v === defaultType)) throw new Error(`quoteForm: rodzaj nagrania „${defaultType}” nie występuje na liście QUOTE_TYPES`);
  const ph = o.placeholder || 'np. spot radiowy 30 s, radio lokalne, emisja przez miesiąc, potrzebny na piątek';
  return `<form class="qf" data-type="${esc(defaultType)}" data-endpoint="${esc(site.formEndpoint)}" data-mail="${site.email}" data-tel="${site.phoneHref}" data-tel-label="${site.phone}" ${site.formEndpoint ? `action="${esc(site.formEndpoint)}" method="post"` : ''}>
  <div class="full"><label for="f-msg">Co nagrywamy?</label><p class="hint" id="f-msg-hint">Napisz, co to za nagranie, gdzie i jak długo będzie emitowane oraz na kiedy go potrzebujesz.</p><textarea id="f-msg" name="wiadomosc" aria-describedby="f-msg-hint" placeholder="${esc(ph)}" required></textarea></div>
  <div><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" aria-describedby="f-mail-hint" required><p class="hint" id="f-mail-hint">Na ten adres odpiszę.</p></div>
  <div><label for="f-name">Imię <span>(opcjonalnie)</span></label><input id="f-name" name="imie" autocomplete="given-name"></div>
  <div><label for="f-tel">Telefon <span>(opcjonalnie)</span></label><input id="f-tel" name="telefon" type="tel" autocomplete="tel"></div>
  <div><label for="f-type">Rodzaj nagrania <span>(opcjonalnie)</span></label><select id="f-type" name="rodzaj">${QUOTE_TYPES.map(([v, t]) => `<option value="${esc(v)}"${v === defaultType ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
  ${formHidden('pl')}
  <p class="status full" role="status" aria-live="polite" tabindex="-1"></p>
  <div class="full submit-row"><button class="btn btn-primary" type="submit">Wyślij zapytanie</button><p class="reply-time">W dni robocze często odpisuję jeszcze w tej samej godzinie.</p></div>
  <p class="note full">Masz tekst, film albo brief w pliku? Wyślij go e-mailem na <a href="${esc(mailHref(o.topic))}" data-loc="form_note">${site.email}</a> – w formularzu nie da się dodać załącznika.</p>
  <p class="consent full">Administratorem danych jest Błażej Łukasz Parda (${site.email}). Dane z formularza przetwarzam, aby odpowiedzieć na zapytanie i przygotować wycenę (art. 6 ust. 1 lit. b RODO). Więcej w <a href="/polityka-prywatnosci/">polityce prywatności</a>.</p>
</form>`;
}

// Sekcja wyceny. Kolejność w kodzie: nagłówek → formularz → kontakt i argumenty (na telefonie pola są od razu pod nagłówkiem).
// o.contact === false – bez powtórzonego telefonu i e-maila (strona /kontakt/); o.term – inny tekst o terminie (bank głosów, audiobooki);
// o.topic – temat e-maila; o.placeholder – podpowiedź w polu opisu.
export function quoteSection(defaultType = '', heading = '', o = {}) {
  const term = o.term
    ? o.term.charAt(0).toLowerCase() + o.term.slice(1).replace(/\.$/, ',')
    : 'termin – popularne nagrania oddaję zwykle tego samego lub następnego dnia, pilne nawet w ok. 4 godziny w dni robocze,';
  return `<section class="quote" id="wycena"><div class="wrap split quote-grid">
  <div class="quote-head">
    <h2>${nb(heading || 'Opisz nagranie, a odpiszę z wyceną i terminem')}</h2>
    <p class="lead">Wystarczy kilka zdań. Tekst możesz wkleić, ale nie musisz.</p>
  </div>
  ${quoteForm(defaultType, o)}
  <div class="quote-contact">
    ${o.contact === false ? '' : `<p class="lead">Wolisz inaczej?</p>
    <ul class="contact-lines">
      <li>Telefon: <a href="tel:${site.phoneHref}" data-loc="quote">${site.phone}</a> <span>(dni robocze 10:00–21:00)</span></li>
      <li>E-mail: <a href="${esc(mailHref(o.topic))}" data-loc="quote">${site.email}</a></li>
    </ul>`}
    <p class="quote-proof">Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas.</p>
    <h3>Co dostaniesz w odpowiedzi</h3>
    <ul class="ticks">
      <li>konkretną kwotę za Twoje nagranie – dla podanego miejsca i czasu emisji (wystawiam fakturę),</li>
      <li>${term}</li>
      <li>zasady poprawek – ustalamy je przy wycenie, zanim zaczniemy nagranie.</li>
    </ul>
  </div>
</div></section>`;
}

function header(path, lang) {
  const cur = (p) => (path === p ? ' aria-current="page"' : '');
  if (lang === 'en') {
    return `<header class="site-header"><div class="wrap">
  <a class="brand" href="/en/" aria-label="blparda – Błażej Łukasz Parda, Polish voice-over, home"><span class="logo" aria-hidden="true">blparda<span>_</span></span><small>Błażej Łukasz Parda · voice-over</small></a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav class="nav" id="nav" aria-label="Main">
    <a href="/en/#services">Services</a>
    <a href="/en/#demos">Demos</a>
    <a href="/en/#videos">Videos</a>
    <a href="/en/#faq">FAQ</a>
    <a href="/" hreflang="pl" lang="pl" title="Polska wersja">PL</a>
    <a class="btn btn-primary" href="#quote">Get a quote</a>
  </nav>
</div></header>`;
  }
  return `<header class="site-header"><div class="wrap">
  <a class="brand" href="/" aria-label="blparda – Błażej Łukasz Parda, lektor, strona główna"><span class="logo" aria-hidden="true">blparda<span>_</span></span><small>Błażej Łukasz Parda · lektor</small></a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav class="nav" id="nav" aria-label="Główna">
    <div class="nav-drop"><button type="button" aria-expanded="false" aria-controls="nav-uslugi">Usługi</button><span class="nav-label" aria-hidden="true">Usługi</span><ul id="nav-uslugi">${services
      .map((s) => `<li><a href="/${s.slug}/"${cur('/' + s.slug + '/')}>${esc(s.nav)}</a></li>`)
      .join('')}</ul></div>
    <a href="/portfolio/"${cur('/portfolio/')}>Portfolio</a>
    <a href="/cennik/"${cur('/cennik/')}>Cena i wycena</a>
    <a href="/o-mnie/"${cur('/o-mnie/')}>O mnie</a>
    <a href="/kontakt/"${cur('/kontakt/')}>Kontakt</a>
    <a href="/blog/"${path.startsWith('/blog/') ? ' aria-current="page"' : ''}>Poradnik</a>
    <a href="/en/" hreflang="en" lang="en">EN</a>
    <a class="btn btn-primary" href="#wycena">Wyceń nagranie</a>
  </nav>
</div></header>`;
}

function footer(lang, mailTopic = '') {
  const en = lang === 'en';
  const cols = en
    ? `<div><h2>Services</h2><ul><li><a href="/en/#services">Commercials and trailers</a></li><li><a href="/en/#services">E-learning and corporate films</a></li><li><a href="/en/#services">IVR and on-hold messages</a></li><li><a href="/en/#services">Dubbing and localisation</a></li></ul></div>
    <div><h2>More</h2><ul><li><a href="/en/#demos">Audio demos</a></li><li><a href="/en/#videos">Video portfolio</a></li><li><a href="/" hreflang="pl" lang="pl">Polska wersja strony</a></li></ul></div>`
    : `<div><h2>Usługi</h2><ul>${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.nav)}</a></li>`).join('')}</ul></div>
    <div><h2>Strona</h2><ul><li><a href="/portfolio/">Portfolio wideo</a></li><li><a href="/cennik/">Cena i wycena</a></li><li><a href="/o-mnie/">O mnie i studio</a></li><li><a href="/blog/">Poradnik</a></li><li><a href="/en/" hreflang="en">Polish voice over (EN)</a></li><li><a href="/kontakt/">Kontakt</a></li></ul></div>`;
  return `<footer class="site-footer"><div class="wrap">
  <div class="cols">
    <div>
      <h2>Błażej Łukasz Parda – ${en ? 'Polish voice-over' : 'lektor'}</h2>
      <p>${en ? 'Voice-over for commercials, trailers, e-learning, IVR and corporate films. Remote sessions for clients in Poland and worldwide.' : 'Nagrania lektorskie dla reklam, infolinii, e-learningu, filmów i zwiastunów. Nagrywam zdalnie – dla klientów z całej Polski i z zagranicy.'}</p>
      <ul><li><a href="tel:${site.phoneHref}" data-loc="footer">${site.phone}</a></li><li><a href="mailto:${site.email}?subject=${encodeURIComponent(en ? 'Enquiry from blparda.com' : 'Zapytanie ze strony blparda.com')}" data-loc="footer">${site.email}</a></li></ul>
    </div>
    ${cols}
  </div>
  <div class="legal"><span>© ${new Date().getFullYear()} Błażej Łukasz Parda</span><span><a href="${en ? '/en/privacy/' : '/polityka-prywatnosci/'}">${en ? 'Privacy and cookies' : 'Polityka prywatności i cookies'}</a> · <button type="button" class="linklike" data-consent-open>${en ? 'Cookie settings' : 'Ustawienia cookies'}</button></span></div>
</div></footer>
<div class="mobile-bar">${telLink('mobile_bar', en ? 'Call' : 'Zadzwoń')}<a class="btn btn-ghost" href="${esc(mailHref(mailTopic, lang))}" data-loc="mobile_bar">${icon.mail}${en ? 'Email' : 'E-mail'}</a><a class="btn btn-primary" href="${en ? '#quote' : '#wycena'}">${en ? 'Get a quote' : 'Wyceń'}</a></div>
<div class="consent-bar" id="consent" hidden role="dialog" aria-label="${en ? 'Cookies' : 'Pliki cookies'}">
  <p>${en ? 'With your consent I use Google cookies for statistics and ad personalisation. You can change your choice in the footer.' : 'Za Twoją zgodą używam cookies Google do statystyk i personalizacji reklam. Zgodę zmienisz w stopce.'} <a href="${en ? '/en/privacy/#cookies' : '/polityka-prywatnosci/#cookies'}">${en ? 'Details' : 'Szczegóły'}</a></p>
  <div class="actions"><button class="btn btn-dark" type="button" data-consent="all">${en ? 'Accept' : 'Akceptuję'}</button><button class="btn btn-dark" type="button" data-consent="necessary">${en ? 'Necessary only' : 'Tylko niezbędne'}</button></div>
</div>`;
}

export const orgSchema = () => ({
  '@type': 'OnlineBusiness',
  '@id': abs('/#studio'),
  name: 'Błażej Łukasz Parda – nagrania lektorskie',
  url: abs('/'),
  logo: abs('/assets/logo.png'),
  image: img(site.portrait),
  telephone: site.phone,
  email: site.email,
  areaServed: [{ '@type': 'Country', name: 'Poland' }, 'Worldwide'],
  knowsLanguage: ['pl', 'en'],
  founder: { '@id': abs('/#person') },
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phone, email: site.email, availableLanguage: ['pl', 'en'], hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '21:00' } },
});
export const personSchema = () => ({
  '@type': 'Person',
  '@id': abs('/#person'),
  name: site.person,
  jobTitle: 'Lektor',
  image: img(site.portrait),
  url: abs('/o-mnie/'),
  worksFor: { '@id': abs('/#studio') },
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
});

export function page({ path, title, description, body, schema = [], lang = 'pl', ogType = 'website', alt = null, noindex = false, mailTopic = '' }) {
  const graph = { '@context': 'https://schema.org', '@graph': [orgSchema(), personSchema(), ...schema] };
  const gtm = site.gtm;
  const ads = site.ads;
  const hreflang = alt ? `<link rel="alternate" hreflang="pl" href="${abs(alt.pl)}"><link rel="alternate" hreflang="en" href="${abs(alt.en)}"><link rel="alternate" hreflang="x-default" href="${abs(alt.en)}">` : '';
  const fix = (h) => (body.includes('id="wycena"') || body.includes('id="quote"') ? h : h.replaceAll('href="#wycena"', 'href="/kontakt/#wycena"').replaceAll('href="#quote"', 'href="/en/#quote"'));
  return fix(`<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="Dpt86cPtvtsHiecBJptGSQJvLO6xVwMysK4AHG1pnJc">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${path === '/404.html' ? '' : `<link rel="canonical" href="${abs(path)}">`}
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${hreflang}
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'pl_PL'}">
${alt ? `<meta property="og:locale:alternate" content="${lang === 'en' ? 'pl_PL' : 'en_GB'}">` : ''}
<meta property="og:site_name" content="${lang === 'en' ? 'Błażej Łukasz Parda – Polish voice-over' : 'Błażej Łukasz Parda – lektor'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${img(site.ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${lang === 'en' ? 'Błażej Łukasz Parda – Polish voice-over' : 'Błażej Łukasz Parda – lektor radiowy i telewizyjny'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#18202e">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/bricolage-2.woff2" as="font" type="font/woff2" crossorigin>
${lang === 'en' ? '' : '<link rel="preload" href="/assets/fonts/bricolage-1.woff2" as="font" type="font/woff2" crossorigin>\n'}<link rel="stylesheet" href="/assets/fonts/fonts.css?v=${V.fonts}">
<link rel="stylesheet" href="/assets/style.css?v=${V.css}">
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}var c=null;try{c=localStorage.getItem('consent')}catch(e){}gtag('consent','default',{ad_storage:c||'denied',ad_user_data:c||'denied',ad_personalization:c||'denied',analytics_storage:c||'denied',wait_for_update:500});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);</script>
${ads ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${ads.id}"></script>
<script>gtag('js',new Date());gtag('config','${ads.id}');window.adsConv=${JSON.stringify({ lead: ads.lead, phone: ads.phone, email: ads.email })};</script>` : ''}
${gtm ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');</script>` : ''}
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${gtm ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtm}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : ''}
<a class="skip" href="#main">${lang === 'en' ? 'Skip to content' : 'Przejdź do treści'}</a>
<div class="lang-hint" id="lang-hint" hidden lang="${lang === 'en' ? 'pl' : 'en'}"><div class="wrap"><span>${lang === 'en' ? 'Ta strona jest też dostępna po polsku.' : 'This site is also available in English.'}</span> <a href="${lang === 'en' ? (alt && alt.pl ? alt.pl : '/') : (alt && alt.en ? alt.en : '/en/')}" hreflang="${lang === 'en' ? 'pl' : 'en'}" data-lang-go>${lang === 'en' ? 'Wersja polska' : 'English version'}</a> <button type="button" data-lang-close aria-label="${lang === 'en' ? 'Zamknij' : 'Close'}">×</button></div></div>
${header(path, lang)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(lang, mailTopic)}
<script src="/assets/main.js?v=${V.js}" defer></script>
${site.cfBeacon ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${site.cfBeacon}"}'></script>` : ''}
</body>
</html>
`);
}
