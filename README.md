# blparda – strona lektora Błażeja Łukasza Pardy

Szybka, statyczna strona zoptymalizowana pod Google (SEO) i kampanie Google Ads.
Bez WordPressa, bez bazy danych, bez wtyczek — czysty HTML/CSS generowany jednym poleceniem.

## Co jest na stronie

| Adres | Cel |
|---|---|
| `/` | strona główna: demo, usługi, lektor AI vs człowiek, proces, FAQ, formularz |
| `/lektor-reklamy/` | landing pod reklamy radiowe/TV/online |
| `/lektor-infolinia/` | landing pod zapowiedzi na infolinię / IVR |
| `/lektor-e-learning/` | landing pod e-learning i szkolenia |
| `/lektor-film-narracja/` | landing pod filmy, animacje, prezentacje |
| `/lektor-dubbing-zwiastuny/` | landing pod dubbing i zwiastuny |
| `/cennik/` | od czego zależy cena (bez kwot — do decyzji właściciela) |
| `/o-mnie/` | bio, studio, realizacje |
| `/kontakt/` | kontakt i formularz |
| `/blog/` | poradnik: 6 artykułów pod frazy z długiego ogona |
| `/en/` | Polish voice over – dla klientów zagranicznych (hreflang) |

Każda podstrona usługi to osobny **landing page pod grupę reklam Google Ads**: własny H1, próbki, FAQ, formularz z wybranym rodzajem nagrania.

SEO w środku: unikalne `title`/`description`, canonical, Open Graph, dane strukturalne schema.org (ProfessionalService, Person, Service, FAQPage, BreadcrumbList, BlogPosting), `sitemap.xml`, `robots.txt`, hreflang PL/EN, linkowanie wewnętrzne, szybkie ładowanie (≈30 KB na stronę bez odtwarzacza).

Konwersje: przyciski telefonu i e-maila wysyłają zdarzenia `click_phone` / `click_email`, formularz — `generate_lead` do `dataLayer` (Google Tag Manager). Wbudowany baner zgody na cookies z **Google Consent Mode v2** (wymagany dla Google Ads w UE).

## Jak zmieniać treści

- Dane kontaktowe, domena, GTM, formularz: `src/config.mjs`
- Usługi, FAQ, klienci, realizacje: `src/content.mjs`
- Artykuły: `src/blog/<adres>.html` (na górze komentarz z JSON: tytuł, opis, FAQ)
- Wygląd: `src/assets/style.css`
- Fakty o firmie (źródło prawdy dla tekstów): `docs/fakty-o-firmie.md`

Po zmianie:

```bash
node build.mjs   # generuje folder public/
node check.mjs   # sprawdza linki, title, description, H1, schema
```

## Publikacja

Strona działa na **Cloudflare Pages** (projekt `blparda`, https://blparda.pages.dev). Każdy push na `main` buduje ją automatycznie (`node build.mjs && node check.mjs`, folder `public`). Podczas budowania czcionka Bricolage Grotesque pobierana jest na własny serwer (bez Google Fonts przed zgodą).

Przekierowania domen (blparda.com → www, blparda.pl → www.blparda.com) ustawia się w Cloudflare (Redirect Rules) albo u rejestratora – plik `_redirects` obsługuje tylko stare ścieżki z Squarespace.

## Do uzupełnienia przed startem

- [ ] **Domena główna** — w `src/config.mjs` ustawiona jest `https://www.blparda.com` (rekomendacja z badania SEO). Domenę blparda.pl przekieruj na nią (301, strona do strony) i zgłoś „Zmianę adresu” w Search Console. Szczegóły w `docs/seo-i-google-ads.md`.
- [ ] **Formularz** — bez `formEndpoint` formularz otwiera program pocztowy. Dla wysyłki bez maila załóż darmowy formularz w Formspree (lub Netlify Forms) i wklej adres do `formEndpoint`.
- [ ] **Zdjęcia** — portret ładuje się z obecnego Squarespace. Przed wyłączeniem Squarespace pobierz zdjęcie do `src/assets/img/` i zmień `portrait` w configu.
- [ ] **Polityka prywatności** — sprawdź dane administratora (forma działalności, NIP, adres).
- [ ] **Próbki** — odtwarzacze to albumy Bandcamp (portfolio, infolinie, narracja). Warto dodać osobny album z reklamami i z e-learningiem.
- [ ] **Opinie klientów** — strona celowo ich nie zawiera (nie wymyślamy). 3–5 prawdziwych opinii z imieniem i firmą mocno podniesie konwersję.
- [ ] **GTM** — w kontenerze GTM-KVX23RWC: konwersja podstawowa `generate_lead` (liczona dopiero po wysłaniu formularza), dodatkowe: `click_phone`, `click_email`, `form_mailto_open`; obserwacja: `video_play`, `sample_play`.

## Dokumenty

- `docs/audyt-seo-techniczny.md` i `docs/audyt-tresci-i-ads.md` — audyty z 29.11.2026 (większość poprawek wdrożona)

- `docs/seo-i-google-ads.md` — badanie fraz, konkurencji i plan kampanii Google Ads
- `docs/fakty-o-firmie.md` — fakty, na których opierają się wszystkie teksty

## Uwaga o Google Business Profile

Według wytycznych Google firmy działające wyłącznie online nie kwalifikują się do profilu firmy (ryzyko zawieszenia). Zakładaj go tylko, jeśli przyjmujesz klientów w studiu pod stałym adresem. Szczegóły w `docs/seo-i-google-ads.md`, sekcja 5.2.
