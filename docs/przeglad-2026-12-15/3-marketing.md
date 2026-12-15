# Raport 3 – marketing i kampanie (blparda.com, 15.12.2026)

Zakres: dopasowanie reklam do stron docelowych, kanały kontaktu, promocje (rozdział C), inne ruchy sprzedażowe, tytuły i opisy w Google. Tylko analiza – niczego nie zmieniałem w `/home/claude/studio`, nie uruchamiałem builda, nie wysyłałem formularza. Serwer lokalny (port 8103) zatrzymany.

## Podsumowanie

Strona nie „przepala” ruchu tak mocno, jak sugeruje zero konwersji w Google Ads: z 25 płatnych kliknięć przyszły prawdopodobnie 2 zapytania (ok. 85 zł za zapytanie, 4–8% kliknięć) – tyle że e-mailem, którego Google Ads nie widzi. Największa strata jest w trzech miejscach: (1) adres e-mail, czyli kanał wszystkich trzech zapytań, jest schowany na samym dole stron (na telefonie ok. 13 500 px od góry), a na górze jest tylko przycisk „Wyceń nagranie” i telefon; (2) `/cennik/` – najczęstszy cel płatnych kliknięć – nie odpowiada wprost na „ile i kiedy się dowiem”, nie ma na nim próbki głosu ani marek, a reklama obiecuje „cennik”; (3) `/bank-glosow/` obiecuje w reklamie „bazę głosów do wyboru”, a pokazuje jeden głos i zaczyna od zdania, do czego ten głos nie pasuje. Zniżek cenowych nie rekomenduję (rozdział C) – zamiast nich: próbka na tekście klienta jako test, zestawy bez języka rabatu i stała współpraca z agencjami. Wszystkie propozycje tekstów opierają się na `fakty-o-firmie.md` albo na zdaniach, które już są na stronie; miejsca wymagające nowego faktu oznaczyłem jako pytanie do właściciela.

## 3 rzeczy, które zrobiłbym najpierw

1. **E-mail na górę każdej strony docelowej** (przycisk „Napisz: studio@blparda.com” obok „Wyceń nagranie”, trzeci przycisk w dolnym pasku na telefonie, „Kontakt” w menu) – ustalenie 1.
2. **Przebudowa góry `/cennik/`**: „nie mam cennika w tabelce, bo… – podaj 3 rzeczy, dostaniesz konkretną kwotę”, do tego odtwarzacz dema i marki – ustalenie 2 (plus pytanie do właściciela o czas odpowiedzi – ustalenie 4).
3. **Krótszy formularz i poprawione etykiety** (2 pola wymagane, „Wyślij zapytanie” zamiast „Wyceń nagranie”, opcje „Audiobook” i „Bank głosów”) – ustalenie 3.

## Co sprawdziłem i co działa dobrze (nie psuć)

Przeczytałem źródła (`src/content.mjs`, `src/layout.mjs`, `build.mjs`, `main.js`, artykuł o cenie) i obejrzałem 10 stron docelowych w widoku 1366×768 i 390×844 (zrzuty: `/home/claude/review/shots/mkt/`, nazwy `d-…` komputer, `m-…` telefon, `…-fold` góra strony, `…-quote` sekcja wyceny).

- **Nagłówki H1 stron usług powtarzają hasła z reklam** (reklama, infolinia/IVR, e-learning, film) i od razu obok jest odtwarzacz z próbkami – wzorcowe dla ruchu płatnego (`d-lektor-reklamy-fold.png`, `d-lektor-infolinia-fold.png`).
- **Linijka dowodu pod przyciskami** na stronach usług (marki + termin) – konkretna i zgodna z faktami.
- **`/kontakt/`** ma najlepszy układ kontaktu na całej stronie: główny przycisk to e-mail, obok telefon (`d-kontakt-fold.png`). To wzór dla pozostałych stron.
- **Sekcja „Co przesłać do wyceny reklamy”** na `/lektor-reklamy/` i link „Zobacz gotowe wzory zapowiedzi” w górze `/lektor-infolinia/`.
- **Tabela „Lektor AI czy człowiek”** – działa jak filtr i pasuje do nagłówka reklam „Prawdziwy lektor, nie AI”.
- **Obietnice czasu** („zwykle tego samego lub następnego dnia”, „pilne nawet w ok. 4 godziny w dni robocze”) są wszędzie spójne z faktami. Nie znalazłem wymyślonych cen, opinii ani liczby realizacji.
- **Formularz**: tekst nie jest wymagany, komunikat błędu podaje e-mail i telefon, konwersja liczona dopiero po faktycznym wysłaniu.
- **Kampania**: dopasowania ścisłe i do wyrażenia, lista wykluczeń, CTR ok. 13% – to zdrowy wynik; nie ruszać kierowania.

## A. Dopasowanie reklama → strona (skrót)

| Grupa reklam → strona | Czy widać „dobrze trafiłem” | Czy jest odpowiedź | Następny krok | Ocena |
|---|---|---|---|---|
| Cena i cennik → `/cennik/` | częściowo: H1 „Ile kosztuje lektor?…”, ale słowo „cennik” pada na stronie raz, „stawki” ani razu | słabo: brak „kiedy dostanę kwotę”, brak próbki głosu i marek | formularz 2400 px niżej (komputer), 3400 px (telefon); e-mail jeszcze niżej | **najsłabsze** (ust. 2, 4, 6) |
| Bank głosów → `/bank-glosow/` | H1 tak, ale wstęp zaczyna się od „Mój … głos nie pasuje do każdego projektu” | reklama: „Baza głosów… do wyboru”; strona: próbki tylko jednego głosu | przycisk „Wyceń nagranie” zamiast „Wyślij brief”; w formularzu wybrana „Reklama radiowa / TV / internet” | **słabe** (ust. 5) |
| Lektor do reklamy → `/lektor-reklamy/` | tak dla „lektor do reklamy”; dla „produkcja spotów radiowych” słabiej – słowo „produkcja” nie pada | tak (próbki, filmy, co przesłać do wyceny) | jasny | dobre, drobna poprawka (ust. 9) |
| Infolinia i IVR → `/lektor-infolinia/` | tak (H1 zawiera trzy warianty hasła) | tak: format plików, próbki, wzory, termin | jasny | **bardzo dobre** |
| E-learning → `/lektor-e-learning/` | tak | tak | jasny | dobre |
| Film i narracja → `/lektor-film-narracja/` | tak | tak | jasny | dobre |
| Ogólna → `/` | tak; brakuje tylko słów „dla firm” z nagłówków reklam („Profesjonalny lektor dla firm”) | tak | jasny | dobre; drobiazg: w pierwszym zdaniu wstępu dopisać „dla firm i agencji” |
| Audiobooki (wstrzymana) → `/lektor-audiobook/` | tak | tak, ale w formularzu nie ma opcji „Audiobook” | pliku książki nie da się dołączyć w formularzu | dobre, poprawki w ust. 3 i 10 |
| EN → `/en/` | tak | tak | drugi przycisk to „Call +48…”, a klient z zagranicy raczej napisze | dobre (ust. 14) |

