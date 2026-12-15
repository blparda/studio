# Przegląd UX i konwersji – blparda.com (15.12.2026)

Autor: projektant UX / konwersji. Zakres: ścieżka od wejścia z reklamy do wysłania zapytania o wycenę.
Badane lokalnie (`public/`, port 8101): `/`, `/lektor-reklamy/`, `/cennik/`, `/bank-glosow/`, `/lektor-infolinia/`, `/kontakt/`, `/portfolio/` – komputer 1366×768 (dodatkowo 1366×650 i 1024×768) oraz telefon 390×844 i 360×640.
Zrzuty: `/home/claude/review/shots/ux/`. Skrypty: `/home/claude/review/tmp-ux/`.

## Podsumowanie

Strona na komputerze broni się w 5 sekund: widać, kto to jest, co nagrywa, jest przycisk wyceny i odtwarzacz z próbkami. Słabe punkty leżą na końcu ścieżki i na telefonie. Formularz ma trzy problemy naraz: ukryte pole-pułapka potrafi po cichu zablokować wysyłkę (bez żadnego komunikatu), po dotknięciu „Wyceń” na telefonie nie widać pól formularza, tylko telefon i e-mail, a sam formularz ma 7 pól i przycisk, który nie mówi, że coś wysyła. To dobrze tłumaczy dane „3 zapytania e-mailem, 0 przez formularz”. Do tego przy pierwszym wejściu (czyli po każdym kliknięciu reklamy) baner cookies zasłania przyciski „Wyceń nagranie” i „Zadzwoń”, a głos – główny dowód lektora – wymaga 2–3 kliknięć i na telefonie leży pod pierwszym ekranem. Strony docelowe są bardzo długie (reklamy: 12 ekranów na komputerze, 19 na telefonie) i mają powtórzenia, które da się przestawić bez kasowania unikalnej treści.

### 3 rzeczy, które zrobiłbym najpierw

1. **Naprawić formularz** (ustalenia 1–3): usunąć cichą blokadę wysyłki, na telefonie pokazać pola od razu po dotknięciu „Wyceń”, skrócić formularz do 2 pól wymaganych i zmienić przycisk na „Wyślij zapytanie”. Potem właściciel wysyła jedno próbne zapytanie z własnego telefonu i laptopa.
2. **Odsłonić przyciski przy pierwszym wejściu** (ustalenie 4): baner cookies jako wąski pasek, który nie zasłania „Wyceń nagranie” ani „Zadzwoń”.
3. **Ułatwić usłyszenie głosu i kontakt e-mailem** (ustalenia 5–6): próbka odtwarzana jednym dotknięciem pod nagłówkiem, odtwarzacz także na `/cennik/`, adres e-mail w górnej części strony z przyciskiem „Kopiuj adres”.

### Ograniczenia testu

- Bandcamp, YouTube, Vimeo i Google są w tym środowisku zablokowane – wnioski o odtwarzaczu Bandcamp wynikają z kodu (`main.js`, linie 202–212), nie z odsłuchu.
- Automatycznego uzupełniania pól przez przeglądarkę nie da się odtworzyć w teście; ustalenie 1 jest potwierdzone w kodzie i symulacją, ale nie na prawdziwym profilu użytkownika.
- Nie wysłano żadnego prawdziwego formularza (żądania do `api.web3forms.com` przechwycone).

### Długość stron (ile ekranów trzeba przewinąć)

| Strona | Komputer: cała strona | Komputer: początek formularza | Telefon: cała strona | Telefon: początek formularza |
|---|---|---|---|---|
| `/` | 11,3 ekranu | 7351 px | 18,4 ekranu | 13 394 px |
| `/lektor-reklamy/` | 12,3 | 8075 px | 18,9 | 13 775 px |
| `/cennik/` | 5,0 | 2475 px | 7,2 | 3979 px |
| `/bank-glosow/` | 8,1 | 4867 px | 12,2 | 8143 px |
| `/lektor-infolinia/` | 9,6 | 6023 px | 14,3 | 9893 px |
| `/kontakt/` | 2,6 | 636 px | 3,8 | 1100 px |
| `/portfolio/` | 11,0 | 7107 px | 20,1 | 14 819 px |

---

## Ustalenia

