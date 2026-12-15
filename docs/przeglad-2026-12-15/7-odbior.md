# Odbiór zmian na blparda.com – raport niezależnego testera (15.12.2026)

Testowana wersja: `/home/claude/studio/public/` (commit lokalny `65f606d`; przebudowa na kopii dała identyczny `public/` – 0 różnic, czyli strona jest zbudowana z aktualnych źródeł). Serwer lokalny `localhost:8105`, Chromium przez Playwright. Żadne żądanie nie wyszło do Web3Forms – wszystkie przechwycone własną odpowiedzią. W `/home/claude/studio` niczego nie zmieniłem (`git status` pusty); próby kontrolne robiłem na kopii w `tmp-odbior/kopia`.

## 1. Werdykt

**Można publikować po poprawkach.** Formularz – najważniejsza część pakietu – działa we wszystkich sprawdzonych scenariuszach: autouzupełnianie, sukces, cztery rodzaje błędu, brak odpowiedzi przez 15 s, podwójne kliknięcie i Enter zawsze kończą się jednym żądaniem i widoczną ramką, a konwersja `generate_lead` pojawia się raz i tylko po sukcesie. Tytuły, H1, `canonical` i opisy wszystkich stron są identyczne jak przed zmianą, zgody cookies działają poprawnie, konsola jest czysta na wszystkich stronach. Przed publikacją trzeba poprawić dwie rzeczy: tekst podpowiedzi na `/bank-glosow/` (inny niż zatwierdzony, dopisuje „lektora po niemiecku”) oraz menu na telefonie, którego końcówka przy pierwszym wejściu chowa się pod banerem cookies. Obie poprawki to po jednym wierszu; dwie kolejne drobne (brak `data-loc` na 16 starych odnośnikach, znaki nowej linii w awaryjnym e-mailu) warto zrobić przy okazji. Sama naprawa formularza (krok 1 z decyzji rady) nie ma zastrzeżeń i może iść od razu.

## 2. Warunki odbioru 1–9 (sekcja 4 decyzji rady)

