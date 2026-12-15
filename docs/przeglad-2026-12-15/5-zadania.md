# Lista zadań po przeglądzie blparda.com (15.12.2026)

Kierownik projektu. Źródła: brief, `docs/fakty-o-firmie.md`, pomiary na żywo (0b) oraz raporty UX (1), QA (2), marketing (3) i frontend (4). Numery typu „UX 3” albo „QA 9” oznaczają numer ustalenia w danym raporcie.

Najważniejsze twierdzenia sprawdziłem sam w źródłach i na zrzutach:

- `src/assets/main.js:139` rzeczywiście kończy wysyłkę bez żądania i bez komunikatu, gdy ukryte pole ma wartość. Selektor `.hp input` trafia tylko w pole tekstowe `firma_www`; pole `botcheck` (`layout.mjs:93`) to osobny checkbox.
- Wartości `formType` z `content.mjs:148` i `:175` nie występują na liście w `layout.mjs:97`.
- Zrzuty `shots/ux/m390-after-tap-wycen.png`, `m360-reklamy-first-consent.png`, `d-home-1-first-consent.png` i `d-cennik-2-fold.png` potwierdzają opisy z raportów.

Samego autouzupełniania nie odtwarzałem – opieram się na dwóch niezależnych testach (QA 1, frontend 1), które dały ten sam wynik.

## 1. Podsumowanie

Największy problem to formularz wyceny, czyli jedyna konwersja główna: potrafi po cichu nie wysłać zapytania. Ukryte pole antyspamowe „Strona firmy” (`firma_www`) Chrome rozpoznaje jako nazwę firmy i wypełnia przy autouzupełnianiu, a wtedy skrypt nie wysyła nic i nic nie pokazuje. To bardzo prawdopodobne wyjaśnienie danych „3 zapytania e-mailem, 0 z formularza, 0 konwersji formularza w Google Ads”, choć nie wiemy, jakiej części odwiedzających dotyczy. Drugi problem jest na telefonie: po dotknięciu „Wyceń” widać numer i adres e-mail zamiast pól, potwierdzenie wysyłki chowa się pod dolnym paskiem, a baner cookies przy pierwszym wejściu zasłania przyciski kontaktu. Trzeci: e-mail, którym przyszły wszystkie zapytania, jest dopiero na dole stron, a `/cennik/` – najczęstszy cel płatnych kliknięć – nie ma próbki głosu ani żadnej marki. Największą różnicę dla liczby zapytań zrobią zadania Z1–Z4 (formularz działa, widać go od razu, jest krótki i wyraźnie potwierdza wysyłkę), a zaraz po nich Z5–Z7 (baner, e-mail na górze, `/cennik/`). Całość to 15 zadań na ok. 6 godzin pracy jednego programisty, bez udziału właściciela. Po wdrożeniu właściciel musi wysłać dwa próbne zapytania, bo prawdziwej dostawy e-maila i konwersji w Google Ads nie dało się sprawdzić w testach. Poza tym strona jest technicznie zdrowa (szybka, bez martwych linków, z poprawnym pomiarem i zgodami), więc jej nie przebudowujemy. Zniżek cenowych zespół nie rekomenduje.

## 2. Zadania do wdrożenia teraz (bez udziału właściciela)

| ID | Zadanie | Priorytet | Nakład |
|---|---|---|---|
| Z1 | Usunąć ukryte pole-pułapkę `firma_www` | P0 | 15 min |
| Z2 | Wysyłka formularza: zawsze widoczny wynik, limit czasu, wyjście awaryjne e-mailem | P0 | 40 min |
| Z3 | Telefon: po dotknięciu „Wyceń” od razu widać pola formularza | P0 | 40 min |
| Z4 | Krótszy formularz: 2 pola wymagane, „Wyślij zapytanie”, poprawna lista „Rodzaj nagrania” | P1 | 45 min |
| Z5 | Baner cookies nie zasłania przycisków kontaktu | P1 | 30 min |
| Z6 | E-mail na górze stron i w dolnym pasku telefonu | P1 | 35 min |
| Z7 | `/cennik/`: próbka głosu, marki i jasne „nie ma tabelki – podaj 3 informacje” | P1 | 30 min |
| Z8 | Argumenty przy formularzu: marki i „Co dostaniesz w odpowiedzi” | P1 | 10 min |
| Z9 | Menu: „Kontakt”, brak łamania, przewijanie na telefonie | P1 | 20 min |
| Z10 | E-mail z formularza: temat z rodzajem nagrania i strona źródłowa | P1 | 10 min |
| Z11 | `/bank-glosow/`: wstęp, przycisk i formularz mówią o doborze głosu | P1 | 20 min |
| Z12 | Próbki audio: wyjście, gdy odtwarzacz Bandcamp się nie wczyta | P1 | 10 min |
| Z13 | Przycisk wyceny pod siatką filmów | P1 | 10 min |
| Z14 | Słowa z reklam na stronie: „produkcja spotu”, „dla firm i agencji” | P1 | 10 min |
| Z15 | Testy w `check.mjs`, które złapią taki błąd przed publikacją | P2 | 20 min |
| | Razem zadania | | 345 min |
| | Na koniec: `site.updated`, build, `check.mjs`, skrypty testera | | 15 min |

**Kolejność wykonania.** Z1, Z2, Z10, Z3, Z8, Z4 dotykają tych samych funkcji (`quoteForm`, `quoteSection`, obsługa `submit` w `main.js`), więc robić je po kolei i w tej kolejności. Z15 na końcu, bo testy sprawdzają ostateczny kod formularza. Reszta jest niezależna.

**Na koniec całości (15 min).** W `src/config.mjs:37` ustawić `updated: '2026-12-15'` (data w mapie strony), potem `node build.mjs && node check.mjs`. Uruchomić skrypty testera z `/home/claude/review/tmp-qa/` (`02-form.js`, `03-nav.js`, `04-media.js`, `07-autofill-fill.js`; serwer `python3 -m http.server 8102` w `public/`). W `02-form.js` trzeba usunąć test „G pułapka firma_www” (wiersze 134–144), bo pola już nie będzie. Prawdziwego formularza nie wysyłać – to robi właściciel (sekcja 3, punkt 1).

---

### Z1 — Usunąć ukryte pole-pułapkę `firma_www` · P0

**Skąd:** UX 1, QA 1, frontend 1.

**Co dokładnie zmienić:**
1. `src/layout.mjs:107` – usunąć cały wiersz `<div class="hp" aria-hidden="true"><label for="f-www">Strona firmy</label>…</div>`.
2. `build.mjs:454` – usunąć taki sam wiersz formularza angielskiego (`e-www`, etykieta „Website”).
3. `src/assets/main.js:139` – usunąć `if (form.querySelector('.hp input').value) return;`. Punkty 1–3 muszą wejść razem: po usunięciu samego pola ten wiersz rzuca błąd i formularz przestaje działać całkowicie.
4. `main.js:168` – warunek `k !== 'firma_www' && v` zamienić na `T.labels[k] && v`, a w `push` zostawić samo `T.labels[k] + ': ' + v` (inaczej do awaryjnego e-maila trafiłby `access_key`).
5. `layout.mjs:93` – pole `botcheck` zostaje. Usunąć z niego tylko zbędny atrybut `autocomplete="off"`. Reguła `.hp` w `style.css:198` zostaje (ukrywa ten checkbox).
6. Nie dodawać w przeglądarce żadnego warunku, który przerywa wysyłkę bez komunikatu – także dla `botcheck`. Obsługę zaznaczonego `botcheck` zostawić serwerowi Web3Forms.

**Rozstrzygnięcie:** UX dopuszczał pułapkę pod inną nazwą, QA i programista chcą ją usunąć. Usuwamy pole tekstowe, a ochronę zostawiamy na ukrytym checkboxie `botcheck` i filtrze Web3Forms, bo przeglądarka nie zaznacza checkboxów przy autouzupełnianiu, a każde pole tekstowe może wypełnić.

**Kryterium odbioru:**
- `grep -r firma_www src build.mjs public` nic nie zwraca.
- `node /home/claude/review/tmp-qa/07-autofill-fill.js` pokazuje `żądań do Web3Forms = 1` i komunikat podziękowania (dziś: 0 i pusty komunikat).
- W przechwyconym żądaniu z `/kontakt/` i `/en/` nie ma pola `firma_www` ani `botcheck`.
- Podwójne kliknięcie i Enter nadal dają 1 żądanie i 1 zdarzenie `generate_lead`.

**Nakład:** 15 min. **Ryzyko:** trochę więcej spamu; jeśli się pojawi, Web3Forms ma hCaptcha, ale to już decyzja właściciela. SEO: brak wpływu. Google Ads: etykiety konwersji bez zmian; konwersja „wysłanie formularza” powinna zacząć się pojawiać.

---

### Z2 — Wysyłka formularza: zawsze widoczny wynik, limit czasu, wyjście awaryjne e-mailem · P0

**Skąd:** QA 2, QA 9, frontend 3, UX 3 (potwierdzenie i komunikat błędu).

**Co dokładnie zmienić:**

