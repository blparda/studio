# Audyt techniczny SEO, wydajności i dostępności: blparda (nowa strona)

Data: 29.11.2026. Zakres: kod w `/home/claude/studio` (build.mjs, src/*) i zbudowany folder `public/`, czyli wszystkie strony z sitemap oraz 404 i polityka prywatności.

**Metoda**
- Zbudowałem kopię projektu w katalogu tymczasowym. Wynik jest identyczny z `public/` (`diff -rq` bez różnic), a `node check.mjs` przechodzi bez błędów.
- Na lokalnym serwerze `localhost:8080` każdą stronę zmierzyłem w Playwright + Chrome. Profil mobilny: 390×844, DPR 3. Profil desktopowy: 1366×768. Na mobile robiłem pomiar bez dławienia i z dławieniem w stylu Lighthouse (RTT 150 ms, 1,6 Mb/s, CPU ×4).
- Zasoby zewnętrzne (Google Fonts, GTM, Bandcamp, YouTube, Vimeo, Squarespace) blokowałem. Ich wpływ oceniłem osobno: symulacją opóźnienia albo teoretycznie, co zaznaczam przy każdym punkcie.
- Kontrast policzyłem wzorem WCAG 2.x.

**Ograniczenia**
- Nie miałem dostępu do nagłówków HTTP wdrożenia na `blparda.pages.dev`, bo powłoka nie ma internetu.
- Część dokumentacji Cloudflare (strona o `_redirects`) była zablokowana. Składnię `_headers` i zachowanie przekierowań sprawdziłem w dokumentacji Cloudflare (Headers, Preview deployments, Workers static assets – redirects).
- Przed wdrożeniem poprawek z sekcji „Nagłówki” zrób `curl -sI https://blparda.pages.dev/` i porównaj wynik.

---

## Pomiary (skrót)

| Strona | LCP mobile (bez / z dławieniem) | element LCP (mobile) | CLS | HTML | zasoby lokalne |
|---|---|---|---|---|---|
| `/` | 204 / 632 ms | `p.lead` w hero | 0,000 | 31 KB | 5 żądań, 97 KB (w tym klarna.jpg 40 KB) |
| `/lektor-reklamy/` | 204 / 660 ms | `p.lead` | 0,000 | 25 KB | 5 żądań, 91 KB |
| pozostałe usługi | 144–188 / 640–668 ms | `p.lead` | 0,000 | 20–23 KB | 4 żądania, 45–48 KB |
| `/portfolio/` | 112 / 676 ms | `p.lead` | 0,000 | 26 KB | 4 żądania, 52 KB |
| `/o-mnie/` (desktop) | 156 ms | H1, ale patrz uwaga o portrecie (W2) | 0,016* | 14 KB | 4 żądania, 39 KB |
| blog, cennik, kontakt, /en/ | 100–140 / 624–740 ms | `p.lead` | 0,000 | 11–24 KB | 4 żądania, 36–50 KB |

\* Przesunięcie powstało, bo zdjęcie z Squarespace było zablokowane. Przy załadowanym obrazie (ma width/height i aspect-ratio) nie powinno wystąpić.

Wspólne zasoby: `style.css` 18,9 KB (blokuje renderowanie, to w porządku), `main.js` 5,3 KB (`defer`).

**Wpływ zasobów zewnętrznych (symulacja):**
- Opóźniłem odpowiedź z `fonts.googleapis.com` o 600 ms, co odpowiada nowemu połączeniu DNS+TCP+TLS na wolnym 4G. FCP i LCP **wszystkich** stron wzrosły z ~630–740 ms do ~920–1090 ms, czyli o ok. 330–350 ms. Arkusz Google Fonts jest jedynym zasobem zewnętrznym na ścieżce krytycznej.
- Lokalnie (bez zasobów zewnętrznych) strona jest bardzo szybka. Realny wynik w PageSpeed Insights zależy niemal wyłącznie od Google Fonts, GTM i Bandcamp.

---

## Tabela znalezisk (od najważniejszego)

Fragmenty kodu oznaczone [K1], [K2]… są w sekcji „Gotowe fragmenty kodu” pod tabelą.

| # | Priorytet | Problem | Gdzie | Dlaczego ważne | Konkretna poprawka |
|---|---|---|---|---|---|
| 1 | **krytyczny** (Ads) | Zdarzenie `generate_lead` wysyła się **przed** wysłaniem formularza, także gdy wysyłka się nie uda. Przy pustym `formEndpoint` formularz tylko otwiera program pocztowy (`mailto:`). Lead liczy się więc już przy kliknięciu „Wyślij”, nawet jeśli e-mail nigdy nie wyjdzie, bo użytkownik ma webmail i nic się nie otwiera. | `src/assets/main.js:72` (push przed `fetch`/`mailto`), `:86-90`; `src/config.mjs:18` (`formEndpoint: ''`) | Google Ads będzie optymalizować stawki pod fałszywe konwersje, a część prawdziwych zapytań przepadnie. To główny formularz na każdym landingu. | Podłącz endpoint (Formspree / Web3Forms / Cloudflare Pages Function). Konwersję wysyłaj **dopiero po `r.ok`**, a w trybie `mailto` wysyłaj osobne zdarzenie (np. `form_mailto_open`), nie oznaczone jako konwersja podstawowa. [K1] |
| 2 | wysoki | Zdjęcie lektora jest hostowane **na CDN Squarespace**. Korzystają z niego: `og:image` na każdej stronie, `image` w JSON-LD (ProfessionalService, Person, BlogPosting), portret na /o-mnie/ i avatar autora w artykułach. | `src/config.mjs:21`; `src/layout.mjs:151,166,192`; `build.mjs:328,391,400` | Po wyłączeniu Squarespace (po migracji domeny) obrazy przestaną działać. Efekt: zepsute podglądy w social media, błędy `image` w danych strukturalnych i pusty portret. README ma to tylko jako zadanie do zrobienia. | Pobierz plik do `src/assets/img/blazej-parda.jpg` (plus wersje 1200×630 dla OG oraz 640w i 128w) i podmień `site.portrait` na lokalny adres absolutny, np. `abs('/assets/img/blazej-parda.jpg')`. Dla `og:image` przygotuj kadr 1200×630 i dodaj `og:image:width/height/alt`. |
| 3 | wysoki (SEO + Ads) | Podstrony usług mają mało **unikalnej** treści. Policzyłem bloki tekstu, które nie powtarzają się na innych stronach: reklamy 292 słowa (32%), infolinia 320 (41%), e-learning 256 (31%), film 210 (26%), dubbing 183 (23%). Resztę stanowią wspólne bloki: kroki współpracy, tabela AI, „Inne nagrania”, formularz. | `build.mjs:141-207`, `src/content.mjs:5-124` (`intro`/`extra` to 1–2 akapity) | Plan (`docs/seo-i-google-ads.md` §5.1) zakłada 600–1200 słów unikalnego tekstu. Strony przypominają szablon z podmienionym H1, co słabo pozycjonuje frazy usługowe i obniża „trafność strony docelowej” w Ads. | Do każdej usługi dodaj 2–3 sekcje z faktów, właściwe tylko dla niej, np. dla infolinii: rodzaje komunikatów z przykładowym czasem trwania, formaty dla central i proces „tekst → plik na centralę”. Wydłuż FAQ do 5–8 pytań (§3.7 planu) i dodaj „Wybrane realizacje” dopasowane do usługi. W `content.mjs` pola `intro` i `extra` mają razem ≥ 400–600 słów. |
| 4 | wysoki | **Kanibalizacja fraz „ile kosztuje lektor” i „ile kosztuje nagranie lektorskie”.** /cennik/ ma title „Lektor – cena. Ile kosztuje nagranie lektorskie?” i H1 „Ile kosztuje lektor? Jak wyceniam…”. Artykuł /blog/ile-kosztuje-lektor/ ma title „Ile kosztuje lektor? Od czego zależy cena nagrania” i H1 „Ile kosztuje nagranie lektorskie? Od czego zależy cena lektora”. Obie strony mają też FAQ z tymi samymi pytaniami. | `build.mjs:254,301`; `src/blog/ile-kosztuje-lektor.html:2` (meta JSON) | Dwie strony walczą o tę samą frazę, a Google wybierze jedną, często nie tę, na którą kierują reklamy grupy 7 (/cennik/). | /cennik/ zostaje stroną docelową dla „lektor cena / ile kosztuje lektor / cennik lektora”. Artykuł przestaw na frazę informacyjną z planu (§2, tematy bloga): „pola eksploatacji nagrania lektorskiego”, np. `seoTitle`: „Pole eksploatacji i licencja – od czego zależy cena lektora”, H1: „Pole eksploatacji, licencja, długość: co składa się na cenę nagrania”. Usuń z FAQ artykułu pytanie „Ile kosztuje lektor?”, a w pierwszym akapicie dodaj link do /cennik/ z anchorem „cennik lektora”. |
| 5 | wysoki | `_redirects` obsługuje tylko ścieżki. **Przekierowania domen** (`blparda.com` → `www`, `blparda.pl` i `www.blparda.pl` → `www.blparda.com` strona do strony, `http` → `https`) nie są nigdzie skonfigurowane. | `src/_redirects:1-9` | Dokumentacja Cloudflare: „Domain-level redirects” w `_redirects` nie są obsługiwane, trzeba użyć Bulk Redirects lub Redirect Rules. Bez tego część starego ruchu i linków trafi na 404 albo na duplikat. | W panelu Cloudflare: Rules → Redirect Rules (strefa blparda.com i blparda.pl), dynamiczne 301 z zachowaniem ścieżki [K2]. „Always Use HTTPS” = ON. Zostaw obecne mapowanie starych adresów Squarespace (pokrywa wszystkie linki z obecnej strony głównej: `/lektordoinfolinii`, `/lektor-do-filmu-i-animacji`, `/lektor-do-dubbingu`, `/rodzaje-nagran`, `/about`, `/contact`, `/portfolio`, `/cart`). |
| 6 | wysoki (mobile/Ads) | **Baner cookies zasłania CTA i treść.** Na 390×844 baner (572–764 px) i pasek dolny (778–844 px) zajmują razem 272 px, czyli 32% ekranu. Na /lektor-reklamy/ przycisk „Zadzwoń” w hero (551–601 px) jest częściowo przykryty (zrzut z Playwright). Odtwarzacz próbek jest całkowicie pod banerem. | `src/assets/style.css:242-246`, `layout.mjs:140-143` | Na pierwszym ekranie landingu z reklamy (mobile) widać H1, lead i pół CTA. Dla konwersji Ads to najważniejsze miejsce. | Na mobile zrób baner kompaktowy: jeden wiersz tekstu i dwa przyciski obok siebie, maks. ~110 px, przyklejony nad paskiem dolnym. Na czas widoczności banera schowaj pasek dolny, żeby nie było dwóch warstw [K3]. |
| 7 | wysoki (WCAG 2.2 AA 2.4.11) | **Fokus klawiatury chowa się pod paskiem dolnym i banerem.** Na /lektor-reklamy/ (mobile, Tab po kolei) 19 elementów znalazło się w całości pod `.mobile-bar` lub `#consent`, np. „Całe portfolio wideo”, „Szczegóły”. Jest `scroll-padding-top`, ale brakuje `scroll-padding-bottom`. | `style.css:22` (tylko `scroll-padding-top`), `:235-239` | Niespełnione kryterium 2.4.11 Focus Not Obscured (Minimum). | `@media (max-width:760px){ html{ scroll-padding-bottom: 6rem } }`. Przy widocznym banerze ustaw większą wartość przez klasę na `<html>` [K3]. |
| 8 | średni (mobile/Ads) | **Menu mobilne nie zamyka się** po kliknięciu linku-kotwicy. Test: „Bezpłatna wycena” w menu przewija do `#wycena`, ale menu (`.nav.open`, 506 px wysokości) zostaje otwarte i zasłania formularz. Escape też nie zamyka menu mobilnego (zamyka tylko listę „Usługi”). | `src/assets/main.js:7-14,29-31` | Główny CTA w menu na telefonie prowadzi do formularza przykrytego menu. | Zamykaj menu przy kliknięciu w link i po wciśnięciu Esc, a fokus wracaj do przycisku „Menu” [K4]. |
| 9 | średni (CWV/Ads) | Arkusz **Google Fonts blokuje renderowanie** (inna domena). Font zmienny Bricolage Grotesque (osie opsz + wght, podzbiory latin i latin-ext) to kolejne żądania do `fonts.gstatic.com`. | `src/layout.mjs:196-198` | Symulacja: +330–350 ms do FCP i LCP na każdej stronie (mobile, wolne 4G). `display=swap` po załadowaniu fontu przeliczy układ nagłówków H1/H2. Fallback to Roboto lub Segoe UI o innej szerokości, więc może dojść do przesunięcia (CLS) pod hero. Teoretycznie, nie dało się zmierzyć offline. Dodatkowo IP odwiedzającego trafia do Google (RODO, polityka to opisuje). | Hostuj font lokalnie: `src/assets/fonts/bricolage-var-latin-ext.woff2` (np. przez google-webfonts-helper lub `fontsource`), zrób `preload` i fallback z `size-adjust`. Usuń oba `preconnect` i link do Google Fonts. Po zmianie usuń też zdanie o Google Fonts w polityce (`build.mjs:483`) [K5]. |
| 10 | średni (CWV/INP/Ads) | **Iframe Bandcamp w hero** każdej podstrony usług, na stronie głównej i /en/. `loading="lazy"` nic nie daje, bo iframe jest w pierwszym ekranie (desktop top 190–239 px) albo tuż pod nim (mobile top 637–825 px, w progu ładowania). Na mobile odtwarzacz jest pod zgięciem, więc wbrew §3.7 planu próbki nie są widoczne w pierwszym ekranie. | `src/layout.mjs:20-26`; `build.mjs:74,154,425` | Iframe nie liczy się do LCP strony, ale ładuje dokument, CSS i JS Bandcampa (szac. kilkaset KB i kilkanaście żądań; do weryfikacji w PSI). Konkuruje o łącze z fontem i GTM. Na Androidzie iframe z innej domeny często dzieli proces z rodzicem, a długie zadania pogarszają INP i TBT. | Fasada: statyczna karta „▶ Posłuchaj demo”, która podmienia się na iframe po kliknięciu (wzór jak przy wideo). Docelowo, zgodnie z planem §5.1, użyj własnych plików MP3 i `<audio preload="none">` z opisem każdej próbki [K6]. Na mobile przenieś przycisk „▶ Posłuchaj” nad przyciski CTA. |
| 11 | średni (dane strukturalne) | `ProfessionalService` (podtyp **LocalBusiness**) bez `address`. Ma właściwości typowo lokalne (`priceRange`, `openingHoursSpecification`) i pustą tablicę `sameAs: []`. Brakuje `logo`. | `src/layout.mjs:146-160`; `src/config.mjs:22` | Dla LocalBusiness Google wymaga `address`, więc Test wyników z elementami rozszerzonymi zgłosi błędny element. Firma nie ma publicznego adresu, a Google dla firm działających online zaleca `Organization`/`OnlineBusiness` z `logo`, `contactPoint` i `sameAs`. | Zmień typ na `OnlineBusiness` (podtyp Organization). Godziny przenieś do `contactPoint.hoursAvailable`, usuń `priceRange` i dodaj `logo` (min. 112×112, PNG/SVG z /assets). W `sameAs` podaj prawdziwe profile (Bandcamp, YouTube), a jeśli ich brak, usuń klucz [K7]. |
| 12 | średni | `lastmod` w sitemap ma **datę builda** dla 11 stron niebędących artykułami: przy każdym wdrożeniu wszystkie są „zmienione”. | `build.mjs:498-503` | Google przestaje ufać `lastmod`, który zmienia się bez zmiany treści. Traci się wtedy sygnał do szybszego odświeżania, gdy treść naprawdę się zmieni. | Podawaj `lastmod` ręcznie (pole `updated` przy usłudze w `content.mjs` i przy stronach w `build.mjs`) albo z `git log -1 --format=%cs -- <plik źródłowy>`. Dla /blog/ ustaw datę najnowszego artykułu [K8]. Pole `<priority>` Google ignoruje i można je usunąć. |
| 13 | średni (Ads EN, WCAG 3.1.2) | **/en/ ma polskie menu i stopkę**: „Usługi”, „Cennik”, „O mnie”, „Poradnik”, „Polityka prywatności i cookies”, nagłówki „Usługi” i „Strona”. Wszystko to jest w dokumencie `lang="en"` bez `lang="pl"`. Nie ma linku „PL” z powrotem do polskiej wersji. | `src/layout.mjs:107-138` (`header()` nie dostaje `lang`, `footer()` tłumaczy tylko pasek i baner) | Strona docelowa kampanii EN wygląda na niedokończoną. Czytnik ekranu czyta polskie słowa z angielską wymową. | Przekaż `lang` do `header()` i wyświetlaj wersję EN: linki „Polish voice over”, „Contact”, „PL” (`href="/" hreflang="pl" lang="pl"`) oraz okrojoną stopkę EN. Jeśli zostawiasz polskie linki, dodaj im `lang="pl"`. |
| 14 | średni | **Linkowanie artykułów**: „Czytaj dalej” to zawsze pierwsze 3 artykuły alfabetycznie (`slice(0,3)`). Artykuł „Zapowiedzi na infolinię…” (temat Ads/IVR) ma linki tylko z 3 stron (/blog/, /lektor-infolinia/, artykuł o formatach). „Lektor AI…” i „Zapowiedzi…” nigdy nie trafiają do „Czytaj dalej”. | `build.mjs:379` | Słabo podlinkowane wpisy dostają mniej PageRanku wewnętrznego, a wpis o IVR celuje w frazę z planu („zapowiedzi na infolinię”). | Dodaj w meta artykułu pole `related` (jak przy usługach) albo dobieraj po wspólnej usłudze. Minimum: `others = posts.filter(o => o.slug !== x.slug).sort(() => …)` deterministycznie po kategorii [K9]. |
| 15 | średni (WCAG 1.4.11) | **Obrys fokusu `--glow` #f0a23b** ma kontrast 2,11:1 na białym i 1,92:1 na `--mist`. Ramki pól formularza #c9d0da mają 1,55:1 na białym. | `style.css:27`, `:186` | Kryterium 1.4.11 (Non-text Contrast) wymaga ≥ 3:1 dla wskaźnika fokusu i granic kontrolek. Na ciemnym tle (`--ink`) obrys jest OK (7,73:1). | Na jasnych tłach użyj podwójnego obrysu: `:focus-visible{outline:3px solid var(--ink);outline-offset:2px;box-shadow:0 0 0 5px var(--glow)}`, a w sekcjach ciemnych (`.hero,.page-hero,.quote,.site-footer`) zostaw `outline-color: var(--glow)`. Ramki pól: `border:1.5px solid #8a94a6` (3,1:1). |
| 16 | średni (bezpieczeństwo) | `_headers` nie ustawia CSP, HSTS, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy` ani `Referrer-Policy`. | `src/_headers:1-11` | Ochrona przed osadzaniem strony w ramce (clickjacking), wymuszenie HTTPS i ograniczenie wstrzykniętych skryptów. Nie wpływa na ranking, ale wymaga tego plan (§5.1: „HTTPS i HSTS”). | Dodaj blok `/*` z nagłówkami. CSP zacznij w trybie `Report-Only`, z listą domen dla GTM/GA4/Ads, YouTube-nocookie, Vimeo i Bandcamp [K10]. |
| 17 | niski/średni | **Portret na /o-mnie/ (desktop) ma `loading="lazy"`**, choć jest w pierwszym ekranie (top 617 px przy wysokości 768) i będzie elementem LCP po wczytaniu z serwera. | `build.mjs:328` | `lazy` na obrazie LCP opóźnia jego pobranie do zakończenia layoutu. | `loading="eager" fetchpriority="high"` oraz `srcset` (np. 480w/750w/1100w) i `sizes="(max-width:860px) 100vw, 50vw"`. |
| 18 | niski | Ta sama tabela **„Lektor AI czy człowiek?”** (6 wierszy) i ten sam nagłówek H2 są na 6 stronach (/ i 5 usług), a do tego artykuł z tą frazą w H1. | `build.mjs:99-104,184-189`; `content.mjs:143-150` | Duplikat nie grozi karą (Google traktuje go jak boilerplate), ale obniża udział unikalnej treści na usługach (pkt 3) i rozmywa stronę docelową dla „lektor AI” (artykuł). | Na usługach zostaw 2–3 wiersze specyficzne dla usługi, z nagłówkiem typu „Syntezator czy lektor na infolinii?”. Pełną tabelę zostaw na stronie głównej i w artykule. |
| 19 | niski | Na podstronach usług infolinia, e-learning, film i dubbing **nie ma linku do /cennik/** w treści (jest tylko w menu i stopce). Strona główna linkuje usługi anchorami „Reklamy”, „Infolinie i IVR”, „Filmy i narracje” zamiast fraz z planu. | `content.mjs` (FAQ e-learning `:71`, infolinia `:46-51`…); `build.mjs:95` | Plan §2 „Zasady linkowania”: każda usługa → /cennik/ („od czego zależy cena”), a strona główna → usługi anchorem z frazą („lektor do reklamy”, „nagrania na infolinię”). | W FAQ o cenie każdej usługi dodaj `<a href="/cennik/">od czego zależy cena nagrania</a>`. Na stronie głównej zmień `listTitle` na „Lektor do reklamy”, „Nagrania na infolinię”, „Lektor e-learning”, „Lektor do filmu”, „Lektor zwiastunów i dubbing”. |
| 20 | niski (WCAG 3.1.2) | Angielskie wzory komunikatów w artykule o IVR nie mają `lang="en"`. | `src/blog/zapowiedzi-na-infolinie-przyklady.html:23,30,40,45,49,53,57` | Czytnik ekranu przeczyta je z polską wymową. | `<p lang="en"><strong>EN:</strong> Hello and thank you…</p>`. |
| 21 | niski (WCAG 1.4.3) | Lista klientów `.clients ul` #7a8496 na białym ma kontrast 3,77:1 przy 18,4 px / 600. To poniżej progu „dużego tekstu” (18,66 px bold), więc wymagane jest 4,5:1. | `style.css:115` | Niespełnione AA. | `color: #646e80` (5,1:1) albo `font-size: 1.2rem` (19,2 px bold to już duży tekst, 3:1 wystarcza). |
| 22 | niski | Rozwijane „Usługi” (desktop) zostaje otwarte, gdy fokus klawiatury wyjdzie z listy (test: po 5×Tab fokus jest na „Portfolio”, menu wciąż otwarte). Po Esc fokus nie wraca do przycisku. Przycisk nie ma `aria-controls`. | `main.js:16-31`; `layout.mjs:113` | Nakładające się menu zasłania treść i myli przy nawigacji klawiaturą. | Zamykaj na `focusout`, gdy `relatedTarget` jest poza `.nav-drop`, a przy Esc rób `button.focus()`. Dodaj `id="uslugi-menu"` i `aria-controls`. [K4] |
| 23 | niski | Po kliknięciu miniatury wideo przycisk jest zastępowany ramką, a **fokus ginie** (przechodzi na `body`). | `main.js:34-51` | Użytkownik klawiatury musi zaczynać nawigację od początku strony. | Po `replaceWith` wywołaj `f.focus()` (albo `v.focus()` dla MP4). |
| 24 | niski | 404 ma `rel="canonical"` na `https://www.blparda.com/404.html` (razem z `noindex`). | `layout.mjs:183`, `build.mjs:491` | Sprzeczne sygnały. Na stronach-błędach canonical jest zbędny. | W `page()`: `${path === '/404.html' ? '' : `<link rel="canonical" …>`}`. Na polityce canonical + `noindex` może zostać. |
| 25 | niski | Pliki `/assets/*` są wersjonowane (`?v=hash`), a mimo to mają cache tylko 7 dni. | `src/_headers:7-8`, `layout.mjs:199,212` | Powracający użytkownicy niepotrzebnie odświeżają CSS i JS. | `Cache-Control: public, max-age=31536000, immutable` dla `/assets/*` (favicon.svg nie ma wersji, więc daj mu osobną regułę z 7 dniami albo dodaj `?v=`). |
| 26 | niski | Na /portfolio/ odtwarzacze w sekcji „Próbki audio” mają nagłówki **H2** („Reklamy i zwiastuny”, „Narracja PL i EN”, „Infolinie PL i EN”) pod H2 „Próbki audio”. | `layout.mjs:24-26`, `build.mjs:231-233` | Spłaszczona hierarchia nagłówków (drobne SEO/a11y). | Dodaj parametr poziomu: `player(album, title, note, 'h3')` na /portfolio/. |
| 27 | niski | `Service.areaServed` = tylko „Polska”, a `ProfessionalService.areaServed` = Polska + „Worldwide” (/en/ jest dla klientów z zagranicy). Na /blog/ `blogPost` to niepełne obiekty `BlogPosting` (tylko headline i url). | `build.mjs:205`, `:374` | Drobna niespójność danych. Niepełne BlogPosting dadzą ostrzeżenia w walidatorze. | `areaServed: [{ '@type':'Country', name:'Polska' }, 'Worldwide']`. Na /blog/ dodaj `datePublished`, `author: {'@id': abs('/#person')}` i `image` albo zamień na `ItemList` z `ListItem.url`. |
| 28 | niski | Workflow GitHub Pages i plik `public/CNAME` są aktywne, choć hostingiem jest Cloudflare Pages. | `.github/workflows/pages.yml`, `build.mjs:506` | Po włączeniu Pages w repo powstanie druga, indeksowalna kopia (GitHub Pages ignoruje `_headers`, więc bez `noindex`). Na dodatek będzie próbowała zająć domenę `www.blparda.com`. | Jeśli zostajesz przy Cloudflare Pages: usuń workflow (albo zmień `on:` na sam `workflow_dispatch`) i nie generuj `CNAME`. |
| 29 | decyzja (niski) | **Brak `VideoObject`** dla filmów. | `content.mjs:160-196`, `layout.mjs:41-50` | Od XII 2023 Google pokazuje wideo w wynikach tylko dla stron, na których film jest **główną treścią**. Portfolio (35 filmów), strona główna i usługi tego warunku nie spełniają. Fasada (iframe dopiero po kliknięciu) powoduje, że Google nie widzi odtwarzacza. `uploadDate` jest wymagane i nie można go zgadywać. Filmy z YouTube i tak indeksują się z serwisu YouTube. | **Pomiń VideoObject na obecnych stronach.** Jeśli chcesz wyników wideo, zrób 2–3 strony typu „watch” (np. `/portfolio/zwiastun-spider-man/`) z odtwarzaczem widocznym od razu, opisem i transkrypcją. `uploadDate` weź z YouTube (data publikacji pod filmem albo `snippet.publishedAt` w YouTube Data API). Dla własnego `/media/klarna.mp4` `uploadDate` to dzień publikacji na stronie [K11]. |

---

## Gotowe fragmenty kodu

**[K1] Konwersja dopiero po udanej wysyłce** (`src/assets/main.js`, zamiast linii 72–90)
```js
var endpoint = form.getAttribute('data-endpoint');
var type = data.get('rodzaj') || 'nagranie';
if (endpoint) {
  status.textContent = 'Wysyłam…';
  fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
    .then(function (r) {
      if (!r.ok) throw new Error();
      dl.push({ event: 'generate_lead', form_type: type });   // konwersja podstawowa
      form.reset();
      status.textContent = 'Dziękuję! Wiadomość dotarła. Odpiszę z wyceną i terminem.';
    })
    .catch(function () { status.textContent = 'Nie udało się wysłać formularza. Napisz na studio@blparda.com lub zadzwoń: 788 448 417.'; });
  return;
}
dl.push({ event: 'form_mailto_open', form_type: type });      // tylko obserwacja, NIE konwersja podstawowa
// …dalej obecny kod mailto
```
W GTM: konwersja Ads „Formularz” tylko na `generate_lead`. W `src/config.mjs:18` wpisz `formEndpoint`.

**[K2] Przekierowania domen (Cloudflare → Rules → Redirect Rules, 301, „Preserve query string”)**
```
Strefa blparda.com:
  If: (http.host eq "blparda.com")
  Then: Dynamic → concat("https://www.blparda.com", http.request.uri.path)
Strefa blparda.pl:
  If: (http.host in {"blparda.pl" "www.blparda.pl"})
  Then: Dynamic → concat("https://www.blparda.com", http.request.uri.path)
```
Jeśli stara strona .pl miała inne ścieżki, dodaj je do `src/_redirects` jako zwykłe reguły ścieżek. Po dojściu na www są przetwarzane przez Pages.

**[K3] Baner i pasek a obszar przewijania (style.css + main.js)**
```css
@media (max-width: 760px) {
  html { scroll-padding-bottom: 6rem; }
  html.has-consent { scroll-padding-bottom: 12rem; }
  .consent-bar { bottom: .5rem; padding: .75rem .9rem; font-size: .9rem; }
  .consent-bar p { margin-bottom: .5rem; }
  .consent-bar .actions { flex-wrap: nowrap; }
  html.has-consent .mobile-bar { display: none; }   /* jedna warstwa naraz */
}
```
```js
// main.js, w bloku zgody:
if (bar && !store('consent')) { bar.hidden = false; document.documentElement.classList.add('has-consent'); /* … */ }
// po wyborze:
bar.hidden = true; document.documentElement.classList.remove('has-consent');
```

**[K4] Menu mobilne i „Usługi” – zamykanie** (`main.js:6-31`)
```js
function closeNav() { if (nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); } }
nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
document.querySelectorAll('.nav-drop').forEach(function (d) {
  d.addEventListener('focusout', function (e) {
    if (!d.contains(e.relatedTarget)) { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); }
  });
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var open = document.querySelector('.nav-drop.open');
  document.body.click();
  if (open) open.querySelector('button').focus();
  if (nav.classList.contains('open')) { closeNav(); toggle.focus(); }
});
```
W `layout.mjs:113`: `<button type="button" aria-expanded="false" aria-controls="uslugi-menu">Usługi</button><ul id="uslugi-menu">`.

**[K5] Lokalny font zamiast Google Fonts** (`layout.mjs:196-198` → usuń 3 linie i wstaw)
```html
<link rel="preload" href="/assets/fonts/bricolage-grotesque-var.woff2" as="font" type="font/woff2" crossorigin>
```
```css
/* początek style.css */
@font-face {
  font-family: "Bricolage Grotesque";
  src: url("/assets/fonts/bricolage-grotesque-var.woff2") format("woff2-variations");
  font-weight: 500 800; font-stretch: 100%; font-display: swap;
  unicode-range: U+0000-00FF, U+0100-017F, U+2000-206F, U+20AC, U+2122;
}
@font-face { /* fallback dopasowany metrycznie – ogranicza CLS przy podmianie */
  font-family: "Bricolage Fallback"; src: local("Arial");
  size-adjust: 104%; ascent-override: 92%; descent-override: 24%; line-gap-override: 0%;
}
:root { --display: "Bricolage Grotesque", "Bricolage Fallback", system-ui, sans-serif; }
```
Wartości `size-adjust`/`*-override` dobierz narzędziem (np. Fontaine / „Automatic font fallback” w Next.js) dla pobranego pliku. Podane liczby to punkt startu.

**[K6] Fasada odtwarzacza Bandcamp** (`layout.mjs:20-22`)
```js
export function bandcamp(album, title = 'Próbki nagrań') {
  const src = `https://bandcamp.com/EmbeddedPlayer/album=${album}/size=large/bgcol=ffffff/linkcol=b02a13/artwork=none/tracklist=true/transparent=true/`;
  return `<button class="bc-facade" type="button" data-bc="${src}" data-title="${esc(title)}" aria-label="Odtwórz próbki: ${esc(title)}"><span class="play" aria-hidden="true"></span><span>Posłuchaj próbek</span></button>`;
}
```
```js
// main.js
document.querySelectorAll('.bc-facade').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = b.dataset.bc; f.title = b.dataset.title; f.style.cssText = 'border:0;width:100%;height:420px';
    b.replaceWith(f); f.focus(); dl.push({ event: 'sample_play', sample_name: b.dataset.title });
  });
});
```
```css
.bc-facade { position: relative; width: 100%; height: 420px; border: 0; border-radius: var(--r-s); background: var(--mist); cursor: pointer; display: grid; place-items: center; font: 600 1.05rem var(--body); color: var(--text); }
.bc-facade .play { position: static; margin: 0 0 .75rem; }
```
Przy okazji dostajesz zdarzenie `sample_play` z planu §3.8. Wysokość 420 px zachowana, więc bez CLS. Wariant docelowy: lista 3–5 próbek z `<audio controls preload="none" src="/media/demo-reklama.mp3">` i jednozdaniowym opisem, bez iframe.

**[K7] Organizacja zamiast LocalBusiness** (`layout.mjs:146-160`)
```js
export const orgSchema = () => ({
  '@type': 'OnlineBusiness',
  '@id': abs('/#studio'),
  name: 'Błażej Łukasz Parda – nagrania lektorskie',
  url: abs('/'),
  logo: abs('/assets/img/logo-512.png'),
  image: abs('/assets/img/blazej-parda-1200x630.jpg'),
  telephone: site.phone,
  email: site.email,
  areaServed: [{ '@type': 'Country', name: 'Polska' }, 'Worldwide'],
  knowsLanguage: ['pl', 'en'],
  founder: { '@id': abs('/#person') },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phone, email: site.email,
    availableLanguage: ['pl', 'en'],
    hoursAvailable: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '10:00', closes: '21:00' }] }],
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
});
```
W `config.mjs` wpisz do `sameAs` np. adres profilu Bandcamp (albumy już istnieją) i kanału YouTube z filmami „za kulisami”. Te same adresy dodaj do `personSchema()`.

**[K8] `lastmod` niezależny od daty builda** (`build.mjs`)
```js
import { execSync } from 'node:child_process';
const gitDate = (...files) => { try { return execSync(`git log -1 --format=%cs -- ${files.join(' ')}`).toString().trim() || null; } catch { return null; } };
// przykład dla usług:
emit(p, page({...}), { priority: 0.9, lastmod: gitDate('src/content.mjs', 'build.mjs') });
// blog: lastmod = najnowsza data artykułu
const blogLast = posts.map((x) => x.updated || x.date).sort().pop();
```
Bezpieczniej: ręczne pole `updated: '2026-11-29'` przy każdej usłudze w `content.mjs`, zmieniane przy realnej zmianie treści. W CI z płytkim klonem `git log` daje datę ostatniego commita.

**[K9] Powiązane artykuły** (`build.mjs:379`)
```js
// w meta JSON artykułu: "related": ["format-plikow-centrala-telefoniczna", "ile-kosztuje-lektor", "lektor-ai-czy-prawdziwy-lektor"]
const others = (x.related || []).map((s) => postBySlug[s]).filter(Boolean)
  .concat(posts.filter((o) => o.slug !== x.slug && !(x.related || []).includes(o.slug)))
  .slice(0, 3);