---

## Ustalenia (od najważniejszego)

### 1. E-mail – kanał wszystkich trzech zapytań – jest schowany na dole strony, a na górze nie ma go wcale
**Waga: ważne (najwyższy priorytet).**

**Dowód.** Na każdej stronie docelowej w górnej części są dwa przyciski: „Wyceń nagranie” i „Zadzwoń: 788 448 417” (`build.mjs` l. 84, 166, 274; `d-cennik-fold.png`, `m-lektor-reklamy-fold.png`). Pierwszy link z adresem e-mail jest dopiero w sekcji wyceny: `/cennik/` 2759 px od góry (komputer) i 3762 px (telefon); `/lektor-reklamy/` 8359 px (komputer) i 13 558 px (telefon); strona główna 7635 / 13 177 px. Nagłówek strony (przyklejony do góry) nie zawiera ani adresu, ani numeru; w menu nie ma pozycji „Kontakt” (jest tylko w stopce – `src/layout.mjs` l. 168). Dolny pasek na telefonie ma „Zadzwoń” i „Wyceń” – bez e-maila (`layout.mjs` l. 180). Na komputerze przycisk „Zadzwoń” jest mało użyteczny (z biura nikt nie klika `tel:`), a reklamy idą od 7:30, choć telefon jest odbierany od 10:00 – zapytanie z 15.12 przyszło e-mailem o 9:52.

**Dlaczego ludzie wybierają e-mail (ocena sprzedażowa).** Klient firmowy chce mieć wątek we własnej poczcie, dołączyć tekst, film albo brief, dodać kogoś w kopii. Formularz tego nie daje (brak załącznika), a po kliknięciu „Wyceń nagranie” użytkownik ląduje w sekcji, w której obok siedmiu pól widzi podkreślony adres e-mail – i wybiera prostszą drogę. To nie jest błąd, tylko informacja: e-mail trzeba traktować jak główny kanał, a nie zapasowy.

**Propozycja.**
- W górnej części wszystkich stron docelowych (strona główna, usługi, `/cennik/`, `/portfolio/`) trzy przyciski w tej kolejności: `Wyceń nagranie` · `Napisz: studio@blparda.com` · `Zadzwoń: 788 448 417`. Pod nimi jedna linijka: **„Telefon odbieram w dni robocze 10:00–21:00. E-mail możesz wysłać o każdej porze.”**
- Dolny pasek na telefonie – trzy przyciski: `Zadzwoń` · `E-mail` · `Formularz`.
- Nagłówek na komputerze: przed przyciskiem dodać zwykłym tekstem `studio@blparda.com · 788 448 417` (albo wąski pasek nad menu). W menu dodać `Kontakt` (→ `/kontakt/`).
- Link e-mail niech otwiera wiadomość z gotowym szkieletem (klient tylko uzupełnia):
  - temat: `Zapytanie o wycenę – [nazwa podstrony]` (patrz ust. 11),
  - treść: `Dzień dobry, proszę o wycenę nagrania.` / `Co nagrywamy i jak długi jest tekst:` / `Gdzie nagranie będzie emitowane:` / `Jak długo będzie emitowane:` / `Na kiedy potrzebuję plików:`.

**Spodziewany efekt.** Największy z całego raportu: skraca drogę do kanału, który klienci i tak wybierają, szczególnie rano (7:30–10:00) i na komputerze. Szkielet wiadomości daje pełniejsze zapytania, więc szybszą wycenę.

**Nakład:** mały–średni. **Decyzja właściciela:** nie (same istniejące dane kontaktowe).

### 2. `/cennik/` – najczęstszy cel płatnych kliknięć – nie daje poczucia konkretu
**Waga: ważne.**

**Dowód.** `d-cennik-fold.png`: na górze tytuł, trzy linijki wstępu, dwa przyciski i pusta prawa połowa ekranu – bez próbki głosu (jedyna strona docelowa bez odtwarzacza), bez żadnej marki (linijka dowodu: „Lektor radiowy i telewizyjny od ponad 15 lat · ceny netto…”, `build.mjs` l. 275). Wstęp obiecuje „jak szybko dostać konkretną kwotę” (l. 273), ale strona nigdzie nie mówi, jak szybko. Słowo „cennik” występuje w treści raz (w pytaniu „Dlaczego nie ma stałego cennika?” na dole), słowo „stawki” ani razu – a kliknięte hasła to „lektor cennik”, „stawki lektorów”. Osoba, która kliknęła nagłówek „Cennik nagrań lektorskich”, przez pierwszy ekran nie dowiaduje się, że tabeli cen nie ma i co dostanie w zamian. Strona nie wspomina o audiobookach, choć zapytanie z 15.12 (audiobook) przyszło właśnie tędy.

**Propozycja** (H1 i tytuł zostają – strona jest na 2.–3. miejscu na „lektor cena”, nie ryzykować).

Wstęp (zamiast obecnego):
> Nie mam cennika w tabelce – i od razu wyjaśniam dlaczego: ten sam 30-sekundowy tekst może być reklamą w lokalnym radiu przez miesiąc albo spotem w ogólnopolskiej telewizji przez rok. Dlatego zamiast widełek dostajesz jedną, konkretną kwotę netto za swoje nagranie. Wystarczą trzy informacje – tekstu nie musisz wysyłać.

Blok w pustej prawej kolumnie góry strony (na telefonie – zaraz pod przyciskami):
> **Podaj trzy rzeczy – odpiszę z konkretną kwotą**
> 1. Co nagrywamy i jak długi jest tekst – np. spot 30 s, pięć zapowiedzi na infolinię, 10 stron szkolenia, audiobook.
> 2. Gdzie nagranie będzie emitowane – np. radio lokalne, YouTube, telewizja, centrala telefoniczna, szkolenie wewnętrzne.
> 3. Jak długo będzie emitowane – np. miesiąc, rok.
>
> `Napisz: studio@blparda.com` · `Zadzwoń: 788 448 417` · `Wypełnij formularz`
> Ceny netto + 23% VAT, faktura VAT. Telefon odbieram w dni robocze 10:00–21:00.

Linijka dowodu (zamiast obecnej):
> Lektor radiowy i telewizyjny od ponad 15 lat. Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas.

Pod spodem odtwarzacz „Posłuchaj dema” (ten sam co na stronie głównej) – kto pyta o cenę, często jeszcze nie słyszał głosu.

