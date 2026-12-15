# Przegląd techniczny blparda.com – programista frontend (15.12.2026)

## Podsumowanie

Własny kod strony jest lekki i szybki: na telefonie z wolną siecią treść pojawia się po ok. 1 sekundzie, nic nie skacze, a filmy i odtwarzacze pobierają się dopiero po kliknięciu. Znalazłem natomiast **błąd, przez który formularz wyceny po kliknięciu „Wyceń nagranie” nie robi nic** – dzieje się tak, gdy przeglądarka Chrome sama uzupełni dane kontaktowe osobie, która ma w nich zapisaną nazwę firmy. To realne wyjaśnienie, dlaczego zapytania przychodzą e-mailem, a nie przez formularz (nie umiem jednak powiedzieć, ilu odwiedzających to dotyczy). Kontener Google Tag Manager `GTM-KVX23RWC` nie jest potrzebny do pomiaru, a wysyła konwersje na **inne konto Google Ads (AW-10901068636)** – warto go wyłączyć. Reszta to drobne usprawnienia: mniejsza czcionka, odporniejsza wysyłka formularza i kilka testów, które złapią takie błędy przed publikacją.

### 3 rzeczy, które zrobiłbym najpierw

1. **Usunąć ukryte pole `firma_www` z formularza** (ustalenie 1) – 3 linie kodu, bez decyzji właściciela.
2. **Wyłączyć kontener GTM** – `gtm: ''` w `src/config.mjs` (ustalenie 2) – wymaga zgody właściciela.
3. **Uodpornić formularz i dopisać testy**: limit czasu, link „wyślij e-mailem” przy błędzie, poprawna opcja „Rodzaj nagrania” na /bank-glosow/ i /lektor-audiobook/, cztery testy w `check.mjs` (ustalenia 3, 4, 6).

### Jak sprawdzałem

- Serwer lokalny na porcie 8104, Playwright, telefon 390×844 (dotyk), sieć zdławiona do 1,6 Mb/s i 150 ms opóźnienia, procesor spowolniony 4×.
- Hosty zewnętrzne są w tym środowisku zablokowane, więc w pomiarach zastąpiłem je atrapami. **Kosztu prawdziwych skryptów Google nie dało się tu zmierzyć** – ich rozmiar odczytałem osobno z publicznych adresów.
- Zawartość kontenera GTM odczytałem 15.12 z publicznego pliku `googletagmanager.com/gtm.js?id=GTM-KVX23RWC` narzędziem, które streszcza tekst (pierwsze 100 000 z 459 764 znaków – konfiguracja tagów jest na początku pliku). Dwa niezależne odczyty dały te same identyfikatory. Właściciel powinien to potwierdzić w swoim koncie.
- **Nie wysłałem żadnego prawdziwego formularza** – żądania do `api.web3forms.com` były przechwycone.
- Niczego nie zmieniałem w `/home/claude/studio`. Skrypty: `/home/claude/review/tmp-dev/`, zrzuty: `/home/claude/review/shots/dev/`.

---

## Pomiary: waga i szybkość

**Rozmiary plików własnych** (tekst po kompresji Brotli, jak na Cloudflare; czcionki i obrazy bez zmian):

| Zasób | Rozmiar | Uwagi |
|---|---|---|
| HTML `/` | 37,1 KB → 8,8 KB | |
| HTML `/lektor-reklamy/` | 33,5 KB → 8,8 KB | |
| HTML `/cennik/` | 18,1 KB → 5,4 KB | |
| HTML `/portfolio/` | 33,7 KB → 7,0 KB | |
| `style.css` | 21,5 KB → 4,7 KB | blokuje wyświetlenie |
| `fonts.css` | 1,2 KB → 0,4 KB | blokuje wyświetlenie |
| `main.js` | 11,2 KB → 3,4 KB | `defer` |
| Czcionka: 2 pliki z `preload` | **107,6 KB** | 76,9 + 30,7 KB |
| Miniatury własne `/media/*.jpg` | 18,5–46,8 KB | 640×360, leniwie |
| Filmy własne `/media/*.mp4` | 0,9–3,5 MB | tylko po kliknięciu |