### 1. Formularz może po cichu nie wysłać zapytania – ukryte pole „Strona firmy” blokuje wysyłkę bez żadnego komunikatu
**Waga: krytyczne** (prawdopodobna przyczyna zera zapytań z formularza; do sprawdzenia w pierwszej kolejności)

**Dowód**
- `src/assets/main.js`, linia 139: `if (form.querySelector('.hp input').value) return;` – wykonuje się po `preventDefault()`. Gdy ukryte pole ma jakąkolwiek wartość, skrypt kończy pracę: nic nie wysyła i nic nie wyświetla.
- Pole-pułapka: `src/layout.mjs`, linia 107 – zwykłe pole tekstowe `name="firma_www"` z etykietą „Strona firmy”, przesunięte poza ekran (`style.css`, linia 198: `left: -5000px`), ale dla przeglądarki nadal „widoczne”.
- Test: wpisałem wartość do tego pola i dotknąłem „Wyceń nagranie” → 0 żądań do Web3Forms, pusty komunikat, przycisk bez zmian (`m-form-8-honeypot-silent.png`). Klient widzi formularz, który „nie reaguje”.
- Ryzyko jest realne u klientów firmowych: przeglądarki i menedżery haseł uzupełniają pola po nazwie i etykiecie, a „firma” to typowa nazwa pola z nazwą firmy. Znane zachowanie Chrome: przy uzupełnianiu danych adresowych często pomija `autocomplete="off"`. Kto wybierze podpowiedź w polu „Imię” lub „E-mail”, może mieć wypełnione także ukryte pole.
- Zgadza się z danymi z briefu: żadne zapytanie nie przyszło przez formularz, Google Ads nie zarejestrował wysyłki, a klienci napisali e-mailem.
- Przy okazji: `main.js`, linie 152–159 sprawdzają tylko kod HTTP. Odpowiedź 200 z `{"success": false}` pokazuje „Dziękuję! Wiadomość dotarła.” (sprawdzone w teście) – sprawa dla programisty.

**Propozycja zmiany**
- Usunąć własne pole `firma_www` razem z linią 139. Zostaje pole `botcheck` Web3Forms (pole wyboru – przeglądarka go nie uzupełnia).
- Jeśli pułapka ma zostać: nazwa bez słów „firma”, „www”, „name”, „email”, a przy zadziałaniu zawsze komunikat błędu z adresem e-mail – nigdy cisza.
- Po wdrożeniu właściciel wysyła próbne zapytanie z telefonu i laptopa, korzystając z podpowiedzi przeglądarki, i sprawdza, czy e-mail doszedł.

**Spodziewany efekt**: usunięcie możliwej całkowitej blokady jedynej mierzonej konwersji głównej.
**Nakład**: mały. **Decyzja właściciela**: nie (potrzebny tylko próbny test po wdrożeniu).

---

### 2. Na telefonie po dotknięciu „Wyceń” nie widać formularza – widać telefon i e-mail
**Waga: krytyczne**

**Dowód**
- `/lektor-reklamy/`, telefon 390×844, dotknięcie „Wyceń” w dolnym pasku: ekran pokazuje nagłówek, akapit, telefon, e-mail i szary tekst o terminach. Pierwsze pole („Imię”) zaczyna się na 714. pikselu, a dolny pasek zasłania ekran od 778. (`m390-after-tap-wycen.png`).
- Na telefonie 360×640 nie widać żadnego pola: formularz zaczyna się na 692. pikselu, pasek od 574. (`m360-after-tap-wycen.png`).
- Drugie dotknięcie „Wyceń” nic nie robi (strona już jest w tym miejscu) – wygląda jak zepsuty przycisk.
- Pasek „Zadzwoń | Wyceń” zostaje na ekranie także podczas wypełniania i zabiera 66 px.
- Komputer 1366×768: po kliknięciu „Wyceń nagranie” przycisk wysyłki jest 118 px pod dolną krawędzią ekranu (`d-form-1-after-header-cta.png`).
- Źródło: `src/layout.mjs`, linie 114–127 – lewa kolumna (584 px na telefonie) stoi przed formularzem.

**Propozycja zmiany**
- Na telefonie (do 860 px) kolejność w sekcji `#wycena`: krótki nagłówek → formularz → telefon i e-mail → terminy. Na komputerze układ dwóch kolumn zostaje.
- Krótszy wstęp nad formularzem (zamiast obecnego akapitu):
  > Napisz kilka zdań – odpiszę e-mailem z wyceną i terminem.
