# Przegląd końcowy: angielska strona /en/

Data: 29.11.2026. Sprawdzone: `build.mjs` (blok `// ---------- English ----------`), `src/layout.mjs`, `src/content.mjs`, `src/assets/main.js`, zbudowany `public/en/index.html`, podgląd http://localhost:8080/en/ w Chrome (Playwright, 1366 px i 390 px). Fakty sprawdzone z `docs/fakty-o-firmie.md`. Plików strony nie zmieniałem.

**Werdykt:** angielski jest poprawny i naturalny, a strona działa: kotwice, formularz, menu mobilne i brak przewijania w poziomie przy 390 px. Przed startem trzeba jednak naprawić 3 rzeczy:
1. **Filmy:** strona EN pokazuje inne filmy i w innej kolejności niż polska strona główna. Do tego podpisy są po polsku.
2. **Polskie teksty na stronie EN:** nazwy utworów w 3 odtwarzaczach, komunikaty formularza, temat i treść maila wysyłanego z formularza, polityka prywatności tylko po polsku.
3. **Brakuje elementów, które budują zaufanie i są na wersji PL:** pasek klientów, „How it works” oraz pytania FAQ o tekst do wyceny, inne języki i gotową reklamę.

Priorytety: **P0** – przed publikacją (wymóg właściciela lub polski tekst widoczny od razu), **P1** – przed uruchomieniem Google Ads, **P2** – warto zrobić, **P3** – kosmetyka.

---

## 1. Filmy: te same i w tej samej kolejności co „Reklamy z moim głosem”

| Priorytet | Problem | Plik:miejsce | Gotowa poprawka (exact code/text) |
|---|---|---|---|
| P0 | EN używa własnej listy `enVideos` (Spider-Man, DC Super-Pets, Klarna, BIC zza kulis, BNP, Kingston): 6 filmów zamiast 12, w innej kolejności. | `build.mjs`, blok EN, linia `const enVideos = pickVideos([...])` | Zamień tę linię na kod z **Załącznika A1**: `const enVideos = pickVideos(homeVideos);` + ostrzeżenie o brakującym `titleEn`. `homeVideos` jest już importowane w linii 5. Sprawdziłem: daje dokładnie 12 pozycji w kolejności Klarna → LEGO DREAMZzz. |
| P0 | Podpisy i `aria-label` filmów są po polsku, np. „Reklama Klarna – gotowy spot”, „Play: Bankowość Premium w Banku BNP Paribas”. | `src/content.mjs`: tablica `videos`; `src/layout.mjs`: `videoGrid()` | Dodaj pole `titleEn` do 12 filmów (**tabela 1a**) i zmień `videoGrid()` według **Załącznika A2**. |
| P0 | Nagłówek „Watch: projects with my voice” nie odpowiada polskiemu „Reklamy z moim głosem”. Brak informacji, że spoty są po polsku. Link do portfolio nie mówi, że strona jest po polsku. | `build.mjs`, EN, `<section id="videos">` | Kod sekcji w **Załączniku A3**. |
| P1 | Spot Klarny: w faktach jest „do potwierdzenia: zgoda na publikację pełnego spotu Klarny”. Po zmianie spot będzie na 1. miejscu również na EN. | `docs/fakty-o-firmie.md` | Potwierdzić zgodę u Błażeja przed startem obu wersji językowych. Jeśli jej nie ma, usunąć `'klarna-tv'` z `homeVideos`. EN zmieni się automatycznie. |
| P3 | Po zmianie z siatki EN znikną zwiastuny Spider-Man i DC. To mocne argumenty dla klienta z zagranicy. | `build.mjs`, EN hero | Zostają w `hero-proof` i w nowym linku do portfolio („incl. film trailers”). Nic więcej nie trzeba – wymóg właściciela jest ważniejszy. |

### 1a. Angielskie tytuły (`titleEn`) dla 12 filmów z `homeVideos`

Podpis pokaże się jako **Marka** + `titleEn` (marka pogrubiona, jak na PL). Przy filmach Klarna, Kingston i BIC tytuł nie powtarza marki, bo jest już pogrubiona obok.

