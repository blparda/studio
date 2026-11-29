# Decyzja po przeglądzie końcowym (29.11.2026)

## Werdykt

**Gotowe do przełączenia domeny: TAK, ale z jednym warunkiem: Błażej musi potwierdzić zgodę na publikację spotu Klarny.**

Dlaczego tak:
- Usunięte są wszystkie blokady techniczne. Portret, og:image i schema korzystają z plików lokalnych. Czcionka jest lokalna. W `public/` nie ma żadnego odwołania do `squarespace-cdn` ani `fonts.googleapis`.
- `node build.mjs && node check.mjs` przechodzi bez błędów i ostrzeżeń (21 plików HTML).
- Testy w Playwright, na 14 stronach przy 1366, 390 i 320 px:
  - 0 błędów JS;
  - brak przewijania w poziomie, także na /o-mnie/ przy 390 i 320 px;
  - kolejność 12 filmów na PL i EN jest identyczna, a na EN podpisy są po angielsku.
- Wersja EN nie pokazuje już polskich tekstów (podpisy, listy utworów, formularz, polityka).

Warunek i ograniczenia:
- **Klarna.** W `fakty-o-firmie.md` zgoda na publikację pełnego spotu Klarny jest nadal „do potwierdzenia”. Spot jest na 1. miejscu na PL i EN zgodnie z decyzją właściciela, więc przed przełączeniem domeny Błażej musi to potwierdzić.
- **Formularz.** `formEndpoint` jest pusty, więc formularz działa w trybie `mailto:`. Strona działa, ale konwersja `generate_lead` nie będzie liczona, dopóki Błażej nie poda adresu endpointu. To nie blokuje przełączenia domeny, ale blokuje sensowne rozliczanie kampanii Google Ads.

## Co wdrożono

### Zasoby (polecenie właściciela + raport 3, punkt krytyczny i „Czcionka”)
- **Zdjęcia:**
  - `config.mjs`: `portrait`, `portraitSizes` (480/750/1100), `avatar` (160), `ogImage` (1200×630).
  - `og:image` z `og:image:width`, `og:image:height` i `og:image:alt`.
  - JSON-LD (`OnlineBusiness`, `Person`, `BlogPosting`) z bezwzględnymi adresami lokalnych plików.
  - Na /o-mnie/: `srcset` i `sizes`. W ramce autora: awatar 160 px.
  - Teksty alt nie twierdzą, że zdjęcie zrobiono w studiu, bo widać na nim wnętrze, nie studio.
- **Zabezpieczenie siatki:** `.split > * { min-width: 0 }`, żeby niezaładowany obraz nie rozpychał strony.
- **Czcionka:**
  - Na stałe `/assets/fonts/fonts.css?v=hash`, z preloadem `bricolage-2.woff2` (latin, wszystkie strony) i `bricolage-1.woff2` (latin-ext, strony PL).
  - Usunięte: `fetchFonts()`, `useSelfHostedFonts`, linki do Google Fonts i `.fonts-cache` w `.gitignore`.

### Strona główna
- **Przeniesienie sekcji „Co nagrywam” nad „Reklamy z moim głosem”** (raport 1, pkt 2) – **wdrożone**. Dlaczego:
  - Wcześniej oferta zaczynała się na mobile na ok. 5700 px. Kto przyszedł po infolinię albo e-learning, przewijał 12 reklam, zanim zobaczył, że strona jest też dla niego.
  - Linki do usług z frazami w anchorach są teraz wyżej, co pomaga SEO i ocenie strony docelowej w Ads.
  - Sekcja usług zajmuje ok. 900 px na desktopie. Reklamy zaczynają się zaraz pod nią i nadal są drugim blokiem treści.
  - Kolejność 12 filmów i kulis (Wise, Wynajem aut, Perfumy) się nie zmieniła. Tła sekcji dalej się przeplatają.
- Lead sekcji reklam bez powtórzenia „z moim głosem”. `WebSite` ma `alternateName`.

### Filmy (raport 1 i raport 2)
- **Podpisy filmów:**
  - `title` nie powtarza marki, bo marka jest pogrubiona obok.
  - Nazwy kampanii są w cudzysłowach, a podpisy nie mają daty ważności („zapowiedź serialu” zamiast „nowy serial”).
  - Nazwy marek są ujednolicone: Kingston, Fiprex DUO.
  - Black Adam ma marka = „Zwiastun kinowy”. Nie przypisuję go do Warner Bros.
- **`aria-label` i tytuł iframe:** „Marka – tytuł”, czyli są unikalne, bo same tytuły się powtarzają.
- **/en/ = `pickVideos(homeVideos)`:**
  - 12 filmów w tej samej kolejności, z polem `titleEn` i ostrzeżeniem przy budowaniu, gdy go brakuje.
  - Angielskie podpisy też nie powtarzają marki. To moja korekta propozycji z raportu 2.