- Blok pod formularzem na telefonie (na komputerze w lewej kolumnie):
  > Wolisz inaczej? Zadzwoń: +48 788 448 417 (dni robocze 10:00–21:00) albo napisz: studio@blparda.com
- Dolny pasek chować, gdy sekcja `#wycena` jest na ekranie.

**Spodziewany efekt**: klient z telefonu od razu widzi pole do pisania; dziś pierwsze, co widzi, to adres e-mail – i z niego korzysta albo odchodzi.
**Nakład**: mały. **Decyzja właściciela**: nie.

---

### 3. Formularz jest za długi i niejasny na końcu: 7 pól, 3 wymagane, przycisk „Wyceń nagranie”, słabe potwierdzenie
**Waga: ważne**

**Dowód** (`src/layout.mjs`, linie 96–112; `m-form-2-form-top.png`, `m-form-3-form-bottom.png`, `m-form-6-success.png`)
- Pola: Imię (wymagane), E-mail (wymagane), Telefon, Rodzaj nagrania (lista), Gdzie nagranie będzie emitowane, Na kiedy, Opis projektu (wymagane). Wysokość formularza: 1068 px na telefonie (1,3 ekranu), 758 px na komputerze.
- Przycisk wysyłki nazywa się „Wyceń nagranie” – tak samo jak wszystkie przyciski, które tylko przewijają do formularza. Nie mówi, że wysyła wiadomość.
- Po wysłaniu: jedno pogrubione zdanie pod przyciskiem, a formularz czyści się i zostaje pusty. Brak informacji, co dalej.
- Lista „Rodzaj nagrania”: brak pozycji „Audiobook” (jedno z trzech prawdziwych zapytań dotyczyło audiobooka) i banku głosów. Na `/`, `/cennik/`, `/kontakt/`, `/portfolio/`, `/bank-glosow/`, `/lektor-audiobook/` domyślnie zaznaczona jest „Reklama radiowa / TV / internet”, więc właściciel dostaje mylącą informację.
- Na komputerze tekst listy jest ucięty („Reklama radiowa / TV / i”), podpowiedź w polu też („np. radio lokalne, YouTube,”).
- Formularz nie przyjmuje plików ani nie podpowiada, co zrobić z gotowym tekstem lub filmem – a agencje zwykle mają jedno lub drugie.
- Komunikat błędu podaje e-mail i telefon jako zwykły tekst, bez odnośnika.

**Propozycja zmiany** – nowy układ pól (od góry):
1. **Co nagrywamy?** (pole tekstowe, wymagane)
   Podpis pod etykietą: „Wystarczy kilka zdań: rodzaj nagrania, gdzie będzie emitowane i na kiedy. Tekst nie jest potrzebny do wyceny.”
   Podpowiedź w polu: „np. spot radiowy 30 s, radio lokalne, na piątek”
2. **E-mail** (wymagane) – podpis: „Na ten adres wyślę wycenę.”
3. **Imię** (opcjonalnie)
4. **Telefon** (opcjonalnie)
5. **Rodzaj nagrania** – lista zostaje, z dopisanymi pozycjami „Audiobook” oraz „Inny głos lub język (bank głosów)”. Na stronach ogólnych pierwsza pozycja: „Jeszcze nie wiem / inne”. Na `/lektor-audiobook/` i `/bank-glosow/` zaznaczona właściwa pozycja.
- Usunąć osobne pola „Gdzie nagranie będzie emitowane?” i „Na kiedy potrzebujesz nagrania?” – pytania przechodzą do podpisu pola nr 1.
- Przycisk: **Wyślij zapytanie**
- Pod przyciskiem:
  > Odpiszę e-mailem z wyceną i terminem. Masz gotowy tekst lub film? Wyślij go od razu na studio@blparda.com.
- Po wysłaniu – w miejscu formularza wyraźna ramka (pola znikają):
  > **Dziękuję, zapytanie dotarło.** Odpiszę e-mailem z wyceną i terminem. Pilne? Zadzwoń: +48 788 448 417 (dni robocze 10:00–21:00).
- Przy błędzie (treść zostaje w polach, jak dziś):
  > Nie udało się wysłać formularza. Wyślij tę samą wiadomość e-mailem na studio@blparda.com albo zadzwoń: +48 788 448 417.
  Z przyciskiem „Wyślij e-mailem”, który otwiera program pocztowy z wpisaną treścią (gotowy kod jest w `main.js`, linie 167–171).