| # | Warunek | Wynik | Dowód |
|---|---|---|---|
| 1 | Autouzupełnianie | **spełniony** | Kopia skryptu `07-autofill-fill.js` (zmieniony tylko port i katalog zrzutów): `żądań do Web3Forms = 1`, komunikat „Dziękuję, zapytanie zostało wysłane…”, `lead: 1`. Własne próby CDP w 6 wariantach (`/kontakt/`, `/`, `/lektor-reklamy/`, `/en/`; start z pola e-mail, imię, telefon): zawsze 1 żądanie i podziękowanie. `grep -r firma_www src build.mjs public` i `grep -n "hp input" src/assets/main.js` – nic. W żądaniach nie ma `firma_www` ani `botcheck`. Uwaga: oryginalny skrypt po wypisaniu wyniku kończy się wyjątkiem (patrz 3.C-5). |
| 2 | Wynik wysyłki zawsze widoczny | **spełniony** | `02-form.js`, `06-misc.js`: 30 prób sukcesu i 32 próby błędu (1366×768, 390×844, 360×640; przycisk przy dolnej krawędzi; z banerem i bez). Ramka zawsze w całości na ekranie i niczym niezasłonięta. Błąd 500, `{"success":false}`, zerwane połączenie, odpowiedź nie-JSON i brak odpowiedzi (15,1–15,2 s) → czerwona ramka z 2 odnośnikami, tekst zostaje, przycisk wraca do „Wyślij zapytanie”, ponowna wysyłka możliwa. Podwójne kliknięcie i 3× Enter → 1 żądanie. Zrzuty: `form-ok-m360-_lektor_reklamy_-z-banerem.png`, `timeout-m360-_kontakt_.png`. |
| 3 | Pomiar konwersji | **spełniony** | Po sukcesie dokładnie 1 `generate_lead` i 1 konwersja `…/gCulCLeYhMIdEOWooqg9`; po każdym błędzie 0. `05-tracking.js`: 406 kliknięć we wszystkie odnośniki `tel:`/`mailto:` na 25 stronach (komputer i telefon) – każde daje `click_phone`/`click_email` z właściwym `link_location` i właściwą etykietą. Sprawdzone wszystkie nowe miejsca: `hero`, `service_hero`, `pricing_hero`, `portfolio_hero`, `mobile_bar`, `form_note`, `form_ok`, `form_error`, `pricing_faq`, `quote`. Kopiowanie adresu i numeru: po 1 zdarzeniu na stronę mimo dwóch kopiowań. Domyślna odmowa zgody stoi przed `gtag.js` na wszystkich stronach. Zastrzeżenie poza zakresem warunku: 16 starych odnośników nie ma `data-loc` (3.A-3). |
| 4 | Telefon 360×640, 390×844, 320 px | **spełniony na stronach polskich; `/en/` do ręcznej próby** | `03-consent.js`: baner (140 px) nad paskiem, 3 przyciski w jednym rzędzie, klikalne, bez łamania i bez poziomego przewijania – także na 320 px. Po „Wyceń” przy otwartym banerze widać etykietę i początek pola (także na `/en/`); formularz wypełniony i wysłany dotykiem na 6 stronach polskich – 36 z 36 prób. Pola 16 px. Zrzut: `tap-m360-_lektor_reklamy_-z-banerem.png`. Na `/en/` wpisywanie dotykiem dało wynik niepewny (3.C-3); uwaga dla 320×568 – 3.C-2. |
| 5 | Zgody cookies | **spełniony** | Przed wyborem 4× `denied`. „Akceptuję” → 4× `granted`, `localStorage.consent = granted`; „Tylko niezbędne” → `denied`. Baner znika i nie wraca po przeładowaniu (komputer, telefon, PL, EN). „Ustawienia cookies” otwiera go z fokusem na pierwszym przycisku; zmiana wyboru działa. Oba przyciski: klasa `btn btn-dark`, 44 px, ten sam kolor i czcionka. Tekst zgodny z Z5. |
| 6 | Google | **spełniony** | `01-static.js`: `<title>`, `<h1>`, `canonical`, `description` identyczne z `baseline-meta.json` i – niezależnie – z wersją sprzed zmian z gita (`eed28b2`); bez zmian także `robots`, `hreflang` i `og:`. Liczba pytań FAQ: `/cennik/` 4→5, `/lektor-reklamy/` 9→10, reszta bez zmian. JSON-LD poprawny, każde pytanie ze schematu jest widoczne na stronie. |
| 7 | Treść | **częściowo** | Wszystkie zatwierdzone zdania są na stronie dosłownie (21 fragmentów porównanych automatycznie). Zakazanych zwrotów, kwot, czasu odpowiedzi, zniżek i opinii nie ma; na `/bank-glosow/` i `/lektor-audiobook/` nie ma zdania o 4 godzinach. Trzy odstępstwa – sekcja 4, w tym jedno do poprawienia. |
| 8 | Konsola i testy | **spełniony** | 0 błędów własnych skryptów: 25 stron × 4 szerokości (150 wejść). `node check.mjs` → „OK – brak błędów”. Próba kontrolna na kopii: przywrócone `firma_www` → 42 błędy, kod 1; ukryte pole tekstowe pod inną nazwą → 21 błędów; usunięta opcja „Audiobook” → budowanie przerwane; usunięta wybrana opcja w HTML → błąd; `.hp input` w `main.js` → błąd. |
| 9 | Nawigacja | **częściowo** | Menu w jednej linii z „Kontakt” przy 961, 1024, 1150, 1366 px (`nav-961.png`). Escape zamyka menu i oddaje fokus przyciskowi „Menu”. Sekcja wyceny ma 2 kolumny na 1366×768 na 10 sprawdzonych stronach. Na 360×640 menu się przewija i „Wyceń nagranie” da się dotknąć – **ale tylko po zamknięciu banera cookies**; przy pierwszym wejściu końcówka menu jest zasłonięta (3.A-2). |

## 3. Błędy do poprawienia przed publikacją

### A. Prawdziwe błędy (od najpoważniejszego)

