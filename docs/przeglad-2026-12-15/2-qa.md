# Raport QA – czy strona blparda.com działa poprawnie (15.12.2026)

Tester: QA. Zakres: wersja z `/home/claude/studio/public/` (lokalnie, port 8102), komputer 1366×768 i telefon 390×844 (dodatkowo 375×667, 360×640, 360×740, poziomo 844×390, tablet 768×1024). Przeglądarka: Chromium (Playwright). Żaden prawdziwy formularz nie został wysłany – wszystkie żądania do `api.web3forms.com` były przechwycone.

## Podsumowanie

Strona jest technicznie w dobrym stanie: zero martwych linków i kotwic, zero błędów JavaScript, brak poziomego przewijania, poprawne zgody cookies i zdarzenia konwersji. **Znalazłem jednak bardzo prawdopodobną przyczynę braku zapytań z formularza:** ukryte pole antyspamowe `firma_www` jest rozpoznawane przez Chrome jako „nazwa firmy” i wypełniane przy autouzupełnianiu – a wtedy skrypt po cichu nic nie wysyła (zero żądań, zero komunikatu, zero konwersji). Odtworzyłem to w silniku autouzupełniania Chrome. Druga grupa problemów dotyczy telefonu: komunikat „Dziękuję…” potrafi schować się pod dolnym paskiem, przycisk „Wyceń” prowadzi najpierw do telefonu i e-maila (formularz jest ekran niżej), a menu nie przewija się na niższych ekranach. Reszta to drobne poprawki.

### 3 rzeczy, które zrobiłbym najpierw
1. **Usunąć pole-pułapkę `firma_www`** (ustalenie 1) i od razu po wdrożeniu wysłać jedno prawdziwe zapytanie testowe z komputera i z telefonu (właściciel) – sprawdzić, czy przyszedł e-mail i czy Google Ads policzył konwersję.
2. **Poprawić to, co użytkownik widzi po kliknięciu „Wyceń nagranie”** – komunikat o wysłaniu/błędzie zawsze widoczny, z klikalnym e-mailem i telefonem (ustalenia 2 i 9).
3. **Telefon: formularz od razu po dotknięciu „Wyceń” + przewijalne menu** (ustalenia 8 i 3).

---

## A. BŁĘDY (coś nie działa)

### 1. Autouzupełnianie Chrome wypełnia ukryte pole-pułapkę i formularz po cichu NIE wysyła zapytania — **krytyczne**
- **Adres / urządzenie:** każdy formularz wyceny (`/`, podstrony usług, `/cennik/`, `/kontakt/`, `/blog/…`, `/en/`), komputer i telefon, Chrome / Edge (silnik Chromium).
- **Kroki:** 1) mieć w Chrome zapisany adres z nazwą firmy (Ustawienia → Autouzupełnianie → Adresy; typowe u osób zamawiających z pracy); 2) wejść na `/kontakt/`, kliknąć pole „Imię” i wybrać podpowiedź autouzupełniania; 3) dopisać „Opis projektu”; 4) kliknąć „Wyceń nagranie”.
- **Wynik:** nic się nie dzieje. Brak „Wysyłam…”, brak komunikatu, tekst zostaje, **0 żądań do Web3Forms, 0 zdarzeń `generate_lead`**. Użytkownik myśli, że formularz jest zepsuty – i (w najlepszym razie) pisze e-mail.
- **Oczekiwany wynik:** zapytanie wysłane, komunikat „Dziękuję…”.
- **Dowód:**
  - `tmp-qa/06-autofill.js` (Chromium 153 z podglądem typów pól): pole `firma_www` → `overall type: COMPANY_NAME, heuristic type: COMPANY_NAME`, ta sama sekcja co imię/e-mail/telefon (PL i EN).
  - `tmp-qa/07-autofill-fill.js` (prawdziwe wypełnienie adresem przez `Autofill.trigger`): po autouzupełnieniu `firma_www = "Agencja Testowa QA sp. z o.o."`; po kliknięciu „Wyceń nagranie”: `żądań do Web3Forms = 0`, status pusty. Zrzut: `shots/qa/d-autofill-pulapka-po-wyslaniu.png`.
  - Źródło: `src/assets/main.js:139` – `if (form.querySelector('.hp input').value) return;` (ciche wyjście); pole: `src/layout.mjs:107` (PL) i `build.mjs:454` (EN); ukrycie: `src/assets/style.css:198` (`left:-5000px` – dla Chrome to nadal zwykłe, wypełnialne pole; `autocomplete="off"` Chrome przy adresach ignoruje).
  - Zgadza się z danymi: 3 zapytania e-mailem, 0 z formularza, 0 konwersji formularza w Google Ads.