- Do decyzji właściciela: jeśli może uczciwie obiecać czas odpowiedzi na zapytanie, warto dopisać go pod przyciskiem. W `fakty-o-firmie.md` takiej informacji nie ma, więc jej nie proponuję.

**Spodziewany efekt**: z 3 pól wymaganych robią się 2, formularz jest krótszy o jeden rząd pól na komputerze i o ok. 1/4 na telefonie; klient wie, że wysłał i co będzie dalej.
**Nakład**: średni. **Decyzja właściciela**: tak – tylko w sprawie czasu odpowiedzi; reszta nie.

---

### 4. Baner cookies przy pierwszym wejściu zasłania przyciski „Wyceń nagranie” i „Zadzwoń”
**Waga: ważne** (dotyczy każdego kliknięcia reklamy – to zawsze pierwsze wejście)

**Dowód** – ile powierzchni przycisku „Wyceń nagranie” w górnej części strony zasłania baner (pomiar, `tmp-ux/consent.js`):

| Ekran | `/` | `/lektor-reklamy/` | `/cennik/` | `/bank-glosow/` | `/lektor-infolinia/` |
|---|---|---|---|---|---|
| Komputer 1366×768 | 100% | 9% | 0% | 9% | 9% |
| Komputer 1366×650 (laptop z paskami przeglądarki) | 91% | 100% | 63% | 100% | 100% |
| Telefon 390×844 | 0% | 0% (zasłonięte „Posłuchaj próbek”) | 0% | 0% (zasłonięte „Posłuchaj próbek”) | 0% (zasłonięte „Posłuchaj próbek”) |
| Telefon 360×640 | 100% | 100% | 100% | 99% | 100% |

- Zrzuty: `d-home-1-first-consent.png`, `d650-reklamy-first-consent.png`, `m360-reklamy-first-consent.png`, `m-reklamy-1-first-consent.png`.
- Na telefonie przy otwartym banerze znika też dolny pasek „Zadzwoń | Wyceń” (`style.css`, linia 296). Na małym telefonie nie ma wtedy na ekranie żadnego przycisku kontaktu.
- Oba przyciski banera są czerwone jak przycisk wyceny – na pierwszym ekranie najmocniej świeci baner, nie oferta.
- Baner zajmuje 163–180 px, czyli 19–28% wysokości ekranu telefonu.

**Propozycja zmiany**
- Komputer: wąski pasek na całą szerokość przy dolnej krawędzi (jedna linia tekstu, przyciski obok), ok. 60 px.
- Telefon: nie chować dolnego paska „Zadzwoń | Wyceń”; zwarty baner nad nim (reguła `bottom: 4.6rem` już jest w `style.css`, linia 287 – wystarczy usunąć linie 296–297).
- Oba przyciski banera w kolorze neutralnym (ciemny granat), tej samej wielkości – czerwony zostaje tylko dla wyceny.
- Krótszy tekst (pełna treść zostaje pod odnośnikiem „Szczegóły”):
  > Za Twoją zgodą używam cookies Google do statystyk i reklam. Szczegóły
  Przyciski: **Akceptuję** · **Tylko niezbędne**

**Spodziewany efekt**: przycisk wyceny i numer telefonu widoczne od pierwszej sekundy po kliknięciu reklamy, także na małych ekranach.
**Nakład**: mały. **Decyzja właściciela**: nie.

---

### 5. Głos to główny dowód, a żeby go usłyszeć, trzeba 2–3 kliknięć; na telefonie odtwarzacz jest pod pierwszym ekranem, na `/cennik/` nie ma go wcale
**Waga: ważne**

