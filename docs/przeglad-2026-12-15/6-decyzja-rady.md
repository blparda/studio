# Decyzja rady zatwierdzającej zmiany – blparda.com (15.12.2026)

Podstawa: brief, `docs/fakty-o-firmie.md`, `5-zadania.md`, pomiary na żywo (0b), raporty 1–4, źródła strony (`src/layout.mjs`, `src/assets/main.js`, `src/assets/style.css`, `src/content.mjs`, `src/config.mjs`, `build.mjs`, `check.mjs`) oraz zrzuty w `shots/ux/` i `shots/rada/` (prototyp na kopii strony z wcześniejszego podejścia rady). Rada niczego nie uruchamiała ani nie zmieniała w `/home/claude/studio`. Każdy proponowany tekst porównaliśmy słowo po słowie z faktami i z obecną treścią strony.

## 1. Werdykt

Zatwierdzamy 14 z 15 zadań: 5 bez zmian, 9 z poprawką, 1 odrzucamy (Z13). Najważniejsze są Z1–Z4: formularz ma zawsze wysłać zapytanie albo jasno powiedzieć, że się nie udało, a na telefonie ma być widoczny od razu po dotknięciu „Wyceń” – bez tego każde kliknięcie za 7–11 zł może przepadać po cichu. Uwaga pilna: w kopii roboczej pole `firma_www` jest już usunięte z `layout.mjs` i `build.mjs`, ale `main.js:139` nadal go szuka – strona zbudowana w tym stanie miałaby formularz martwy w 100% (błąd skryptu po kliknięciu), więc nie wolno budować ani publikować, zanim Z1 nie będzie kompletne. Poprawiliśmy teksty, które obiecywały więcej, niż jest w faktach: odpowiedź „e-mailem”, „zapytanie dotarło”, „jedną kwotę”, „jasną licencję w odpowiedzi” oraz „trzy informacje”, które pomijały długość tekstu. Wniosek „klienci wolą e-mail” uznajemy za nieudowodniony, bo formularz był zepsuty; e-mail dostaje jednak miejsce na górze i w dolnym pasku, ponieważ to jedyny kanał, którym zapytania faktycznie przyszły – a formularz zostaje głównym, czerwonym przyciskiem. Na `/cennik/` (pozycja 2–4 w Google) nie zmieniamy tytułu, H1 ani opisu strony – tylko wstęp, próbkę głosu i pytania. Zespół pilnuje czterech rzeczy: konwersja `generate_lead` wyłącznie po potwierdzonej wysyłce i tylko raz, atrybut `data-loc` na każdym nowym odnośniku `tel:` i `mailto:`, dwa równorzędne przyciski w banerze cookies, żadnego zdania spoza tej decyzji. Zalecamy publikację w dwóch krokach: najpierw naprawa formularza (Z1, Z2, Z10 i test z Z15) – przed następnym dniem emisji reklam (start 7:30) – potem reszta.

## 2. Decyzje dla zadań Z1–Z15

### Z1 — ZATWIERDZONE
Według 5-zadania.md. Dodatkowe kryterium odbioru: `grep -n "hp input" src/assets/main.js` nic nie zwraca. Punkty 1–4 muszą wejść jednym wdrożeniem – stan pośredni (pole usunięte, wiersz 139 zostawiony) psuje formularz całkowicie.
Uzasadnienie: to jedyna konwersja główna i najbardziej prawdopodobna przyczyna wyniku „0 zapytań z formularza”. Checkbox `botcheck` i filtr Web3Forms wystarczą jako ochrona przed spamem.

### Z2 — ZATWIERDZONE ZE ZMIANĄ
Kod, style i kryteria według 5-zadania.md. Zmieniamy trzy teksty:

| Klucz | PL | EN |
|---|---|---|
| `okTitle` | `Dziękuję, zapytanie zostało wysłane.` | bez zmian: `Thank you – your enquiry has been sent.` |
| `okText` | `Odpiszę z wyceną i terminem. Pilne? Zadzwoń:` | `I’ll reply with a quote and delivery time. Urgent? Call` |
| pozostałe (`okHours`, `err`, `mailInstead`, `orCall`) | bez zmian | bez zmian |