Własna „ścieżka krytyczna” to ok. **125 KB na stronę, z czego 86% to czcionka nagłówków**.

**Skrypty zewnętrzne** (rozmiar po rozpakowaniu, odczytany z publicznych adresów): `gtag/js?id=AW-16459011173` – 471 781 znaków; `gtm.js?id=GTM-KVX23RWC` – 459 764 znaki. Razem ok. 930 KB kodu, czyli kilka razy więcej niż cała strona. W transferze to szacunkowo 130–150 KB na każdy plik (szacunek, niezmierzone).

**Pomiar w Playwright** (telefon, wolna sieć, procesor ×4, serwer lokalny bez kompresji):

| Strona | Pierwsza treść = LCP | CLS | Żądania przed przewinięciem | Po przewinięciu całej strony |
|---|---|---|---|---|
| `/` | 1,10 s | 0 | 11 (197 KB własnych) | 24 (263 KB) |
| `/lektor-reklamy/` | 1,03 s | 0 | 11 (194 KB) | 18 (259 KB) |
| `/cennik/` | 1,12 s | 0 | 9 (160 KB) | 9 (160 KB) |
| `/portfolio/` | 1,10 s | 0 | 13 (283 KB) | 48 (306 KB + 34 miniatury z YouTube/Vimeo) |

- Największym elementem (LCP) jest wszędzie akapit pod nagłówkiem – tekst, nie obraz.
- Przy czcionce opóźnionej sztucznie o 2 s CLS wyniósł 0 na trzech stronach i 0,027 na `/portfolio/` – podmiana czcionki nie powoduje skoków.
- Z 11 żądań na starcie 7 jest własnych, 2 idą do `googletagmanager.com` (gtag i GTM), 1 do Cloudflare, 1 to miniatura.
- Żaden plik `.mp4` ani ramka nie są pobierane przed kliknięciem. Po kliknięciu film startuje z `preload="metadata"`, plakatem z miniatury i `playsinline`.

---

## Ustalenia

### 1. Ukryte pole-pułapka `firma_www` jest wypełniane przez autouzupełnianie Chrome i formularz po kliknięciu nie robi nic — **krytyczne**

**Dowód.** `src/layout.mjs:107` (formularz PL) i `build.mjs:454` (EN) wstawiają niewidoczne pole tekstowe `name="firma_www"` z etykietą „Strona firmy”. `src/assets/main.js:138–139` robi `e.preventDefault()`, a potem `if (form.querySelector('.hp input').value) return;` – bez żadnego komunikatu.

Test w Chromium (`tmp-dev/form.js`, `tmp-dev/autofill.js`), profil adresowy z imieniem, e-mailem, telefonem i nazwą firmy:

- Chrome rozpoznał ukryte pole jako **„Company name”** i wpisał w nie nazwę firmy, mimo `autocomplete="off"`.
- Po kliknięciu „Wyceń nagranie”: **0 żądań do Web3Forms, pusty komunikat, brak konwersji**. Zrzuty: `shots/dev/formularz-po-autouzupelnieniu.png`, `shots/dev/formularz-pulapka-autouzupelnienie.png`.
- Ten sam test po usunięciu linii 139: 1 żądanie, komunikat „Dziękuję! Wiadomość dotarła…”, konwersja `AW-16459011173/gCulCLeYhMIdEOWooqg9`.

Zastrzeżenie: autouzupełnianie wywołałem przez protokół DevTools (`Autofill.trigger`), czyli tym samym mechanizmem, który działa po wybraniu zapisanego adresu z podpowiedzi. Dotyczy osób, które mają w profilu Chrome wpisaną firmę – czyli właśnie firm i agencji. Nie wiem, jaki to odsetek odwiedzających.

**Propozycja.** Usunąć pułapkę tekstową; zostaje pole `botcheck` (pole wyboru Web3Forms – w teście pozostało niezaznaczone) i filtr antyspamowy Web3Forms.

```diff
# src/layout.mjs:107 oraz build.mjs:454 – usunąć całą linię
- <div class="hp" aria-hidden="true"><label for="f-www">Strona firmy</label><input id="f-www" name="firma_www" tabindex="-1" autocomplete="off"></div>

# src/assets/main.js:139 – usunąć
- if (form.querySelector('.hp input').value) return;
```