| # | id w `videos` | brand (bez zmian) | Tytuł PL | `titleEn` (dopisz do obiektu) |
|---|---|---|---|---|
| 1 | `klarna-tv` | Klarna | Reklama Klarna – gotowy spot | `titleEn: 'TV commercial (Polish version)'` |
| 2 | `PGfKrHPOImQ` | Sinupret | Sinupret extract – extra siła w leczeniu zatok | `titleEn: 'Sinupret extract – extra strength for sinus treatment'` |
| 3 | `9GuMhSLXCWE` | Josera | Josera – karmy dla najbardziej wymagających psów | `titleEn: 'Josera – food for the most demanding dogs'` |
| 4 | `jfCY93nyji8` | Energa Obrót | Nowa kampania Energi Obrót – Moc równowagi… | `titleEn: 'New Energa Obrót campaign – “The power of balance in your ecosystem”'` |
| 5 | `1051992283` | Kingston Technology | Kingston – film wizerunkowy (PL) | `titleEn: 'Corporate image film (Polish version)'` |
| 6 | `lnwdzMU5hLw` | Refordog | Refordog – krople na pchły i kleszcze dla psów | `titleEn: 'Refordog – flea and tick drops for dogs'` |
| 7 | `R7EqAzZ-qLU` | Jemy Eko | Przestaw się na eko! | `titleEn: '“Switch to eco!”'` |
| 8 | `bic-tv` | BIC | Reklama telewizyjna BIC | `titleEn: 'TV commercial (Polish version)'` |
| 9 | `ochnik-2` | Ochnik | Ochnik – „Życie to podróż” | `titleEn: 'Ochnik – “Life is a journey” campaign'` |
| 10 | `irobot-roomba` | iRobot | Roomba Combo j7+ – reklama z dubbingiem postaci | `titleEn: 'Roomba Combo j7+ – commercial with dubbed characters'` |
| 11 | `cRsVrhx_XRo` | BNP Paribas | Bankowość Premium w Banku BNP Paribas | `titleEn: 'Premium Banking at BNP Paribas'` |
| 12 | `AB5g9hcgaOI` | Cartoon Network | LEGO DREAMZzz – nowy serial | `titleEn: 'LEGO DREAMZzz – new series promo'` |

Przykład wpisu po zmianie:
```js
{ id: 'klarna-tv', mp4: '/media/klarna.mp4', thumb: '/media/klarna.jpg', cat: 'reklamy', brand: 'Klarna', title: 'Reklama Klarna – gotowy spot', titleEn: 'TV commercial (Polish version)' },
```

---

## 2. Polskie teksty widoczne na /en/

| Priorytet | Problem | Plik:miejsce | Gotowa poprawka (exact code/text) |
|---|---|---|---|
| P0 | **Nazwy utworów w 3 odtwarzaczach** (34 pozycje) są po polsku, np. „Qarson – reklama”, „Hertz – wynajem samochodów, infolinia”, „„Spider-Man: Bez drogi do domu” – zwiastun”. To pierwsza rzecz, którą widać obok H1. | `src/content.mjs`: `albums`; `src/layout.mjs`: `bandcamp()` | Dodaj `tracksEn` do każdego albumu (**Załącznik B1**). W `bandcamp()` zamień `const list = a ? a.tracks : [];` na `const list = a ? (en && a.tracksEn ? a.tracksEn : a.tracks) : [];` |
| P0 | **Komunikaty formularza** po polsku: „Otwieram program pocztowy z gotową wiadomością…” (sprawdzone w przeglądarce po wysłaniu), „Wysyłam…”, „Dziękuję! Wiadomość dotarła…”, „Nie udało się wysłać formularza…”. | `src/assets/main.js`, sekcja „Formularz wyceny” | Słownik zależny od `document.documentElement.lang` (**Załącznik C**). |
| P0 | **Temat maila** z formularza: „Zapytanie o nagranie: Commercial…”, a w treści polskie klucze: `imie:`, `rodzaj:`, `termin:`, `pole eksploatacji:`, `wiadomosc:`. Klient z zagranicy widzi to w swoim programie pocztowym przed wysłaniem. | `src/assets/main.js`, `lines.push(...)` i `encodeURIComponent('Zapytanie o nagranie: ' + type)` | Załącznik C: na EN temat to `Polish voice-over enquiry: <typ>`, a etykiety to Name / Email / Phone / Type of recording / Deadline / Usage / Message. Nazwy pól (`name=`) zostają, więc Formspree i skrzynka Błażeja dostają te same klucze co z PL. |
| P1 | Tytuły iframe tworzone przez JS: zapasowe „Film” i „Próbki nagrań”. Iframe wideo dostaje też tytuł „Play: …”, co jest złym tytułem dla czytnika ekranu. | `main.js`: `f.title = b.getAttribute('aria-label') \|\| 'Film'`; `f.title = b.getAttribute('data-title') \|\| 'Próbki nagrań'` | Załącznik C: `f.title = (b.getAttribute('aria-label') \|\| '').replace(/^(Play\|Odtwórz): /, '') \|\| T.video;` oraz `\|\| T.samples`. |
| P1 | **Polityka prywatności tylko po polsku.** Linki: zgoda w formularzu („privacy policy (in Polish)”), stopka („Privacy and cookies (PL)”), banner cookies („Details”). Przy zbieraniu danych od osób spoza Polski informacja powinna być w zrozumiałym dla nich języku. Strona docelowa Google Ads też powinna mieć czytelną politykę. | `build.mjs` (nowa strona), `src/layout.mjs` `footer()`, formularz EN | Utwórz `/en/privacy/` (**Załącznik D**: gotowy kod z pełnym tłumaczeniem) i podmień 3 linki (D2). |
| P2 | Link „Polska wersja strony” w stopce nie ma `lang="pl"`. Czytnik ekranu przeczyta go z angielską wymową. | `src/layout.mjs`, `footer()`, kolumna „More” | `<li><a href="/" hreflang="pl" lang="pl">Polska wersja strony</a></li>` |
| P2 | Nagłówki odtwarzaczy „Narration PL and EN”, „IVR PL and EN”, „Polish demo” – skróty PL/EN wyglądają jak kody, nie jak tekst dla klienta. | `build.mjs`, EN, wywołania `player(...)` | `player(site.albums.portfolio, 'Polish demo reel', 'commercials, narration, trailers', 'demos', 'en')`; `player(site.albums.narracja, 'Narration – Polish and English', 'corporate, e-learning', '', 'en', 'h3')`; `player(site.albums.infolinia, 'IVR – Polish and English', 'phone systems', '', 'en', 'h3')` (zob. też p. 3 – h3). |
| P3 | Okruszki („Okruszki”, „Strona główna”) – **nie występują** na /en/ (strona nie używa `crumbs()`). Strona 404 jest tylko po polsku, więc ktoś, kto pomyli adres /en/…, trafi na polski tekst. | `build.mjs`, blok 404 | Opcjonalnie dopisz pod polskim tekstem: `<p class="lead" lang="en">Page not found. Go to the <a style="color:#ffd39a" href="/en/">English page</a>.</p>` |
| — | Sprawdzone i poprawne: skip link, menu, przyciski banera cookies, pasek mobilny („Call” / „Get a quote”), etykiety pól, opcje selecta, `aria-label` logo, fasada audio („Play samples”, „15 recordings · Bandcamp player”, „and 8 more”), temat linku mailto w sekcji kontaktu („Polish voice over quote”). | | |