1. HTML – w obu formularzach (`layout.mjs:109–110`, `build.mjs:456–457`) przenieść akapit komunikatu **nad** przycisk i dodać `tabindex="-1"`: `<p class="status full" role="status" aria-live="polite" tabindex="-1"></p>`. Do znacznika `<form>` (`layout.mjs:98`, `build.mjs:445`) dodać `data-tel="${site.phoneHref}" data-tel-label="${site.phone}"`.

2. `main.js:8–26`, obiekt `T` – usunąć `ok`, zmienić `err`, dodać nowe teksty:

| Klucz | PL | EN |
|---|---|---|
| `okTitle` | `Dziękuję, zapytanie dotarło.` | `Thank you – your enquiry has been sent.` |
| `okText` | `Odpiszę e-mailem z wyceną i terminem. Pilne? Zadzwoń:` | `I’ll reply by email with a quote and delivery time. Urgent? Call` |
| `okHours` | `(dni robocze 10:00–21:00).` | `(working days 10:00–21:00 Polish time).` |
| `err` | `Nie udało się wysłać formularza.` | `Sorry, the form could not be sent.` |
| `mailInstead` | `Wyślij tę wiadomość e-mailem` | `Send this message by email` |
| `orCall` | `albo zadzwoń:` | `or call` |

3. `main.js:135–174` – obsługa `submit` w tej postaci (zawiera już Z1):

```js
document.querySelectorAll('form.qf').forEach(function (form) {
  var status = form.querySelector('.status');
  var btn = form.querySelector('[type=submit]'), btnText = btn.textContent;
  var mail = form.getAttribute('data-mail');
  var tel = form.getAttribute('data-tel'), telTxt = form.getAttribute('data-tel-label');
  function link(href, text, loc) { var a = document.createElement('a'); a.href = href; a.textContent = text; a.setAttribute('data-loc', loc); return a; }
  function show(kind, parts) {
    status.className = 'status full ' + kind;
    status.textContent = '';
    parts.forEach(function (p) { status.appendChild(typeof p === 'string' ? document.createTextNode(p) : p); });
    status.scrollIntoView({ block: 'center' });
    status.focus({ preventScroll: true });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var endpoint = form.getAttribute('data-endpoint');
    var type = data.get('rodzaj') || T.fallbackType;
    var lines = [];
    data.forEach(function (v, k) { if (T.labels[k] && v) lines.push(T.labels[k] + ': ' + v); });
    var mailto = 'mailto:' + mail + '?subject=' + encodeURIComponent(T.subject + type) + '&body=' + encodeURIComponent(lines.join('\n'));
    if (!endpoint) { /* dotychczasowa gałąź bez adresu odbioru – bez zmian, korzysta ze zmiennej mailto */ return; }
    if (form.getAttribute('data-busy')) return;
    form.setAttribute('data-busy', '1');
    btn.disabled = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = T.sending;
    var done = function () { form.removeAttribute('data-busy'); btn.disabled = false; btn.removeAttribute('aria-disabled'); btn.textContent = btnText; };
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(); }); })
      .then(function () {
        clearTimeout(timer);
        // Konwersja liczona dopiero po potwierdzonej wysyłce
        dl.push({ event: 'generate_lead', form_type: type, page: location.pathname });
        conv('lead');
        form.reset(); done();
        form.classList.add('sent');
        var s = document.createElement('strong'); s.textContent = T.okTitle;
        show('ok', [s, ' ' + T.okText + ' ', link('tel:' + tel, telTxt, 'form_ok'), ' ' + T.okHours]);
      })
      .catch(function () {
        clearTimeout(timer); done();
        show('err', [T.err + ' ', link(mailto, T.mailInstead, 'form_error'), ' ' + T.orCall + ' ', link('tel:' + tel, telTxt, 'form_error'), '.']);
      });
  });
});
```

4. `style.css:197` – zastąpić regułę `.qf .status`:

```css
.qf .status { margin: 0; font-weight: 600; padding: .85rem 1rem; border-radius: var(--r-s); border-left: 4px solid; }
.qf .status:empty { display: none; }
.qf .status.ok { background: #e8f5ec; border-color: #1e7b3c; }
.qf .status.err { background: #fdecea; border-color: var(--signal-dark); }
.qf .status a { color: var(--signal-dark); }
.qf.sent > :not(.status) { display: none; }
```

**Teksty** nie obiecują czasu odpowiedzi (nie ma go w faktach). Godziny telefonu są w faktach.

**Kryterium odbioru** (żądanie do Web3Forms przechwycone; 1366×768, 390×844, 360×640; przed kliknięciem przewinąć tak, by przycisk był przy dolnej krawędzi ekranu):
- Odpowiedź `{"success":true}`: pola znikają, zielona ramka z podziękowaniem jest w całości widoczna na ekranie, numer w ramce jest odnośnikiem. W `dataLayer` dokładnie jedno `generate_lead` i jedno polecenie konwersji `AW-16459011173/gCulCLeYhMIdEOWooqg9`.
- Odpowiedź 500, zerwane połączenie oraz odpowiedź 200 z `{"success":false}`: czerwona ramka widoczna na ekranie, w niej dwa odnośniki (e-mail z wpisaną treścią, telefon). Wpisany tekst zostaje w polach, przycisk wraca do zwykłego napisu, konwersji brak. Treść awaryjnego e-maila nie zawiera `access_key`.
- Żądanie bez odpowiedzi: po 15 s to samo co przy błędzie (dziś „Wysyłam…” bez końca).
- Podwójne kliknięcie i Enter: 1 żądanie.

**Nakład:** 40 min. **Ryzyko:** przy bardzo wolnej sieci zapytanie może dojść mimo komunikatu o błędzie – wtedy klient wyśle je drugi raz e-mailem (lepsze niż zgubione). Kliknięcie odnośnika awaryjnego liczy się jako konwersja dodatkowa „e-mail”, nie jako formularz. SEO: brak wpływu.

---

### Z3 — Telefon: po dotknięciu „Wyceń” od razu widać pola formularza · P0

**Skąd:** UX 2, QA 8, UX 11.

**Co dokładnie zmienić:**

1. `layout.mjs:114–127`, funkcja `quoteSection` – trzy bloki w tej kolejności w kodzie: nagłówek, formularz, kontakt. Dodać trzeci parametr `o = {}`:

```js
export function quoteSection(defaultType = '', heading = 'Opisz nagranie, a odpiszę z wyceną i terminem', o = {}) {
  return `<section class="quote" id="wycena"><div class="wrap split quote-grid">
  <div class="quote-head">
    <h2>${heading}</h2>
    <p class="lead">Wystarczy kilka zdań. Tekst możesz wkleić, ale nie musisz.</p>
  </div>
  ${quoteForm(defaultType, o)}
  <div class="quote-contact">
    ${o.contact === false ? '' : `<p class="lead">Wolisz inaczej?</p>
    <ul class="contact-lines">
      <li>Telefon: <a href="tel:${site.phoneHref}" data-loc="quote">${site.phone}</a> <span>(dni robocze 10:00–21:00)</span></li>
      <li>E-mail: <a href="mailto:${site.email}?subject=Zapytanie%20o%20nagranie" data-loc="quote">${site.email}</a></li>
    </ul>`}
    <p class="muted" style="color:#9ea8b8">…dotychczasowy akapit o terminach i VAT – do czasu Z8…</p>
  </div>
</div></section>`;
}
```

2. `build.mjs:373` (`/kontakt/`) – wywołać `quoteSection('', 'Formularz wyceny', { contact: false })`. Na tej stronie telefon i e-mail są już w przyciskach tuż nad sekcją (UX 11).
3. `build.mjs:530–541` (sekcja `#quote` na `/en/`) – ten sam podział: `div.quote-head` (h2 i akapit `lead`), `${form}`, `div.quote-contact` (lista kontaktów i akapit o godzinach); do `div.wrap.split` dodać klasę `quote-grid`. Teksty angielskie bez zmian.
4. `style.css`, po wierszu 187:

```css
.quote-grid { grid-template-areas: "head form" "contact form"; grid-template-rows: auto 1fr; row-gap: 0; }
.quote-head { grid-area: head; }
.quote-contact { grid-area: contact; }
.quote-grid form.qf { grid-area: form; }
.contact-lines span { font-size: .95rem; color: #9ea8b8; }
@media (max-width: 860px) {
  .quote-grid { grid-template-areas: "head" "form" "contact"; grid-template-rows: auto; row-gap: 1.5rem; }
}
@media (max-width: 760px) { html.at-quote .mobile-bar { display: none; } }
```

5. `main.js` – dolny pasek znika, gdy sekcja formularza jest na środku ekranu (dziś zabiera 66 px, a jego „Wyceń” w tym miejscu nic nie robi):

```js
var q = document.getElementById('wycena') || document.getElementById('quote');
if (q && 'IntersectionObserver' in window) {
  new IntersectionObserver(function (es) { document.documentElement.classList.toggle('at-quote', es[0].isIntersecting); }, { rootMargin: '-25% 0px -25% 0px' }).observe(q);
}
```