**A-1. Podpowiedź w polu opisu na `/bank-glosow/` ma inny tekst niż zatwierdzony i dopisuje szczegół banku głosów.**
- Adres i urządzenie: `/bank-glosow/#wycena`, wszystkie.
- Wynik: `np. lektor po niemiecku do filmu firmowego, ok. 2 minut tekstu`
- Oczekiwany (Z11, zatwierdzone bez zmian): `np. inny głos do spotu 30 s albo film firmowy w innym języku, ok. 2 minut tekstu`
- Dlaczego to błąd: warunek 7 wymaga dosłowności, a zasada 3 briefu zakazuje dopisywania szczegółów banku głosów. Fakty mówią „od angielskiego po fiński”; niemiecki występuje w nich tylko przy synchronizacji z obcojęzycznym lektorem. Kierownik celowo usunął konkretny przykład z tej podpowiedzi.
- Plik: `src/content.mjs:401` (`msgPlaceholder`). Poprawka: wkleić tekst zatwierdzony.

**A-2. Telefon, pierwsze wejście: końcówka menu jest pod banerem cookies i nie da się jej przewinąć.**
- Adres i urządzenie: każda strona polska; 360×640, 375×667, 320×568, 390×844; poziomo 844×390 także `/en/`.
- Kroki: wejść z czystą pamięcią (baner otwarty) → dotknąć „Menu” → przewinąć listę do końca.
- Wynik: na 360×640 zasłonięte są „Poradnik”, „EN” i „Wyceń nagranie”; na 390×844 „EN” i „Wyceń nagranie”. Lista nie przewija się dalej. Zrzut: `menu-m360-koniec-z-banerem.png`.
- Oczekiwany: każdą pozycję da się dotknąć (warunek 9). Po zamknięciu banera wszystko działa.
- Waga: średnia. „Wyceń” w dolnym pasku pozostaje dostępne, ale to stan, w którym jest każdy nowy odwiedzający z reklamy.
- Plik: `src/assets/style.css:87–92` (blok `@media (max-width: 960px)`). Menu ma dolny odstęp 5,5 rem na pasek, a baner zajmuje kolejne 140 px.
- Poprawka (sprawdzona na kopii – 10 z 10 prób przechodzi, żadna pozycja nie jest zasłonięta): w tym bloku dodać `html.consent-open .nav { padding-bottom: 15rem; }`.

**A-3. 16 odnośników `tel:` i `mailto:` nie ma atrybutu `data-loc`.**
- Gdzie: zakończenia 6 artykułów poradnika (po jednym `mailto:` i `tel:`) oraz polityka prywatności PL i EN (po dwa `mailto:`).
- Wynik: kliknięcie liczy się jako konwersja, ale z `link_location: "page"` – nie widać, że pochodzi z artykułu.
- To odnośniki sprzed dzisiejszych zmian, więc warunek rady („każdy nowy odnośnik”) jest spełniony; zgłaszam, bo zakres testu wymagał atrybutu na każdym.
- Pliki: `src/blog/format-plikow-centrala-telefoniczna.html:77`, `ile-kosztuje-lektor.html:101`, `jak-napisac-tekst-spotu-radiowego.html:86`, `jak-przygotowac-tekst-dla-lektora.html:118`, `lektor-ai-czy-prawdziwy-lektor.html:76`, `zapowiedzi-na-infolinie-przyklady.html:103`; `build.mjs:563, 583, 596, 617`.
- Poprawka: dodać `data-loc="article"` w artykułach i `data-loc="privacy"` w polityce.

**A-4. Awaryjny e-mail z ramki błędu ma znaki nowej linii `\n` zamiast `\r\n`.**
- Kroki: wysłać formularz przy błędzie serwera → „Wyślij tę wiadomość e-mailem”.
- Wynik: treść `Wiadomość: …%0AE-mail: …%0AImię: …` – część programów pocztowych sklei ją w jedną linię.
- Oczekiwany: `%0D%0A`, tak jak rada nakazała dla `mailHref` (Z6, warunek 1); to ten sam problem w miejscu, gdzie klient ratuje zapytanie.
- Plik: `src/assets/main.js:171`. Poprawka: `lines.join('\r\n')`.