---

## 3. Jakość angielskiego, fakty, struktura, SEO i Google Ads

| Priorytet | Problem | Plik:miejsce | Gotowa poprawka (exact code/text) |
|---|---|---|---|
| P1 | **Title** (57 zn.) nie zawiera dokładnej frazy „polish voice actor”, a „B. Ł. Parda” jest nieczytelne dla obcokrajowca. | `build.mjs`, EN, `emit(... title: ...)` | `title: 'Polish Voice Over & Polish Voice Actor – Native Male \| Parda'` (60 zn.) |
| P1 | **Description** (155 zn. – długość OK) nie zawiera „voice actor”. | jw. `description` | `description: 'Native Polish voice actor with a deep, warm male voice and 15+ years in radio and TV. Commercials, trailers, e-learning, IVR. Live sessions. Get a quote.'` (153 zn.) |
| P1 | **Brak paska klientów** – na PL jest zaraz pod hero. Dla ruchu z Ads to najsilniejszy sygnał zaufania. | `build.mjs`, EN, między `</section>` hero a `<section id="videos">` | `<div class="clients"><div class="wrap">\n  <p>Brands and broadcasters that have used my voice:</p>\n  <ul>${clients.map((c) => \`<li>${esc(c)}</li>\`).join('')}</ul>\n</div></div>` (`clients` jest już importowane). |
| P1 | **Brak „Jak wygląda współpraca”** (na PL są 4 kroki). Klient z zagranicy chce wiedzieć, jak wygląda proces i że do wyceny nie trzeba gotowego tekstu. | `build.mjs`, EN, po sekcji „A real voice, not AI” | Kod w **Załączniku E1**. Przy okazji usuń `class="alt"` z `<section id="faq">`, żeby tła sekcji dalej się przeplatały. |
| P1 | **FAQ: 5 pytań na EN, 7 na PL.** Brakuje: „tekst nie jest potrzebny do wyceny”, inne języki (bank głosów), gotowa reklama z muzyką (produkcja – jest w faktach, brak na EN). | `build.mjs`, EN, `const faq = [...]` | Dopisz 3 pozycje z **Załącznika E2**. FAQPage w schema zaktualizuje się sam. |
| P1 | „Prices are quoted net of VAT” – brzmi, jakby cena była „pomniejszona o VAT”. Dla klientów spoza Polski sposób rozliczenia VAT zależy od kraju (fakty mówią tylko „netto + 23% VAT”). | `build.mjs`, EN, FAQ „How do you price a job?” | `a: 'It depends on usage (online, social media, radio, TV, in-store, IVR, internal training), script length and licence period – and, for other languages, on the voice. Send me the details and I’ll reply with a quote. Prices are quoted net, excluding VAT; VAT is added where applicable.'` **Do potwierdzenia przez Błażeja lub księgowego:** jak fakturuje firmy z UE i spoza UE i w jakiej walucie. Nie dopisywać, dopóki nie potwierdzi. |
| P2 | Hero: „My voice is heard in work for…” brzmi nienaturalnie. Lead nie mówi, że nagrywa też po angielsku i dla agencji z całego świata (to jest w faktach). | `build.mjs`, EN, hero `.lead` i `.hero-proof` | Lead: `I’m Błażej Łukasz Parda, a Polish radio and TV voice actor with over 15 years of experience. Commercials, trailers, e-learning, IVR and narration in Polish (and English) – recorded in my own studio, with live remote direction for agencies and studios worldwide, and usually delivered the same or the next day.` Proof: `Polish trailer voice for <strong>“Spider-Man: No Way Home”</strong> and <strong>“DC League of Super&#8209;Pets”</strong> (Warner Bros.). Brands that have used my voice include <strong>Klarna, BIC, BNP Paribas, DHL Express, L’Oréal, Renault Group and Cartoon Network</strong>.` (`&#8209;` = łącznik niełamiący; teraz „Super-” i „Pets” rozdzielają się na dwie linie – widać na zrzucie 1366 px). |
| P2 | Mieszana pisownia: „voice over” (H1, stopka) i „voice-over” (usługi, FAQ, stopka). | `build.mjs` EN, `layout.mjs` stopka EN | Zostaw „Polish voice over” w title i H1 (fraza z wyszukiwarki). W zwykłym tekście pisz rzeczownik „voice-over”: stopka `<h2>Błażej Łukasz Parda – Polish voice-over</h2>`, `brand aria-label="… Polish voice-over, home"`, `<small>… · voice-over</small>`. |
| P2 | Poprawki językowe (en_GB, bo `og:locale=en_GB` i „localisation/licence”). | `build.mjs` EN | „Movie trailers and promos” → `Film trailers and promos`; „Most common jobs are delivered the same or the next day.” → `Most standard jobs are delivered the same day or the next day.`; „WAV or MP3 for broadcast and online” → `Broadcast-ready WAV or MP3 for TV, radio and online`; „English voice-over as well as Polish” → `Voice-over in English as well as Polish`; „Studio” (H2) → `My studio`; „and a clear licence for the media and period you need” → `and a clear licence covering the media and term you need`. |
| P2 | Lista usług EN nie zawiera produkcji gotowej reklamy (copywriting, muzyka, miks) ani banku głosów – oba są w ofercie PL i w faktach. | `build.mjs` EN, `<ul class="ticks">` w „What I record” | Dopisz: `<li>Complete radio ads: script help, licensed music, mix and mastering</li>` oraz `<li>Other languages: native voices from my partner network, from German to Finnish</li>` |
| P2 | Mikrofon: dla klienta z USA czy UK nazwiska Joe Cipriano i Ben Patrick Johnson to mocny argument, a są w faktach. | `build.mjs` EN, lista „Studio” | `<li>Sennheiser MKH 416 microphone – a favourite of US promo voices such as Joe Cipriano (NBC/ABC) and Ben Patrick Johnson (CBS/FOX)</li>` |
| P2 | Sekcja kontaktowa „Send me your script” sugeruje, że tekst jest wymagany (fakty: „wysłanie tekstu nie jest obowiązkowe”). | `build.mjs` EN, `<section class="quote">` | H2: `Send me your script – or just a brief`; lead: `Tell me what we’re recording, where it will be used and when you need it. No final script yet? A short description is enough. I’ll reply with a quote and a delivery time.` |
| P2 | **Hierarchia nagłówków**: odtwarzacze „Narration…” i „IVR…” to `h2` wewnątrz sekcji z `h2` „A real voice, not AI”. | `build.mjs` EN, 2 wywołania `player()` | Dodaj 6. argument `'h3'` (kod w tabeli 2). |
| P2 | `og:site_name` na EN = „Błażej Łukasz Parda – lektor”. Brak `og:locale:alternate`. | `src/layout.mjs`, `page()` | `<meta property="og:site_name" content="${lang === 'en' ? 'Błażej Łukasz Parda – Polish voice-over' : 'Błażej Łukasz Parda – lektor'}">` oraz pod `og:locale`: `${alt ? \`<meta property="og:locale:alternate" content="${lang === 'en' ? 'pl_PL' : 'en_GB'}">\` : ''}` |
| P2 | JSON-LD na EN: tylko polskie nazwy (`name: '… – nagrania lektorskie'`, `jobTitle: 'Lektor'`, `areaServed: 'Polska'`). Brak `WebPage` z `inLanguage: 'en'`. | `build.mjs` EN `schema:`; `layout.mjs` `orgSchema()` | EN: `schema: [faqSchema(faq), { '@type': 'WebPage', '@id': abs('/en/#webpage'), url: abs('/en/'), name: 'Polish Voice Over & Polish Voice Actor', inLanguage: 'en', about: { '@id': abs('/#person') }, isPartOf: { '@id': abs('/#website') } }]`. W `orgSchema()`: `{ '@type': 'Country', name: 'Poland' }` (schema.org i tak jest po angielsku). |
| P2 | `hreflang="x-default"` wskazuje na `/` (PL). Dla użytkowników z innym językiem (np. agencja z Niemiec lub Czech) lepsza jest wersja angielska. | `src/layout.mjs`, `page()`, zmienna `hreflang` | `<link rel="alternate" hreflang="x-default" href="${abs(alt.en)}">` – dotyczy obu stron, więc zmiana zachowuje wzajemne powiązanie. Reszta jest poprawna: canonical `/en/`, pl↔en wzajemnie, `html lang="en"`, `og:locale=en_GB`, `/en/` w sitemap. |
| P2 | Formularz EN nie ma pola telefonu (PL ma) ani opcji „English voice-over” i „Complete radio ad”. `autocomplete="given-name"` przy etykiecie „Name” (pełne imię i nazwisko). Pole Deadline nie ma podpowiedzi ze strefą czasową. | `build.mjs` EN, `const opts` i `const form` | Kod w **Załączniku E3**. |
| P2 | **og:image** wskazuje na `images.squarespace-cdn.com`. Po wyłączeniu Squarespace obrazek w udostępnieniach (EN i PL) zniknie. | `src/config.mjs`, `portrait` | Skopiować zdjęcie do `src/assets/img/blazej-parda.jpg` i ustawić `portrait: 'https://www.blparda.com/assets/img/blazej-parda.jpg'`. |
| P3 | Język w menu „PL” bez opisu dla czytnika ekranu. | `src/layout.mjs`, `header()` EN | `<a href="/" hreflang="pl" lang="pl" title="Polska wersja">PL</a>` |
| P3 | Banner cookies: „You can change your choice in the footer.” jest mało konkretne. | `src/layout.mjs`, `footer()` | `You can change your choice at any time via “Cookie settings” in the footer.` |
| — | **Fakty – zgodne.** Ponad 15 lat, radio i TV; MKH 416 i IGS Double Triode Limiter (bez słowa „tube”, bo to jeszcze niepotwierdzone); Source-Connect, Cleanfeed, SessionLinkPRO; czas realizacji tego samego lub następnego dnia, pilne ok. 4 h w dni robocze 10–21; u-Law 8 kHz; Spider-Man i DC Super-Pets; Klarna, BIC, BNP, DHL Express, L’Oréal, Renault, Cartoon Network – wszystko jest w faktach. „A-Law” i „IVR / internal training” pochodzą z polskich podstron (mieszczą się w „inne formaty na życzenie”). Nie znalazłem zmyślonych cen, nagród ani opinii. | | |
| — | **Strona pod Google Ads („polish voice over”, „polish voice actor”)** – dobrze: H1 z frazą, CTA i klikalny telefon nad linią przewijania, demo obok H1, formularz na tej samej stronie, strefa czasowa CET/CEST, GTM ze zdarzeniami `click_phone`, `click_email`, `form_mailto_open`, `generate_lead` (`page: '/en/'` pozwala odróżnić konwersje z EN). Słabe punkty: brak paska klientów i polityki EN, polskie listy utworów, brak informacji, że tekst do wyceny nie jest potrzebny. Wszystkie są w tabelach powyżej. | | |