- **Portfolio:**
  - Kolejność kategorii: reklamy → zwiastuny i dubbing → narracja → kulisy. Kolejność wewnątrz kulis się nie zmieniła.
  - iRobot przeszedł do „Zwiastunów, dubbingu i animacji” (zasada: dubbing postaci). Na stronie głównej i na /lektor-reklamy/ zostaje bez zmian.
  - Lead i meta description biorą liczbę filmów z `videos.length`.
- **/lektor-reklamy/:** 9 gotowych spotów zamiast 17 filmów. Na e-learningu i narracji tylko filmy na temat.

### Treść PL (raport 1)
- **Fakty:**
  - „Ok. 4 godziny” ma wszędzie dopisek „w dni robocze”.
  - DHL to „narracja”, a Rysunkowo to narracja „Emocje”.
  - **Wise to „nagranie reklamy (film zza kulis)”.**
  - Zamiast „licencji bezterminowej” jest „dłuższa” albo „kilka lat”: w cenniku i w artykule.
  - FAQ o cenie infolinii wymienia okres licencji.
- **Nazewnictwo i spójność:**
  - „Cena i wycena” zamiast „Cennik” i „zakładki cennik” (okruszki, FAQ, artykuł).
  - Nagłówek formularza: „Opisz nagranie, a odpiszę z wyceną i terminem”.
  - Podpis odtwarzacza na usługach: „reklamy, narracje, zwiastuny”.
  - Wszędzie jeden zapis formatu „u-Law WAV, 8 bit, 8 kHz, mono”.
  - „Produkcje międzynarodowe” zamiast „Making of”.
  - Ta sama nazwa kategorii kulis na stronie głównej i w portfolio.
  - Końcówki title: „– B. Ł. Parda”.
- **Mniej powtórzeń:**
  - Narracja: usunięte zdanie z intro i akapit o „samym głosie / zdalnej reżyserii”.
  - Infolinia: usunięte zdanie o układaniu menu.
  - E-learning: nowa sekcja „Spójne brzmienie całego kursu”, bez niepotwierdzonego „słowniczka”.
  - Dubbing: lead bez powtórzenia, akapit o zwiastunie bez trzeciego „kilka interpretacji”.
- **/o-mnie/:**
  - H1 „Błażej Łukasz Parda – lektor radiowy i telewizyjny”, a „Cześć, jestem Błażej” przeszło do leadu (raport 3).
  - Lista realizacji bez wielkiej litery po półpauzie, „bank głosów” w liczbie pojedynczej.
  - `ProfilePage.dateModified`.
- **Artykuły:**
  - Zasady VAT i ceny brutto takie jak w cenniku.
  - Tytuł, FAQ i H2 „30-sekundowy spot”.
  - Tekst linku zgodny z tytułem artykułu.
  - Ramka autora: „Więcej o Błażeju”.
  - Martwe pola `listTitle` usunięte z `services`.
- **Kanibalizacja frazy cenowej** (raport 3):
  - /cennik/ linkuje do artykułu anchorem „co składa się na cenę nagrania”.
  - 3 artykuły linkują do /cennik/ anchorem „ile kosztuje lektor i jak wyceniam nagrania”, zamiast do artykułu.

### Wersja EN (raport 2)
- **Listy utworów i komunikaty:**
  - Angielskie listy utworów (`tracksEn`).
  - `main.js` wybiera teksty według `<html lang>`: komunikaty formularza, temat i etykiety maila (Name, Email…), tytuły iframe.