**Kryterium odbioru:**
- 390×844 i 360×640, `/lektor-reklamy/`, `/cennik/`, `/` i `/en/`: po dotknięciu „Wyceń” w dolnym pasku etykieta pierwszego pola i początek samego pola są widoczne bez przewijania (dziś na 360×640 nie widać żadnego pola). Dolny pasek jest wtedy ukryty i wraca po przewinięciu w górę strony.
- 1366×768: układ dwóch kolumn jak dziś – po lewej nagłówek, a pod nim kontakt, po prawej formularz.
- Klawisz Tab przechodzi: pola formularza, potem odnośniki kontaktu.
- `/kontakt/`: w sekcji formularza nie ma powtórzonego telefonu i e-maila.

**Nakład:** 40 min. **Ryzyko:** zmiana układu sekcji, która jest na 22 stronach – obejrzeć `/`, jedną stronę usługi, `/kontakt/`, artykuł poradnika i `/en/` na trzech szerokościach. Odnośniki `tel:` i `mailto:` zachowują `data-loc="quote"`, więc pomiar kliknięć działa bez zmian. SEO: brak wpływu (treść zostaje, zmienia się kolejność bloków).

---

### Z4 — Krótszy formularz: 2 pola wymagane, przycisk „Wyślij zapytanie”, poprawna lista „Rodzaj nagrania” · P1

**Skąd:** UX 3, marketing 3, QA 4, frontend 4.

**Co dokładnie zmienić** – `layout.mjs:96–112`, funkcja `quoteForm(defaultType = '', o = {})`, tylko formularz polski:

1. Pola w tej kolejności (nazwy `name` bez zmian, żeby e-mail do właściciela i skrypty testera działały dalej):

| Pole | Szerokość | Etykieta | Podpis / podpowiedź |
|---|---|---|---|
| `wiadomosc` (textarea, **wymagane**) | cała | `Co nagrywamy?` | Podpis pod etykietą: `Napisz, co to za nagranie, gdzie i jak długo będzie emitowane oraz na kiedy go potrzebujesz.` Podpowiedź w polu: `np. spot radiowy 30 s, radio lokalne, emisja przez miesiąc, potrzebny na piątek` |
| `email` (**wymagane**) | połowa | `E-mail` | Podpis pod polem: `Na ten adres wyślę wycenę.` |
| `imie` | połowa | `Imię <span>(opcjonalnie)</span>` | usunąć `required` |
| `telefon` | połowa | `Telefon <span>(opcjonalnie)</span>` | bez zmian |
| `rodzaj` (lista) | połowa | `Rodzaj nagrania <span>(opcjonalnie)</span>` | patrz punkt 3 |

   Podpisy jako `<p class="hint" id="…">` powiązane z polem przez `aria-describedby`. W polu e-mail zachować kolejność atrybutów `name="email" type="email"` (test w Z15 jej szuka). Podpowiedź w polu wiadomości brać z `o.placeholder`, jeśli jest podana (potrzebne w Z11).
2. Usunąć pola `pole_eksploatacji` („Gdzie nagranie będzie emitowane?”) i `termin` („Na kiedy potrzebujesz nagrania?”) – pytania są teraz w podpisie pierwszego pola.
3. Lista „Rodzaj nagrania” – w `value` zostają dotychczasowe pełne nazwy (te same trafiają do e-maila i do `generate_lead.form_type`), a na ekranie krótsze napisy, żeby nie były ucinane na komputerze:

| `value` | Napis na liście |
|---|---|
| (puste) | `— wybierz —` |
| `Reklama radiowa / TV / internet` | `Reklama / spot` |
| `Zapowiedzi na infolinię (IVR)` | `Infolinia (IVR)` |
| `E-learning / szkolenie` | `E-learning, szkolenie` |
| `Film / narracja / prezentacja` | `Film / narracja` |
| `Dubbing / zwiastun` | `Dubbing / zwiastun` |
| `Audiobook` | `Audiobook` |
| `Nagranie po angielsku` | `Nagranie po angielsku` |
| `Bank głosów – inny lektor lub język` | `Inny lektor lub język` |
| `Inne` | `Inne` |

   Atrybut `selected` dostaje opcja, której `value === defaultType`; gdy `defaultType` jest pusty, wybrana jest pierwsza („— wybierz —”). Gdyby `defaultType` nie pasował do żadnej pozycji, budowanie ma rzucić błąd (`throw new Error`). Do `<form>` dodać `data-type="${esc(defaultType)}"` (dla testu w Z15).
4. Kolejność na dole formularza: pola → akapit komunikatu (z Z2) → przycisk → notka o plikach → informacja RODO (treść bez zmian, tylko niżej).
   - Przycisk: `Wyślij zapytanie`.
   - Notka: `<p class="note full">Masz tekst, film albo brief w pliku? Wyślij go e-mailem na <a href="mailto:studio@blparda.com?subject=Zapytanie%20o%20nagranie" data-loc="form_note">studio@blparda.com</a> – w formularzu nie da się dodać załącznika.</p>`
5. `style.css`: `.qf .hint, .qf .note { font-size: .88rem; color: var(--muted); margin: .3rem 0 0; }`, `.qf .note a { color: var(--signal-dark); }`, `.qf label + .hint { margin: 0 0 .4rem; }`.

**Rozstrzygnięcia:**
- Pusta pierwsza pozycja listy: QA chciał „— wybierz —”, UX „Jeszcze nie wiem / inne”, programista dopisywania brakującej opcji na początku. Wybieram pustą pozycję i stałą listę z dwiema nowymi opcjami, bo wtedy właściciel nie dostaje fałszywej etykiety „Reklama”, a kod już obsługuje pustą wartość (`T.fallbackType`).
- Przyciski prowadzące do formularza: marketing chciał je przemianować na „Poproś o wycenę”, UX zostawia „Wyceń nagranie”. Zostają bez zmian, zmienia się tylko przycisk wysyłki – jedna zmiana naraz, żeby było widać jej efekt.
- Formularz angielski zostaje z dotychczasowymi polami (1 kliknięcie w dwa tygodnie – szkoda czasu z dzisiejszego budżetu).

**Kryterium odbioru:**
- Na `/`, `/cennik/`, `/kontakt/`, `/portfolio/` i w poradniku lista pokazuje „— wybierz —”. Na siedmiu stronach usług wybrana jest właściwa pozycja, w tym `/bank-glosow/` → „Inny lektor lub język” i `/lektor-audiobook/` → „Audiobook”.
- Wysyłka z wypełnionym tylko „Co nagrywamy?” i „E-mail” przechodzi. W przechwyconym żądaniu są `wiadomosc`, `email`, `rodzaj`; nie ma `pole_eksploatacji` ani `termin`. Z `/bank-glosow/` idzie `rodzaj = Bank głosów – inny lektor lub język`.
- Puste „Co nagrywamy?” albo pusty lub błędny e-mail: przeglądarka zatrzymuje wysyłkę, 0 żądań.
- 1366×768: po kliknięciu „Wyceń nagranie” w nagłówku przycisk „Wyślij zapytanie” jest w całości widoczny bez przewijania (dziś 118 px pod krawędzią); tekst na liście nie jest ucięty.
- 390×844 i 360×640: pola mają czcionkę 16 px (iPhone nie powiększa ekranu), etykiety są nad polami.

**Nakład:** 45 min. **Ryzyko:** właściciel dostaje miejsce i termin emisji w treści wiadomości zamiast w osobnych polach, a część zapytań przyjdzie bez imienia. Wartości `form_type` w pomiarze się nie zmieniają; ze stron ogólnych zamiast „Reklama…” przyjdzie „nagranie”. SEO: brak wpływu.

---

### Z5 — Baner cookies nie zasłania przycisków kontaktu · P1

**Skąd:** UX 4, QA 10, QA 14.

**Co dokładnie zmienić:**

1. Tekst, `layout.mjs:182`:
   - PL: `Za Twoją zgodą używam cookies Google do statystyk i personalizacji reklam. Zgodę zmienisz w stopce.` + odnośnik `Szczegóły` (bez zmian).
   - EN: `With your consent I use Google cookies for statistics and ad personalisation. You can change your choice in the footer.` + `Details`.
2. Przyciski, `layout.mjs:183` – oba w tej samej, neutralnej klasie `btn btn-dark` (zamiast dwóch czerwonych `btn-primary`), `type="button"`, napisy `Akceptuję` / `Tylko niezbędne` (EN: `Accept` / `Necessary only`). Atrybuty `data-consent="all"` i `data-consent="necessary"` bez zmian.
3. `style.css:249–253` – na komputerze wąski pasek przy dolnej krawędzi:

```css
.btn-dark { background: var(--ink); color: #fff; }
.btn-dark:hover { background: var(--ink-3); color: #fff; }
.consent-bar { position: fixed; z-index: 80; left: 0; right: 0; bottom: 0; background: #fff; color: var(--text); border-top: 1px solid var(--line); padding: .6rem 1.25rem; box-shadow: 0 -8px 24px -12px rgba(24,32,46,.3); font-size: .95rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem 1.25rem; }
.consent-bar[hidden] { display: none; }
.consent-bar p { margin: 0; }
.consent-bar .actions .btn { padding: .6rem 1rem; font-size: .95rem; min-height: 44px; white-space: nowrap; }
```

   Reguła `.consent-bar[hidden] { display: none; }` jest konieczna: bez niej `display: flex` pokaże baner także po dokonaniu wyboru.