- **Propozycja zmiany:** usunąć pole `firma_www` z obu formularzy (`layout.mjs:107`, `build.mjs:454`) i wiersz `main.js:139`. Ochronę przed spamem zostawić na polu Web3Forms `botcheck` (ukryty checkbox już jest w `layout.mjs:93` – przeglądarka nie zaznacza checkboxów przy autouzupełnianiu) oraz filtrze Web3Forms. Jeśli ktoś chce zostawić kontrolę po stronie przeglądarki: `var bc = form.querySelector('input[name=botcheck]'); if (bc && bc.checked) return;`. W `main.js:168` zamienić `firma_www` na `botcheck`.
- **Sprawdzenie po poprawce:** `node /home/claude/review/tmp-qa/07-autofill-fill.js` ma pokazać `żądań do Web3Forms = 1`; potem jedno prawdziwe zapytanie testowe na produkcji.
- **Spodziewany efekt:** odblokowanie formularza dla wszystkich, którzy korzystają z autouzupełniania i mają w profilu firmę – czyli dokładnie dla grupy docelowej (firmy, agencje). To najtańsza zmiana o największym możliwym wpływie na liczbę zapytań.
- **Nakład:** mały (ok. 15 min + build). **Decyzja właściciela:** nie (potrzebny tylko test wysyłki po wdrożeniu).

### 2. Komunikat po wysłaniu („Wysyłam…”, „Dziękuję…”, błąd) bywa niewidoczny – formularz wygląda, jakby nic się nie stało — **ważne**
- **Adres / urządzenie:** każdy formularz; telefon (każdy rozmiar) i komputer.
- **Kroki (telefon 375×667 lub 390×844, `/lektor-reklamy/`):** wypełnić formularz, przewinąć tak, by przycisk „Wyceń nagranie” był tuż nad dolnym paskiem „Zadzwoń / Wyceń”, dotknąć przycisku.
- **Wynik:** pola się czyszczą, a komunikat „Dziękuję! Wiadomość dotarła…” pojawia się **pod przyciskiem, za dolnym paskiem** (375×667: komunikat na 587–643 px, pasek od 601 px; 390×844: 764–820 px, pasek od 778 px). Użytkownik widzi pusty formularz i ten sam przycisk. Na komputerze 1366×768, gdy przycisk jest przy dolnej krawędzi okna, komunikat wypada poza ekran (774–831 px przy wysokości 768). To samo dotyczy komunikatu o błędzie – wtedy użytkownik nie wie, że nic nie wysłał.
- **Oczekiwany wynik:** potwierdzenie (lub błąd) zawsze w polu widzenia.
- **Dowód:** `shots/qa/m-375x667-formularz-po-wyslaniu-najgorszy-przypadek.png`, `m-390x844-formularz-po-wyslaniu-najgorszy-przypadek.png`, `d-formularz-po-wyslaniu-najgorszy-przypadek.png`; test `tmp-qa/04-media.js`. Źródło: `src/layout.mjs:109–110` (akapit `.status` jest za przyciskiem, pusty do chwili wysłania), `main.js:150,158,162` (tylko `textContent`, bez przewinięcia i fokusu), `style.css:197` (zwykły pogrubiony tekst, bez tła/koloru).
- **Propozycja zmiany:** (a) w `layout.mjs` przenieść `<p class="status">` **nad** przycisk; (b) w `main.js` po ustawieniu komunikatu dodać `status.scrollIntoView({ block: 'center' })`; (c) po sukcesie zamiast samego czyszczenia pól pokazać w miejscu formularza wyraźny blok (zielona ramka): „Dziękuję! Wiadomość dotarła. Odpiszę z wyceną i terminem.” (obecny tekst, bez nowych obietnic); (d) na czas wysyłki zmienić napis na przycisku na „Wysyłam…”; (e) błąd oznaczyć kolorem (np. czerwona lewa krawędź).
- **Spodziewany efekt:** mniej porzuceń i dubli („czy poszło?”), mniej osób, które po udanej wysyłce i tak piszą e-mail albo rezygnują.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 3. Menu mobilne nie przewija się – na niższych ekranach część pozycji jest niedostępna — **ważne**
- **Adres / urządzenie:** każda strona PL; telefon o wysokości widoku poniżej ok. 720 px (np. 375×667, 360×640 – typowe dla Androida po odjęciu pasków przeglądarki), telefon poziomo.
- **Kroki:** dotknąć „Menu”.
- **Wynik:** lista ma stałe 590 px wysokości (68–658 px) i nie da się jej przewinąć (nagłówek jest „przyklejony”, przewija się strona pod spodem).
  - 375×667 i 360×640: przycisk „Wyceń nagranie” na dole menu jest pod dolnym paskiem – nie da się go dotknąć (Playwright: „`.mobile-bar` intercepts pointer events”).
  - Pierwsze wejście (baner cookies otwarty): baner zasłania „Poradnik”, „EN”, „Wyceń nagranie” (375×667), a na 360×640 także „O mnie”.
  - Poziomo 844×390: niedostępne 6 z 13 pozycji (Portfolio, Cena i wycena, O mnie, Poradnik, EN, Wyceń nagranie).