Uzasadnienie: „dotarło” to więcej, niż wiemy – skrypt wie tylko, że Web3Forms przyjął zgłoszenie, a prawdziwej dostawy na skrzynkę nikt jeszcze nie sprawdził. Słowa „e-mailem” nie ma w faktach ani na stronie (właściciel może też oddzwonić – pole telefonu zostaje); „Odpiszę z wyceną i terminem” to dokładnie to, co strona mówi dziś. Godziny telefonu są w faktach.

### Z3 — ZATWIERDZONE ZE ZMIANĄ
Według 5-zadania.md plus jedna reguła CSS: `@media (max-width: 760px) { html.at-quote.consent-open .consent-bar { bottom: .5rem; } }`.
Uzasadnienie: bez niej przy pierwszym wejściu (baner cookies jeszcze otwarty) po ukryciu dolnego paska baner wisi w połowie ekranu nad pustym miejscem i zasłania pola. Sama zmiana kolejności bloków to najkrótsza droga do formularza na telefonie; treść i `data-loc="quote"` zostają.

### Z4 — ZATWIERDZONE ZE ZMIANĄ
Według 5-zadania.md. Jedna zmiana tekstu: podpis pod polem „E-mail” zamiast `Na ten adres wyślę wycenę.` ma brzmieć **`Na ten adres odpiszę.`**
Uzasadnienie: przy dwóch polach wymaganych pierwsza odpowiedź bywa pytaniem uzupełniającym, a nie wyceną – nie obiecujemy z góry jej treści. Krótszy formularz, przycisk „Wyślij zapytanie” i poprawna lista „Rodzaj nagrania” (naprawia błędną etykietę „Reklama” na `/bank-glosow/` i `/lektor-audiobook/`) realnie obniżają próg wysłania. Notka o załącznikach jest prawdziwa i zostaje.

### Z5 — ZATWIERDZONE
Według 5-zadania.md.
Uzasadnienie: oba przyciski mają tę samą klasę, wielkość i kolor, więc równorzędność jest zachowana (nawet lepiej niż dziś – czerwony zostaje tylko dla wyceny). Tekst nadal podaje oba cele (statystyki, personalizacja reklam), dostawcę (Google), informację o zmianie zgody i odnośnik „Szczegóły”; znika m.in. słowo „Analytics”, którego na stronie i tak nie ma. Mechanizm zgody (`localStorage.consent`, `data-consent`, Consent Mode) jest nietknięty. Tester musi potwierdzić regułę `[hidden]` – jej brak to jedyne poważne ryzyko.

### Z6 — ZATWIERDZONE ZE ZMIANĄ
Według 5-zadania.md, z trzema warunkami:
1. W treści wiadomości (`mailHref`) znaki nowej linii jako `\r\n`, nie `\n` – inaczej część programów pocztowych sklei szablon w jedną linię.
2. Formularz zostaje przyciskiem głównym wszędzie: „Wyceń nagranie” / „Wyceń” czerwony (`btn-primary`), e-mail i telefon zawsze `btn-ghost`. Kolejność w dolnym pasku: `Zadzwoń` · `E-mail` · `Wyceń`.
3. Dolny pasek sprawdzić także na 320 px: trzy przyciski w jednym rzędzie, bez łamania i bez poziomego przewijania.

Stanowisko rady w sprawie danych „3 zapytania e-mailem, 0 z formularza”: to nie dowód, że klienci wolą e-mail – formularz najpewniej nie działał. Mimo to zmiana jest rozsądna, bo (a) na komputerze przycisk `tel:` prawie nic nie daje, a numer zostaje jako klikalna linia z godzinami, (b) dopóki właściciel nie potwierdzi próbnej wysyłki z formularza, e-mail jest jedynym kanałem, którym zapytania faktycznie przyszły, (c) każde miejsce ma własne `data-loc`, więc po 2–4 tygodniach zobaczymy, czy ktoś z tego korzysta. Jeśli formularz zacznie przynosić zapytania, a `mobile_bar` e-mail nie – wracamy do dwóch przycisków w pasku. Kliknięcie `mailto:` to konwersja dodatkowa, a nie wysłany e-mail – nie mylić z liczbą zapytań.