### B. Drobiazgi kosmetyczne

**B-1. Komputer, pierwsze wejście: baner cookies zasłania linię z telefonem na `/cennik/` i `/bank-glosow/`.** Na 1366×768 linia „Telefon: +48 788 448 417 – odbieram…” leży na wysokości 701–753 px, a baner zajmuje 704–768 px (`first-d1366-_cennik_.png`). Przyciski są widoczne, baner ma 64 px, więc kryterium Z5 jest spełnione; kryterium Z7 („w pierwszym ekranie przyciski i linia z telefonem”) jest spełnione dopiero po zamknięciu banera. Na `/bank-glosow/` dochodzi to, że dłuższy przycisk „Opisz, jakiego głosu szukasz” spycha „Napisz: studio@…” do drugiego rzędu. Możliwa poprawka: mniejszy górny odstęp `.page-hero` (`style.css:118`) – wymaga obejrzenia na zrzucie, nie blokuje publikacji.

**B-2. Na telefonie nagłówek „Opisz nagranie, a odpiszę z wyceną i terminem” łamie się po „z”.** Nagłówek sekcji wyceny nie przechodzi przez funkcję `nb()` (`src/layout.mjs:151`). Było tak przed zmianami.

**B-3. Temat przy niewybranym rodzaju brzmi „Zapytanie: nagranie – adres@…”, a w awaryjnym e-mailu „Zapytanie o nagranie: nagranie”.** Zgodne ze specyfikacją (`T.fallbackType`), ale niezgrabne (`main.js:171`, `:185`).

### C. Do rozważenia (nie blokuje)

1. **`/kontakt/` na 390×844: dolny pasek jest ukryty od wejścia i nie wraca po przewinięciu na górę** – formularz mieści się w środkowej części ekranu już na starcie, więc klasa `at-quote` jest stale włączona; pasek pojawia się dopiero przy stopce. Na 360×640 i na pozostałych stronach pasek znika przy formularzu i wraca poprawnie. Szkody nie ma: u góry `/kontakt/` są przyciski e-mail i telefon.
2. **320×568 z otwartym banerem:** po „Wyceń” etykieta jest widoczna, ale z pola widać tylko 11 px, a na `/bank-glosow/` i `/en/` pole jest całe pod banerem. Formularz da się wypełnić i wysłać. Bardzo rzadki rozmiar ekranu.
3. **`/en/` na telefonie – wynik niepewny.** W emulacji dotyku tekst wpisywany w ostatnie pole („Script or project description”) czasem się nie pojawiał, choć pole miało fokus i odbierało naciśnięcia klawiszy; formularz zostawał wtedy niewysłany (przeglądarka zgłaszała puste pole). Gdy to pole dotykałem jako pierwsze, zdarzyło się to na 390, 360 i 320 px, z banerem i bez; przy naturalnej kolejności pól – tylko na 360×640 z otwartym banerem (`dbg-en-m360-baner-po-tap-textarea-1500.png`). Formularz polski przeszedł 36 z 36 prób dotykiem, a formularz angielski wypełniany programowo lub myszą działa zawsze (wszystkie próby z warunku 2). Przyczyny nie ustaliłem – najbardziej prawdopodobna jest cecha emulatora (dotyk połączony z automatycznym przewinięciem do pola), ale nie potrafię tego wykluczyć. Proszę o jedną ręczną próbę na prawdziwym telefonie na `/en/` (może wejść do punktu 10).
4. **`check.mjs` nie wykrywa ukrytego pola tekstowego bez klasy `hp`** (np. ukrytego stylem w wierszu) – próba kontrolna B2 przeszła jako „OK”. Test łapie dokładnie dzisiejszy błąd, ale nie każdą jego odmianę.
5. **Polecenie z warunku 1 kończy się wyjątkiem.** `tmp-qa/07-autofill-fill.js` wypisuje poprawny wynik, po czym w wierszu 43 czeka 30 s na przycisk, który po sukcesie jest już ukryty, i kończy z kodem 1. To wada skryptu, nie strony – usunąć z niego `scrollIntoViewIfNeeded`.
6. **Podpowiedź „np. spot radiowy 30 s, radio lokalne…” jest taka sama na wszystkich stronach usług** poza bankiem głosów, także na `/lektor-audiobook/` i `/lektor-infolinia/`. Zgodne z decyzją; osobne przykłady wymagałyby nowych tekstów do zatwierdzenia.
7. **Zmiany są już zapisane w dwóch lokalnych commitach** (`489a26f`, `65f606d`) na gałęzi `main` z ustawionym zdalnym repozytorium. Nie znalazłem śladu wypchnięcia, ale nie mogłem tego sprawdzić w sieci – `git push` oznacza publikację.