- **Oczekiwany wynik:** wszystkie pozycje osiągalne na każdym ekranie.
- **Dowód:** `shots/qa/m-375x667-menu.png`, `m-375x667-menu-z-banerem.png`, `m-360x640-menu-z-banerem.png`, `m-landscape-844x390-menu.png`; `tmp-qa/out-03-nav.json`. Źródło: `src/assets/style.css:79–86` (`.nav { position:absolute }` bez `max-height`/`overflow`).
- **Propozycja zmiany:** w bloku `@media (max-width: 960px)` dodać do `.nav`: `max-height: calc(100dvh - 4.25rem); overflow-y: auto; overscroll-behavior: contain; padding-bottom: 5.5rem;`. Dodatkowo nad listą usług pokazać etykietę „Usługi” (dziś przycisk „Usługi” jest na telefonie ukryty i lista siedmiu usług nie ma nagłówka – `style.css:84`).
- **Spodziewany efekt:** łatwiejsze poruszanie się po stronie na telefonie; „Cena i wycena” i „Wyceń nagranie” zawsze pod palcem.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 4. „Rodzaj nagrania” nie ustawia się na `/bank-glosow/` i `/lektor-audiobook/` – zapytanie idzie jako „Reklama radiowa / TV / internet” — **ważne**
- **Adres / urządzenie:** `/bank-glosow/` (strona docelowa grupy reklam „Bank głosów i dobór lektora”), `/lektor-audiobook/`; każde urządzenie.
- **Kroki:** otworzyć stronę, przewinąć do formularza, spojrzeć na pole „Rodzaj nagrania”.
- **Wynik:** wybrana jest pierwsza opcja „Reklama radiowa / TV / internet”. Na liście nie ma ani audiobooka, ani innego lektora/języka. Kto nie zmieni pola, wysyła zapytanie z błędnym rodzajem (w e-mailu i w zdarzeniu `generate_lead.form_type`).
- **Oczekiwany wynik:** jak na pozostałych podstronach usług (tam działa: infolinia → „Zapowiedzi na infolinię (IVR)” itd.).
- **Dowód:** `src/content.mjs:148` (`formType: 'Audiobook'`) i `:175` (`'Bank głosów – inny lektor lub język'`) – tych wartości nie ma w liście `opts` w `src/layout.mjs:97`, więc żadna opcja nie dostaje `selected`.
- **Propozycja zmiany:** dopisać do `opts` w `layout.mjs:97` pozycje „Audiobook” oraz „Inny lektor lub inny język (bank głosów)”. Na stronach bez domyślnego rodzaju (`/`, `/cennik/`, `/kontakt/`, blog) dodać pierwszą pustą opcję „— wybierz —”, żeby nie zawyżać „Reklamy” w statystykach.
- **Spodziewany efekt:** formularz zgodny z tym, czego szuka osoba z reklamy; poprawne dane o tym, o co ludzie pytają.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 5. Dwa filmy (albo film i próbki audio) grają jednocześnie — **drobne**
- **Adres / urządzenie:** `/portfolio/`, `/`, `/lektor-reklamy/`, `/en/`; każde urządzenie.
- **Kroki:** kliknąć miniaturę „Klarna”, potem „BIC”.
- **Wynik:** oba filmy grają naraz (dwa głosy jednocześnie). To samo z YouTube/Vimeo i odtwarzaczem Bandcamp. Nie ma też żadnego „zamknij” – film zostaje w miejscu miniatury (pauza tylko w natywnych kontrolkach).
- **Dowód:** `tmp-qa/04-media.js` → `graJednoczesnie: 2`; `shots/qa/d-wideo-mp4.png`. Źródło: `src/assets/main.js:88–109`.
- **Propozycja zmiany:** przy starcie nowego filmu zatrzymać poprzednie: `document.querySelectorAll('div.video video').forEach(v => v.pause())`, a wcześniej wstawione ramki YouTube/Vimeo zamienić z powrotem na miniaturę (zapamiętać oryginalny przycisk przed `replaceWith`).
- **Spodziewany efekt:** porządniejsze wrażenie przy słuchaniu głosu – to główny „towar” strony.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 6. Escape zamyka menu mobilne, ale fokus klawiatury ginie — **drobne**
- **Adres / urządzenie:** każda strona, szerokość ≤ 960 px, klawiatura (tablet z klawiaturą, wąskie okno).
- **Kroki:** „Menu” → Tab na pierwszy link → Escape.
- **Wynik:** menu zamknięte, fokus na `<body>` / ukrytym linku zamiast na przycisku „Menu”.
- **Dowód:** `tmp-qa/out-03-nav.json` („poEscape … focus: BODY”). Źródło: `main.js:66–72` – `document.body.click()` zamyka menu przez `closeMenu(false)`, więc późniejsze `closeMenu(true)` już nic nie robi.
- **Propozycja zmiany:** w obsłudze Escape najpierw sprawdzić `nav.classList.contains('open')` i wywołać `closeMenu(true)`, dopiero potem zamykać rozwijane „Usługi”.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 7. Tabela „Lektor AI czy człowiek” na telefonie: nagłówki wierszy ściśnięte do 24% szerokości — **drobne**
- **Adres / urządzenie:** `/`, `/lektor-reklamy/`; telefon (≤ 700 px).
- **Wynik:** „Prawa do głosu” łamie się na dwa wiersze, „Rozpoznawalność” wystaje poza swoją ramkę (nie jest ucięta, ale układ jest przypadkowy). Zrzut: `shots/qa/full-m-lektor-reklamy-arkusz2.png` (druga kolumna).
- **Źródło:** `style.css:136` (`.versus tbody th { width:24% }`) ma wyższą specyficzność niż `width:auto` z wiersza 142.
- **Propozycja zmiany:** w `@media (max-width: 700px)` dodać `.versus tbody th { width: auto; }`.
- **Nakład:** mały. **Decyzja właściciela:** nie.