Obie zmiany muszą wejść razem: po usunięciu samego pola linia 139 rzuci błąd i formularz przestanie działać całkowicie.

**Spodziewany efekt.** Formularz zaczyna działać u osób korzystających z autouzupełniania. To najtańsza zmiana o największym możliwym wpływie na liczbę zapytań.

**Nakład:** mały. **Decyzja właściciela:** nie. Ryzyko: nieco więcej spamu; jeśli się pojawi, Web3Forms ma gotową ochronę (hCaptcha) – to już byłaby decyzja właściciela.

---

### 2. Kontener GTM-KVX23RWC wysyła konwersje na inne konto Google Ads i nie jest potrzebny do pomiaru — **ważne (bezpieczeństwo, pomiar, szybkość)**

**Dowód.** `src/config.mjs:13` (`gtm: 'GTM-KVX23RWC'`), wstawiany w `src/layout.mjs:250` i `:254`. Zawartość opublikowanej wersji 5 kontenera (odczyt 15.12, patrz „Jak sprawdzałem”):

| Tag | Kiedy działa | Dokąd wysyła |
|---|---|---|
| Konwersja Google Ads | kliknięcie linku `tel:` | **AW-10901068636**, etykieta `-orwCKaclc8YENy2hM4o` |
| Konwersja Google Ads | kliknięcie linku `mailto:` | **AW-10901068636**, etykieta `kxQDCOWSic8YENy2hM4o` |
| Konwersja Google Ads z konwersjami rozszerzonymi (automatyczne zbieranie danych użytkownika) | zdarzenie `form_submit` | **AW-10901068636**, etykieta `ODSpCKHWlc8YENy2hM4o` |
| Conversion Linker | każda strona | – |
| Własny kod HTML | nasłuchuje `wpcf7mailsent` | pozostałość po WordPressie (Contact Form 7) |

Wnioski:

- Konto w kontenerze (AW-10901068636) **nie jest** kontem z `config.mjs` (AW-16459011173). Każde kliknięcie telefonu i e-maila jest dziś zgłaszane na oba konta.
- Kontener nie zawiera niczego, czego ta strona potrzebuje. Nie reaguje na `generate_lead`, `click_phone` ani `click_email`, choć `README.md` (sekcja „GTM”) twierdzi inaczej. Strona nie wysyła zdarzenia `form_submit`, więc trzeci tag najpewniej dziś nie działa.
- **Ryzyko:** kto ma prawo publikacji w tym kontenerze, może dodać dowolny kod na każdą podstronę – podmienić numer telefonu albo czytać treść formularza. Strona nie ma nagłówka CSP, który by to ograniczał.
- **Szybkość:** 1 żądanie i ok. 460 KB kodu do przetworzenia na telefonie przy każdym wejściu z reklamy.
- **Pomiar po usunięciu działa.** Konwersje idą bezpośrednim tagiem: `layout.mjs:248–249` ładuje `gtag.js` i ustawia `window.adsConv`, a `main.js:112` wywołuje `gtag('event','conversion',{send_to})`. W teście z zablokowanym GTM po wysłaniu formularza w `dataLayer` było dokładnie jedno polecenie konwersji z etykietą `AW-16459011173/gCulCLeYhMIdEOWooqg9`. Wywołania `dl.push({event:'click_phone'…})` zostaną bez odbiorcy i niczego nie psują.

**Propozycja.**

```diff
# src/config.mjs:13
- gtm: 'GTM-KVX23RWC',
+ gtm: '',
```

Szablon sam pominie oba fragmenty. Przedtem właściciel powinien sprawdzić w Google Ads (Narzędzia → Konwersje → konfiguracja tagu), czy AW-10901068636 to jego dawne konto i czy ktoś jeszcze z tych danych korzysta. Po usunięciu trzeba poprawić teksty, które wspominają GTM i Google Analytics, choć Analytics na stronie nie ma: baner cookies (`layout.mjs:182`), polityka prywatności (`build.mjs:569` i `:602`) oraz `README.md`.