**Dowód**
- Telefon, `/lektor-reklamy/`: odtwarzacz zaczyna się na 967. pikselu (ekran ma 844). Przycisk „Posłuchaj próbek” jest trzeci, pod „Wyceń nagranie” i „Zadzwoń” (`m-reklamy-2-fold.png`). Na stronie głównej tego przycisku nie ma (`build.mjs`, linia 166 – jest tylko na stronach usług), odtwarzacz na 889. pikselu (`m-home-2-fold.png`).
- Ścieżka na telefonie: „Posłuchaj próbek” (przewinięcie) → „Odtwórz próbki” (dopiero ładuje odtwarzacz Bandcamp, `main.js`, linie 202–212, bez automatycznego startu) → przycisk odtwarzania w Bandcamp. Trzy dotknięcia i czekanie na zewnętrzny serwis. Na komputerze dwa kliknięcia.
- `/cennik/` – strona docelowa grupy reklam „Cena i cennik” i najlepszych fraz z Google („lektor cena”, „lektor cennik”) – nie ma żadnej próbki głosu ani filmu. Na komputerze prawa połowa górnej części jest pusta (`d-cennik-2-fold.png`).
- `/portfolio/`: próbki audio są na samym dole – 6510 px na komputerze, 12 841 px na telefonie (15. ekran).

**Propozycja zmiany**
- Krótkie demo jako plik na stronie (tak jak filmy w `/media/`), odtwarzane zwykłym odtwarzaczem przeglądarki po jednym dotknięciu. Przycisk tuż pod nagłówkiem na telefonie i na górze karty odtwarzacza na komputerze:
  > ▶ Posłuchaj głosu
  Lista Bandcamp zostaje niżej jako „Więcej próbek”.
- Do czasu dostarczenia pliku: na telefonie „Posłuchaj próbek” jako drugi przycisk (przed „Zadzwoń”, które i tak jest w dolnym pasku) – także na stronie głównej.
- `/cennik/`: w pustej prawej kolumnie ta sama karta „Posłuchaj próbek” co na stronach usług.
- `/portfolio/`: sekcja „Próbki audio” zaraz pod przyciskami kategorii.

**Spodziewany efekt**: więcej osób usłyszy głos, zanim zdecyduje, czy pisać – to najmocniejszy argument, a dziś jest schowany za kilkoma krokami.
**Nakład**: średni (bez pliku demo: mały). **Decyzja właściciela**: tak – plik demo (ok. 30–60 s) do umieszczenia na stronie.

---

### 6. Klienci piszą e-mailem, a adresu nie ma w górnej części stron i nie da się go skopiować jednym kliknięciem
**Waga: ważne**

**Dowód**
- Wszystkie 3 zapytania przyszły e-mailem.
- Górna część stron docelowych ma tylko „Wyceń nagranie” i „Zadzwoń: 788 448 417”. Adres e-mail jest dopiero w sekcji formularza i w stopce (wyjątek: `/kontakt/`).
- Na komputerze przycisk „Zadzwoń” (odnośnik `tel:`) mało daje – z laptopa się nie dzwoni.
- Odnośnik `mailto:` otwiera program pocztowy systemu; kto używa poczty w przeglądarce, często nie ma go ustawionego. Adres jest odnośnikiem, więc trudno go zaznaczyć myszą.

**Propozycja zmiany**
- Komputer (od 861 px), górna część stron: zamiast przycisku „Zadzwoń: 788 448 417” linia pod przyciskiem wyceny:
  > albo napisz: studio@blparda.com · zadzwoń: +48 788 448 417
- Przy adresie w sekcji formularza i na `/kontakt/` mały przycisk **Kopiuj adres**, po kliknięciu: **Skopiowano**.
- Uwaga dla programisty: kopiowanie przyciskiem nie uruchamia zdarzenia `copy` (`main.js`, linie 123–132), więc konwersję „e-mail” trzeba wywołać ręcznie.

**Spodziewany efekt**: krótsza droga dla tych, którzy i tak wybierają e-mail; lepszy pomiar (kliknięcie i skopiowanie adresu są już konwersjami w Google Ads).
**Nakład**: mały. **Decyzja właściciela**: nie.

---

### 7. Najmocniejsze argumenty nie stoją przy formularzu, a przy przyciskach są małe i szare
**Waga: ważne**

**Dowód**
- Sekcja formularza (`src/layout.mjs`, linie 114–127): nagłówek, akapit, telefon, e-mail i szary akapit o terminach i VAT. Żadnej marki, ani słowa o zwiastunie „Spider-Man: Bez drogi do domu”.
- Górna część stron usług: linia z markami ma mniejszą czcionkę i szary kolor (`style.css`, linia 94), bez pogrubień (na stronie głównej pogrubienia są). Na telefonie wypada na krawędzi ekranu, częściowo pod dolnym paskiem (`m-reklamy-2-fold.png`).
- Lista klientów (`.clients`) jest tylko na stronie głównej i `/o-mnie/`.