---

## 4. Funkcjonalność /en/ (sprawdzone w Chrome przez Playwright)

| Priorytet | Problem | Plik:miejsce | Gotowa poprawka (exact code/text) |
|---|---|---|---|
| OK | Kotwice `#services`, `#demos`, `#videos`, `#faq`, `#quote` istnieją. Po kliknięciu w menu sekcja zatrzymuje się 80 px od góry (pod nagłówkiem 69 px) przy 390 i 1366 px. `node check.mjs`: 0 błędów. | — | — |
| OK | Mobile 390 px: brak przewijania w poziomie (`scrollWidth = 390`). Menu otwiera się i zamyka po kliknięciu linku. Pasek „Call / Get a quote” jest widoczny i chowa się, gdy otwarty jest baner cookies. Formularz jest czytelny, etykiety są powiązane z polami (`for`/`id`), pułapka na boty (`hp`) jest ukryta. | — | — |
| P0 | Po wysłaniu formularza (bez `formEndpoint`) komunikat jest po polsku, a mail ma polski temat i polskie klucze. | `main.js` | Załącznik C. |
| P1 | `site.formEndpoint` jest pusty, więc formularz otwiera program pocztowy. Na komputerach w firmach (bez skonfigurowanego klienta poczty) zapytanie przepada, a konwersja Ads liczy się tylko jako `form_mailto_open`. | `src/config.mjs` | Przed kampanią EN ustawić Formspree (lub podobny serwis): `formEndpoint: 'https://formspree.io/f/XXXX'`. Wtedy działa `generate_lead`. To decyzja właściciela, dotyczy też PL. |
| P1 | Nowa strona `/en/privacy/` (Załącznik D) z nagłówkiem EN: przycisk „Get a quote” ma `href="#quote"`, a na tej stronie nie ma `#quote`, więc `check.mjs` zgłosi martwą kotwicę. | `src/layout.mjs`, `page()`, funkcja `fix` | `const fix = (h) => (body.includes('id="wycena"') \|\| body.includes('id="quote"') ? h : h.replaceAll('href="#wycena"', 'href="/kontakt/#wycena"').replaceAll('href="#quote"', 'href="/en/#quote"'));` |