```
Ustaw `related` tak, żeby każdy wpis miał ≥ 2 linki z innych wpisów. Na przykład „Zapowiedzi na infolinię” powinny być powiązane z „Format plików…”, „Lektor AI…” i „Ile kosztuje…”.

**[K10] Nagłówki bezpieczeństwa** (`src/_headers`, dopisz na początku pliku. Każda linia < 2000 znaków; linia CSP ma ok. 1200)
```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://i.ytimg.com https://i.vimeocdn.com https://images.squarespace-cdn.com https://*.google-analytics.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.google.pl https://googleads.g.doubleclick.net; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.googleadservices.com https://pagead2.googlesyndication.com https://formspree.io; frame-src https://bandcamp.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.googletagmanager.com https://td.doubleclick.net https://bid.g.doubleclick.net; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io; frame-ancestors 'self'
```
Uwagi:
- `'unsafe-inline'` w `script-src` jest konieczne, bo strona ma dwa skrypty inline (zgoda + GTM), a tagi „Własny HTML” w GTM wstrzykują kod. Na stronie statycznej nie da się użyć nonce.
- `'unsafe-inline'` w `style-src` jest potrzebne przez atrybuty `style=` (fala w hero, marginesy).
- Po tygodniu bez zgłoszeń w konsoli zmień `-Report-Only` na `Content-Security-Policy`. Po przejściu na lokalny font i lokalne zdjęcie usuń `fonts.googleapis.com`, `fonts.gstatic.com` i `images.squarespace-cdn.com`.
- `includeSubDomains` dodaj tylko wtedy, gdy wszystkie subdomeny blparda.com działają po HTTPS. HSTS można też włączyć w panelu (SSL/TLS → Edge Certificates).
- Nie ograniczaj w `Permissions-Policy` uprawnień `autoplay`, `fullscreen`, `picture-in-picture` ani `encrypted-media`, bo z nich korzystają odtwarzacze YouTube i Vimeo (`main.js:48`).
- Cloudflare Pages może już domyślnie wysyłać `X-Content-Type-Options` i `Referrer-Policy`. Sprawdź to `curl -sI`. Duplikat z tą samą wartością nie szkodzi.

**[K11] VideoObject – tylko na dedykowanej stronie z widocznym odtwarzaczem**
```json
{ "@type": "VideoObject", "name": "Spider-Man: Bez drogi do domu – nagranie zapowiedzi filmowej",
  "description": "Kulisy nagrania polskiego zwiastuna…", "thumbnailUrl": "https://i.ytimg.com/vi/TuLLoXWm_Kc/maxresdefault.jpg",
  "uploadDate": "<data z YouTube: snippet.publishedAt>", "embedUrl": "https://www.youtube-nocookie.com/embed/TuLLoXWm_Kc",
  "contentUrl": "https://www.youtube.com/watch?v=TuLLoXWm_Kc" }