---

## B. USPRAWNIENIA (działa, ale kosztuje zapytania albo wygodę)

### 8. Telefon: „Wyceń” prowadzi do nagłówka, numeru i e-maila – formularz zaczyna się ekran niżej — **ważne**
- **Dowód:** `/lektor-reklamy/`, dotknięcie „Wyceń” w dolnym pasku: sekcja ląduje poprawnie pod nagłówkiem (80 px), ale pierwsze pole formularza jest na 741 px przy ekranie 667 px (375×667) i 742 px przy 640/740 px (360 px szerokości) – **poza ekranem**; na 390×844 widać tylko etykietę „Imię” (714 px, pasek od 778 px). Na ekranie są: nagłówek, akapit, „Telefon: …”, „E-mail: …”. Zrzut: `shots/qa/m-375x667-pasek-wycen.png`. Cały formularz ma na telefonie 1068–1091 px wysokości. Źródło: `src/layout.mjs:114–127` (lewa kolumna z kontaktem jest w kodzie przed formularzem; EN: `build.mjs:530–540`).
- **Dlaczego to ważne:** ktoś, kto dotknął „Wyceń”, dostaje najpierw adres e-mail – to pasuje do obrazu „wszystkie zapytania e-mailem”. E-mail nie jest zły, ale formularz zbiera od razu rodzaj nagrania, pole emisji i termin, i jest mierzony jako konwersja główna.
- **Propozycja zmiany:** na telefonie (≤ 860 px) kolejność: nagłówek + jedno zdanie → formularz → telefon/e-mail/terminy. Technicznie: rozdzielić lewą kolumnę na dwa bloki (`.quote-head`, `.quote-contact`) i ustawić `order` w siatce; na komputerze układ bez zmian. Skrócić akapit wstępny na telefonie do „Napisz, co nagrywamy i gdzie nagranie będzie emitowane.”
- **Spodziewany efekt:** więcej rozpoczętych formularzy z telefonu.
- **Nakład:** mały/średni. **Decyzja właściciela:** nie.