### Z7 — ZATWIERDZONE ZE ZMIANĄ
Punkty 1, 3, 4 i 5 według 5-zadania.md. Zmiany:
- **Punkt 2 (wstęp)** – pełny tekst:
  > Nie mam cennika w tabelce: ten sam 30-sekundowy tekst może być reklamą w lokalnym radiu przez miesiąc albo spotem w ogólnopolskiej telewizji przez rok. Dlatego każde nagranie wyceniam indywidualnie i podaję konkretną kwotę netto. Wystarczą trzy informacje: co nagrywamy i jak długi jest tekst, gdzie nagranie będzie emitowane i jak długo. Tekstu nie musisz wysyłać.
- **Punkt 6 (opis strony, `description`) – nie wdrażać.** Opis zostaje taki jak dziś.
- Kryterium odbioru: na 1366×768 w pierwszym ekranie mają być widoczne przyciski i linia z telefonem; linia z markami może być tuż pod krawędzią. Kryterium „bez ostrzeżenia o długości opisu” odpada.

Uzasadnienie: wersja kierownika pomijała długość tekstu, choć to jedna z czterech rzeczy decydujących o cenie (fakty i dalsza część tej samej strony) – klient podałby „trzy informacje” i dostał pytanie zamiast kwoty. Słowo „jedną” usuwamy, bo wycena może mieć warianty. Zwrot „wyceniam indywidualnie” zostaje z obecnego wstępu, żeby zmiana na stronie z pozycji 2–4 była jak najmniejsza. Opisu nie ruszamy, bo to osobny eksperyment na najlepiej widocznej stronie – nie dwa naraz. Nowe odpowiedzi w pytaniach nie obiecują czasu odpowiedzi ani kwot; „faktura VAT” i zdanie o kwocie brutto dla osób prywatnych są już dziś na stronie – nie powielamy ich w nowych miejscach i prosimy właściciela o potwierdzenie (sekcja 5, punkt 7).

### Z8 — ZATWIERDZONE ZE ZMIANĄ
Miejsce i style według 5-zadania.md. Pełna treść bloku:

```html
<p class="quote-proof">Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas.</p>
<h3>Co dostaniesz w odpowiedzi</h3>
<ul class="ticks">
  <li>konkretną kwotę netto za Twoje nagranie – dla podanego miejsca i czasu emisji (doliczam 23% VAT, wystawiam fakturę VAT),</li>
  <li>termin – popularne nagrania oddaję zwykle tego samego lub następnego dnia, pilne nawet w ok. 4 godziny w dni robocze,</li>
  <li>zasady poprawek – ustalamy je przy wycenie, zanim zaczniemy nagranie.</li>
</ul>
```

Na stronach usług, które mają pole `termNote` (`/bank-glosow/`, `/lektor-audiobook/`), drugi punkt listy to dokładnie tekst `termNote` tej usługi (przekazać przez `o.term`), a nie zdanie o 4 godzinach.
Uzasadnienie: osobny punkt „jasną licencję” obiecywał treść odpowiedzi, której nie ma w faktach – zakres licencji wynika z miejsca i czasu emisji, więc mieści się w punkcie pierwszym. Punkt o poprawkach to zdanie przeniesione z `/cennik/` bez dopisków. Termin „tego samego dnia” przy lektorze z banku głosów albo przy audiobooku byłby nieprawdą (zasada 3 z briefu), a w nowej, widocznej liście rzucałby się w oczy bardziej niż w dzisiejszym szarym akapicie.

### Z9 — ZATWIERDZONE
Według 5-zadania.md.
Uzasadnienie: „Kontakt” w menu to najprostsze ułatwienie poruszania się, a nieprzewijalne menu na małym telefonie jest zwykłym błędem. Zrzuty prototypu potwierdzają, że przy 961 px wszystko mieści się w jednej linii.