**Spodziewany efekt.** Koniec wysyłania danych na nieznane konto, zamknięta furtka do wstrzyknięcia kodu, o połowę mniej kodu zewnętrznego. Bez wpływu na konwersje w koncie właściciela.

**Nakład:** mały. **Decyzja właściciela:** tak (sprawa znana – proponuję podnieść priorytet).

---

### 3. Wysyłka formularza: brak limitu czasu, błędna odpowiedź bywa uznana za sukces, przy błędzie nie ma wyjścia awaryjnego — **ważne**

**Dowód.** `src/assets/main.js:151–164`, test `tmp-dev/form.js`:

| Sytuacja | Co widzi użytkownik |
|---|---|
| Brak sieci / HTTP 500 | „Nie udało się wysłać formularza. Napisz na studio@blparda.com lub zadzwoń…” – zwykły tekst, bez linków; wpisana treść zostaje (dobrze) |
| Połączenie zawieszone | po 20 s nadal „Wysyłam…”, przycisk zablokowany – bez końca |
| Odpowiedź 200 z `"success": false` | „Dziękuję! Wiadomość dotarła” **i naliczona konwersja**, choć wiadomość nie poszła |

Ostatni przypadek jest mało prawdopodobny (Web3Forms przy błędach zwykle zwraca kod 4xx), ale kosztuje fałszywą konwersję i zgubione zapytanie.

**Propozycja** (zamiast `main.js:151–164`):

```js
var ctl = window.AbortController ? new AbortController() : null;
var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctl ? ctl.signal : undefined })
  .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(); }); })
  .then(function () {
    clearTimeout(timer);
    dl.push({ event: 'generate_lead', form_type: type, page: location.pathname });
    conv('lead');
    form.reset();
    status.textContent = T.ok;
    done();
  })
  .catch(function () {
    clearTimeout(timer);
    // Plan B: gotowy e-mail z tym, co klient już wpisał
    var lines = [];
    data.forEach(function (v, k) { if (T.labels[k] && v) lines.push(T.labels[k] + ': ' + v); });
    var a = document.createElement('a');
    a.href = 'mailto:' + form.getAttribute('data-mail') + '?subject=' + encodeURIComponent(T.subject + type) + '&body=' + encodeURIComponent(lines.join('\n'));
    a.textContent = T.mailInstead;
    status.textContent = T.err + ' ';
    status.appendChild(a);
    done();
  });
```

Nowe teksty w `T`: `mailInstead: 'Wyślij tę wiadomość e-mailem'` (PL), `'Send this message by email'` (EN). Kod budujący `mailto:` już jest w `main.js:167–172`, dziś nieużywany. Filtr `T.labels[k]` jest konieczny – obecna pętla wstawiłaby do treści e-maila także `access_key`.

**Spodziewany efekt.** Żadne zapytanie nie przepada po cichu; przy awarii klient jednym kliknięciem wysyła to samo e-mailem (liczy się jako `click_email`).

**Nakład:** mały. **Decyzja właściciela:** nie (dwa krótkie teksty do akceptacji).

---

### 4. Na /bank-glosow/ i /lektor-audiobook/ formularz ma domyślnie zaznaczone „Reklama radiowa / TV / internet” — **ważne**

**Dowód.** `src/content.mjs:148` (`formType: 'Audiobook'`) i `:175` (`formType: 'Bank głosów – inny lektor lub język'`) nie występują na liście opcji w `src/layout.mjs:97`. Porównanie w `:102` nic nie zaznacza, więc przeglądarka wybiera pierwszą opcję. W `public/bank-glosow/index.html` i `public/lektor-audiobook/index.html` brak `<option selected>`; pozostałe pięć podstron usług ma poprawną opcję.

**Propozycja.**

```diff
# src/layout.mjs:97
- const opts = ['Reklama radiowa / TV / internet', …, 'Inne'];
+ const base = ['Reklama radiowa / TV / internet', …, 'Inne'];
+ const opts = defaultType && !base.includes(defaultType) ? [defaultType, ...base] : base;
```