```

---

## Ocena: co realnie wpływa na Quality Score („jakość strony docelowej”) w Google Ads

- **Szybkość:** sama strona jest bardzo lekka: 36–97 KB zasobów lokalnych, LCP to tekst, CLS = 0 w pomiarze. Realny wynik zależy od trzech zasobów zewnętrznych:
  - Google Fonts na ścieżce krytycznej: zmierzone ok. +0,35 s do LCP,
  - iframe Bandcamp w pierwszym ekranie,
  - GTM z tagami GA4 i Ads (asynchroniczny, ale obciąża główny wątek).

  Poprawki 9 i 10 dają największy zysk w PageSpeed Insights na mobile.
- **Trafność i użyteczność:** najsłabsze elementy to mało unikalnej treści na landingach usług (pkt 3) oraz pierwszy ekran na telefonie zasłonięty banerem, z próbkami pod zgięciem (pkt 6 i 10). Dla kampanii EN dochodzi polskie menu na /en/ (pkt 13).
- **Pomiar:** błędnie wyzwalana konwersja formularza (pkt 1) nie wpływa na Quality Score, ale bezpośrednio psuje automatyczne ustalanie stawek.
- **Przejrzystość** jest dobra: telefon, e-mail i godziny pracy na każdej stronie, polityka prywatności, brak wyskakujących okien poza banerem zgody.

---

## Co jest już dobrze (zweryfikowane)

- **Indeksowanie:**
  - Każda strona ma `canonical` na `https://www.blparda.com…` ze spójnym ukośnikiem na końcu.
  - `robots` `index, follow, max-image-preview:large`, a na polityce i 404 `noindex, follow`. Obie strony są wyłączone z sitemap.
  - `robots.txt` wskazuje sitemap. Sitemap zawiera wszystkie 18 indeksowalnych adresów, w tym /en/ i 6 artykułów.
  - Własna strona 404.