- **Polityka i nagłówki:**
  - Nowa strona **/en/privacy/** (noindex), z linkami z formularza, stopki i baneru cookies (`#cookies`). `fix` przekierowuje `#quote` na /en/#quote.
  - **x-default → /en/**, `og:locale:alternate`, angielskie `og:site_name`.
  - JSON-LD `WebPage` z `inLanguage: en`. `areaServed` w `OnlineBusiness` = „Poland”.
- **Treść i SEO:**
  - Title „Polish Voice Over & Polish Voice Actor | Błażej Łukasz Parda” (60 zn.), nowy description.
  - Hero: lead z informacją o pracy dla agencji z całego świata, proof z Warner Bros. i niełamiącym łącznikiem w „Super‑Pets”.
- **Nowe elementy:**
  - Pasek klientów, „How it works” i FAQ rozszerzone o 3 pytania (tekst niepotrzebny do wyceny, inne języki, gotowa reklama).
  - Usługi: gotowa reklama radiowa i inne języki. Mikrofon z nazwiskami Cipriano i Johnsona.
  - Formularz: telefon, `autocomplete="name"`, opcje „Complete radio ad” i „English voice-over”, podpowiedź strefy czasowej.
- **Język i dostępność:**
  - Poprawki językowe en_GB, „voice-over” jako rzeczownik.
  - Nagłówki odtwarzaczy jako h3.
  - `lang="pl"` przy linkach do wersji polskiej.
  - Na 404 dodane zdanie po angielsku.
- **Kolejność sekcji EN:** usługi przed filmami, tak jak na PL.

### SEO, funkcje, dostępność (raport 3)
- **Formularz:** blokada podwójnego wysłania (`data-busy` + `disabled`): 3× `requestSubmit` daje 1× `generate_lead`.
- **Dostępność:**
  - Po decyzji o cookies fokus wraca do przycisku „Ustawienia cookies” albo do `#main`.
  - Menu mobilne zamyka się po wyjściu Tabem i po dotknięciu poza nagłówkiem.
- **Odtwarzacze:**
  - Fasady audio mają `aria-label` z nazwą albumu.
  - `sample_play` wysyła album i stronę.
  - `<video>` ma `aria-label` i `poster`.
- **Mobile:**
  - Na podstronach usług jest przycisk „Posłuchaj próbek” (tylko mobile) do `#probki`.
  - Przy 320 px brak przewijania w poziomie: `minmax(min(...))` w siatkach, przewijane tabele w artykułach, `overflow-wrap` w `.prose`.
- **Nagłówki i przekierowania:**
  - `_headers`: usunięte `interest-cohort`. Rok `immutable` dostają tylko wersjonowane pliki (`style.css`, `main.js`, `fonts.css`), reszta `/assets/*` ma 7 dni.
  - `_redirects`: warianty z ukośnikiem i `/home`.
  - Usunięty mylący `netlify.toml`.
- **Polityka (PL i EN):** zdanie o miniaturach z YouTube i Vimeo.

## Co świadomie odrzucono

- **Zmiana sluga `/blog/ile-kosztuje-lektor/`** (raport 3). Zasada: nie zmieniamy adresów istniejących stron. Kanibalizację ograniczyłem anchorami i linkami do /cennik/.
- **Dopisanie 150–250 słów na każdą podstronę usług** (raport 3). Bez nowych materiałów od Błażeja byłoby to lanie wody albo ryzyko wymyślonych faktów. Usunąłem za to powtórzenia. Do uzupełnienia, gdy Błażej przekaże przykłady (pkt 6 pytań).
- **Zdanie o pracy „na kodzie czasowym oryginału”** (narracja) i **„słowniczek wymowy zostaje u mnie”** (e-learning). Oba są niepotwierdzone, więc dałem bezpieczny wariant albo usunąłem akapit.
- **„Warner Bros.” przy Black Adam.** Do potwierdzenia, na razie stoi „Zwiastun kinowy”.
- **Pełny numer +48 w przyciskach „Zadzwoń”.** Przy 320–390 px przycisk byłby za szeroki, krótki zapis jest czytelniejszy. Pełny numer jest w stopce i w sekcji kontaktu.
- **Lokalne miniatury YouTube i Vimeo.** Bez internetu w środowisku budowania nie da się ich pobrać. Zamiast tego dopisałem informację w polityce.
- **Zdanie o VAT dla klientów z UE i spoza UE na /en/** (raport 2). Wymaga potwierdzenia, dlatego zostało tylko neutralne „net (excluding VAT)”.
- **`sameAs` z Bandcampem.** Nie znam adresu profilu artysty, a nie zgaduję go.
- **Zmiana `formEndpoint`.** Zgodnie z poleceniem zostaje pusty.

## Pytania i materiały od Błażeja

1. **Klarna.** Czy jest zgoda na publikację pełnego spotu? To warunek przełączenia domeny. Bez zgody trzeba usunąć `klarna-tv` z `homeVideos`, a EN zmieni się automatycznie.
2. **Black Adam.** Kto był zleceniodawcą (Warner Bros.?)?
3. **Wise.** Czy z nagrania powstała opublikowana reklama, czy był to tylko film zza kulis?
4. **Licencje.** Czy udzielasz licencji bezterminowych? Jeśli tak, można przywrócić to słowo w cenniku i artykule.
5. **Lokalizacja i e-learning.** Czy pracujesz na kodzie czasowym oryginału i czy przechowujesz słowniczek wymowy klienta na kolejne aktualizacje?
6. **Treść podstron.** Materiały do rozbudowy podstron (zwłaszcza dubbing, film, e-learning): krótkie opisy 2–3 realizacji z każdej kategorii i ewentualne opinie klientów (z imieniem i firmą).
7. **Formularz.** Adres endpointu (np. Formspree) do `formEndpoint`. Bez niego Ads nie policzy `generate_lead`.
8. **Klienci zagraniczni.** Jak fakturujesz klientów z UE i spoza UE (VAT, waluta)? To do FAQ na /en/.
9. **Bandcamp.** Adres profilu artysty do `sameAs`.
10. **Polityka prywatności.** Potwierdzenie danych administratora (forma działalności, NIP, adres) i hostingu (Cloudflare Pages).
11. **Fakty do potwierdzenia.** Czy przedwzmacniacz jest lampowy i od którego roku pracujesz jako lektor (z `fakty-o-firmie.md`)?