### 9. Błąd wysyłki: komunikat bez klikalnych kontaktów, brak limitu czasu, brak „planu B” z gotową treścią — **ważne**
- **Co działa:** przy odpowiedzi 500 i przy zerwanym połączeniu pojawia się „Nie udało się wysłać formularza. Napisz na studio@blparda.com lub zadzwoń: 788 448 417.”, tekst użytkownika zostaje, przycisk się odblokowuje, konwersja nie jest liczona.
- **Co poprawić (dowód: `tmp-qa/out-02-form.json`, `shots/qa/form-mobile-home-blad500.png`):**
  - adres i numer w komunikacie to zwykły tekst (`statusLinks: 0`) – na telefonie nie da się ich dotknąć; kolor jak zwykły tekst;
  - `fetch` nie ma limitu czasu (`main.js:151`) – przy zawieszonym połączeniu „Wysyłam…” i zablokowany przycisk zostają bez końca;
  - odpowiedź HTTP 200 z `{"success":false}` jest traktowana jak sukces: „Dziękuję…”, wyczyszczone pola i konwersja (`main.js:152–159` sprawdza tylko `r.ok`);
  - użytkownik musi przepisać treść do e-maila ręcznie, choć kod z gotowym `mailto:` już istnieje (`main.js:167–171`).
- **Propozycja zmiany:** `AbortController` z limitem 15 s; `r.json()` i warunek `r.ok && json.success`; komunikat błędu jako HTML z linkami: „Nie udało się wysłać formularza. <a href="mailto:…(temat i treść z pól)">Wyślij to samo e-mailem</a> albo zadzwoń: <a href="tel:+48788448417">788 448 417</a>.” (EN analogicznie).
- **Spodziewany efekt:** żadne zapytanie nie przepada przy awarii Web3Forms lub słabym zasięgu.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 10. Baner cookies na mniejszych telefonach zasłania przyciski w pierwszym widoku; z klawiatury jest na samym końcu strony — **ważne**
- **Dowód:** pierwsze wejście na `/lektor-reklamy/`: 375×667 – baner 180 px (27% ekranu) zasłania „Wyceń nagranie”, „Zadzwoń” i „Posłuchaj próbek”; 360×640 – 28%; 390×844 – 163 px (19%), zasłania „Posłuchaj próbek”; poziomo – 43%. Dolny pasek „Zadzwoń / Wyceń” jest w tym czasie celowo ukryty (`style.css:296`), więc do wyboru w banerze **nie widać żadnego przycisku kontaktu**. Zrzuty: `shots/qa/m-375x667-pierwsze-wejscie.png`, `m-360x640-pierwsze-wejscie.png`. Klawiatura: baner to 80. z 82 elementów w kolejności Tab (`role="dialog"`, ale fokus nie jest na niego przenoszony).
- **Co działa:** oba przyciski równorzędne, wybór zapisuje się w `localStorage.consent` (`granted`/`denied`), Consent Mode dostaje `default` i `update`, „Ustawienia cookies” w stopce otwiera baner z fokusem na pierwszym przycisku, a po wyborze fokus wraca do stopki.
- **Propozycja zmiany:** na telefonie krótszy tekst w banerze (np. „Za Twoją zgodą używam cookies Google do statystyk i reklam. Szczegóły”), przyciski w jednym wierszu o wysokości min. 44 px i bez łamania („Akceptuję wszystkie” łamie się na 2 wiersze przy ≤ 375 px); w kodzie HTML przenieść baner zaraz za link „Przejdź do treści” (pozycja na ekranie bez zmian), żeby był 2.–3. przystankiem Tab.
- **Spodziewany efekt:** osoba z reklamy od razu widzi „Wyceń nagranie” i „Zadzwoń”.
- **Nakład:** mały. **Decyzja właściciela:** tak – akceptacja skróconego tekstu zgody.