- **`_headers` – noindex dla pages.dev:** składnia jest poprawna. `https://blparda.pages.dev/*` obejmuje wdrożenie produkcyjne, a `https://:project.blparda.pages.dev/*` (placeholder) obejmuje aliasy gałęzi i podglądy. Te ostatnie i tak dostają `X-Robots-Tag: noindex` automatycznie. Na domenie www nagłówek nie działa, co jest zamierzone.
- **`_redirects`:** obejmuje wszystkie linki z obecnej strony Squarespace (sprawdzone na www.blparda.com), w formacie 301 bez łańcuchów.
- **hreflang:** `/` ↔ `/en/` wzajemny, z `x-default` → `/`, obecny na obu stronach. `lang` dokumentu (`pl`/`en`) jest poprawny.
- **On-page:**
  - Unikalne title (48–60 znaków) i description (141–155 znaków).
  - Na każdej stronie dokładnie jeden H1. Fraza z planu jest na początku title i H1 dla /, usług, /en/ i artykułów.
  - Brak martwych linków i kotwic (`check.mjs`).
  - Brak stron osieroconych: każda indeksowalna strona ma linki z ≥ 3 stron. Usługi, cennik, kontakt, portfolio i /en/ mają linki z menu i stopki na wszystkich 20 stronach.