**Propozycja zmiany**
- W lewej kolumnie sekcji formularza, nad telefonem i e-mailem, zamiast szarego akapitu:
  > Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas.
  >
  > ✓ Nagranie zwykle tego samego lub następnego dnia
  > ✓ Pilne – nawet w ok. 4 godziny (dni robocze 10:00–21:00)
  > ✓ Ceny netto + 23% VAT, faktura VAT
- Na stronach usług pogrubić w linii pod przyciskami nazwy marek i czas realizacji – tak jak na stronie głównej.
- Opinie klientów (znana otwarta sprawa): podnoszę priorytet. Najlepsze miejsce to tuż nad formularzem – 1–2 krótkie opinie z nazwą firmy, gdy właściciel je dostarczy.

**Spodziewany efekt**: argumenty widoczne w chwili decyzji, a nie 10 ekranów wyżej.
**Nakład**: mały. **Decyzja właściciela**: nie (opinie – tak, materiały).

---

### 8. Strony docelowe są bardzo długie, a między górą a formularzem nie ma w treści żadnego przycisku
**Waga: ważne**

**Dowód**
- Tabela długości na początku raportu. `/lektor-reklamy/`: 12,3 ekranu na komputerze, 18,9 na telefonie.
- Przyciski wyceny są tylko w górnej części, w przyklejonym nagłówku (komputer) lub dolnym pasku (telefon) i w samym formularzu. W treści – żadnego.
- Na telefonie filmy układają się jeden pod drugim: 9 filmów na `/lektor-reklamy/` to 2725 px (3,2 ekranu), 12 filmów na stronie głównej to 3624 px (4,3 ekranu) (`m-reklamy-sheet-1.png`, `m-home-sheet-1.png`).

**Propozycja zmiany**
- Pod siatką filmów (strona główna, strony usług, po pierwszej kategorii w portfolio) pasek:
  > **Pasuje Ci ten głos?** Napisz, co nagrywamy – odpiszę z wyceną i terminem. [Wyceń nagranie]
- Na telefonie pokazywać 4 filmy i odnośnik „Zobacz więcej realizacji w portfolio” albo ułożyć miniatury w dwóch kolumnach. Na komputerze bez zmian.

**Spodziewany efekt**: przycisk pojawia się w chwili, gdy klient właśnie obejrzał dowód; strona na telefonie krótsza o 1,5–3 ekrany.
**Nakład**: mały. **Decyzja właściciela**: nie.

---

### 9. `/lektor-reklamy/`: dwie listy „4 kroków” jedna po drugiej, powtórzona lista realizacji, tabela o AI w środku, a przed formularzem odnośniki wyprowadzające ze strony
**Waga: ważne**

**Dowód** (`d-reklamy-sheet-1.png`, `m-reklamy-sheet-2.png`, szablon `build.mjs`, linie 160–221)
- Kolejność dziś: górna część → filmy → długi tekst „Gotowa reklama, nie tylko głos” (1619 px; na komputerze prawa kolumna w połowie pusta) → „Jak powstaje spot z moim głosem” (4 kroki) + „Wybrane realizacje reklamowe” → „Jak wygląda współpraca” (znów 4 kroki) → tabela „Lektor AI czy człowiek w reklamie?” → pytania → „Przydatne poradniki” → „Inne nagrania” → formularz.
- „Wybrane realizacje reklamowe” wymienia te same marki, które są podpisami filmów kilka ekranów wyżej.
- Tabela o AI: 3 z 4 wierszy są identyczne na wszystkich stronach usług (`build.mjs`, linia 205: jeden własny wiersz + trzy wspólne), wstęp też ten sam. Na zbadanych stronach usług zajmuje 831 px na komputerze i 1210–1289 px na telefonie; na stronie głównej pełna tabela ma 1003 px i 1675 px.
- „Przydatne poradniki” i „Inne nagrania” (razem 1438 px na komputerze) stoją tuż przed formularzem i odsyłają na inne strony.