---

## Załącznik A – filmy

**A1. `build.mjs`, blok EN** (zamiast obecnej linii `const enVideos = …`):
```js
  // Te same filmy i ta sama kolejność co „Reklamy z moim głosem” na stronie głównej (wymóg właściciela)
  const enVideos = pickVideos(homeVideos);
  const noEn = enVideos.filter((v) => !v.titleEn).map((v) => v.yt || v.vimeo || v.id);
  if (noEn.length) console.warn('EN: brak titleEn dla filmów: ' + noEn.join(', '));
```

**A2. `src/layout.mjs`, `videoGrid()`** – cała funkcja:
```js
export function videoGrid(list = videos, lang = 'pl') {
  const en = lang === 'en';
  return `<ul class="videos">${list
    .map((v) => {
      const t = en && v.titleEn ? v.titleEn : v.title;
      const src = v.yt ? `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg` : v.thumb;
      const thumb = src ? `<img src="${src}" alt="" loading="lazy" width="480" height="360">` : '';
      const data = v.yt ? `data-yt="${v.yt}"` : v.mp4 ? `data-mp4="${v.mp4}"` : `data-vimeo="${v.vimeo}"`;
      const label = en ? `Play: ${esc(v.brand)} – ${esc(t)}` : `Odtwórz: ${esc(v.title)}`;
      return `<li><button class="video" type="button" ${data} aria-label="${label}">${thumb}<span class="play" aria-hidden="true"></span></button><p><strong>${esc(v.brand)}</strong> ${esc(t)}</p></li>`;
    })
    .join('')}</ul>`;
}
```
(Polskie strony bez zmian – PL dalej używa `v.title` i tego samego `aria-label`.)