4. `style.css:286–298` – na telefonie zwarta ramka **nad** dolnym paskiem, a pasek zostaje widoczny:

```css
@media (max-width: 760px) {
  .consent-bar { display: block; left: .5rem; right: .5rem; bottom: 4.6rem; border: 1px solid var(--line); border-radius: var(--r-l); padding: .6rem .75rem; font-size: .85rem; }
  .consent-bar p { margin-bottom: .5rem; }
  .consent-bar .actions { flex-wrap: nowrap; }
  .consent-bar .actions .btn { flex: 1; justify-content: center; padding: .55rem .5rem; font-size: .88rem; }
  html { scroll-padding-bottom: 6rem; }
  html.consent-open { scroll-padding-bottom: 14rem; }
}
```

   Usunąć wiersze 296–297 (`html.consent-open .mobile-bar { display: none; }` i `html.consent-open .consent-bar { bottom: .5rem; }`) oraz nieużywaną regułę `.consent-bar .btn-ghost` (wiersz 252).

**Rozstrzygnięcie:** QA uznał, że skrócony tekst zgody wymaga akceptacji właściciela, UX – że nie. Skracam tylko o nazwy produktów w nawiasach i słowa „w każdej chwili”; oba cele (statystyki, personalizacja reklam), informacja o zmianie zgody i odnośnik do szczegółów zostają, więc zakres zgody się nie zmienia i osobna decyzja nie jest potrzebna. Krótszej wersji UX („…do statystyk i reklam. Szczegóły”) nie wdrażamy bez właściciela.

**Kryterium odbioru** (pierwsze wejście, czysta pamięć przeglądarki):
- 1366×768 na `/`, `/lektor-reklamy/`, `/cennik/`, `/bank-glosow/`, `/lektor-infolinia/`: baner ma najwyżej 70 px wysokości i nie zasłania żadnego przycisku w górnej części strony (dziś na `/` zasłania „Wyceń nagranie” w całości).
- 390×844 i 360×640: dolny pasek z przyciskami kontaktu jest widoczny i da się go dotknąć przy otwartym banerze; baner ma najwyżej 150 px; napisy na przyciskach się nie łamią; przyciski mają co najmniej 44 px wysokości.
- Po „Akceptuję”: `localStorage.consent = granted`, w `dataLayer` jest `consent update` z czterema polami `granted`, baner nie wraca po przeładowaniu. Po „Tylko niezbędne”: `denied`, baner nie wraca. „Ustawienia cookies” w stopce otwiera baner z fokusem na pierwszym przycisku.

**Nakład:** 30 min. **Ryzyko:** największe to pominięcie reguły `[hidden]` (baner nie znika). Mechanizm zgody i Consent Mode zostają nietknięte – zmienia się tylko wygląd i tekst. SEO: brak wpływu.

---

### Z6 — E-mail na górze stron i w dolnym pasku telefonu · P1

**Skąd:** marketing 1, marketing 11 (temat zależny od podstrony), marketing 12, marketing 14, UX 5, UX 6.

**Co dokładnie zmienić:**

1. `layout.mjs` – nowe funkcje pomocnicze (adres trafia do atrybutu `href`, więc przepuścić go przez `esc()`):

```js
export const mailHref = (topic = '', lang = 'pl') => {
  if (lang === 'en') return `mailto:${site.email}?subject=${encodeURIComponent('Polish voice-over quote')}`;
  const body = 'Dzień dobry,\nproszę o wycenę nagrania.\n\nCo nagrywamy i jak długi jest tekst: \nGdzie nagranie będzie emitowane: \nJak długo będzie emitowane: \nNa kiedy potrzebuję plików: \n';
  return `mailto:${site.email}?subject=${encodeURIComponent('Zapytanie o wycenę' + (topic ? ' – ' + topic : ''))}&body=${encodeURIComponent(body)}`;
};
export const mailLink = (loc, topic, label = `Napisz: ${site.email}`, cls = 'btn btn-ghost hide-bar') =>
  `<a class="${cls}" href="${esc(mailHref(topic))}" data-loc="${loc}">${icon.mail}${label}</a>`;
```

   Temat (`topic`) dla stron: `strona główna`, `reklama`, `infolinia`, `e-learning`, `film i narracja`, `dubbing i zwiastuny`, `audiobook`, `bank głosów`, `cennik`, `portfolio`, `kontakt`, `o mnie`, `poradnik`. Dla usług dodać pole `mailTopic` w `content.mjs`. `page()` dostaje nowy parametr `mailTopic` i przekazuje go do `footer()`; `quoteSection` dostaje go w `o.topic`.
2. Górna część stron – zamiast przycisku „Zadzwoń” przycisk e-mail, a pod przyciskami jedna linia z telefonem:

| Strona | Miejsce | Przyciski w `div.actions` |
|---|---|---|
| `/` | `build.mjs:84` | `Wyceń nagranie` · `mailLink('hero', 'strona główna')` · `<a class="btn btn-ghost only-m" href="#probki">Posłuchaj dema</a>` |
| usługi | `build.mjs:166` | `Wyceń nagranie` · `Posłuchaj próbek` (jak dziś, `only-m`) · `mailLink('service_hero', s.mailTopic)` |
| `/cennik/` | `build.mjs:274` | `Wyceń nagranie` · `Posłuchaj próbek` (`only-m`, po Z7) · `mailLink('pricing_hero', 'cennik')` |
| `/portfolio/` | `build.mjs:236` | `Wyceń nagranie` · `mailLink('portfolio_hero', 'portfolio')` |
| `/kontakt/` | `build.mjs:371` | bez zmian w układzie; `href` przycisku e-mail zamienić na `mailHref('kontakt')` |
| `/en/` | `build.mjs:465` | `Get a quote` · `<a class="btn btn-ghost" href="…mailHref('', 'en')…" data-loc="hero_en">Email: studio@blparda.com</a>` (zamiast „Call +48…”; telefon zostaje w sekcji wyceny) |

   Pod `div.actions` na `/`, stronach usług, `/cennik/` i `/portfolio/`:
   `<p class="hero-contact">Telefon: <a href="tel:+48788448417" data-loc="hero">+48 788 448 417</a> – odbieram w dni robocze 10:00–21:00. E-mail możesz wysłać o każdej porze.</p>`
   (`data-loc` jak w dotychczasowym przycisku danej strony: `hero`, `service_hero`, `pricing_hero`, `portfolio_hero`).
3. Dolny pasek na telefonie, `layout.mjs:180` – trzy przyciski: `Zadzwoń` · `E-mail` · `Wyceń` (EN: `Call` · `Email` · `Get a quote`). Środkowy: `<a class="btn btn-ghost" href="…mailHref(mailTopic, lang)…" data-loc="mobile_bar">${icon.mail}E-mail</a>`.
4. Pozostałe odnośniki e-mail: w sekcji wyceny (`quoteSection`) i w notce formularza (Z4) `href` z `mailHref(o.topic)`; w stopce (`layout.mjs:174`) temat `Zapytanie ze strony blparda.com`, bez treści.
5. `style.css`:

```css
@media (max-width: 760px) { .hide-bar { display: none; } }
.hero-contact { margin: 1rem 0 0; font-size: .98rem; color: #c3cad6; }
.hero-contact a { color: #fff; font-weight: 600; }
@media (max-width: 760px) {
  .mobile-bar { grid-template-columns: 1fr 1fr 1fr; }
  .mobile-bar .btn { padding: .75rem .35rem; font-size: .95rem; gap: .4rem; white-space: nowrap; }
}
@media (max-width: 380px) { .mobile-bar .btn svg { display: none; } }
```

**Rozstrzygnięcie:** marketing chciał trzech przycisków i adresu w przyklejonym nagłówku, UX – linii tekstu zamiast przycisku „Zadzwoń”. Na komputerze przycisk e-mail zastępuje „Zadzwoń” (z laptopa mało kto dzwoni), telefon z godzinami zostaje jako linia tekstu, a na telefonie e-mail trafia do dolnego paska, bo jest widoczny przez cały czas i nie wydłuża górnej części strony. Adresu w nagłówku nie dodajemy – nie ma tam miejsca (patrz Z9).

**Kryterium odbioru:**
- 1366×768 na `/`, `/lektor-reklamy/`, `/cennik/`, `/portfolio/`: obok „Wyceń nagranie” jest „Napisz: studio@blparda.com”, pod spodem linia z klikalnym numerem i godzinami.
- 390×844 i 360×640: dolny pasek ma trzy przyciski w jednym rzędzie, żaden napis się nie łamie ani nie wychodzi poza przycisk; w górnej części strony są „Wyceń nagranie” i „Posłuchaj próbek” (na `/` „Posłuchaj dema”), bez przycisku e-mail.
- Kliknięcie e-maila na `/cennik/` otwiera wiadomość z tematem „Zapytanie o wycenę – cennik” i czterema pytaniami w treści; polskie znaki są poprawne.
- Każde kliknięcie nowego odnośnika `mailto:` daje w `dataLayer` zdarzenie `click_email` z właściwym `link_location` i polecenie konwersji `AW-16459011173/C2TLCL2YhMIdEOWooqg9`; kliknięcie numeru – `click_phone`.
- `/en/`: drugi przycisk to „Email: studio@blparda.com”.