### 11. E-mail z formularza: zawsze ten sam temat, brak informacji, z której strony przyszło zapytanie — **ważne**
- **Dowód (przechwycone żądanie, `tmp-qa/out-02-form.json`):** POST `multipart/form-data` na `https://api.web3forms.com/submit`, pola: `imie`, `email`, `telefon`, `rodzaj`, `pole_eksploatacji`, `termin`, `wiadomosc`, `access_key`, `subject` = „Nowe zapytanie ze strony blparda.com” (EN: „New enquiry from blparda.com (EN)”), `from_name` = „blparda.com”, `firma_www` (puste). **Nie ma strony źródłowej** – `location.pathname` trafia tylko do `dataLayer`. Rodzaj nagrania jest (z zastrzeżeniem z ustalenia 4).
- **Ryzyko:** identyczny temat każdej wiadomości – skrzynka (Gmail) może łączyć kolejne zapytania w jeden wątek i nowe łatwo przeoczyć; nie wiadomo, która podstrona/reklama dała zapytanie.
- **Propozycja zmiany:** w `main.js` przed `fetch`: `data.set('subject', 'Zapytanie: ' + type + ' – ' + data.get('imie'))` oraz `data.append('strona', location.pathname + location.search)`; puste `firma_www` zniknie po ustaleniu 1.
- **Spodziewany efekt:** szybsza reakcja na zapytania i jasność, które strony docelowe działają.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 12. Próbki audio: gdy Bandcamp się nie wczyta, zostaje pusta biała ramka — **drobne (ważne dla odbiorców w sieciach firmowych)**
- **Co działa:** kliknięcie „Odtwórz próbki” wstawia ramkę z poprawnym adresem `https://bandcamp.com/EmbeddedPlayer/album=3401355883/size=large/…/tracklist=true/transparent=true/` (albumy 3401355883, 2519580823, 1713170785 zgodne z faktami), tytuł ramki poprawny, fokus przechodzi na odtwarzacz, zdarzenie `sample_play` jest wysyłane. Przed kliknięciem nic nie ładuje się z Bandcamp.
- **Problem:** kliknięcie usuwa też listę nagrań (`main.js:208` podmienia całe `.audio-wrap`). Jeśli ramka się nie załaduje (blokada serwisów muzycznych w sieci firmowej, bloker), użytkownik widzi pusty biały prostokąt 420 px – bez informacji i bez linku. Zrzut: `shots/qa/m-probki-po-kliknieciu-bez-bandcamp.png`. Reklamy lecą w godzinach pracy, więc sieci firmowe to realny przypadek. Całe demo głosu zależy od jednego zewnętrznego serwisu.
- **Propozycja zmiany:** podmieniać tylko przycisk (lista zostaje), a pod ramką dodać: „Nie widzisz odtwarzacza? Otwórz próbki w nowej karcie” (link do tego samego adresu) i „…albo zobacz reklamy wideo” (`/portfolio/#reklamy`). Docelowo 2–3 krótkie pliki MP3 na własnym serwerze w zwykłym odtwarzaczu `<audio>` (tak jak już działają własne pliki mp4).
- **Spodziewany efekt:** nikt nie wychodzi ze strony lektora, nie usłyszawszy głosu.
- **Nakład:** mały (link) / średni (własne MP3). **Decyzja właściciela:** tak przy MP3 – potrzebne pliki; nie przy samym linku.

### 13. Walidacja formularza: drobne luki — **drobne**
- Pusty formularz: przeglądarka zatrzymuje wysyłkę i ustawia fokus w „Imię”; zły e-mail („jan.kowalski@”) – zatrzymany. Żadne żądanie nie wychodzi. To działa.
- Luki: „jan@firma” (bez „.pl”) przechodzi; same spacje w „Imię”/„Opis projektu” przechodzą; komunikaty walidacji są systemowe (w języku przeglądarki, nie strony – Polak na `/en/` zobaczy polski dymek, to normalne).
- **Propozycja:** `pattern` dla e-maila wymagający kropki w domenie, `trim()` przed wysyłką.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 14. Małe cele dotykowe i słabe kontrasty elementów pomocniczych — **drobne**
- Przyciski banera cookies 38 px wysokości (390 px szer.), „×” w pasku języka 28×27 px, pozycje menu 42 px – zalecane min. 44 px.
- Kontrasty (policzone z `style.css`): przycisk główny biały na `#d7381e` – 4,69:1 (OK, ale na styk), po najechaniu 6,59:1; linki `#b02a13` na białym 6,59:1; tekst pomocniczy `#566073` 6,33:1; teksty na ciemnym tle 6,8–16:1 – **wszystko OK**. Poniżej normy: przycisk w trakcie wysyłki (`opacity .65` → ok. 2,8:1 – stan chwilowy), ramka przycisku „Menu” i przycisku „Odtwórz próbki” (`#dde2e9` na białym – 1,3:1; ramka pól formularza `#8a94a6` – 3,06:1, OK).
- **Propozycja:** `min-height: 44px` dla przycisków banera i „×”; ramka „Menu” w kolorze `#8a94a6`.
- **Nakład:** mały. **Decyzja właściciela:** nie.