**Propozycja zmiany** (przestawienie, bez kasowania unikalnego tekstu)
1. Górna część → filmy → pasek z przyciskiem (ustalenie 8).
2. „Nagrywam m.in.” z terminem i studiem – krótko, od razu pod filmami.
3. Pytania i odpowiedzi (odpowiadają na cenę i termin).
4. **Formularz.**
5. Pod formularzem: tekst „Gotowa reklama, nie tylko głos / Jaki głos wybrać / Co przesłać do wyceny”, jedna lista kroków (połączone „Jak powstaje spot” i „Jak wygląda współpraca”), poradniki, inne nagrania.
- „Wybrane realizacje reklamowe”: jedno zdanie pod siatką filmów zamiast osobnej listy (nazwy marek zostają w tekście).
- Tabela o AI na stronach usług: zostaje jeden własny wiersz jako krótki akapit z odnośnikiem „Kiedy AI wystarczy, a kiedy warto postawić na człowieka”. Pełna tabela zostaje na stronie głównej i w artykule poradnika. To także zgodne z zasadą „jak skalpel”: mniej słów o AI na stronach, które mają przyciągać szukających prawdziwego lektora.
- Ten sam układ dla pozostałych stron usług (wspólny szablon).

**Spodziewany efekt**: formularz o kilka ekranów bliżej, mniej powtórzeń, mniej wyjść tuż przed formularzem. Treść dla Google zostaje na stronie.
**Nakład**: średni. **Decyzja właściciela**: nie (warto uzgodnić z osobą od SEO).

---

### 10. `/bank-glosow/`: strona obiecuje dobór innego lektora, ale przycisk, odtwarzacz i formularz mówią o czymś innym
**Waga: ważne**

**Dowód** (`d-bank-2-fold.png`)
- Nagłówek: „Bank głosów – dobiorę lektora do Twojego projektu”, a obok odtwarzacz „Mój głos – próbki” z reklamami Błażeja.
- Przycisk „Wyceń nagranie” – klient jeszcze nie wie, kto miałby nagrywać.
- Formularz: domyślnie „Reklama radiowa / TV / internet”, nagłówek ogólny, żadnego pytania o język ani rodzaj głosu.

**Propozycja zmiany** (bez nowych faktów o banku głosów)
- Przycisk w górnej części: **Opisz, jakiego głosu szukasz**
- Nagłówek sekcji formularza na tej stronie:
  > Napisz, jakiego głosu szukasz – dobiorę lektora i odpiszę z wyceną
- Podpowiedź w polu wiadomości: „np. kobiecy głos po angielsku do filmu firmowego, ok. 2 minut”
- Na liście „Rodzaj nagrania” zaznaczona pozycja „Inny głos lub język (bank głosów)”.
- Do potwierdzenia przez właściciela: czy po zapytaniu wysyła próbki proponowanych głosów. Jeśli tak, warto to napisać przy odtwarzaczu – dziś w faktach tego nie ma, więc nie proponuję tekstu.

**Spodziewany efekt**: klient z reklamy „Bank głosów i dobór lektora” dostaje przycisk i formularz pasujące do tego, czego szuka.
**Nakład**: mały. **Decyzja właściciela**: tak – tylko w sprawie zdania o próbkach innych głosów.

---

### 11. `/kontakt/`: te same dane dwa razy pod rząd, formularz dopiero na drugim ekranie telefonu
**Waga: drobne**

**Dowód** (`m-kontakt-sheet-1.png`, `d-kontakt-2-fold.png`)
- Górna część: przyciski „Napisz: studio@blparda.com” i „Zadzwoń: +48 788 448 417”. Zaraz pod nią sekcja „Formularz wyceny” z akapitem „Wolisz porozmawiać? Zadzwoń…” i tymi samymi danymi jeszcze raz.
- Formularz zaczyna się na 1100. pikselu telefonu.

**Propozycja zmiany**
- Na `/kontakt/` w sekcji formularza zostawić nagłówek i jedno zdanie:
  > Napisz kilka zdań – odpiszę e-mailem z wyceną i terminem.
  Bez powtórzonego telefonu i e-maila. Terminy i VAT pod formularzem.

**Spodziewany efekt**: formularz widoczny po jednym krótkim przewinięciu.
**Nakład**: mały. **Decyzja właściciela**: nie.

---

### 12. Menu: brak pozycji „Kontakt”, łamanie na średnich szerokościach, drobiazgi na telefonie
**Waga: drobne**