**A3. `build.mjs`, EN – sekcja filmów:**
```html
<section id="videos"><div class="wrap">
  <h2>Commercials featuring my voice</h2>
  <p class="lead">TV and online spots and films I have voiced – all in Polish. Click to play.</p>
  ${videoGrid(enVideos, 'en')}
  <p style="margin-top:1.5rem"><a href="/portfolio/" hreflang="pl">Full video portfolio – ${videos.length} videos, including film trailers (page in Polish)</a></p>
</div></section>
```

## Załącznik B – nazwy utworów

**B1. `src/content.mjs`, `albums`** – dopisz `tracksEn` (ta sama liczba i kolejność co `tracks`):
```js
  portfolio: { id: '3401355883', title: 'Demo: reklamy, narracje, zwiastuny', tracks: [/* bez zmian */],
    tracksEn: ['Qarson – commercial', 'Tabac Wild Ride – commercial', 'Eurocash – narration', 'Signal – phone message', 'AE Group – narration', '“Spider-Man: No Way Home” – Polish trailer', 'Piekarnia Familijna (bakery) – commercial', 'IHS supplements – narration', 'Prolab Ucholek – sponsor announcement', 'Jeweller – commercial', 'Rysunkowo – narration', 'Rakuten TV – promo', 'Hertz Poland – phone message (English)', 'Nutricia Foundation – narration (English)', 'Nie Chrap (anti-snoring) – commercial'] },
  infolinia: { id: '2519580823', title: 'Zapowiedzi na infolinię PL i EN', tracks: [/* bez zmian */],
    tracksEn: ['Mencel tax advisory – phone system', '1Core – welcome message', '1Core – welcome message (English)', 'Hertz car rental – helpline', 'Hertz – helpline (English)', 'Pomysłowa Łazienka – helpline', 'Abask – phone system', '1Core – Saturday message', '1Core – Samsung line', '1Core – customer service agents', '1Core – Samsung line (English)'] },
  narracja: { id: '1713170785', title: 'Narracja do filmów PL i EN', tracks: [/* bez zmian */],
    tracksEn: ['BNP Paribas – Premium Banking', 'DHL Express – narration', 'Eurocash Group – narration', 'L’Oréal – narration', 'Rysunkowo – “Emotions”', 'Renault Group – narration', 'Danone Nutricia – announcement', 'AE Group – narration'] },
```
Uwaga: w samym odtwarzaczu Bandcamp (po kliknięciu) tytuły zostaną takie, jakie są na Bandcampie. Ten zakres dotyczy tylko listy na stronie.