Nowa sekcja „Jak to wygląda w praktyce” (bez kwot, same zasady już opisane na stronie):
> - **Spot radiowy 30 s w lokalnym radiu przez miesiąc** – o cenie decyduje głównie zasięg i czas emisji.
> - **Ten sam spot w ogólnopolskiej telewizji przez rok** – cena jest wyższa, bo licencja jest szersza i dłuższa.
> - **Zapowiedzi na infolinię** – liczy się liczba i długość komunikatów, języki i to, czy dodaję muzykę.
> - **Szkolenie, film firmowy, audiobook** – liczę według długości tekstu: strona A4 to 1800 znaków ze spacjami. Więcej: [lektor do audiobooka](/lektor-audiobook/).

Nowe pytanie w „Pytaniach o cenę” (pod hasło „stawki lektorów”):
> **Czy masz stawkę za minutę albo za stronę?** Przy dłuższych tekstach – szkoleniach, filmach, audiobookach – liczę według stron (strona A4 to 1800 znaków ze spacjami). Przy reklamach liczy się długość spotu w sekundach, a najbardziej to, gdzie i jak długo będzie emitowany. Dlatego nie podaję jednej stawki za minutę – podaję kwotę za konkretne nagranie.

W liście „Co napisać…” (l. 294) dopisać „audiobook” do rodzajów nagrania.

**Pytanie do właściciela (największa dźwignia na hasłach o cenie):** czy zgodzi się podać na tej stronie 2–3 kwoty „od … zł netto” dla najprostszych zleceń (np. pojedyncza zapowiedź, spot do lokalnego radia)? Kwoty musi podać sam – ja żadnej nie proponuję. Cena „od” jednocześnie przyciąga kliknięcia i odsiewa osoby z budżetem poniżej progu (zgodne z zasadą „skalpel”).

**Spodziewany efekt.** Mniej wyjść z najdroższej strony docelowej; więcej zapytań z kompletem danych; zapytania o audiobooki trafiają na właściwą podstronę.

**Nakład:** średni. **Decyzja właściciela:** nie dla tekstów; tak dla cen „od”.

### 3. Formularz: siedem pól, przycisk sugerujący kalkulator, brak załącznika, zła opcja domyślna na dwóch stronach
**Waga: ważne.**

**Dowód.** `d-cennik-quote.png`, `m-cennik-quote.png`; `src/layout.mjs` l. 96–113. Pola: Imię, E-mail, Telefon, Rodzaj nagrania, Gdzie emitowane, Na kiedy, Opis projektu + akapit o danych osobowych. Na telefonie przed pierwszym polem jest jeszcze cały ekran tekstu z podkreślonym adresem e-mail. Przycisk prowadzący do formularza i przycisk wysyłki nazywają się tak samo: „Wyceń nagranie” – to brzmi jak kalkulator („kliknę i zobaczę cenę”), a użytkownik dostaje długi formularz. Na `/lektor-audiobook/` i `/bank-glosow/` lista „Rodzaj nagrania” nie zawiera ich tematu (wartości `Audiobook` i `Bank głosów – inny lektor lub język` z `content.mjs` l. 148 i 175 nie ma na liście w `layout.mjs` l. 97), więc domyślnie zaznaczona jest „Reklama radiowa / TV / internet”. Strona audiobooków radzi „przesłać plik książki”, czego formularzem zrobić się nie da.

**Propozycja.**
- Dwa pola wymagane: **„E-mail”** oraz **„Co nagrywamy?”** z podpowiedzią w polu: *„Np. spot radiowy 30 s do lokalnego radia, emisja przez miesiąc, potrzebny na piątek. Tekst możesz wkleić, ale nie musisz.”*
- Opcjonalne: „Imię”, „Telefon”. Pola „Gdzie emitowane” i „Na kiedy” usunąć jako osobne (są w podpowiedzi).
- „Rodzaj nagrania”: zostawić, ale dodać opcje **„Audiobook”** i **„Bank głosów – inny lektor lub język”**, żeby każda podstrona zaznaczała swoją.
- Przycisk wysyłki: **„Wyślij zapytanie”**. Przyciski prowadzące do formularza: **„Poproś o wycenę”** (w dolnym pasku: „Formularz” lub „Wycena”).
- Pod przyciskiem: **„Masz tekst, film albo brief w pliku? Wyślij go e-mailem: studio@blparda.com – w formularzu nie da się dodać załącznika.”**
- Nagłówek sekcji zostaje („Opisz nagranie, a odpiszę z wyceną i terminem” – jest dobry).

**Spodziewany efekt.** Formularz staje się realną alternatywą dla e-maila (dziś 0 wysłań), a zapytania z podstron audiobooków i banku głosów przestają przychodzić z etykietą „Reklama”.

**Nakład:** mały–średni. **Decyzja właściciela:** nie.

### 4. Strona nie mówi, kiedy przyjdzie odpowiedź – a w faktach nie ma na to danych
**Waga: ważne.**

**Dowód.** `/cennik/`, pytanie „Ile czeka się na wycenę?” (`build.mjs` l. 266): odpowiedź brzmi „Wycenę przygotowuję po otrzymaniu informacji… Im więcej szczegółów podasz od razu, tym szybciej ją dostaniesz” – czyli bez odpowiedzi. W `fakty-o-firmie.md` jest czas realizacji nagrania (ten sam / następny dzień, pilne ok. 4 h w dni robocze 10:00–21:00), ale nie ma czasu odpowiedzi na zapytanie. W dokumentacji konkurencji (`docs/seo-i-google-ads.md`) powitania.pl obiecują wycenę w 30 minut w dni robocze – to najczęstszy rywal w aukcjach.

**Propozycja.**
- Wersja A – do wklejenia od razu, bez nowych faktów:
  > **Ile czeka się na wycenę?** Gdy od razu podasz rodzaj nagrania, długość tekstu oraz miejsce i czas emisji, mogę podać kwotę bez dopytywania. W dni robocze pracuję w godzinach 10:00–21:00. Pilna sprawa? Zadzwoń: 788 448 417.
- Wersja B – **dopiero po potwierdzeniu przez właściciela** (wstawić jego własne słowa):
  > Na zapytania odpisuję zwykle tego samego dnia roboczego.

  To samo zdanie dodać wtedy pod przyciskami na górze stron, przy formularzu i w komunikacie po wysłaniu („Dziękuję! Wiadomość dotarła. Odpisuję zwykle tego samego dnia roboczego.”).

**Pytanie do właściciela:** jak szybko realnie odpisuje na zapytania w dni robocze (np. „zwykle tego samego dnia”, „zwykle w ciągu godziny–dwóch”)? Bez tej odpowiedzi nie wolno obiecywać czasu.

**Spodziewany efekt.** Konkretny czas odpowiedzi to jedna z najsilniejszych zachęt do wysłania zapytania w usługach z wyceną indywidualną.