**Nakład:** 35 min. **Ryzyko:** przybędzie konwersji dodatkowych „kliknięcie e-maila” (nie każde kliknięcie kończy się wysłaną wiadomością), a ubędzie kliknięć telefonu na komputerze – przy porównaniach z wcześniejszym okresem trzeba o tym pamiętać. Trzy przyciski w pasku na ekranie 360 px są ciasne – sprawdzić na zrzucie. SEO: brak wpływu.

---

### Z7 — `/cennik/`: próbka głosu, marki i jasne „nie ma tabelki – podaj 3 informacje” · P1

**Skąd:** marketing 2, marketing 4 (wersja A), marketing 13 (tylko opis), UX 5, marketing 10.

**Co dokładnie zmienić** – `build.mjs:259–321`. **Tytuł strony i nagłówek H1 zostają bez zmian** (strona jest na 2.–3. miejscu na „lektor cena”).

1. Górna część (`:270–276`) – dwie kolumny jak na stronach usług: `<section class="page-hero"><div class="wrap split" style="align-items:center"><div>…okruszki, H1, wstęp, przyciski, linia z telefonem, linia dowodu…</div>${player(site.albums.portfolio, 'Posłuchaj dema', 'reklamy, narracje, zwiastuny', 'probki')}</div></section>`.
2. Wstęp (`:273`), zamiast obecnego:
   > Nie mam cennika w tabelce: ten sam 30-sekundowy tekst może być reklamą w lokalnym radiu przez miesiąc albo spotem w ogólnopolskiej telewizji przez rok. Dlatego podaję jedną, konkretną kwotę netto za Twoje nagranie. Wystarczą trzy informacje: co nagrywamy, gdzie i jak długo będzie emitowane. Tekstu nie musisz wysyłać.
3. Linia dowodu (`:275`), zamiast obecnej:
   > Lektor radiowy i telewizyjny od ponad 15 lat. Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas. Ceny netto + 23% VAT, faktura VAT.
4. Lista „Co napisać…” (`:294`): `Rodzaj nagrania: reklama, infolinia, e-learning, film, zwiastun, audiobook`.
5. Pytania (`:263–268`):
   - „Ile czeka się na wycenę?” – nowa odpowiedź (bez obietnicy czasu, bo nie ma jej w faktach): `Gdy od razu podasz rodzaj nagrania, długość tekstu oraz miejsce i czas emisji, mogę podać kwotę bez dopytywania. W dni robocze pracuję w godzinach 10:00–21:00. Pilna sprawa? Zadzwoń: <a href="tel:+48788448417" data-loc="pricing_faq">788 448 417</a>.`
   - Nowe pytanie na końcu: **„Czy masz stawkę za minutę albo za stronę?”** – `Przy dłuższych tekstach – szkoleniach, filmach, audiobookach – liczę według stron (strona A4 to 1800 znaków ze spacjami). Przy reklamach liczy się długość spotu w sekundach, a najbardziej to, gdzie i jak długo będzie emitowany. Dlatego nie podaję jednej stawki za minutę – podaję kwotę za konkretne nagranie. Zobacz też: <a href="/lektor-audiobook/">lektor do audiobooka</a>.`
6. Opis strony (`description`, `:320`), 146 znaków:
   `Ile kosztuje lektor? Nie mam sztywnego cennika – podaję konkretną kwotę netto po 3 informacjach: co nagrywamy, gdzie i jak długo będzie emitowane.`

**Rozstrzygnięcie:** w pustej prawej kolumnie UX chciał odtwarzacza, marketing bloku „Podaj trzy rzeczy” z odtwarzaczem niżej. Wstawiam odtwarzacz (głos jest głównym dowodem, a to jedyna strona docelowa bez niego), a „trzy informacje” mieszczę w jednym zdaniu wstępu, żeby na telefonie nie odsuwać przycisków.

**Kryterium odbioru:**
- 1366×768: obok nagłówka karta „Posłuchaj dema” (dziś pusta połowa ekranu); w pierwszym ekranie widać słowo „cennika”, przyciski i marki.
- 390×844 i 360×640: przyciski „Wyceń nagranie” i „Posłuchaj próbek” pod wstępem; „Posłuchaj próbek” przewija do odtwarzacza.
- `<title>` i `<h1>` identyczne jak przed zmianą. Nowe pytanie jest widoczne na stronie i w danych strukturalnych FAQ; `node check.mjs` bez błędów i bez ostrzeżenia o długości opisu.
- Na stronie nie ma żadnej kwoty ani czasu odpowiedzi.

**Nakład:** 30 min. **Ryzyko SEO:** zmienia się wstęp na najlepiej widocznej stronie. Tytuł, H1, adres i śródtytuły zostają, więc ryzyko oceniam jako małe, ale przez dwa tygodnie trzeba obserwować w Search Console pozycje „lektor cena” i „lektor cennik”; wycofanie zmiany to przywrócenie jednego akapitu. Google Ads: strona zaczyna mówić to samo, co proponowane nagłówki reklam (sekcja 4).

---

### Z8 — Argumenty przy formularzu: marki i „Co dostaniesz w odpowiedzi” · P1

**Skąd:** UX 7, marketing 7, marketing 8.

**Co dokładnie zmienić** – `layout.mjs`, blok `div.quote-contact` z Z3. Szary akapit o terminach i VAT zastąpić:

```html
<p class="quote-proof">Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu” oraz w reklamach Klarny, BIC i BNP Paribas.</p>
<h3>Co dostaniesz w odpowiedzi</h3>
<ul class="ticks">
  <li>konkretną kwotę netto za Twoje nagranie (doliczam 23% VAT, wystawiam fakturę VAT),</li>
  <li>termin – popularne nagrania oddaję zwykle tego samego lub następnego dnia, pilne nawet w ok. 4 godziny w dni robocze,</li>
  <li>jasną licencję: na jakie pola eksploatacji i na jak długo,</li>
  <li>zasady poprawek ustalone, zanim zaczniemy nagranie.</li>
</ul>
```

`style.css`: `.quote-proof { color: #e6eaf1; margin-top: 1.5rem; }`, `.quote h3 { color: #fff; margin-top: 1.5rem; }`, `.quote .ticks li { border-color: rgba(255,255,255,.15); }`.

Wszystkie zdania pochodzą z faktów albo z obecnej treści strony (strona główna, `/cennik/`, tabela o AI). Strona `/en/` bez zmian.

**Rozstrzygnięcie:** UX proponował trzy punkty o terminach i VAT, marketing listę „Co dostaniesz” i pełny pasek kilkudziesięciu marek nad formularzem. Biorę listę marketingu (odpowiada na obawy o licencję i poprawki) i jedno zdanie z markami zamiast paska, bo pasek odsuwałby formularz, a UX słusznie chce krótszej drogi do niego.

**Kryterium odbioru:** na `/`, `/cennik/`, stronie usługi i `/kontakt/` blok jest w lewej kolumnie na 1366×768 i pod formularzem na 390×844 oraz 360×640; tekst jest czytelny na ciemnym tle; w sekcji nie ma już szarego akapitu o terminach.

**Nakład:** 10 min. **Ryzyko:** małe. SEO: zdanie z markami pojawi się na wszystkich stronach z formularzem – to krótki, powtarzalny fragment jak stopka, bez wpływu na pozycje.

---

### Z9 — Menu: „Kontakt”, brak łamania, przewijanie na telefonie · P1

**Skąd:** QA 3, QA 6, UX 12, marketing 1.

**Co dokładnie zmienić:**
1. `layout.mjs:154` – po „O mnie” dodać `<a href="/kontakt/"${cur('/kontakt/')}>Kontakt</a>`.
2. `layout.mjs:149` – w `div.nav-drop`, przed `<ul>`, dodać `<span class="nav-label" aria-hidden="true">Usługi</span>` (podpis nad listą usług w menu na telefonie).
3. `style.css`:

```css
.nav a, .nav-drop > button { white-space: nowrap; }
.nav-label { display: none; }
@media (max-width: 1150px) { .brand small { display: none; } }   /* zamiast reguły dla 520 px w wierszu 64 */
/* w bloku @media (max-width: 960px), wiersze 79–86: */
  .nav { max-height: calc(100vh - 4.25rem); max-height: calc(100dvh - 4.25rem); overflow-y: auto; overscroll-behavior: contain; padding-bottom: 5.5rem; }
  .nav-label { display: block; padding: .5rem .7rem 0; font-size: .8rem; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
```

4. `main.js:66–72` – klawisz Escape w menu na telefonie ma oddać fokus przyciskowi „Menu”:

```js
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var open = document.querySelector('.nav-drop.open');
  if (!open && nav && nav.classList.contains('open')) { closeMenu(true); return; }
  document.body.click();
  if (open) open.querySelector('button').focus();
});
```