## Załącznik C – `src/assets/main.js`, teksty zależne od języka

1) Na początku IIFE, pod `function store(...)`:
```js
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = EN ? {
    sending: 'Sending…',
    ok: 'Thank you! Your message has been sent. I’ll reply with a quote and delivery time.',
    err: 'Sorry, the form could not be sent. Please email studio@blparda.com or call +48 788 448 417.',
    mailOpen: 'Opening your email app with a ready-made message. If nothing opens, please email ',
    subject: 'Polish voice-over enquiry: ',
    labels: { imie: 'Name', email: 'Email', telefon: 'Phone', rodzaj: 'Type of recording', termin: 'Deadline', pole_eksploatacji: 'Usage', wiadomosc: 'Message' },
    video: 'Video', samples: 'Voice samples'
  } : {
    sending: 'Wysyłam…',
    ok: 'Dziękuję! Wiadomość dotarła. Odpiszę z wyceną i terminem.',
    err: 'Nie udało się wysłać formularza. Napisz na studio@blparda.com lub zadzwoń: 788 448 417.',
    mailOpen: 'Otwieram program pocztowy z gotową wiadomością. Jeśli się nie otworzył, napisz na ',
    subject: 'Zapytanie o nagranie: ',
    labels: {},
    video: 'Film', samples: 'Próbki nagrań'
  };
```
2) Formularz – podmień teksty:
```js
        status.textContent = T.sending;
        ...
            status.textContent = T.ok;
        ...
            status.textContent = T.err;
      ...
      data.forEach(function (v, k) { if (k !== 'firma_www' && v) lines.push((T.labels[k] || k.replace(/_/g, ' ')) + ': ' + v); });
      ...
      window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent(T.subject + type) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = T.mailOpen + mail + '.';
```
3) Wideo i audio:
```js
      f.src = src; f.title = (b.getAttribute('aria-label') || '').replace(/^(Play|Odtwórz): /, '') || T.video;
      ...
      f.title = b.getAttribute('data-title') || T.samples;
```
Nazwy pól (`name="imie"` itd.) i zdarzenia dataLayer zostają bez zmian, więc GTM i konwersje działają jak dotąd. Hash `?v=` w `layout.mjs` zmieni się automatycznie po zmianie pliku.

## Załącznik D – angielska polityka prywatności

**D1. `build.mjs`** – nowy blok pod polską polityką:
```js
// ---------- Privacy policy (EN) ----------
{
  const p = '/en/privacy/';
  const body = `
<section class="page-hero"><div class="wrap narrow"><h1>Privacy and cookie policy</h1></div></section>
<section><div class="wrap narrow"><div class="prose">
  <h2>Data controller</h2>
  <p>The controller of your personal data is Błażej Łukasz Parda, a sole trader providing voice-over recordings. Contact: <a href="mailto:${site.email}">${site.email}</a>, phone ${site.phone}.</p>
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
  <p><strong>You can change or withdraw your consent at any time</strong> by clicking “Cookie settings” in the footer. Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.</p>
  <p>Audio samples are played (after you click) in the Bandcamp player, and videos in the YouTube and Vimeo players. These services may process your IP address under their own privacy policies.</p>
  <h2>Your rights</h2>
  <p>You have the right to access, rectify and erase your data, to restrict processing, to data portability, to object and to withdraw consent. You may also lodge a complaint with the President of the Personal Data Protection Office (UODO, Poland) or the data protection authority in your country. For any data protection matters, email <a href="mailto:${site.email}">${site.email}</a>.</p>
  <p lang="pl"><a href="/polityka-prywatnosci/" hreflang="pl">Wersja polska</a></p>