**Nakład:** mały. **Decyzja właściciela:** tak (wersja B).

### 5. `/bank-glosow/`: reklama obiecuje bazę głosów do wyboru, strona zaczyna od wady i pokazuje jeden głos
**Waga: ważne.**

**Dowód.** Nagłówki reklam: „Baza głosów polskich i obcych”, „Głosy lektorskie do wyboru”, „Bank głosów – wyślij brief”. Strona (`d-bank-glosow-fold.png`, `m-bank-glosow-fold.png`): wstęp zaczyna się od „Mój niski, ciepły głos nie pasuje do każdego projektu” (`content.mjs` l. 181), odtwarzacz to „Mój głos – próbki”, przycisk to „Wyceń nagranie”, w formularzu zaznaczona „Reklama radiowa / TV / internet”. Kto szukał katalogu do przesłuchania, nie wie po pierwszym ekranie, jak tu działa wybór. Dodatkowo odpowiedź w FAQ „Razem z propozycją głosów przesyłam próbki” (l. 192) jest w dokumentach projektu oznaczona jako niepotwierdzona przez właściciela.

**Propozycja.**
Wstęp:
> Potrzebujesz innego głosu niż mój albo nagrania w innym języku? Opisz projekt, a dobiorę lektora z banku głosów, z którym współpracuję – polskiego lub zagranicznego, od angielskiego po fiński. Jeden kontakt zamiast szukania każdego lektora osobno.

Przyciski: `Wyślij brief` (→ formularz) · `Napisz: studio@blparda.com` · `Zadzwoń: 788 448 417`.

Krótki blok „Jak to działa” zaraz pod górą strony:
> 1. Opisujesz projekt: rodzaj nagrania, odbiorców i język.
> 2. Proponuję głosy, które do niego pasują, razem z terminem i ceną – zanim cokolwiek zamówisz.
> 3. Wybierasz głos i zamawiasz nagranie.

Nagłówek sekcji wyceny na tej stronie: **„Wyślij brief – zaproponuję głosy i wycenę”**. Opcja formularza – patrz ust. 3.

Do potwierdzenia przez właściciela (nie dopisywać bez zgody – zasada 3): (a) czy do propozycji dołącza próbki głosów; (b) czy wolno dodać uczciwe zdanie dla szukających katalogu: „To nie jest katalog do samodzielnego przeszukiwania – głosy dobieram do Twojego briefu.”

Kampania (decyzja właściciela): rozważyć zamianę jednego z nagłówków „Głosy lektorskie do wyboru” / „Baza głosów polskich i obcych” na **„Dobór lektora do briefu”** (23 znaki), żeby reklama zapowiadała to, co jest na stronie. Hasło „bank głosów” ściąga też osoby szukające konkretnego serwisu albo pracy jako lektor – jeśli po ok. 15 kliknięciach w tej grupie nie będzie zapytania, rozważyć jej wstrzymanie.

**Spodziewany efekt.** Mniej rozczarowanych kliknięć w grupie, która dotąd nie dała zapytania; jasny następny krok.

**Nakład:** mały. **Decyzja właściciela:** częściowo (próbki, zdanie o katalogu, nagłówek reklamy).

### 6. Reklamy „Cena i cennik” obiecują cennik, a po zmianie z 2.12 nie zapowiadają już wyceny indywidualnej
**Waga: ważne (kampania – tylko rekomendacja).**

**Dowód.** Dziennik zmian Google Ads (projekt, wpis 2.12): w grupie „Cena i cennik” nagłówki „Wycena indywidualna” i „Ceny netto + 23% VAT” zastąpiono nagłówkami „Lektor – cena i cennik”, „Cennik nagrań lektorskich”, „Nagranie lektorskie – cena”, „Usługi lektorskie – cennik”. Trafność słów wzrosła, ale reklama przestała uprzedzać, że tabeli cen nie ma. Każde rozczarowane kliknięcie kosztuje ok. 7–11 zł.

**Propozycja (do decyzji właściciela, bez zmiany słów kluczowych i dopasowań).** Zostawić nagłówki z hasłami, dodać 2 nagłówki ustawiające oczekiwania i 1–2 opisy:
- Nagłówki (limit 30 znaków): **„Wycena bez wysyłania tekstu”** (27), **„Napisz – podam kwotę netto”** (26), zapasowy: „Podaj 3 informacje – wycenię” (28).
- Opisy (limit 90 znaków): **„Bez sztywnego cennika: napisz, co i gdzie emitujesz, a podam konkretną kwotę netto.”** (83) · **„Cena zależy od miejsca i czasu emisji oraz długości tekstu. Tekst nie jest potrzebny.”** (85).

Wdrażać razem z ustaleniem 2 (strona musi mówić to samo co reklama).

**Spodziewany efekt.** Trochę niższy CTR w tej grupie, ale więcej zapytań na kliknięcie – przy strategii „maksymalizuj kliknięcia” i ok. 3 kliknięciach dziennie liczy się jakość kliknięcia, nie liczba.

**Nakład:** mały. **Decyzja właściciela:** tak.

### 7. Przy formularzu brakuje „co dostaniesz” i odpowiedzi na typowe obawy firm
**Waga: ważne.**

**Dowód.** Lewa kolumna sekcji wyceny (`layout.mjs` l. 115–124; `d-cennik-quote.png`): zachęta, telefon, e-mail i szary dopisek o terminach i VAT. Odpowiedzi na obawy (licencja, poprawki, faktura) są na stronie, ale rozrzucone: licencja – w tabeli o AI, poprawki – w FAQ `/cennik/`.

**Propozycja.** Zamiast szarego dopisku lista (same zdania już obecne na stronie):
> **Co dostaniesz w odpowiedzi**
> - konkretną kwotę netto za Twoje nagranie (doliczam 23% VAT, wystawiam fakturę VAT),
> - termin – popularne nagrania oddaję zwykle tego samego lub następnego dnia, pilne nawet w ok. 4 godziny w dni robocze,
> - jasną licencję: na jakie pola eksploatacji i na jak długo,
> - zasady poprawek ustalone, zanim zaczniemy nagranie.
>
> Tekstu nie musisz wysyłać – wystarczy opis.

**Pytania do właściciela** (bez odpowiedzi nie pisać nic więcej): ile poprawek jest zwykle w cenie; jaki jest termin płatności; czy na życzenie podpisuje umowę lub klauzulę poufności. To trzy najczęstsze pytania działów zakupów i agencji – jeśli odpowiedzi są korzystne, warto je dopisać do listy.

**Spodziewany efekt.** Mniej wahania w ostatnim kroku; mniej pytań zwrotnych przed zamówieniem.

**Nakład:** mały. **Decyzja właściciela:** nie dla listy; tak dla trzech pytań.