**Rozstrzygnięcie:** UX chciał skrócić „Cena i wycena” do „Cena” i wcześniej włączać menu rozwijane. Nazwa zostaje, bo to tekst odnośnika do strony z najlepszymi pozycjami w Google, a miejsce na „Kontakt” odzyskujemy, chowając podpis obok logo poniżej 1150 px – przycisk „Wyceń nagranie” zostaje wtedy widoczny na małych laptopach.

**Kryterium odbioru:**
- Szerokości 961, 1024, 1150 i 1366 px: menu w jednej linii, żadna pozycja się nie łamie, jest „Kontakt”, przycisk „Wyceń nagranie” widoczny.
- 360×640, 375×667 i poziomo 844×390: po dotknięciu „Menu” da się przewinąć listę i dotknąć każdej pozycji, także „Wyceń nagranie” na końcu (dziś zasłonięta); nad listą usług jest podpis „Usługi”.
- Szerokość do 960 px, klawiatura: „Menu” → Tab → Escape zamyka menu, a fokus jest na przycisku „Menu”.
- Komputer: rozwijane „Usługi” działa jak dziś (Enter, spacja, Escape, kliknięcie obok).

**Nakład:** 20 min. **Ryzyko:** przy 961–1000 px zapas szerokości jest mały (ok. 30 px) – sprawdzić na zrzucie; gdyby się nie mieściło, zmniejszyć odstępy pozycji (`padding: .5rem .5rem`) w tym zakresie. SEO: nowy odnośnik do `/kontakt/` z każdej strony, bez ryzyka.

---

### Z10 — E-mail z formularza: temat z rodzajem nagrania i strona źródłowa · P1

**Skąd:** QA 11, marketing 11.

**Co dokładnie zmienić** – `main.js`, w obsłudze `submit` z Z2, tuż przed `fetch`:

```js
var who = data.get('imie') || data.get('email') || '';
data.set('subject', T.formSubject + type + (who ? ' – ' + who : ''));
data.append('strona', (location.pathname + location.search).slice(0, 300));
```

Nowy tekst w `T`: `formSubject: 'Zapytanie: '` (EN: `'Enquiry: '`). Ukryte pole `subject` w HTML zostaje (dla wysyłki bez JavaScriptu).

**Kryterium odbioru:** w przechwyconym żądaniu z `/lektor-infolinia/?gclid=test` pole `subject` to „Zapytanie: Zapowiedzi na infolinię (IVR) – Jan” (bez imienia: z adresem e-mail), a pole `strona` to `/lektor-infolinia/?gclid=test`.

**Nakład:** 10 min. **Ryzyko:** małe. Właściciel od razu widzi, z której podstrony przyszło zapytanie i czy z reklamy (parametr `gclid`), a skrzynka nie łączy zapytań w jeden wątek. Bez wpływu na SEO i konwersje.

---

### Z11 — `/bank-glosow/`: wstęp, przycisk i formularz mówią o doborze głosu · P1

**Skąd:** UX 10, marketing 5.

**Co dokładnie zmienić:**
1. `content.mjs:181`, pole `lead`:
   > Potrzebujesz innego głosu niż mój albo nagrania w innym języku? Opisz projekt, a dobiorę lektora z banku głosów, z którym współpracuję – polskiego lub zagranicznego, od angielskiego po fiński. Jeden kontakt zamiast szukania każdego lektora osobno.
2. `content.mjs`, usługa `bank` – nowe pola:
   - `cta: 'Opisz, jakiego głosu szukasz'`
   - `quoteHeading: 'Napisz, jakiego głosu szukasz – dobiorę lektora i odpiszę z wyceną'`
   - `msgPlaceholder: 'np. inny głos do spotu 30 s albo film firmowy w innym języku, ok. 2 minut tekstu'`
3. `build.mjs:166` – napis przycisku `${esc(s.cta || 'Wyceń nagranie')}`. `build.mjs:221` – `quoteSection(s.formType, s.quoteHeading, { placeholder: s.msgPlaceholder, topic: s.mailTopic })` (dla pozostałych usług `quoteHeading` jest puste, więc działa nagłówek domyślny).
4. Tytuł strony, H1, odtwarzacz „Mój głos – próbki” i pytania bez zmian.

**Poprawka względem raportu:** UX proponował podpowiedź „np. kobiecy głos po angielsku…”. W faktach nie ma nic o głosach kobiecych w banku (zasada 3), więc przykład mówi tylko o „innym głosie” i „innym języku” – to jest w faktach.

**Rozstrzygnięcie:** marketing chciał przycisku „Wyślij brief” (jak nagłówek reklamy), UX „Opisz, jakiego głosu szukasz”. Wybieram wersję UX, bo jest zrozumiała także dla małej firmy (zasada prostego języka), a słowo „brief” zostaje w opisie strony i w linii pod przyciskami.

**Kryterium odbioru:** na `/bank-glosow/` (1366×768, 390×844): wstęp zaczyna się od pytania, a nie od zdania, do czego głos nie pasuje; przycisk w górnej części ma nowy napis i przewija do formularza; sekcja formularza ma nowy nagłówek i podpowiedź; lista „Rodzaj nagrania” pokazuje „Inny lektor lub język” (z Z4). Pozostałe strony usług mają nadal „Wyceń nagranie” i domyślny nagłówek.

**Nakład:** 20 min. **Ryzyko SEO:** zmiana wstępu na stronie z pozycją ok. 4,5 na „bank głosu”; tytuł i H1 zostają, fraza „bank głosów” jest we wstępie – ryzyko małe, obserwować razem z `/cennik/`.

---

### Z12 — Próbki audio: wyjście, gdy odtwarzacz Bandcamp się nie wczyta · P1

**Skąd:** QA 12, pomiary na żywo (0b).

**Co dokładnie zmienić** – `main.js:202–212`. Po wstawieniu ramki dodać pod nią akapit z dwoma odnośnikami:

```js
var src = 'https://bandcamp.com/EmbeddedPlayer/album=' + b.getAttribute('data-album') + '/size=large/bgcol=ffffff/linkcol=b02a13/artwork=none/tracklist=true/transparent=true/';
// …utworzenie ramki f jak dziś, f.src = src…
var help = document.createElement('p'); help.className = 'audio-help';
var a1 = document.createElement('a'); a1.href = src; a1.target = '_blank'; a1.rel = 'noopener'; a1.textContent = T.openSamples;
var a2 = document.createElement('a'); a2.href = T.videosHref; a2.textContent = T.seeVideos;
help.append(T.noPlayer + ' ', a1, ' ' + T.or + ' ', a2, '.');
var wrap = b.closest('.audio-wrap') || b;
wrap.replaceWith(f); f.after(help); f.focus();
```

Teksty w `T`:

| Klucz | PL | EN |
|---|---|---|
| `noPlayer` | `Nie widzisz odtwarzacza?` | `Can’t see the player?` |
| `openSamples` | `Otwórz próbki w nowej karcie` | `Open the samples in a new tab` |
| `or` | `albo` | `or` |
| `seeVideos` | `zobacz reklamy wideo` | `watch the videos` |
| `videosHref` | `/portfolio/#reklamy` | `/en/#videos` |

`style.css`: `.audio-help { font-size: .88rem; color: var(--muted); margin: .5rem .25rem; }`.

**Kryterium odbioru:** przy zablokowanym `bandcamp.com` (tak jest w środowisku testowym) po kliknięciu „Odtwórz próbki” pod ramką widać oba odnośniki; drugi prowadzi do filmów odtwarzanych z własnego serwera. Zdarzenie `sample_play` nadal trafia do `dataLayer`. Przed kliknięciem nic nie ładuje się z Bandcamp.

**Nakład:** 10 min. **Ryzyko:** małe. To tylko zabezpieczenie; odtwarzanie jednym kliknięciem wymaga własnych plików audio (sekcja 3, punkt 4).

---

### Z13 — Przycisk wyceny pod siatką filmów · P1

**Skąd:** UX 8.

**Co dokładnie zmienić:**
1. `build.mjs` – stała:
   `const ctaBand = '<div class="cta-band"><p><strong>Pasuje Ci ten głos?</strong> Napisz, co nagrywamy – odpiszę z wyceną i terminem.</p><a class="btn btn-primary" href="#wycena">Wyceń nagranie</a></div>';`
2. Wstawić `${ctaBand}`: na stronie głównej po siatce filmów (`:95`, przed odnośnikiem „Zobacz portfolio”), na stronach usług po siatce (`:176`), w portfolio po pierwszej kategorii (`:243`, tylko gdy `i === 0`).
3. `style.css`: `.cta-band { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 2rem; padding: 1.25rem 1.5rem; background: var(--ink); color: #eef1f6; border-radius: var(--r-l); }` oraz `.cta-band p { margin: 0; font-size: 1.1rem; }`.

**Kryterium odbioru:** na `/`, `/lektor-reklamy/` i `/portfolio/` pod filmami jest ciemny pasek z przyciskiem, który przewija do formularza; na 390×844 i 360×640 tekst i przycisk układają się jeden pod drugim i nic nie wystaje. Strony usług bez filmów (infolinia, audiobooki, bank głosów) paska nie mają.

**Nakład:** 10 min. **Ryzyko:** brak. Bez wpływu na SEO i pomiar.