**Spodziewany efekt.** Zapytania z reklam grupy „Bank głosów i dobór lektora” przychodzą z właściwym rodzajem nagrania, a klient ma jedno pole mniej do poprawiania.

**Nakład:** mały. **Decyzja właściciela:** nie.

---

### 5. Czcionka nagłówków waży 107,6 KB – to 86% własnych danych potrzebnych do wyświetlenia strony — **ważne (szybkość)**

**Dowód.** `src/layout.mjs:244–245` ładuje z `preload` dwa pliki: `bricolage-2.woff2` (76,9 KB, 268 znaków) i `bricolage-1.woff2` (30,7 KB, 208 znaków). W czcionce Bricolage na wszystkich 25 stronach występuje **90 różnych znaków** i tylko grubości 600, 700 i 800 (`tmp-dev/chars.js`), a pliki zawierają zakres 200–800.

Próba w `tmp-dev/subset.py` (pyftsubset):

| Wariant | Rozmiar | Oszczędność |
|---|---|---|
| Dziś | 107,6 KB | – |
| A: tylko potrzebne znaki | 50,0 + 6,0 = 56,0 KB | −51,6 KB |
| **B: znaki + grubości 600–800** | 44,6 + 5,5 = **50,1 KB** | **−57,5 KB** |
| D: dodatkowo stały rozmiar optyczny | 22,3 + 3,4 = 25,7 KB | −82,0 KB, ale zmienia rysunek liter |

**Propozycja.** Wariant B, bez zmiany wyglądu:

1. Wygenerować dwa pliki pod **nowymi nazwami** (np. `bricolage-latin-s.woff2`, `bricolage-pl-s.woff2`) poleceniami z `subset.py`.
2. W `fonts.css` dopisać **na końcu** dwie reguły `@font-face` z dokładnym `unicode-range`. Stare trzy reguły zostawić jako zapas – pobiorą się tylko wtedy, gdy w nagłówku pojawi się znak spoza listy.
3. W `layout.mjs:244–245` zmienić `preload` na nowe pliki.
4. `style.css:175` (`+` w FAQ) – grubość 400 → 600.
5. W `src/_headers` dodać roczną pamięć podręczną dla czcionek (dziś tydzień, linie 15–16):

```
/assets/fonts/*.woff2
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable
```

**Spodziewany efekt.** Własna ścieżka krytyczna z ok. 125 KB do ok. 67 KB (−46%). Moment pojawienia się tekstu prawie się nie zmieni (tekst nie czeka na czcionkę), ale `main.js` – menu, przyciski odtwarzania, baner cookies – dotrze na wolnej sieci ok. 0,3 s wcześniej.

**Nakład:** średni (trzeba obejrzeć nagłówki na 3–4 stronach). **Decyzja właściciela:** nie. Ryzyko: brakujący znak w nagłówku wyświetli się czcionką zapasową – stąd punkt 2.

---

### 6. `check.mjs` nie sprawdza formularza, plików lokalnych ani kotwic między stronami — **ważne (zabezpieczenie na przyszłość)**

**Dowód.** `check.mjs:44` sprawdza tylko `href="/…"` i odcina `#kotwicę` (linie 18–19). Nie sprawdza `src`, `srcset`, `data-mp4`, celów w `_redirects`, obecności formularza ani zgodności `main.js` z HTML. Oba błędy z ustaleń 1 i 4 przeszły z wynikiem „OK – brak błędów”.

**Propozycja.** Cztery testy – gotowy, działający kod w `tmp-dev/check-extra.mjs` (do wklejenia do `check.mjs`). Na obecnej wersji zgłasza dokładnie dwa prawdziwe błędy (pułapka tekstowa w 22 formularzach, brak wybranej opcji na 2 stronach) i nic więcej.

1. **Formularz:** każda strona ma `form.qf` albo przycisk do `/kontakt/#wycena`; formularz ma `action` i `method`, klucz Web3Forms, pole e-mail `type="email" required`, przycisk i miejsce na komunikat; nie ma ukrytych pól tekstowych; na podstronach usług jest wybrana opcja.
2. **Pliki:** każdy lokalny adres z `src`, `srcset`, `data-mp4`, `preload` istnieje; każdy film ma identyfikator (nie `undefined`); każdy obraz ma `width` i `height`.
3. **Kotwice i przekierowania:** `/strona/#id` wskazuje istniejące `id`; cele z `_redirects` i adresy z `sitemap.xml` istnieją.
4. **Budżet i zgodność skryptu:** ostrzeżenie, gdy HTML > 60 KB, `style.css` + `main.js` > 45 KB, miniatura > 60 KB, film > 5 MB; błąd, gdy `main.js` szuka elementu, którego nie ma w HTML.