### 8. Marki klientów i zwiastun Spider-Mana nie pracują tam, gdzie trafia płatny ruch
**Waga: ważne.**

**Dowód.** Pasek „Mój głos słychać w realizacjach dla:” jest tylko na stronie głównej i `/o-mnie/` (`build.mjs` l. 99, 352). Na `/cennik/` i `/bank-glosow/` nie pada żadna marka. Zwiastun „Spider-Man: Bez drogi do domu” jest wymieniony pogrubieniem na górze strony głównej, ale nie da się go tam odtworzyć – film jest tylko na `/lektor-dubbing-zwiastuny/` i w portfolio.

**Propozycja.**
- Pasek marek wstawić na wszystkich stronach docelowych bezpośrednio nad sekcją wyceny (ten sam element, bez nowych treści). Marki przy formularzu to najtańszy dostępny dowód, dopóki nie ma opinii klientów.
- Na stronie głównej z pogrubionego „zwiastunie „Spider-Man: Bez drogi do domu”” zrobić link „(zobacz zwiastun)” do `/portfolio/#zwiastuny`; w odtwarzaczu dema ten utwór jest dopiero szósty – jeśli kolejność na Bandcampie zależy od właściciela, przesunąć go na 1.–2. miejsce (decyzja właściciela).
- `/cennik/` – linijka z markami z ustalenia 2.
- Opinie klientów i zdjęcia studia (znane otwarte sprawy) – podnoszę priorytet: przy ruchu po ok. 7–11 zł za kliknięcie to najmocniejszy brakujący dowód.

**Spodziewany efekt.** Większe zaufanie dokładnie w miejscu decyzji (przy formularzu i na stronie o cenie).

**Nakład:** mały. **Decyzja właściciela:** nie (poza kolejnością utworów i opiniami).

### 9. `/lektor-reklamy/`: hasło „produkcja spotów radiowych” (jedyne pewne zapytanie z reklamy) nie ma swojego nagłówka
**Waga: ważne (mały nakład).**

**Dowód.** Zapytanie z 2.12 przyszło po kliknięciu hasła „produkcja spotów radiowych”. Na stronie słowo „produkcja” nie występuje ani razu; oferta gotowego spotu jest pod siatką filmów, w sekcji „Gotowa reklama, nie tylko głos” (`content.mjs` l. 20–21).

**Propozycja.**
- Koniec wstępu: „…– od samego głosu po gotową reklamę z muzyką i miksem pod emisję.” → **„…– sam głos albo cała produkcja spotu: tekst, muzyka i miks pod emisję.”**
- Nagłówek sekcji: „Gotowa reklama, nie tylko głos” → **„Produkcja spotu radiowego: od tekstu do pliku pod emisję”** (treść akapitu bez zmian).
- Nowe pytanie w FAQ:
  > **Czy zrobisz cały spot radiowy, a nie tylko nagranie głosu?** Tak. Pomogę napisać tekst, dobiorę muzykę i efekty z licencjonowanej biblioteki, zmiksuję i zmasteruję spot. Dostajesz plik gotowy do wysłania do rozgłośni.
- Kampania (decyzja właściciela): sprawdzić, czy reklama w grupie „Lektor do reklamy” ma nagłówek **„Produkcja spotów radiowych”** (26 znaków); jeśli nie – dodać.

**Spodziewany efekt.** Lepsze trafienie w hasło o najwyższej wartości zlecenia (cały spot, nie sam głos).

**Nakład:** mały. **Decyzja właściciela:** nie dla strony; tak dla nagłówka reklamy.

### 10. Audiobooki: zapytanie przyszło przez `/cennik/`, ale strona i formularz nie są na to gotowe; grupy reklam jeszcze nie włączać
**Waga: średnie.**

**Dowód.** 15.12, 14:29 – zapytanie o audiobook po jedynym kliknięciu dnia w grupie „Cena i cennik”. `/cennik/` nie wymienia audiobooków (l. 294), formularz nie ma takiej opcji (ust. 3). 11.12 było też kliknięcie „storytel lektorzy” (8,67 zł) – to raczej słuchacz albo osoba szukająca pracy lektora niż klient.

**Propozycja.**
- Strona: poprawki z ustaleń 2 i 3 (audiobook na liście, link do `/lektor-audiobook/`, opcja w formularzu). Koszt zerowy, działa od razu.
- Kampania (decyzje właściciela): (a) **nie włączać jeszcze grupy „Audiobooki”** – najpierw sprawdzić, czy zapytanie z 15.12 zamieni się w zlecenie i ile jest warte w przeliczeniu na czas pracy (audiobook to wiele godzin nagrań); jedno zapytanie to za mało, by zmieniać decyzję z 1.12; (b) dodać wykluczenie „storytel” (dopasowanie do wyrażenia) – to nazwa platformy, nie opis usługi; (c) jeśli grupa wróci – tylko hasła z wyraźnym zamiarem zakupu w dopasowaniu ścisłym, z osobną obserwacją kosztu zapytania.

**Spodziewany efekt.** Zapytania o audiobooki z haseł o cenie nie giną; brak wydatków na kliknięcia słuchaczy.

**Nakład:** mały. **Decyzja właściciela:** tak (kampania).

### 11. Pomiar nie widzi e-maili, więc decyzje o stawkach zapadają na ślepo – a wynik jest lepszy, niż pokazuje konto
**Waga: ważne.**

**Dowód.** Google Ads: 0 konwersji przy 3 realnych zapytaniach. Kliknięcie lub skopiowanie adresu jest liczone tylko jako działanie dodatkowe i tylko przy zgodzie na cookies (`src/config.mjs` l. 15–16, `main.js`). Tymczasem rachunek jest taki: ok. 171 zł / 2 prawdopodobne zapytania z reklam ≈ 85 zł za zapytanie, czyli 4–8% kliknięć kończy się zapytaniem. Dla usługi firmowej to nie jest zły wynik – o opłacalności decyduje to, ile zapytań staje się zleceniami i za ile.

**Propozycja.**
- **Temat e-maila zależny od podstrony** (działa bez cookies): link e-mail na każdej stronie z innym tematem, np. `Zapytanie o wycenę – cennik`, `– reklama`, `– infolinia`, `– bank głosów`, `– strona główna`; link w stopce (dziś bez tematu, `layout.mjs` l. 174): `Zapytanie ze strony blparda.com`. Właściciel widzi w skrzynce, z której podstrony przyszło zapytanie.
- **Rejestr zapytań** (już prowadzony w dzienniku) rozszerzyć o kolumny: podstrona z tematu e-maila · czy doszło do zlecenia · wartość netto. Po 10–15 zapytaniach będzie wiadomo, ile wolno płacić za kliknięcie.
- **Pytanie do właściciela:** jaki temat miały trzy dotychczasowe e-maile? „Zapytanie o nagranie” oznacza kliknięcie linku w sekcji wyceny lub na `/kontakt/`; inny temat – adres przepisany lub skopiowany (np. ze stopki).
- Kampania (decyzja właściciela, zgodna z jego wcześniejszym planem): rozważyć ustawienie kliknięcia/skopiowania e-maila jako konwersji głównej – inaczej kolumna „Konwersje” zawsze będzie pokazywać zero.