### Z10 — ZATWIERDZONE ZE ZMIANĄ
Temat wiadomości według 5-zadania.md. Zamiast pełnego adresu z parametrami wysyłać samą ścieżkę i znacznik wejścia z reklamy:

```js
data.append('strona', location.pathname);
if (/[?&](gclid|gbraid|wbraid)=/.test(location.search)) data.append('z_reklamy', 'tak');
```

Kryterium: z `/lektor-infolinia/?gclid=test` pole `strona` to `/lektor-infolinia/`, a `z_reklamy` to `tak`; bez parametru pola `z_reklamy` nie ma.
Uzasadnienie: właściciel dostaje to, czego potrzebuje (podstrona i „z reklamy: tak/nie”), a identyfikator kliknięcia reklamy nie jest doklejany do danych osoby, która mogła wybrać „Tylko niezbędne”. Dołączanie pełnego identyfikatora to osobna decyzja właściciela i wymagałaby zmiany polityki prywatności.

### Z11 — ZATWIERDZONE
Według 5-zadania.md.
Uzasadnienie: każde zdanie jest w faktach albo już na tej stronie („dobiorę lektora”, „polskiego lub zagranicznego, od angielskiego po fiński”, „jeden kontakt”); przykład z „kobiecym głosem” słusznie usunięto. Tytuł i H1 zostają, fraza „bank głosów” jest we wstępie.

### Z12 — ZATWIERDZONE ZE ZMIANĄ
Jeden odnośnik zamiast dwóch. Pod ramką odtwarzacza:
- PL: `Odtwarzacz się nie wczytał? ` + odnośnik `Zobacz reklamy wideo z moim głosem` → `/portfolio/#reklamy` + `.`
- EN: `Player not loading? ` + odnośnik `Watch the videos` → `/en/#videos` + `.`

Klucze `openSamples` i `or` oraz odnośnik `a1` – nie wdrażać. Reszta (styl `.audio-help`, zdarzenie `sample_play`) według 5-zadania.md.
Uzasadnienie: „Otwórz próbki w nowej karcie” prowadzi do tego samego serwisu Bandcamp – jeśli sieć firmowa go blokuje, nowa karta też się nie otworzy, a jeśli działa, odnośnik tylko wyprowadza ze strony. Filmy z własnego serwera to jedyne realne wyjście awaryjne.

### Z13 — ODRZUCONE
Przycisk wyceny jest już stale na ekranie – w przyklejonym nagłówku na komputerze i w dolnym pasku na telefonie – więc trzeci czerwony przycisk w treści niczego nie naprawia; wrócić do tematu, gdy dane po 2–4 tygodniach pokażą, że ludzie oglądają filmy i nie przechodzą do formularza.

### Z14 — ZATWIERDZONE ZE ZMIANĄ
Według 5-zadania.md, z jednym słowem więcej w punkcie 1: koniec wstępu `/lektor-reklamy/` ma brzmieć **„…– sam głos albo cała produkcja spotu radiowego: tekst, muzyka i miks pod emisję.”**
Uzasadnienie: zdanie wymienia wcześniej telewizję i YouTube, a fakty mówią tylko o produkcji reklam radiowych – bez słowa „radiowego” obiecywalibyśmy produkcję spotów wideo. „Dla firm i agencji” na stronie głównej jest zgodne z zasadą precyzji.

### Z15 — ZATWIERDZONE
Według 5-zadania.md, ale jako zadanie obowiązkowe przed publikacją (nie P2). Progi wagi wyłącznie jako ostrzeżenia.
Uzasadnienie: obecny stan kopii roboczej (pole usunięte, skrypt wciąż go szuka) to dokładnie błąd, który test „selektory, od których zależy main.js” łapie przed publikacją. Formularz raz już zepsuł się po cichu – drugi raz ma to wyłapać automat, a nie klient.

## 3. Kolejność wdrożenia

**Obowiązkowe dziś**
1. Z1 → Z2 → Z10 (ta sama obsługa wysyłki; razem naprawiają formularz)
2. Z3 → Z8 → Z4 (ta sama sekcja i formularz)
3. Z5
4. Z9
5. Z6
6. Z7
7. Z15, potem zakończenie z 5-zadania.md: `site.updated`, `node build.mjs && node check.mjs`, skrypty testera.