**Spodziewany efekt.** Błąd formularza nie trafi na produkcję – budowanie na Cloudflare Pages zatrzyma się na `check.mjs`.

**Nakład:** mały. **Decyzja właściciela:** nie.

---

### 7. Bez JavaScriptu formularz wysyła się, ale klient ląduje na obcej stronie — **drobne**

**Dowód.** `layout.mjs:98` ma `action="https://api.web3forms.com/submit" method="post"`, więc zwykła wysyłka działa. `formHidden` (`layout.mjs:91–94`) nie zawiera pola `redirect`, więc według dokumentacji Web3Forms klient zobaczy ich domyślną stronę potwierdzenia po angielsku, poza blparda.com i bez konwersji. Nie mogłem tego obejrzeć (host zablokowany). Dotyczy też sytuacji, gdy `main.js` się nie wczyta.

**Propozycja.** Dodać `<input type="hidden" name="redirect" value="https://www.blparda.com/dziekuje/">`, w `main.js` przed `fetch` wywołać `data.delete('redirect')`, dodać prostą stronę `/dziekuje/` (`noindex`, poza mapą strony) z tekstem jak w komunikacie i linkiem powrotnym.

**Spodziewany efekt.** Mały – dotyczy pojedynczych osób, ale zamyka ostatnią ścieżkę bez potwierdzenia po polsku.

**Nakład:** średni. **Decyzja właściciela:** tak (krótki tekst strony).

---

### 8. Nagłówki: brak CSP jest do przyjęcia, ale cztery bezpieczne dyrektywy warto dodać — **drobne**

**Dowód.** `src/_headers:7–12` ma HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; brak `Content-Security-Policy`. Pamięć podręczna jest rozsądna: pliki z `?v=` rok, `/assets/*` tydzień, `/media/*` 30 dni, HTML domyślnie bez przechowywania.

**Ocena pełnego CSP.** Da się, ale teraz nie warto:

- Dopóki jest GTM, CSP nic nie daje – trzeba by zezwolić właśnie na host, który jest ryzykiem.
- Po usunięciu GTM wymaga skrótów dla dwóch skryptów w `<head>`, zgody na style w atrybutach (fala w hero) i długiej listy domen Google łącznie z krajowymi (`google.pl` i inne) dla sygnałów konwersji.
- Błąd w liście oznacza ciche wyłączenie pomiaru konwersji, a zysk na statycznej stronie bez logowania jest niewielki.

**Propozycja – bezpieczna od razu** (nie dotyka skryptów, obrazów ani ramek, więc nie zepsuje gtag, Bandcamp, YouTube, Vimeo, Web3Forms ani Cloudflare):

```
/*
  Content-Security-Policy: base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' https://api.web3forms.com
```

**Spodziewany efekt.** Formularza nie da się przekierować na inny adres, strony nie da się osadzić w cudzej ramce.

**Nakład:** mały. **Decyzja właściciela:** nie. Po wdrożeniu wysłać jedno zapytanie testowe z wyłączonym JavaScriptem.

---

### 9. /o-mnie/ na telefonie pobiera od razu portret 176 KB, choć jest daleko pod ekranem — **drobne**

**Dowód.** `build.mjs:347` – `fetchpriority="high"`, bez `loading="lazy"`. Na telefonie przeglądarka wybiera `blazej-parda-1100.jpg` (176 KB); strona waży na starcie 335 KB zamiast ok. 160 KB, a największym elementem i tak jest akapit tekstu.

**Propozycja.** Usunąć `fetchpriority="high"`, dodać `loading="lazy" decoding="async"`.

**Spodziewany efekt.** −176 KB na starcie na telefonie, tylko na tej podstronie (nie jest stroną docelową reklam).