## 4. Odstępstwa treści od decyzji rady

| # | Miejsce | Jest na stronie | Zatwierdzono | Ocena |
|---|---|---|---|---|
| 1 | `/bank-glosow/`, podpowiedź w polu „Co nagrywamy?” (`content.mjs:401`) | „np. lektor po niemiecku do filmu firmowego, ok. 2 minut tekstu” | „np. inny głos do spotu 30 s albo film firmowy w innym języku, ok. 2 minut tekstu” | **Poprawić** (A-1). |
| 2 | `/lektor-reklamy/`, akapit w sekcji „Jaki głos do reklamy wybrać?” (`content.mjs:30`) | „Jeśli reklama potrzebuje innej barwy głosu albo lektora w innym języku, zaproponuję głos z banku głosów.” | Zmiany tego zdania nie ma w decyzji ani w 5-zadania.md. Poprzednio: „…innej barwy, na przykład głosu kobiecego albo lektora w innym języku…” | Zmiana ostrożna – usuwa jedyną na stronie wzmiankę o głosach kobiecych, o którą rada pyta właściciela (sekcja 5, punkt 7) – ale niezatwierdzona. Do akceptacji rady albo przywrócenia. Po niej pytanie o głosy kobiece w punkcie 7 jest bezprzedmiotowe. |
| 3 | `/bank-glosow/` i `/lektor-audiobook/`, drugi punkt listy „Co dostaniesz w odpowiedzi” (`layout.mjs:147`) | „termin i cena zależą od wybranego lektora i języka – podam je w propozycji, zanim cokolwiek zamówisz,” oraz „termin zależy od długości książki – przy dłuższych formach ustalamy harmonogram nagrań i dostarczania rozdziałów,” | „dokładnie tekst `termNote`” – wielką literą i z kropką | Tylko mała litera i przecinek zamiast kropki, żeby punkt pasował do listy. Słowa bez zmian. Do akceptacji. |
| 4 | `/en/`, drugi przycisk u góry (`build.mjs:472`) | Przycisk „Email: studio@blparda.com” ma klasę `hide-bar`, więc na telefonie jest ukryty | W Z6 klasa `btn btn-ghost`, bez ukrywania | Zachowanie jak na stronach polskich (e-mail jest w dolnym pasku). Tekst zgodny. Do akceptacji. |

Poza tym: tekstów spoza decyzji nie znalazłem. Z13 nie jest wdrożone (brak `cta-band`). Opis strony `/cennik/` bez zmian. Nie ma odnośnika „Otwórz próbki w nowej karcie”. Nie zostały stare teksty: „Wyceń nagranie” jako przycisk wysyłki, „Akceptuję wszystkie”, „(Analytics, Ads)”, pola „Gdzie nagranie będzie emitowane?” i „Na kiedy potrzebujesz nagrania?”. Słowo „Analytics” występuje tylko w politykach prywatności (Cloudflare Web Analytics i dotychczasowe wzmianki – poza zakresem). Na `/en/` cały interfejs jest po angielsku; po polsku jest tylko celowa podpowiedź językowa i nazwy marek.

## 5. Co sprawdziłem i działa