Jeśli całość nie będzie gotowa i sprawdzona przed 7:30 następnego dnia roboczego, opublikować osobno krok 1 razem z testem formularza z Z15, a resztę drugim wdrożeniem.

**Jeśli starczy czasu** (przed Z15, w tej kolejności): Z14 → Z11 → Z12.

**Nie wdrażać:** Z13 oraz wszystko z sekcji 3–5 pliku 5-zadania.md (ceny „od”, promocje, czas odpowiedzi, wyłączenie GTM, opinie, pliki demo).

## 4. Warunki odbioru całości

Żądania do `api.web3forms.com` zawsze przechwycone – tester nie wysyła prawdziwego formularza.

1. **Autouzupełnianie.** `node /home/claude/review/tmp-qa/07-autofill-fill.js` → dokładnie 1 żądanie do Web3Forms i komunikat podziękowania. `grep -r firma_www src build.mjs public` oraz `grep -n "hp input" src/assets/main.js` nic nie zwracają. W żądaniu nie ma `firma_www` ani `botcheck`.
2. **Wynik wysyłki zawsze widoczny** (1366×768, 390×844, 360×640; przycisk przy dolnej krawędzi ekranu): sukces → zielona ramka z tekstem z Z2 w całości na ekranie; odpowiedź 500, zerwane połączenie, `{"success":false}` i brak odpowiedzi przez 15 s → czerwona ramka z dwoma odnośnikami, tekst zostaje w polach, przycisk wraca do „Wyślij zapytanie”. Podwójne kliknięcie i Enter → 1 żądanie.
3. **Pomiar konwersji.** Po sukcesie w `dataLayer` dokładnie jedno `generate_lead` i jedno polecenie konwersji `AW-16459011173/gCulCLeYhMIdEOWooqg9`; po każdym błędzie – żadnego. Kliknięcie każdego nowego odnośnika (`hero`, `service_hero`, `pricing_hero`, `portfolio_hero`, `mobile_bar`, `form_note`, `form_ok`, `form_error`, `pricing_faq`, `quote`) daje `click_email` albo `click_phone` z właściwym `link_location` i właściwą etykietą konwersji. Skopiowanie adresu nadal daje `copy_email` raz na stronę. Kolejność skryptów w `<head>` bez zmian (domyślna odmowa przed `gtag.js`).
4. **Telefon 360×640 i 390×844** (dodatkowo 320 px szerokości): pierwsze wejście z czystą pamięcią → baner nad dolnym paskiem, pasek z trzema przyciskami widoczny i klikalny, nic się nie łamie, brak poziomego przewijania. Dotknięcie „Wyceń” przy wciąż otwartym banerze → widać etykietę i początek pola „Co nagrywamy?”, formularz da się wypełnić i wysłać. Pola mają czcionkę 16 px.
5. **Zgody cookies.** Przed wyborem cztery pola zgody `denied`. „Akceptuję” → cztery pola `granted`, `localStorage.consent = granted`; „Tylko niezbędne” → `denied`. Baner znika po wyborze i nie wraca po przeładowaniu (komputer i telefon). „Ustawienia cookies” w stopce otwiera go ponownie. Oba przyciski: ta sama klasa, wysokość co najmniej 44 px, ten sam kolor. Tekst zawiera oba cele, zdanie o zmianie zgody i odnośnik „Szczegóły”.
6. **Google.** Dla wszystkich 25 stron `<title>`, `<h1>`, `canonical` i `description` identyczne jak w obecnej wersji `public/` (porównanie automatyczne). Dane strukturalne FAQ poprawne i zawierają nowe pytania z Z7 (oraz Z14, jeśli wdrożone).
7. **Treść.** Każde nowe zdanie na stronie jest dosłownie zgodne z tą decyzją albo z 5-zadania.md tam, gdzie rada nie wprowadziła zmian. Nigdzie nie ma: „Odpiszę e-mailem”, „zapytanie dotarło”, „Na ten adres wyślę wycenę”, „jedną, konkretną kwotę”, „jasną licencję”, żadnej nowej kwoty, czasu odpowiedzi, zniżki, opinii ani liczby realizacji. Na `/bank-glosow/` i `/lektor-audiobook/` w liście przy formularzu nie ma zdania o 4 godzinach.
8. **Konsola i testy.** Zero błędów własnych skryptów na wszystkich stronach, komputer i telefon. `node build.mjs && node check.mjs` → „OK – brak błędów”. Próba kontrolna: po chwilowym przywróceniu ukrytego pola tekstowego albo usunięciu jednej opcji z listy `check.mjs` kończy się błędem.
9. **Nawigacja.** Menu w jednej linii przy 961, 1024, 1150 i 1366 px, z pozycją „Kontakt”. Na 360×640 menu się przewija, a „Wyceń nagranie” na końcu da się dotknąć. Escape zamyka menu i oddaje fokus przyciskowi „Menu”. Na 1366×768 sekcja wyceny ma dwie kolumny jak dziś.
10. **Po publikacji (właściciel, nie tester).** Dwa prawdziwe zapytania próbne – z laptopa i z telefonu, z wybraną podpowiedzią przeglądarki w polu „E-mail” – oba e-maile dochodzą; następnego dnia Google Ads pokazuje konwersję „wysłanie formularza”.