### 15. Brak pomiaru prób wysyłki i błędów formularza — **drobne (ale to dlatego usterki nr 1 nikt nie widział)**
- Dziś do `dataLayer` trafia tylko udane `generate_lead`. Kliknięcie „Wyceń nagranie”, błąd wysyłki i odrzucenie przez pułapkę nie zostawiają śladu.
- **Propozycja:** dodać zdarzenia `form_submit_attempt` (każde kliknięcie przycisku wysyłki, które przeszło walidację) i `form_error` (z powodem: `http`, `network`, `timeout`). Różnica między próbami a `generate_lead` od razu pokaże awarię.
- **Nakład:** mały. **Decyzja właściciela:** nie (zdarzenia bez danych osobowych, w ramach obecnej zgody).

---

## C. Sprawdzone – DZIAŁA DOBRZE (nie psuć)

- **`node check.mjs`:** „Sprawdzono 25 plików HTML. OK – brak błędów.” (kod wyjścia 0).
- **Linki i zasoby (25 stron × 2 urządzenia = 50 wejść):** 89 unikalnych linków wewnętrznych i kotwic – wszystkie prowadzą do istniejących plików i `id` (m.in. `#wycena`, `#probki`, `/portfolio/#reklamy`, `#zwiastuny`, `#narracja`, `#kulisy`, `#audio`, `/en/#quote`, `#cookies`). Zero odpowiedzi 404 dla lokalnych obrazów, CSS, JS, czcionek i miniatur. Wszystkie pliki `data-mp4` istnieją. Strony bez formularza poprawnie kierują „Wyceń” do `/kontakt/#wycena`.
- **Konsola JS:** zero błędów własnych skryptów na wszystkich stronach (były tylko blokady hostów zewnętrznych – cecha środowiska).
- **Układ na telefonie:** brak poziomego przewijania na żadnej stronie przy 390, 360 i 320 px (tabele w poradniku przewijają się we własnej ramce). Na obejrzanych zrzutach (`/`, `/lektor-reklamy/`, `/cennik/`, `/kontakt/`, `/en/`, `/bank-glosow/`, `/404.html`, poradnik) teksty nie są ucięte, przyciski na siebie nie nachodzą (wyjątek: ustalenie 7).
- **Formularz – wysyłka:** po poprawnym wysłaniu (odpowiedź `{"success":true}`) – „Wysyłam…”, przycisk zablokowany (`disabled`, `aria-disabled`), potem „Dziękuję! Wiadomość dotarła. Odpiszę z wyceną i terminem.”, pola wyczyszczone. **Podwójne kliknięcie + Enter + ponowne wywołanie = 1 żądanie.** Konwersja liczona raz i dopiero po sukcesie: `dataLayer` → `{event:'generate_lead', form_type, page}` oraz `gtag('event','conversion',{send_to:'AW-16459011173/gCulCLeYhMIdEOWooqg9'})`. Przy 500 i zerwanym połączeniu – brak konwersji, tekst zostaje. Tak samo na `/`, `/lektor-reklamy/`, `/kontakt/`, `/en/`, na komputerze i telefonie. Polskie znaki i nowe linie przechodzą poprawnie.
- **Etykiety pól:** każde pole ma `<label>`; `autocomplete` dla imienia, e-maila i telefonu; pola wymagane: imię, e-mail, opis.
- **tel: i mailto:** jeden format `tel:+48788448417` (90 wystąpień), `mailto:studio@blparda.com` (stopka), z tematem „Zapytanie o nagranie” (sekcja wyceny), EN „Polish voice-over quote”. Kliknięcia → `click_phone` / `click_email` z `link_location` + konwersje Ads (`…/3jftCLqYhMIdEOWooqg9`, `…/C2TLCL2YhMIdEOWooqg9`). Skopiowanie adresu/numeru → `copy_email` / `copy_phone` + konwersja, raz na stronę; kopiowanie innego tekstu nie liczy się.
- **Menu na komputerze:** „Usługi” otwiera się Enterem i spacją, `aria-expanded` się zmienia, Tab wchodzi w listę, Escape zamyka i oddaje fokus przyciskowi, wyjście Tabem i kliknięcie obok zamykają. Bieżąca strona oznaczona `aria-current`.
- **Menu na telefonie (390×844):** otwieranie, zamykanie drugim dotknięciem i dotknięciem obok, link zamyka menu, „Wyceń nagranie” przewija do sekcji (ok. 1,2 s płynnego przewijania, sekcja ląduje pod nagłówkiem).
- **Fokus i „Przejdź do treści”:** link pojawia się po pierwszym Tab, Enter przenosi fokus do `<main>`; obrys fokusu widoczny wszędzie (3 px, ciemny na jasnym tle, bursztynowy na ciemnym).
- **Okruszki:** są na podstronach usług, cennika, kontaktu i poradnika; ostatni element z `aria-current="page"`.
- **FAQ:** natywne `details/summary`, otwierane klawiaturą.
- **Baner cookies:** patrz ustalenie 10 („co działa”). Po „Tylko niezbędne” baner nie wraca po przeładowaniu; po „Akceptuję wszystkie” domyślna zgoda na kolejnych stronach to `granted`.
- **Wideo:** własne pliki mp4 odtwarzają się lokalnie (H.264/AAC 1280×720, 15–20 s, 0,9–3,5 MB, z „faststart”), z kontrolkami, `playsinline`, plakatem i etykietą; YouTube → `youtube-nocookie.com/embed/ID?autoplay=1&rel=0`, Vimeo → `player.vimeo.com/video/ID?autoplay=1&dnt=1`, ramki mają tytuły; zdarzenie `video_play`. Wideo i Bandcamp ładują się dopiero po kliknięciu.
- **Języki:** `lang="pl"` / `lang="en"` poprawne; para hreflang `/` ↔ `/en/` (+ `x-default` → `/en/`) spójna po obu stronach; przełącznik „EN”/„PL” w menu działa. `/en/` i `/en/privacy/`: interfejs w całości po angielsku (menu, przyciski, formularz i jego komunikaty, baner, dolny pasek, etykiety odtwarzaczy). Polskie są tylko nazwy własne i celowa podpowiedź „Ta strona jest też dostępna po polsku” dla przeglądarek ustawionych na polski. Podpowiedź językowa działa w obie strony i zapamiętuje zamknięcie.
- **Dostępność podstawowa:** każdy obraz ma `alt` i wymiary; jedno `h1` na stronie, bez przeskoków poziomów nagłówków; brak zduplikowanych `id`; przyciski i linki mają nazwy; `aria-expanded`/`aria-controls` w menu.
- **404 i przekierowania:** `404.html` ma `noindex`, linki do usług i do `/en/`, wszystkie adresy bezwzględne od `/` (zadziała też dla zagnieżdżonych adresów). `src/_redirects` = `public/_redirects`, wszystkie 16 celów istnieje (w tym `/#uslugi`). Na produkcji sprawdziłem odczytem: `/contact` → strona kontaktu, `/rodzaje-nagran` → strona główna, nieistniejący adres → błąd 404. Reguła `/portfolio → /portfolio/` jest zbędna (Cloudflare robi to sam), ale nieszkodliwa.