**Dowód**
- Górne menu: Usługi, Portfolio, Cena i wycena, O mnie, Poradnik, EN, „Wyceń nagranie”. „Kontakt” jest tylko w stopce.
- „Cena i wycena” i „Wyceń nagranie” stoją obok siebie i brzmią podobnie.
- Szerokość 1024 px: „Cena i wycena”, „O mnie” i przycisk łamią się na dwie linie (`t1024-menu-uslugi.png`). Menu rozwijane włącza się dopiero poniżej 960 px (`style.css`, linia 79).
- Menu na telefonie: lista usług bez nagłówka – wcięte pozycje bez podpisu (`m390-menu-open.png`). Na ekranie 360×640 dwie ostatnie pozycje („EN”, „Wyceń nagranie”) wchodzą pod dolny pasek, a menu się nie przewija.

**Propozycja zmiany**
- Dodać „Kontakt” po „O mnie”; „Cena i wycena” skrócić do „Cena”.
- Menu rozwijane (przycisk „Menu”) do szerokości ok. 1150 px albo zakaz łamania tekstu w pozycjach menu.
- Na telefonie: nad listą usług mały podpis „Usługi”; menu z przewijaniem, gdy nie mieści się na ekranie.

**Spodziewany efekt**: łatwiejsze poruszanie się; „Kontakt” to pozycja, której ludzie szukają odruchowo.
**Nakład**: mały. **Decyzja właściciela**: nie.

---

### 13. Żółty pasek „This site is also available in English” zabiera miejsce osobom z przeglądarką po angielsku
**Waga: drobne**

**Dowód** (`m-langhint-en-browser-first.png`)
- Polska strona, przeglądarka ustawiona na angielski (częste w agencjach i korporacjach): pasek ma 75 px na telefonie, dwie linie. Razem z banerem cookies zajmuje ok. 28% pierwszego ekranu.
- Przycisk zamknięcia ma 28×27 px – za mały na palec.

**Propozycja zmiany**
- Jedna linia: „English version →” i przycisk zamknięcia o polu dotyku co najmniej 44×44 px.

**Spodziewany efekt**: więcej miejsca na ofertę przy pierwszym wejściu.
**Nakład**: mały. **Decyzja właściciela**: nie.

---

## Co sprawdziłem i działa dobrze (nie psuć)

- **Pierwszy ekran na komputerze**: nagłówek mówi, kto i co nagrywa, przycisk „Wyceń nagranie” jest wyraźny, obok karta z próbkami i listą nagrań (`d-home-2-fold.png`, `d-reklamy-1-first-consent.png`).
- **Przycisk wyceny zawsze pod ręką**: przyklejony nagłówek na komputerze, dolny pasek „Zadzwoń | Wyceń” na telefonie; na stronach bez formularza przycisk prowadzi do `/kontakt/#wycena`.
- **Pola formularza na telefonie**: etykiety nad polami, czcionka 16 px (iPhone nie powiększa ekranu), pola wysokie na 51 px, właściwe klawiatury (e-mail, telefon), podpowiedzi przeglądarki działają, pola opcjonalne są podpisane.
- **Wysyłka** (z przechwyconym żądaniem): stan „Wysyłam…” i zablokowany przycisk (brak podwójnej wysyłki), po sukcesie komunikat i jedno zdarzenie `generate_lead`, po błędzie serwera i przy braku sieci komunikat z e-mailem i telefonem, a wpisana treść zostaje w polach.
- **Rodzaj nagrania** podpowiada się sam na `/lektor-infolinia/`, `/lektor-e-learning/`, `/lektor-film-narracja/`, `/lektor-dubbing-zwiastuny/`.
- **Menu „Usługi”**: otwiera się kliknięciem, dotknięciem i klawiszem Enter, zamyka klawiszem Esc i kliknięciem obok, Tab przechodzi przez pozycje. Menu na telefonie zamyka się po wyborze strony.
- **Okruszki, stopka, „Inne nagrania”**: proste i spójne; w stopce pełne dane kontaktowe i wszystkie usługi.
- **Informacja RODO** pod formularzem jest krótka i bez pola do zaznaczania – nie dodaje kroku.
- **Czas realizacji** jest w górnej części strony głównej i `/lektor-reklamy/` oraz przy formularzu.
- **Telefon** jest klikalny wszędzie; godziny odbierania (10:00–21:00) podane przy numerze.
- **Filmy i próbki ładują się dopiero po kliknięciu** – pierwszy ekran pojawia się szybko.