**Nakład:** mały. **Decyzja właściciela:** nie.

---

### 10. Miniatury filmów w JPG – WebP byłby o połowę lżejszy — **drobne**

**Dowód.** Pięć miniatur w `/media/` waży 130,8 KB; po konwersji do WebP (jakość 72, próba w `tmp-dev/webp/`) 71,0 KB. `ochnik-1.jpg` (46,8 KB) jest dwa razy cięższy od pozostałych. Na `/portfolio/` cztery z nich pobierają się przed przewinięciem. Miniatury z YouTube (`layout.mjs:58`, `hqdefault.jpg`) mają zwykle odpowiednik `vi_webp/…/hqdefault.webp` – tego nie mogłem tu sprawdzić.

**Propozycja.** Przekonwertować pięć plików i zmienić `thumb` w `src/content.mjs:255–259`. Wersję WebP z YouTube najpierw sprawdzić na 2–3 filmach.

**Spodziewany efekt.** `/portfolio/` na starcie lżejsze o ok. 50 KB.

**Nakład:** mały. **Decyzja właściciela:** nie.

---

### 11. Miejsca kruche – łatwo je zepsuć przy edycji treści — **drobne**

| Miejsce | Problem | Poprawka |
|---|---|---|
| `main.js:11`, `:20`, `:127` | E-mail i telefon wpisane na sztywno, niezależnie od `config.mjs`. Po zmianie numeru przestanie działać konwersja „skopiowano numer”. | Przekazać przez `window.adsConv` albo `data-tel` / `data-mail` na formularzu. |
| `build.mjs:445–458` i `layout.mjs:96–112` | Formularz EN jest kopią formularza PL. Poprawkę z ustalenia 1 trzeba zrobić w obu miejscach. | Jedna funkcja `quoteForm(lang, …)`. |
| `build.mjs:205` | `versus[0], versus[1], versus[4]` – zmiana kolejności wierszy w `content.mjs` po cichu zmieni tabele na podstronach usług. | Wybierać wiersze po kluczu. |
| `build.mjs:11` | `/cen/i.test(f.q)` pasuje też do „licencja”, „centrala”, „procent”. Dziś trafia poprawnie w jedno pytanie na /lektor-e-learning/. | `/\bcen[aęyi]\b|wycen/i` albo pole `priceLink: true` przy pytaniu. |
| `main.js:27`, `:205` | Tytuł ramki wycinany wyrażeniem regularnym z `aria-label` („Odtwórz…”). Zmiana słowa zostawi przedrostek w tytule. | Dodać `data-title` także na przycisku filmu. |
| `layout.mjs:60` | Film bez `yt`, `mp4` i `vimeo` da `data-vimeo="undefined"`. | Rzucić błąd przy budowaniu. |
| `build.mjs:59–66` | `versusTable` powtarza `versusRows(versus)`. | Usunąć kopię. |
| `layout.mjs:251` | JSON-LD wstawiany bez zabezpieczenia `<`. | `JSON.stringify(graph).replace(/</g, '\\u003c')`. |
| `README.md` | Opisuje GTM jako miejsce konwersji i Formspree. | Zaktualizować po ustaleniu 2. |

**Spodziewany efekt.** Mniej cichych błędów przy kolejnych zmianach treści.

**Nakład:** średni łącznie. **Decyzja właściciela:** nie.

---

### 12. Porządki w kodzie – bez wpływu na szybkość — **drobne**

**Dowód i propozycja.**