- **Dane strukturalne:**
  - Spójny `@graph` z `@id` (#studio, #person) na każdej stronie.
  - `BreadcrumbList` zgodny z widocznymi okruszkami.
  - `BlogPosting` ma `headline`, `datePublished`, `dateModified`, `author` (referencja do Person z `name` i `url`), `publisher` i `image`.
  - `ProfilePage` na /o-mnie/, `ContactPage`, `WebSite`.
  - `FAQPage` odpowiada widocznym pytaniom. Zostaw go, ale nie oczekuj wyników rozszerzonych: od 2023 Google pokazuje je głównie witrynom rządowym i medycznym.
- **Wydajność:**
  - Wszystkie `<img>` mają `width`/`height`, miniatury wideo mają `loading="lazy"`, a kontener `.video` ma `aspect-ratio: 16/9`.
  - Wideo YouTube i Vimeo ładuje się jako fasada dopiero po kliknięciu (youtube-nocookie, Vimeo `dnt=1`), a MP4 Klarny też dopiero po kliknięciu.
  - CSS i JS są wersjonowane hashem, JS ma `defer`, GTM jest asynchroniczny.
  - Consent Mode v2 jest ustawiony przed GTM (domyślnie `denied`, `ads_data_redaction`).
  - Animacja fali działa na `transform` i respektuje `prefers-reduced-motion`.
- **Mobile:**
  - Brak poziomego przewijania na 390 px (sprawdzone na 15 stronach, w tym tabele w artykułach).
  - Wszystkie elementy klikalne poza linkami w tekście mają ≥ 24×24 px.
  - Pasek dolny z „Zadzwoń”/„Wycena”, a stopka ma dolny margines pod pasek.
- **Dostępność:**
  - Link „Przejdź do treści”, `aria-current` w menu i okruszkach, `aria-expanded` na przyciskach menu.
  - Etykiety `<label for>` przy wszystkich polach formularza, `autocomplete`, `role="status"` dla komunikatu formularza, honeypot ukryty przed czytnikami.
  - Przyciski wideo mają `aria-label` z tytułem filmu, iframe'y mają `title`, a `alt` jest poprawny (dekoracyjne miniatury mają `alt=""` w przycisku z etykietą).
  - Kontrasty: przycisk główny 4,69:1, `--muted` 6,33:1 i 5,75:1, linki 6,59:1. Teksty na ciemnym tle: lead 9,9:1, okruszki i meta 6,8:1, stopka 8,4:1.
