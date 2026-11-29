import { site } from './config.mjs';
import fs from 'node:fs';
import crypto from 'node:crypto';
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(new URL('./assets/' + f, import.meta.url))).digest('hex').slice(0, 8);
const V = { css: ver('style.css'), js: ver('main.js') };
import { services, videos } from './content.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (p) => site.url + p;

const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
};
export { icon };

export const telLink = (loc = 'page', label = `Zadzwoń: ${site.phoneShort}`, cls = 'btn btn-ghost') =>
  `<a class="${cls}" href="tel:${site.phoneHref}" data-loc="${loc}">${icon.phone}${label}</a>`;

export function bandcamp(album, title = 'Próbki nagrań') {
  return `<iframe title="${esc(title)}" loading="lazy" src="https://bandcamp.com/EmbeddedPlayer/album=${album}/size=large/bgcol=ffffff/linkcol=b02a13/artwork=none/tracklist=true/transparent=true/" seamless></iframe>`;
}

export function player(album, title, note = 'Odtwarzacz Bandcamp') {
  return `<div class="player"><div class="player-head"><h2>${esc(title)}</h2><span>${note}</span></div>${bandcamp(album, title)}</div>`;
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

export function videoGrid(list = videos) {
  return `<ul class="videos">${list
    .map((v) => {
      const src = v.yt ? `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg` : v.thumb;
      const thumb = src ? `<img src="${src}" alt="" loading="lazy" width="480" height="360">` : '';
      const data = v.yt ? `data-yt="${v.yt}"` : v.mp4 ? `data-mp4="${v.mp4}"` : `data-vimeo="${v.vimeo}"`;
      return `<li><button class="video" type="button" ${data} aria-label="Odtwórz: ${esc(v.title)}">${thumb}<span class="play" aria-hidden="true"></span></button><p><strong>${esc(v.brand)}</strong> ${esc(v.title)}</p></li>`;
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

export function quoteForm(defaultType = '') {
  const opts = ['Reklama radiowa / TV / internet', 'Zapowiedzi na infolinię (IVR)', 'E-learning / szkolenie', 'Film / narracja / prezentacja', 'Dubbing / zwiastun', 'Nagranie po angielsku', 'Inne'];
  return `<form class="qf" data-endpoint="${esc(site.formEndpoint)}" data-mail="${site.email}" ${site.formEndpoint ? `action="${esc(site.formEndpoint)}" method="post"` : ''}>
  <div><label for="f-name">Imię i nazwisko</label><input id="f-name" name="imie" autocomplete="name" required></div>
  <div><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" required></div>
  <div><label for="f-tel">Telefon <span>(opcjonalnie)</span></label><input id="f-tel" name="telefon" type="tel" autocomplete="tel"></div>
  <div><label for="f-type">Rodzaj nagrania</label><select id="f-type" name="rodzaj">${opts.map((o) => `<option${o === defaultType ? ' selected' : ''}>${o}</option>`).join('')}</select></div>
  <div class="full"><label for="f-use">Gdzie będzie emitowane? <span>(np. radio lokalne, YouTube, centrala, szkolenie wewnętrzne)</span></label><input id="f-use" name="pole_eksploatacji"></div>
  <div class="full"><label for="f-msg">Tekst lub opis projektu <span>(wklejenie tekstu nie jest obowiązkowe)</span></label><textarea id="f-msg" name="wiadomosc" required></textarea></div>
  <div class="hp" aria-hidden="true"><label for="f-www">Strona firmy</label><input id="f-www" name="firma_www" tabindex="-1" autocomplete="off"></div>
  <p class="consent full">Wysyłając formularz, przekazujesz dane w celu przygotowania wyceny. Szczegóły w <a href="/polityka-prywatnosci/">polityce prywatności</a>.</p>
  <div class="full"><button class="btn btn-primary" type="submit">Wyślij zapytanie o wycenę</button></div>
  <p class="status full" role="status" aria-live="polite"></p>
</form>`;
}

export function quoteSection(defaultType = '', heading = 'Wyślij tekst, a odpiszę z wyceną i terminem') {
  return `<section class="quote" id="wycena"><div class="wrap split">
  <div>
    <h2>${heading}</h2>
    <p class="lead">Napisz, co nagrywamy i gdzie nagranie będzie emitowane. Wolisz porozmawiać? Zadzwoń — w dni robocze odbieram w godzinach 10:00–21:00.</p>
    <ul class="contact-lines">
      <li>Telefon: <a href="tel:${site.phoneHref}" data-loc="quote">${site.phone}</a></li>
      <li>E-mail: <a href="mailto:${site.email}?subject=Zapytanie%20o%20nagranie" data-loc="quote">${site.email}</a></li>
    </ul>
    <p class="muted" style="color:#9ea8b8">Popularne nagrania oddaję zwykle tego samego lub następnego dnia. Pilne — nawet w około 4 godziny.</p>
  </div>
  ${quoteForm(defaultType)}
</div></section>`;
}

function header(path) {
  const cur = (p) => (path === p ? ' aria-current="page"' : '');
  return `<header class="site-header"><div class="wrap">
  <a class="brand" href="/" aria-label="blparda – Błażej Łukasz Parda, lektor, strona główna"><span class="logo" aria-hidden="true">blparda<span>_</span></span><small>Błażej Łukasz Parda · lektor</small></a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav class="nav" id="nav" aria-label="Główna">
    <div class="nav-drop"><button type="button" aria-expanded="false">Usługi</button><ul>${services
      .map((s) => `<li><a href="/${s.slug}/"${cur('/' + s.slug + '/')}>${esc(s.nav)}</a></li>`)
      .join('')}</ul></div>
    <a href="/portfolio/"${cur('/portfolio/')}>Portfolio</a>
    <a href="/cennik/"${cur('/cennik/')}>Cennik</a>
    <a href="/o-mnie/"${cur('/o-mnie/')}>O mnie</a>
    <a href="/blog/"${path.startsWith('/blog/') ? ' aria-current="page"' : ''}>Poradnik</a>
    <a href="/en/" hreflang="en" lang="en"${cur('/en/')}>EN</a>
    <a class="btn btn-primary" href="${path === '/en/' ? '#quote' : '#wycena'}">${path === '/en/' ? 'Get a quote' : 'Bezpłatna wycena'}</a>
  </nav>
</div></header>`;
}

function footer(lang) {
  return `<footer class="site-footer"><div class="wrap">
  <div class="cols">
    <div>
      <h2>Błażej Łukasz Parda — lektor</h2>
      <p>Nagrania lektorskie dla reklam, infolinii, e-learningu, filmów i zwiastunów. Studio zdalne — pracuję z klientami z całej Polski i z zagranicy.</p>
      <ul><li><a href="tel:${site.phoneHref}" data-loc="footer">${site.phone}</a></li><li><a href="mailto:${site.email}" data-loc="footer">${site.email}</a></li></ul>
    </div>
    <div><h2>Usługi</h2><ul>${services.map((s) => `<li><a href="/${s.slug}/">${esc(s.nav)}</a></li>`).join('')}</ul></div>
    <div><h2>Strona</h2><ul><li><a href="/portfolio/">Portfolio wideo</a></li><li><a href="/cennik/">Cennik i wycena</a></li><li><a href="/o-mnie/">O mnie i studio</a></li><li><a href="/blog/">Poradnik</a></li><li><a href="/en/" hreflang="en">Polish voice over (EN)</a></li><li><a href="/kontakt/">Kontakt</a></li></ul></div>
  </div>
  <div class="legal"><span>© ${new Date().getFullYear()} Błażej Łukasz Parda</span><a href="/polityka-prywatnosci/">Polityka prywatności i cookies</a></div>
</div></footer>
<div class="mobile-bar">${telLink('mobile_bar', lang === 'en' ? 'Call' : 'Zadzwoń')}<a class="btn btn-primary" href="${lang === 'en' ? '#quote' : '#wycena'}">${lang === 'en' ? 'Get a quote' : 'Wycena'}</a></div>
<div class="consent-bar" id="consent" hidden role="dialog" aria-label="Pliki cookies">
  <p>${lang === 'en' ? 'I use cookies to measure traffic and the effectiveness of ads. You can accept them or keep only the necessary ones.' : 'Używam plików cookies do mierzenia ruchu i skuteczności reklam. Możesz je zaakceptować albo zostawić tylko niezbędne.'} <a href="/polityka-prywatnosci/">${lang === 'en' ? 'Details' : 'Szczegóły'}</a></p>
  <div class="actions"><button class="btn btn-primary" data-consent="all">${lang === 'en' ? 'Accept' : 'Akceptuję'}</button><button class="btn btn-ghost" data-consent="necessary">${lang === 'en' ? 'Necessary only' : 'Tylko niezbędne'}</button></div>
</div>`;
}

export const orgSchema = () => ({
  '@type': 'ProfessionalService',
  '@id': abs('/#studio'),
  name: 'Błażej Łukasz Parda – nagrania lektorskie',
  url: abs('/'),
  image: site.portrait,
  telephone: site.phone,
  email: site.email,
  priceRange: '$$',
  areaServed: [{ '@type': 'Country', name: 'Polska' }, 'Worldwide'],
  knowsLanguage: ['pl', 'en'],
  founder: { '@id': abs('/#person') },
  sameAs: site.sameAs,
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '21:00' }],
});
export const personSchema = () => ({
  '@type': 'Person',
  '@id': abs('/#person'),
  name: site.person,
  jobTitle: 'Lektor',
  image: site.portrait,
  url: abs('/o-mnie/'),
  worksFor: { '@id': abs('/#studio') },
});

export function page({ path, title, description, body, schema = [], lang = 'pl', ogType = 'website', alt = null, noindex = false }) {
  const graph = { '@context': 'https://schema.org', '@graph': [orgSchema(), personSchema(), ...schema] };
  const gtm = site.gtm;
  const hreflang = alt ? `<link rel="alternate" hreflang="pl" href="${abs(alt.pl)}"><link rel="alternate" hreflang="en" href="${abs(alt.en)}"><link rel="alternate" hreflang="x-default" href="${abs(alt.pl)}">` : '';
  const fix = (h) => (body.includes('id="wycena"') || body.includes('id="quote"') ? h : h.replaceAll('href="#wycena"', 'href="/kontakt/#wycena"'));
  return fix(`<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(path)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${hreflang}
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'pl_PL'}">
<meta property="og:site_name" content="Błażej Łukasz Parda – lektor">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${site.portrait}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#18202e">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&amp;display=swap">
<link rel="stylesheet" href="/assets/style.css?v=${V.css}">
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}var c=null;try{c=localStorage.getItem('consent')}catch(e){}gtag('consent','default',{ad_storage:c||'denied',ad_user_data:c||'denied',ad_personalization:c||'denied',analytics_storage:c||'denied',wait_for_update:500});gtag('set','ads_data_redaction',true);</script>
${gtm ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');</script>` : ''}
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${gtm ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtm}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : ''}
<a class="skip" href="#main">${lang === 'en' ? 'Skip to content' : 'Przejdź do treści'}</a>
${header(path)}
<main id="main">
${body}
</main>
${footer(lang)}
<script src="/assets/main.js?v=${V.js}" defer></script>
</body>
</html>
`);
}