---

### Z14 — Słowa z reklam na stronie: „produkcja spotu”, „dla firm i agencji” · P1

**Skąd:** marketing 9, marketing – tabela A (wiersz „Ogólna”).

**Co dokładnie zmienić:**
1. `content.mjs:16`, koniec pola `lead`: „…– od samego głosu po gotową reklamę z muzyką i miksem pod emisję.” → **„…– sam głos albo cała produkcja spotu: tekst, muzyka i miks pod emisję.”**
2. `content.mjs:20`, `extraTitle`: „Gotowa reklama, nie tylko głos” → **„Produkcja spotu radiowego: od tekstu do pliku pod emisję”** (akapit pod spodem bez zmian).
3. `content.mjs`, `serviceExtra.reklamy.faqMore` – nowe pytanie: **„Czy zrobisz cały spot radiowy, a nie tylko nagranie głosu?”** – `Tak. Pomogę napisać tekst, dobiorę muzykę i efekty z licencjonowanej biblioteki, zmiksuję i zmasteruję spot. Dostajesz plik gotowy do wysłania do rozgłośni.`
4. `build.mjs:83`, wstęp strony głównej: „Nagrywam reklamy, zapowiedzi na infolinię…” → **„Nagrywam dla firm i agencji: reklamy, zapowiedzi na infolinię, e-learning, narracje i zwiastuny – po polsku i angielsku.”** Reszta akapitu bez zmian.

**Kryterium odbioru:** na `/lektor-reklamy/` słowo „produkcja” jest we wstępie i w śródtytule, nowe pytanie widać w sekcji pytań i w danych strukturalnych FAQ; na `/` we wstępie są słowa „dla firm i agencji”; `node check.mjs` bez błędów.

**Nakład:** 10 min. **Ryzyko SEO:** małe i raczej na plus – strona zyskuje słowa hasła „produkcja spotów radiowych” (jedyne potwierdzone zapytanie z reklamy); tytuły i H1 bez zmian.

---

### Z15 — Testy w `check.mjs`, które złapią taki błąd przed publikacją · P2

**Skąd:** frontend 6.

**Co dokładnie zmienić** – przenieść do `check.mjs` cztery testy z `/home/claude/review/tmp-dev/check-extra.mjs` (formularz, pliki lokalne, kotwice i przekierowania, budżet wagi), z trzema poprawkami wynikającymi z dzisiejszych zmian:
1. Test wybranej opcji (wiersz 25 pliku źródłowego) rozpoznaje stronę usługi po `class="page-hero"><div class="wrap split"` i szuka `<option selected>`. Po Z7 ten układ ma też `/cennik/`, a po Z4 opcje mają atrybut `value`. Nowy warunek: jeśli formularz ma niepuste `data-type="X"`, to musi zawierać `<option value="X" selected>`.
2. Z listy „selektory, od których zależy main.js” (wiersz 53) usunąć pozycję `'.hp input'`.
3. Dodać test: żaden plik w `public/` nie zawiera `firma_www` ani ukrytego pola tekstowego w formularzu (istniejący test z wiersza 23 zostaje).

**Kryterium odbioru:** `node build.mjs && node check.mjs` kończy się „OK – brak błędów”. Próba kontrolna: po chwilowym przywróceniu wiersza `layout.mjs:107` albo usunięciu jednej opcji z listy „Rodzaj nagrania” `check.mjs` kończy się błędem (kod wyjścia 1).

**Nakład:** 20 min. **Ryzyko:** zbyt surowy test zatrzyma publikację na Cloudflare Pages – dlatego progi wagi mają dawać ostrzeżenie, a nie błąd. Bez wpływu na stronę.

## 3. Zadania wymagające decyzji lub materiałów właściciela

1. **Próbne zapytania po wdrożeniu.**
   Pytanie: *Czy po wdrożeniu wyślesz jedno próbne zapytanie z laptopa i jedno z telefonu – wybierając podpowiedź przeglądarki w polu „E-mail” – i potwierdzisz, że oba e-maile doszły?*
   Po co: prawdziwej dostawy przez Web3Forms i zapisania konwersji w Google Ads nie dało się sprawdzić w testach.
   Co zrobimy: następnego dnia sprawdzimy, czy Google Ads pokazał konwersję „wysłanie formularza”; jeśli e-mail nie dojdzie, szukamy przyczyny w Web3Forms przed kolejnym dniem reklam.

2. **Kontener Google Tag Manager `GTM-KVX23RWC`.**
   Pytanie: *Czy konto Google Ads AW-10901068636 jest Twoje (np. dawne) i czy ktoś jeszcze z niego korzysta – a jeśli nie albo nie wiesz, czy zgadzasz się wyłączyć ten kontener?*
   Po co: według odczytu programisty kontener wysyła kliknięcia telefonu i e-maila na to drugie konto, nie jest potrzebny do pomiaru, a każdy, kto ma do niego dostęp, może dodać kod na stronę. Odczyt był robiony narzędziem streszczającym na części pliku, więc warto go potwierdzić w koncie.
   Co zrobimy: `gtm: ''` w `src/config.mjs:13`, poprawka tekstów o cookies (baner, polityka prywatności PL i EN – wzmianki o Tag Managerze i Google Analytics, którego na stronie nie ma) i `README.md`. Ok. 20 min. Konwersje na koncie właściciela idą bezpośrednim tagiem i nie ucierpią.

3. **Czas odpowiedzi na zapytanie.**
   Pytanie: *Jak szybko zwykle odpisujesz na zapytanie w dzień roboczy (np. „tego samego dnia”, „w ciągu 2 godzin”)?*
   Po co: to najmocniejsza zachęta do wysłania zapytania, a w faktach tej informacji nie ma, więc dziś nie wolno nam nic obiecać. Konkurent z aukcji reklam obiecuje wycenę w 30 minut.
   Co zrobimy: dopiszemy Twoje zdanie pod przyciskiem formularza, w górnej części stron, w komunikacie po wysłaniu i w odpowiedzi „Ile czeka się na wycenę?” na `/cennik/`.

4. **Pliki demo do odtwarzania wprost ze strony.**
   Pytanie: *Czy prześlesz 1–3 krótkie pliki MP3 z demo (30–60 s każdy), które wolno umieścić bezpośrednio na stronie?*
   Po co: dziś głos wymaga dwóch kliknięć (na telefonie trzech) i zależy od serwisu Bandcamp, który bywa blokowany w sieciach firmowych; w jego ramce są też odnośniki „buy” i „share” wyprowadzające ze strony.
   Co zrobimy: przycisk „▶ Posłuchaj głosu” odtwarzany jednym dotknięciem tuż pod nagłówkiem; lista Bandcamp zostaje niżej jako „Więcej próbek”.

5. **Opinie klientów** (znana otwarta sprawa – podnosimy priorytet).
   Pytanie: *Czy podasz 1–2 krótkie opinie klientów z nazwą firmy i zgodą na publikację?*
   Po co: to najmocniejszy brakujący dowód przy kliknięciach po 7–10 zł.
   Co zrobimy: umieścimy je tuż nad formularzem na stronach docelowych.

6. **Bank głosów – jak naprawdę wygląda propozycja.**
   Pytanie: *Czy do propozycji głosów zawsze dołączasz próbki i czy wolno napisać, że to nie jest katalog do samodzielnego przeszukiwania?*
   Po co: odpowiedź „Razem z propozycją głosów przesyłam próbki” (`content.mjs:192`) jest niepotwierdzona, a reklamy obiecują „bazę głosów do wyboru”.
   Co zrobimy: potwierdzimy albo poprawimy to zdanie i dodamy krótki blok „Jak to działa” pod górną częścią `/bank-glosow/`.

7. **Ceny „od”.**
   Pytanie: *Czy chcesz podać na `/cennik/` 2–3 kwoty „od … zł netto” dla najprostszych zleceń (np. pojedyncza zapowiedź, spot do lokalnego radia)? Kwoty podajesz sam.*
   Po co: na hasłach o cenie to największa dźwignia – przyciąga kliknięcia i odsiewa osoby z budżetem poniżej progu.
   Co zrobimy: dodamy kwoty na `/cennik/` i ewentualnie w reklamach grupy „Cena i cennik”.

8. **Pytania działów zakupów.**
   Pytanie: *Ile poprawek jest zwykle w cenie, jaki dajesz termin płatności i czy na życzenie podpisujesz umowę lub klauzulę poufności?*
   Po co: to typowe pytania agencji i firm przed zamówieniem.
   Co zrobimy: korzystne odpowiedzi dopiszemy do listy „Co dostaniesz w odpowiedzi” przy formularzu (Z8).

## 4. Promocje i kampanie – rekomendacje do decyzji właściciela

To propozycje, nie zadania. Niczego stąd nie umieszczamy na stronie ani w reklamach bez decyzji właściciela.