**Spodziewany efekt.** Nie zwiększa liczby zapytań wprost, ale pozwala podnosić stawki i budżet tam, gdzie są zlecenia, a nie tam, gdzie są kliknięcia.

**Nakład:** mały. **Decyzja właściciela:** częściowo.

### 12. Reklamy wyświetlają się, gdy telefon jeszcze nie jest odbierany, oraz w dni świąteczne
**Waga: średnie (kampania – rekomendacja).**

**Dowód.** Emisja pn–pt 7:30–17:45; telefon „w dni robocze 10:00–21:00” (informacja dopiero w sekcji wyceny na dole strony). W najbliższych tygodniach dni emisji wypadają w święta: czwartek 24.12, piątek 25.12, piątek 1.01, środa 6.01.

**Propozycja.**
- Strona: godziny telefonu przy przycisku na górze (linijka z ustalenia 1). Poranne kliknięcia i tak zamieniają się w e-maile – harmonogramu nie skracać.
- Kampania (decyzja właściciela; to zawężenie, nie poszerzenie): wyłączyć emisję 24–25.12, 1.01 i 6.01. W dniach 28–31.12 obserwować hasła – w firmach jest wtedy mało decydentów.

**Spodziewany efekt.** Kilka zaoszczędzonych kliknięć bez szans na zapytanie; mniej nieodebranych połączeń.

**Nakład:** mały. **Decyzja właściciela:** tak.

### 13. Tytuły i opisy w bezpłatnych wynikach Google: poprawne, ale mało zachęcające tam, gdzie pozycja jest wysoka
**Waga: średnie.** (część E)

**Dowód i ocena.** CTR ok. 1% przy średniej pozycji 11 to głównie skutek pozycji (druga strona wyników), nie tekstów. Teksty mają znaczenie tam, gdzie strona jest wysoko: `/cennik/` („lektor cena” poz. 2–3, „lektor cennik” 4–6) i `/bank-glosow/` („bank głosu” 4,5). Wszystkie tytuły mieszczą się w 60 znakach, opisy w 141–156. Słabe punkty: opis `/cennik/` kończy się na „Wycena indywidualna” (nic nie obiecuje), opis e-learningu ma ogólnik „szybka realizacja”, opis infolinii nie zaprasza do odsłuchu, opis strony głównej nie używa najmocniejszych nazw.

**Propozycja (gotowe teksty, długość w nawiasie).**

| Strona | Element | Teraz | Propozycja |
|---|---|---|---|
| `/cennik/` | tytuł | Lektor – cena. Ile kosztuje nagranie lektorskie? | **Lektor – cena i cennik. Ile kosztuje nagranie lektorskie?** (57) – dopisane tylko słowo „cennik”; po zmianie obserwować pozycję „lektor cena” |
| `/cennik/` | opis | …pole eksploatacji, długość tekstu i okres licencji. Wycena indywidualna. | **Ile kosztuje lektor? Nie mam sztywnego cennika – podaję konkretną kwotę netto po 3 informacjach: co nagrywamy, gdzie i jak długo będzie emitowane.** (146) |
| `/bank-glosow/` | opis | Bank głosów: dobiorę lektora do briefu… | **Bank głosów: opisz projekt, a dobiorę lektora – polskiego lub zagranicznego, od angielskiego po fiński. Jeden kontakt zamiast szukania każdego głosu osobno.** (156) |
| `/lektor-infolinia/` | opis | …Lektor PL i EN, pliki gotowe do wgrania do centrali. | **Zapowiedzi telefoniczne i komunikaty na infolinię po polsku i angielsku. Pliki gotowe do wgrania do centrali. Posłuchaj próbek: Hertz, 1Core i inne.** (148) |
| `/` | opis | Lektor radiowy i TV z niskim, ciepłym męskim głosem. Ponad 15 lat… | **Lektor z niskim, ciepłym męskim głosem: zwiastun „Spider-Man: Bez drogi do domu”, reklamy Klarny, BIC i BNP Paribas. Ponad 15 lat w radiu i TV. Posłuchaj.** (154) |
| `/lektor-reklamy/` | opis | …niski, ciepły męski głos, ponad 15 lat w radiu… | **Lektor do reklamy radiowej, TV i internetowej. Głos z reklam Klarny, BIC i BNP Paribas, ponad 15 lat w radiu. Spot zwykle tego samego lub następnego dnia.** (154) |
| `/lektor-e-learning/` | opis | …Timing pod moduły, postprodukcja i szybka realizacja. | **Lektor e-learning: narracja do kursów online i szkoleń po polsku i angielsku. Pliki nazwane według slajdów, spójne brzmienie całego kursu. Posłuchaj próbek.** (156) |

Do sprawdzenia w Search Console: CTR dla samego hasła „lektor cena” – jeśli przy pozycji 2–3 jest poniżej kilku procent, problemem jest tekst wyniku (albo to, że konkurenci pokazują kwoty – wtedy wraca pytanie o ceny „od” z ustalenia 2).

**Spodziewany efekt.** Kilka dodatkowych bezpłatnych kliknięć miesięcznie na hasłach o cenie – przy tak małym rynku to porównywalne z tygodniem reklam.

**Nakład:** mały. **Decyzja właściciela:** nie.

### 14. Kampania EN prawie bez ruchu – nie inwestować w nią czasu; na `/en/` wystawić e-mail
**Waga: drobne.**

**Dowód.** 14 wyświetleń i 1 kliknięcie w dwa tygodnie. Na górze `/en/` drugi przycisk to „Call +48 788 448 417” (`build.mjs` l. 465) – agencja z zagranicy raczej nie zadzwoni na polski numer.

**Propozycja.**
- Strona: drugi przycisk na górze `/en/` → **„Email: studio@blparda.com”** (telefon zostaje w sekcji wyceny).
- Kampania (decyzja właściciela): zostawić bez zmian – bez kliknięć nic nie kosztuje. Agencje zagraniczne szukają polskich głosów głównie przez platformy castingowe i polecenia, nie przez reklamy w wyszukiwarce; rozszerzanie krajów to osobna decyzja właściciela i nie jest potrzebne do poprawy sprzedaży z istniejącego ruchu.

**Spodziewany efekt.** Niewielki; porządek i oszczędność uwagi.

**Nakład:** mały. **Decyzja właściciela:** tak (kampania).