- **Formularz** na `/`, `/lektor-reklamy/`, `/bank-glosow/`, `/lektor-audiobook/`, `/cennik/`, `/kontakt/`, w artykule poradnika i na `/en/`: pola, etykiety, `aria-describedby`, wymagalność (PL: opis i e-mail; EN bez zmian), kolejność pola → komunikat → przycisk → notka → RODO. Pusty formularz, pusty i błędny e-mail → 0 żądań.
- **Treść żądania:** `wiadomosc`, `email`, `imie`, `telefon`, `rodzaj`, `access_key`, `subject`, `from_name`, `strona`; bez `pole_eksploatacji`, `termin`, `botcheck`. Temat „Zapytanie: Zapowiedzi na infolinię (IVR) – Jan” (bez imienia: e-mail). Z `/lektor-infolinia/?gclid=test` → `strona = /lektor-infolinia/`, `z_reklamy = tak`; także dla `gbraid` jako drugiego parametru; bez parametru pola nie ma.
- **Lista „Rodzaj nagrania”:** „— wybierz —” na stronach ogólnych, właściwa pozycja na stronach usług (`/bank-glosow/` → „Inny lektor lub język”, `/lektor-audiobook/` → „Audiobook”), nic nie jest ucięte.
- **Bez JavaScriptu** (analiza HTML, bez próby w przeglądarce): `action`, `method="post"`, ukryte `subject`, brak `novalidate` i brak pól, które zablokują zwykły POST.
- **Klawiatura:** Tab idzie przez opis → e-mail → imię → telefon → rodzaj → przycisk → notka → polityka → telefon i e-mail w kolumnie kontaktu → stopka; każdy element ma widoczny obrys; ukryty `botcheck` nie dostaje fokusu.
- **Awaryjny e-mail** zawiera tylko pola wpisane przez człowieka, bez `access_key`.
- **Odnośniki e-mail:** temat zależny od podstrony („Zapytanie o wycenę – cennik” itd.), cztery pytania w treści z `\r\n`, polskie znaki poprawne; stopka z tematem „Zapytanie ze strony blparda.com”.
- **Układ:** brak poziomego przewijania i elementów poza ekranem na 25 stronach przy 320, 360, 390 i 1366 px, z banerem i bez. `/cennik/` ma odtwarzacz obok nagłówka. Po „Wyceń nagranie” w nagłówku przycisk „Wyślij zapytanie” jest w całości widoczny na 1366×768. Na telefonie kolejność: nagłówek → formularz → kontakt. `/kontakt/` nie powtarza telefonu i e-maila w sekcji formularza.
- **Górne przyciski:** „Wyceń nagranie” (na `/bank-glosow/` „Opisz, jakiego głosu szukasz”) czerwony, e-mail i telefon jako przyciski obrysowane; na telefonie „Posłuchaj próbek” / „Posłuchaj dema” przewija do odtwarzacza.
- **Menu:** rozwijane „Usługi” (Enter, spacja, Escape, kliknięcie obok), podpis „Usługi” w menu na telefonie, przewijanie i ostatnia pozycja przy zamkniętym banerze na 320, 360, 375, 390 px i poziomo.
- **Regresje:** odtwarzacz próbek – przed kliknięciem nic nie idzie do Bandcamp, po kliknięciu ramka i pod nią „Odtwarzacz się nie wczytał? Zobacz reklamy wideo z moim głosem.” → `/portfolio/#reklamy` (EN: „Player not loading? Watch the videos.” → `/en/#videos`), jedno zdarzenie `sample_play`. Film `klarna.mp4` odtwarza się lokalnie na 4 stronach. Pasek języka pokazuje się tylko przy niezgodnym języku przeglądarki i nie wraca po zamknięciu. Strona 404 i strony bez formularza kierują „Wyceń” do `/kontakt/#wycena` i `/en/#quote`. Linki wewnętrzne i kotwice – `check.mjs` bez błędów.

**Czego nie dało się sprawdzić:** prawdziwej dostawy e-maila przez Web3Forms i konwersji w Google Ads (punkt 10 – właściciel), działania na prawdziwych telefonach, prawdziwego odtwarzacza Bandcamp i ramek YouTube (zablokowane w środowisku).

**Materiały:** skrypty i wyniki w `/home/claude/review/tmp-odbior/` (`01-static.js` … `06-misc.js`, `out-*.json`), 141 zrzutów w `/home/claude/review/shots/odbior/`. Serwer testowy zatrzymany.