- **CSS:** z 225 selektorów na żadnej stronie nie są używane tylko trzy: `.prose .cta-box h3` (`style.css:215`), `.prose pre` (`:217`), `.consent-bar .btn-ghost` (`:252`). Powtórzenia: `.player iframe` (`:100` i `:283`), reguły banera dla telefonu (`:253` i `:287`), zbędne `.hero .wave-wrap` (`:256`). Razem poniżej 0,5 KB.
- **JS:** gałąź `mailto` w `main.js:167–172` jest martwa, dopóki ustawiony jest `formEndpoint` – po ustaleniu 3 znów będzie używana.
- **HTML** (`html-validate`, 25 stron): brak błędów struktury. Uwagi: `autocomplete` na polu wyboru `botcheck` (`layout.mjs:93` – usunąć atrybut), `<button>` bez `type` w nagłówku i banerze (`layout.mjs:134`, `:147`, `:183`), ramka GTM bez `title` (zniknie z ustaleniem 2).
- **Skrypt w `<head>`** (`layout.mjs:247`) tworzy zmienną globalną `c` – zamknąć w `(function(){…})()`.
- **Dane strukturalne:** `areaServed` raz „Poland” (`layout.mjs:196`), raz „Polska” (`build.mjs:223`) – ujednolicić.

**Nakład:** mały. **Decyzja właściciela:** nie.

---

## Co sprawdziłem i działa dobrze (nie psuć)

- **Szybkość własnego kodu:** HTML 5–9 KB, CSS 4,7 KB, JS 3,4 KB po kompresji; treść po ok. 1 s na wolnej sieci; CLS 0.
- **Leniwe ładowanie:** wszystkie miniatury mają `loading="lazy"` oraz `width` i `height`. Filmy mp4 i ramki Bandcamp, YouTube (`youtube-nocookie.com`) i Vimeo (`dnt=1`) powstają dopiero po kliknięciu. Pliki mp4 są przygotowane do odtwarzania strumieniowego (720p, 0,4–1,9 Mb/s).
- **Czcionka:** własna, z `font-display: swap` i `preload`, bez Google Fonts.
- **Kolejność skryptów:** domyślna odmowa zgody (Consent Mode v2, z `ads_data_redaction` i `url_passthrough`) ustawiana przed `gtag.js`; `gtag.js` z `async`, `main.js` i Cloudflare z `defer`. Wyświetlenie blokują tylko dwa małe arkusze CSS. `gtag.js` zostawić w `<head>` – przesuwanie go grozi utratą pomiaru.
- **Konwersje:** wysyłane dopiero po potwierdzonej wysyłce, z blokadą podwójnego kliknięcia; telefon i e-mail liczone przy kliknięciu i skopiowaniu.
- **Formularz:** etykiety, `type="email"` i `type="tel"`, `autocomplete`, `required`; przy błędzie wpisana treść zostaje; klucz Web3Forms, `subject`, `from_name` i `botcheck` użyte poprawnie.
- **Nagłówki i przekierowania:** zasoby z `?v=` przechowywane rok; adresy `pages.dev` z `noindex`; cele `_redirects` istnieją; `/portfolio/` na produkcji ładuje się poprawnie.
- **Linki:** `check.mjs` przechodzi (25 stron); 12 kotwic między stronami sprawdzonych ręcznie – wszystkie istnieją.
- **Dane strukturalne i meta:** JSON-LD poprawny na 25 stronach; pytania FAQ w danych zgadzają się z widocznymi; okruszki kończą się adresem strony; `canonical`, `hreflang` (`/` ↔ `/en/`) i `og:image` spójne.
- **Fala w hero** (96 elementów): bez wpływu na pomiar – zostawić.

---

## Co wdrożyć od razu, a co wymaga decyzji

| Nr | Zmiana | Od razu? |
|---|---|---|
| 1 | Usunięcie pola `firma_www` | **tak** |
| 3 | Limit czasu, sprawdzanie `success`, link e-mail przy błędzie | tak (2 krótkie teksty do akceptacji) |
| 4 | Opcja „Rodzaj nagrania” na 2 podstronach | tak |
| 6 | Cztery testy w `check.mjs` | tak |
| 8 | Cztery dyrektywy CSP, roczna pamięć dla czcionek | tak (po wdrożeniu test bez JS) |
| 9, 10, 12 | Portret, miniatury WebP, porządki | tak |
| 5 | Mniejsza czcionka | tak, po obejrzeniu nagłówków |
| 11 | Miejsca kruche | tak, stopniowo |
| 2 | Wyłączenie GTM i poprawka tekstów o cookies | **decyzja właściciela** |
| 7 | Strona `/dziekuje/` | **decyzja właściciela** (tekst) |
| – | Pełne CSP ze `script-src` | nie teraz |