**Promocje.** Zespół nie rekomenduje zniżek cenowych ani komponentu „Promocja” w Google Ads – także na święta. Cena jest indywidualna, więc rabat od nieznanej kwoty nikogo nie przekona, a obniży przychód z każdego zlecenia i przyciągnie kliknięcia nastawione na cenę. Zamiast tego, do rozważenia w tej kolejności:
- czterotygodniowy test „próbki na Twoim tekście” (tylko reklamy i narracje, fragment tekstu, bez prawa do emisji) – na zasadach, które ustali właściciel;
- zestawy opisane jako zakres pracy (kilka długości spotu, komplet zapowiedzi), bez słowa „rabat”;
- stała współpraca z agencjami ustalana indywidualnie, poza reklamami.

**Kampanie Google Ads** (bez zmiany słów kluczowych i dopasowań):
1. Grupa „Cena i cennik”: dodać nagłówki „Wycena bez wysyłania tekstu” i „Napisz – podam kwotę netto” oraz opis „Bez sztywnego cennika: napisz, co i gdzie emitujesz, a podam konkretną kwotę netto.” – razem z Z7.
2. Pomiar: ustawić kliknięcie lub skopiowanie e-maila jako konwersję główną albo prowadzić ręczny rejestr zapytań (podstrona z tematu e-maila, czy doszło do zlecenia, wartość).
3. Dodać wykluczenie „storytel”; grupy „Audiobooki” jeszcze nie włączać.
4. Wyłączyć emisję 24–25.12, 1.01 i 6.01.
5. Grupa „Bank głosów”: jeden nagłówek zamienić na „Dobór lektora do briefu”; jeśli po ok. 15 kliknięciach nie będzie zapytania, rozważyć wstrzymanie. W grupie „Lektor do reklamy” sprawdzić, czy jest nagłówek „Produkcja spotów radiowych”.

## 5. Odłożone lub odrzucone

**Odłożone – dobre, ale nie mieszczą się w jednym dniu albo trzeba najpierw zmierzyć skutek dzisiejszych zmian:**
- Przestawienie sekcji na stronach usług i połączenie dwóch list kroków (UX 9) – średni nakład, zmiana na siedmiu stronach naraz; wrócić po dwóch tygodniach danych i uzgodnić z osobą od SEO.
- Pokazywanie na telefonie tylko 4 filmów (UX 8) – skraca stronę, ale chowa m.in. reklamy BIC i BNP Paribas; dolny pasek i Z13 dają przycisk bez tego.
- Pozostałe opisy stron w Google (marketing 13: `/`, reklamy, infolinia, e-learning) – pozycje 11–16, mały efekt.
- Nowa sekcja „Jak to wygląda w praktyce” na `/cennik/` (marketing 2) – powtarza „Cztery rzeczy, które decydują o cenie”.
- Przycisk „Kopiuj adres” (UX 6) – wymaga ręcznego wywołania konwersji; następna runda.
- Blok „Jak to działa” na `/bank-glosow/` (marketing 5) – po odpowiedzi właściciela (sekcja 3, punkt 6).
- Skrócenie formularza angielskiego – 1 kliknięcie w dwa tygodnie.
- Szybkość i porządki: mniejsza czcionka (frontend 5), miniatury WebP (10), portret na `/o-mnie/` (9), miejsca kruche (11), porządki w kodzie (12), strona `/dziekuje/` (7).
- Drobiazgi: dwa filmy grające naraz (QA 5), tabela o AI na telefonie (QA 7), pasek języka w jednej linii (UX 13), pogrubienia marek pod przyciskami (UX 7), baner cookies wcześniej w kolejności Tab (QA 10), odnośnik „zobacz zwiastun” (marketing 8), kolejność utworów na Bandcamp – zwiastun „Spider-Man” na początek (marketing 8, robi właściciel).

**Odrzucone:**
- Pułapka antyspamowa pod inną nazwą (UX 1, wariant) – każde pole tekstowe może zostać wypełnione automatycznie; wystarcza `botcheck`.
- Zmiana tytułu `/cennik/` na „…cena i cennik…” (marketing 13) – za duże ryzyko dla strony z pozycji 2–3; słowo „cennik” dochodzi we wstępie i w opisie.
- „Cena i wycena” → „Cena” w menu (UX 12) – ten sam powód (tekst odnośnika do `/cennik/`).
- Skrócenie tabeli „Lektor AI czy człowiek” na stronach usług do jednego akapitu (UX 9) – marketing wskazuje, że tabela działa jak filtr i odpowiada nagłówkowi reklam „Prawdziwy lektor, nie AI”; to także treść dla Google.
- Adres e-mail i telefon w przyklejonym nagłówku (marketing 1) – nagłówek już dziś łamie się przy 1024 px; zastępują to Z6 i „Kontakt” w menu.
- Pełny pasek marek nad formularzem na wszystkich stronach (marketing 8) – odsuwa formularz; zastępuje go jedno zdanie (Z8).
- Przemianowanie wszystkich przycisków na „Poproś o wycenę” (marketing 3) – patrz rozstrzygnięcie w Z4.
- Sekcja „Próbki audio” na górze `/portfolio/` (UX 5) – trzy odtwarzacze Bandcamp odsunęłyby filmy, które grają po jednym kliknięciu.
- Zdarzenia `form_submit_attempt` i `form_error` (QA 15) – nie mają odbiorcy: na stronie nie ma Google Analytics, a kontener GTM należy do nieustalonego konta. Ochronę dają Z2 i Z15.
- Ostrzejsza walidacja e-maila (QA 13) – mały zysk, a każda dodatkowa blokada w formularzu to ryzyko, którego właśnie się pozbywamy.
- Nagłówek Content-Security-Policy z `form-action` (frontend 8) – mały zysk, a może zablokować wysyłkę bez JavaScriptu, jeśli Web3Forms przekierowuje na inny adres; wrócić po decyzji o GTM.
- Krótszy tekst zgody cookies bez słowa o personalizacji (UX 4) – wymagałby akceptacji właściciela; wystarcza wersja z Z5.
- Jakiekolwiek zniżki, promocje, ceny i obietnice czasu odpowiedzi na stronie – sprzeczne z zasadami do czasu decyzji właściciela.

## 6. Czego nie ruszać

- **Pomiar konwersji.** `window.adsConv` i etykiety w `src/config.mjs:17–22`; funkcja `conv()` (`main.js:112`); `generate_lead` tylko po potwierdzonej wysyłce i tylko raz (blokada `data-busy`); liczenie kliknięć po `href` zaczynającym się od `tel:` i `mailto:` oraz atrybut `data-loc` na każdym takim odnośniku; liczenie skopiowania adresu i numeru (`main.js:124–132`).
- **Zgody cookies.** Skrypt w `<head>` (`layout.mjs:247`) ustawia domyślną odmowę przed `gtag.js` – nie zmieniać kolejności i nie przenosić `gtag.js`. Klucz `localStorage.consent`, atrybuty `data-consent` i `data-consent-open`, równorzędne przyciski banera.
- **Kontener GTM** – nie usuwać i nie zmieniać bez decyzji właściciela (sekcja 3, punkt 2).
- **SEO.** Tytuły i nagłówki H1 (zwłaszcza `/cennik/` i `/bank-glosow/`), adresy stron, `canonical`, para `hreflang` `/` ↔ `/en/`, dane strukturalne (FAQ generowane z tych samych tablic co widoczne pytania, okruszki, usługi), `sitemap.xml`, `robots.txt`, `src/_redirects`, `src/_headers` (w tym `noindex` dla `pages.dev`).
- **Formularz.** Nazwy pól `imie`, `email`, `telefon`, `rodzaj`, `wiadomosc`; `access_key`, `from_name` i checkbox `botcheck`; atrybuty `action` i `method` (wysyłka bez JavaScriptu); `type="email"`, `type="tel"`, `autocomplete`; czcionka pól 16 px; tekst zostaje w polach po błędzie; informacja RODO bez pola do zaznaczania.
- **Szybkość.** Filmy, ramki YouTube/Vimeo i odtwarzacz Bandcamp ładowane dopiero po kliknięciu; miniatury z `loading="lazy"` i wymiarami; własna czcionka z `font-display: swap` i `preload`; brak skoków układu (CLS 0); fala w górnej części strony głównej.
- **Treść, która działa.** Nagłówki H1 stron usług powtarzające hasła reklam; linia dowodu pod przyciskami; układ `/kontakt/` (e-mail jako główny przycisk); sekcja „Co przesłać do wyceny reklamy”; odnośnik do wzorów zapowiedzi na `/lektor-infolinia/`; tabela „Lektor AI czy człowiek”; spójne obietnice terminu („zwykle tego samego lub następnego dnia”, „pilne nawet w ok. 4 godziny w dni robocze”).
- **Nawigacja i dostępność.** Rozwijane „Usługi” z obsługą klawiatury na komputerze, odnośnik „Przejdź do treści”, widoczny obrys fokusu, okruszki, `aria-current`, jedno H1 na stronie, `alt` i wymiary obrazów.
- **Strona `/en/`.** Cały interfejs po angielsku i podpowiedź językowa działają – dziś zmieniamy tam tylko to, co opisano w Z1, Z2, Z3, Z5, Z6 i Z12.
- **Kampania.** Dopasowania ścisłe i do wyrażenia, lista wykluczeń, brak komponentów automatycznych – żadna zmiana z tej listy nie poszerza kierowania.