## 5. Do właściciela

1. **Czy po wdrożeniu wyślesz dwa próbne zapytania z formularza (jedno z laptopa, jedno z telefonu) i potwierdzisz, że oba doszły na skrzynkę?**
   Co to da: pewność, że formularz naprawdę dostarcza zapytania i że Google Ads je liczy – tego nie da się sprawdzić bez Ciebie.
2. **Czy konto Google Ads AW-10901068636 jest Twoje – a jeśli nie albo nie wiesz, czy zgadzasz się wyłączyć kontener Google Tag Manager GTM-KVX23RWC?**
   Co to da: rada rekomenduje wyłączenie; dziś kliknięcia telefonu i e-maila trafiają także na to drugie konto, a osoba z dostępem do kontenera może dodać dowolny kod na Twoją stronę. Pomiar na Twoim koncie zostaje bez zmian.
3. **Jak szybko zwykle odpisujesz na zapytanie w dzień roboczy?**
   Co to da: Twoje własne zdanie (np. „zwykle tego samego dnia”) dopiszemy przy formularzu i na `/cennik/` – to najmocniejsza zachęta, a bez Ciebie nie wolno nam nic obiecać.
4. **Czy potwierdzasz, że nie robimy żadnych zniżek ani promocji – także na święta?**
   Co to da: rada rekomenduje „tak, nie robimy”; rabat od ceny, której klient nie zna, nikogo nie przekona, a obniży zarobek i przyciągnie łowców okazji. Ewentualną „próbkę na Twoim tekście” warto rozważyć dopiero po 2–4 tygodniach pomiaru z naprawionym formularzem.
5. **Czy prześlesz 1–3 krótkie pliki MP3 z demo (30–60 s), które wolno umieścić wprost na stronie?**
   Co to da: głos odtwarzany jednym kliknięciem, bez serwisu Bandcamp, który bywa blokowany w firmach i wymaga dwóch kliknięć.
6. **Czy podasz 1–2 krótkie opinie klientów z nazwą firmy i zgodą na publikację?**
   Co to da: najmocniejszy brakujący dowód – trafi tuż nad formularz.
7. **Czy potwierdzasz zdania, które są już na stronie, a nie ma ich w spisie faktów: „wystawiam fakturę VAT”, „osobie prywatnej podam kwotę brutto”, „zasady poprawek ustalamy przy wycenie”, „do propozycji głosów z banku dołączam próbki” i „w banku głosów są też głosy kobiece” – oraz ile poprawek jest zwykle w cenie?**
   Co to da: strona nie obieca niczego ponad to, co naprawdę robisz, a konkretną zasadę poprawek dopiszemy przy formularzu.