</div></div></section>`;
  emit(p, page({ path: p, lang: 'en', title: 'Privacy and cookie policy | Błażej Łukasz Parda – Polish voice-over', description: 'How personal data and cookies are processed on the website of Polish voice actor Błażej Łukasz Parda.', body, noindex: true }), { skipSitemap: true });
}
```
Uwaga poza zakresem EN: w repo jest `netlify.toml`, a polityka (PL i EN) wymienia hosting Cloudflare. Trzeba sprawdzić, gdzie faktycznie będzie hosting, i poprawić obie wersje.

**D2. Linki do podmiany:**
- formularz EN (`build.mjs`): `<p class="consent full">Błażej Łukasz Parda (${site.email}) is the data controller. I use the details you enter only to reply to your enquiry and prepare a quote (Art. 6(1)(b) GDPR). See the <a href="/en/privacy/">privacy policy</a>.</p>`
- `layout.mjs` `footer()`: `<a href="${en ? '/en/privacy/' : '/polityka-prywatnosci/'}">${en ? 'Privacy and cookies' : 'Polityka prywatności i cookies'}</a>`
- `layout.mjs` banner cookies: `<a href="${en ? '/en/privacy/#cookies' : '/polityka-prywatnosci/'}">${en ? 'Details' : 'Szczegóły'}</a>`
- `layout.mjs` `page()` – poprawka funkcji `fix` z tabeli 4 (żeby `#quote` działało na /en/privacy/).

## Załącznik E – brakujące elementy struktury

**E1. „How it works” (`build.mjs`, EN, po sekcji „A real voice, not AI”):**
```html
<section class="alt"><div class="wrap">
  <h2>How it works</h2>
  <ol class="steps">
    <li><h3>Send your script or brief</h3><p>Use the form, email or phone. You don’t need a final script to get a quote.</p></li>
    <li><h3>Get a quote</h3><p>Based on usage, script length and licence period. Prices are net, excluding VAT.</p></li>
    <li><h3>I record</h3><p>On my own or with you on the line via Source-Connect, Cleanfeed or SessionLinkPRO.</p></li>
    <li><h3>Receive your files</h3><p>Usually the same day or the next day, in the format you need.</p></li>
  </ol>
</div></section>
```
Proponowana kolejność sekcji EN: hero → pasek klientów → Commercials featuring my voice → What I record / My studio (alt) → A real voice, not AI → How it works (alt) → FAQ (bez `alt`) → formularz.

**E2. FAQ – dopisz do `const faq`:**
```js
    { q: 'Do I need a final script to get a quote?', a: 'No. Just tell me what we’re recording, roughly how long the script is and where it will be used.' },
    { q: 'Can you provide voices in other languages?', a: 'I record in Polish and English myself. For other languages – from German to Finnish – I work with a network of native voice actors and cast the right voice for your brief.' },
    { q: 'Can you produce a complete radio ad?', a: 'Yes. I can help with the script, add music and sound effects from a licensed library, and deliver a mixed and mastered spot ready for broadcast.' },
```

**E3. Formularz EN (`build.mjs`):**
```js
  const opts = ['Commercial (radio / TV / online)', 'Complete radio ad (script, music, mix)', 'Trailer / promo', 'E-learning / corporate film', 'IVR / on-hold messages', 'Dubbing / localisation', 'English voice-over', 'Other'];
```
oraz w `form`:
```html
  <div><label for="e-name">Name</label><input id="e-name" name="imie" autocomplete="name" required></div>
  <div><label for="e-mail">Email</label><input id="e-mail" name="email" type="email" autocomplete="email" required></div>
  <div><label for="e-tel">Phone <span>(optional)</span></label><input id="e-tel" name="telefon" type="tel" autocomplete="tel"></div>
  <div><label for="e-type">Type of recording</label><select id="e-type" name="rodzaj">…</select></div>
  <div class="full"><label for="e-when">Deadline <span>(optional)</span></label><input id="e-when" name="termin" placeholder="e.g. tomorrow, 12:00 CET"></div>
```
(Pozostałe pola bez zmian. Po dodaniu telefonu siatka 2 kolumn: Name | Email, Phone | Type, Deadline na całą szerokość, potem Usage i opis.)