## D. Czego nie dało się tu sprawdzić
- Prawdziwej dostawy e-maila przez Web3Forms i zapisania konwersji w Google Ads (zakaz wysyłania formularza; hosty zablokowane) – **konieczny jeden test właściciela po poprawce nr 1**.
- Faktycznego odtwarzania Bandcamp / YouTube / Vimeo (hosty zablokowane) – sprawdzone tylko adresy i wstawiane ramki.
- Safari (iPhone) i Firefoksa – testy były w Chromium. Usterka nr 1 dotyczy na pewno Chrome/Edge; mechanizm w innych przeglądarkach może być podobny.

## E. Materiały z testów
- Skrypty: `/home/claude/review/tmp-qa/` (`01-crawl.js` linki i zasoby, `02-form.js` formularz, `03-nav.js` menu/klawiatura/cookies, `04-media.js` audio/wideo/tel/mailto/EN, `05-shots.js` zrzuty, `06-autofill.js` i `07-autofill-fill.js` autouzupełnianie). Wyniki: `out-0*.json`. Uruchomienie: serwer `python3 -m http.server 8102` w `public/`, potem `node <skrypt>`.
- Zrzuty: `/home/claude/review/shots/qa/` (pełne strony na telefonie: `full-m-*.png` i arkusze `*-arkusz*.png`).