### 15. Ręczne komponenty reklam – sprawdzić, czy są, i uzupełnić (bez komponentów automatycznych)
**Waga: średnie (kampania – rekomendacja).**

**Dowód.** W dokumentach projektu jest tylko informacja o odrzuconym logo i o starym, odrzuconym linku „Zamów Wycenę” – nie mam potwierdzenia, że kampania PL ma aktualne linki do podstron, objaśnienia i informacje w witrynie. Komponenty dodane ręcznie nie zmieniają kierowania, a powiększają reklamę i podnoszą CTR przy tej samej stawce (pomaga to w udziale w wyświetleniach bez podnoszenia limitu CPC).

**Propozycja (do decyzji właściciela; wszystkie teksty z faktów, limity sprawdzone).**
- Linki do podstron (do 25 znaków): „Posłuchaj próbek” → `/portfolio/#audio` · „Cena i wycena” → `/cennik/` · „Lektor do reklamy” → `/lektor-reklamy/` · „Zapowiedzi na infolinię” → `/lektor-infolinia/` · „Kontakt i wycena” → `/kontakt/`.
- Objaśnienia (do 25 znaków): „Ponad 15 lat w radiu i TV” · „Prawdziwy lektor, nie AI” · „Reżyseria zdalna na żywo” · „Po polsku i angielsku” · „Faktura VAT” · „Pliki gotowe do centrali” (tylko grupa IVR).
- Informacje w witrynie, nagłówek „Usługi”: Reklamy · Infolinie IVR · E-learning · Narracje · Zwiastuny · Dubbing.
- Komponent połączenia: tylko w godzinach 10:00–17:45 (gdy telefon jest odbierany).
- Wgrać poprawne logo (obecne odrzucone).
- Upewnić się, że „automatycznie tworzone komponenty” pozostają wyłączone.

**Spodziewany efekt.** Wyższy CTR i wynik jakości bez podnoszenia stawki – krok w stronę celu 60% udziału w wyświetleniach.

**Nakład:** mały–średni. **Decyzja właściciela:** tak.

---

## Rozdział C. Promocje i zniżki – ocena i rekomendacja

**Uwaga nadrzędna: zniżek i promocji obecnie nie ma (potwierdzenie właściciela z 15.12). Niczego z tego rozdziału nie wolno umieszczać na stronie ani w reklamach bez wyraźnej decyzji właściciela. To materiał do decyzji, nie plan wdrożenia.**

### Punkt wyjścia

- Cena jest indywidualna i w dużej części jest ceną licencji. Rabat „–10%” od nieznanej kwoty niczego klientowi nie mówi – nie ma punktu odniesienia.
- Rynek jest mały (trafne hasła po 10–140 wyszukiwań miesięcznie) i promocja nie stworzy nowego popytu. Obniży cenę osobom, które i tak by zapytały.
- Kampania jest zbudowana na precyzji (565 wykluczeń, w tym hasła o darmowych nagraniach). Słowa „promocja”, „rabat”, „za darmo” w reklamie przyciągają dokładnie tych, których wykluczenia mają odsiewać – a kliknięcie kosztuje 7–11 zł.
- Zapytanie z reklamy kosztuje dziś ok. 85 zł. Rabat nie obniża tego kosztu – obniża tylko przychód ze zlecenia.

### Ocena opcji

| Opcja | Marża | Wizerunek lektora premium | Ryzyko łowców okazji | Co zmienić na stronie | Co zmienić w reklamach | Jak mierzyć |
|---|---|---|---|---|---|---|
| **1. Komponent „Promocja” w Google Ads** (rabat kwotowy lub procentowy) | spada wprost o wartość rabatu na każdym zleceniu z reklam | zły: metka „Promocja” przy głosie znanym z reklam Klarny i zwiastuna Spider-Mana | wysokie – komponent wyróżnia cenę, najmocniej w grupie „Cena i cennik” | trzeba by opublikować rabat i cenę, od której jest liczony – czyli de facto cennik | nowy komponent z typem rabatu, datami, ewentualnie okazją | zapytania i wartość zleceń przed/po – przy 3 zapytaniach na 2 tygodnie wynik będzie nieczytelny |
| **2. Zniżka dla nowych klientów / na pierwsze nagranie** | spada; prawie każdy klient z reklam jest „nowy”, więc to ogólna obniżka cen | słaby: pierwsza cena staje się punktem odniesienia przy kolejnych zleceniach | średnie–wysokie; rabat trafia głównie do zleceń jednorazowych | baner lub dopisek przy formularzu, regulamin promocji | nagłówek z rabatem | udział powracających klientów – wynik po miesiącach |
| **3. Zestawy (spot w kilku długościach; komplet zapowiedzi IVR)** – bez słowa „rabat” | rośnie wartość zlecenia; dodatkowy czas w studiu jest niewielki | dobry: to opis zakresu, nie wyprzedaż | niskie | blok „Najczęściej zamawiany zestaw” na `/lektor-infolinia/` i `/lektor-reklamy/` | 1 nagłówek w danej grupie | udział zapytań o zestaw, średnia wartość zlecenia |
| **4. Stała współpraca z agencjami** (warunki ustalane indywidualnie) | lekko niższa stawka w zamian za powtarzalność – w sumie korzystne | dobry: tak pracują studia i agencje | brak – warunków nie ogłasza się publicznie | krótki blok „Dla agencji i domów produkcyjnych” (treść od właściciela) | nic | liczba klientów z więcej niż jednym zleceniem w kwartale |
| **5. Krótka próbka na tekście klienta** (zamiast zniżki) | cena bez zmian; koszt to czas na próbkę | dobry, jeśli nazwana „próbką przed zamówieniem”, a nie „gratisem”; w branży to zwykły casting | średnie: ryzyko, że próbka zastąpi zamówienie (zwłaszcza krótka zapowiedź IVR) | zdanie przy formularzu i na górze `/lektor-reklamy/`, `/lektor-film-narracja/`; zasady próbki | 1 nagłówek i 1 opis w grupach Reklama i Film | liczba próbek, ile z nich kończy się zleceniem, czas poświęcony |
| **6. Oferta ograniczona czasowo (święta / Nowy Rok)** | jak w opcji 1 | zły: ton wyprzedaży; do tego jest już 15 grudnia | wysokie; a decydenci w firmach znikają ok. 22.12–6.01 | baner z datą | komponent „Promocja” z okazją | jak w opcji 1 – nieczytelne |

Dodatkowe uwagi do opcji:

- **Opcja 1.** Według pomocy Google Ads komponent promocji przyjmuje rabat kwotowy albo procentowy, a zasady wymagają, by promowana oferta i cena były łatwe do znalezienia na stronie docelowej (źródła: [About promotion assets](https://support.google.com/google-ads/answer/7367521?hl=en), [Promotion asset requirements](https://support.google.com/adspolicy/answer/7374309)). Wniosek własny: „próbka na tekście” nie zmieści się w tym komponencie, a rabat wymagałby pokazania cen – czyli zmiany całego modelu wyceny.
- **Opcja 3.** Na stronie już jest „wersje 15-, 20-, 30- i 60-sekundowe z jednego tekstu” oraz lista typowych komunikatów na infolinię – wystarczy je nazwać zestawem. Nie wolno pisać „taniej niż osobno”, dopóki właściciel nie potwierdzi, że tak wycenia. Możliwe nagłówki reklam (po decyzji): „Spot 30, 20 i 15 s z 1 tekstu” (29 znaków), „Komplet zapowiedzi na centralę” (30).
- **Opcja 5.** W aukcjach stale jest elevenlabs.io, które daje natychmiastowy odsłuch na własnym tekście. Próbka od człowieka odpowiada na tę samą potrzebę („czy ten głos pasuje do mojego tekstu?”) i jest argumentem, którego generator nie przebije jakością. Warunki ograniczające ryzyko: tylko fragment tekstu; tylko reklama i narracja (nie zapowiedzi IVR, gdzie próbka bywa całym produktem); tylko przy opisanym projekcie (gdzie i jak długo emisja); próbka bez licencji – nie do emisji; w reklamach bez słów „darmowa”, „gratis”, „za darmo”.
- **Opcja 6 – wariant bez zniżki.** Jeśli właściciel pracuje między świętami, można na `/lektor-infolinia/` dodać zdanie z istniejących faktów: „Komunikat świąteczny albo zmiana godzin pracy? Krótkie komunikaty oddaję zwykle tego samego lub następnego dnia roboczego.” oraz na czas 16–23.12 nagłówek „Komunikat świąteczny na IVR” (27 znaków). Efekt będzie mały (kilka wyświetleń dziennie), ale nie kosztuje marży.

### Rekomendacja

**Nie robić zniżek cenowych i nie używać komponentu „Promocja”** – ani teraz, ani „na Nowy Rok”. Rabat od niewidocznej ceny nie przekonuje, obniża marżę na każdym zleceniu z reklam, przyciąga kliknięcia nastawione na cenę i kłóci się z pozycją lektora, którego głos słychać w kampaniach dużych marek.

Zamiast tego, w tej kolejności:

1. **Test „próbki na Twoim tekście”** przez 4 tygodnie, tylko dla reklam i narracji, na zasadach ustalonych przez właściciela. Propozycja tekstu na stronę (do wstawienia dopiero po decyzji):
   > **Nie masz pewności, czy mój głos pasuje?** Wyślij fragment tekstu i napisz, gdzie nagranie będzie emitowane. Nagram krótką próbkę, zanim cokolwiek zamówisz. Próbka służy tylko do oceny głosu – nie do emisji.

   Reklamy (grupy „Lektor do reklamy” i „Film firmowy i narracja”): nagłówek „Próbka na Twoim tekście” (23 znaki), opis „Nie wiesz, czy głos pasuje? Wyślij fragment tekstu – nagram próbkę przed zamówieniem.” (85). Nie dodawać w grupach „Cena i cennik” ani „Infolinia i IVR”. Warunek przerwania testu: jeśli z pierwszych ok. 10 próbek nie będzie zlecenia albo pojawią się próby użycia próbki zamiast zamówienia – wycofać.
2. **Zestawy jako opis zakresu** (IVR, spot w kilku długościach) – bez języka rabatu.
3. **Stała współpraca z agencjami** – ustalana indywidualnie, poza reklamami.
4. **Okres świąteczny:** żadnej oferty czasowej; ewentualnie zdanie o komunikatach świątecznych, jeśli właściciel potwierdzi dostępność.

Zanim cokolwiek z powyższego: zrobić ustalenia 1–4 z tego raportu. Dopóki e-mail jest schowany, a `/cennik/` nie mówi, kiedy przyjdzie wycena, żadna promocja nie poprawi wyniku bardziej niż te poprawki.

### Decyzje, które musi podjąć właściciel (rozdział C)

1. Czy potwierdza: żadnych zniżek cenowych i brak komponentu „Promocja” (rekomendacja: tak).
2. Czy chce przetestować próbkę na tekście klienta. Jeśli tak: jak długa próbka; dla jakich nagrań; czy tylko dla firm z opisanym projektem; w jakim czasie ją wysyła; ile próbek tygodniowo jest gotów nagrać; czy na stronie ma paść słowo „bezpłatna”.
3. Czy zestawy (kilka długości spotu, komplet zapowiedzi) wycenia jedną kwotą i czy wolno o tym napisać; czy zestaw jest tańszy niż suma pozycji (jeśli nie – nie pisać o oszczędności).
4. Czy chce oferować agencjom stałą współpracę i na jakich zasadach (stałe stawki, rozliczenie zbiorcze, pierwszeństwo terminów) – bez tego blok „Dla agencji” nie może powstać.
5. Czy pracuje 21–23.12 i 28–31.12 oraz czy chce komunikować nagrania świąteczne na infolinię.
6. Czy zgadza się na ręczny rejestr: zapytanie → próbka → zlecenie → wartość (jedyny wiarygodny pomiar przy tej skali).

---

## Zbiorcza lista pytań i decyzji dla właściciela (poza rozdziałem C)

1. Jak szybko odpisuje na zapytania w dni robocze? (ust. 4 – od tego zależy najważniejsze zdanie przy formularzu)
2. Czy poda 2–3 ceny „od … zł netto” dla najprostszych zleceń? (ust. 2)
3. Ile poprawek jest w cenie, jaki termin płatności, czy podpisuje umowę / klauzulę poufności? (ust. 7)
4. Bank głosów: czy do propozycji dołącza próbki; czy wolno napisać, że to nie katalog do przeszukiwania? (ust. 5)
5. Jaki temat miały trzy dotychczasowe e-maile i czy zamieniły się w zlecenia (za ile)? (ust. 11)
6. Kampania – do zatwierdzenia: nagłówki i opisy w grupie „Cena i cennik” (ust. 6), nagłówek „Dobór lektora do briefu” (ust. 5), nagłówek „Produkcja spotów radiowych” (ust. 9), wykluczenie „storytel” i dalsze wstrzymanie grupy Audiobooki (ust. 10), e-mail jako konwersja główna (ust. 11), wyłączenie emisji w święta (ust. 12), kampania EN bez zmian (ust. 14), ręczne komponenty reklam i logo (ust. 15).

Żadna z rekomendacji dotyczących kampanii nie poszerza kierowania: bez dopasowania przybliżonego, AI Max, partnerów wyszukiwania i komponentów automatycznych.
