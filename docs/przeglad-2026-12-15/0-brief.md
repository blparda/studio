# Brief dla zespołu – przegląd strony blparda.com (15.12.2026)

## Cel
Właściciel chce przeglądu strony: czy wszystko działa poprawnie oraz co uprościć i usprawnić, żeby **więcej odwiedzających wysyłało zapytanie o wycenę** i żeby łatwiej było się po stronie poruszać. Ruch płatny (Google Ads) kosztuje ok. 7–10 zł za kliknięcie, więc każde niewykorzystane wejście jest drogie.

## Firma
- Błażej Łukasz Parda – lektor (niski, ciepły męski głos), ponad 15 lat w radiu i TV. Strona: https://www.blparda.com
- **Główna usługa: lektor do reklamy** (radio, TV, internet). Dalej: zapowiedzi na infolinię (IVR), e-learning, narracja do filmów, zwiastuny i dubbing, audiobooki (temat poboczny), bank głosów (dobór innych lektorów).
- „Sprzedaż” = zapytanie o wycenę: formularz na stronie, e-mail studio@blparda.com lub telefon +48 788 448 417. Nie ma sklepu ani cennika – wycena indywidualna.
- **Jedyne źródło faktów: `/home/claude/studio/docs/fakty-o-firmie.md`.** Przeczytaj je.

## Twarde zasady właściciela (nie do złamania w żadnej propozycji)
1. Nie wymyślać faktów: cen, opinii klientów, nagród, liczb, gwarancji, zniżek. Tylko to, co jest w `fakty-o-firmie.md`.
2. **Nie podawać liczby filmów, nagrań ani realizacji** (głos był w tysiącach reklam – liczba przykładów na stronie zaniża dorobek).
3. Nie dopisywać szczegółów banku głosów, których nie ma w faktach.
4. Precyzja ważniejsza niż zasięg („jak skalpel”): strona ma przyciągać firmy i agencje szukające prawdziwego lektora, a nie osoby szukające darmowych nagrań, lektora AI czy pracy.
5. Prosty, naturalny polski. Bez żargonu marketingowego.
6. **Zniżek i promocji obecnie nie ma** – ani na stronie, ani w reklamach (potwierdził właściciel 15.12). Wolno *zaproponować* mechanizm promocji jako opcję do decyzji właściciela, ale nie wolno niczego takiego umieszczać na stronie bez jego decyzji.

## Dane o ruchu i zapytaniach
- Google Ads 30.11–15.12: kampania PL 189 wyświetleń, 25 kliknięć, ok. 171 zł (CTR ok. 13%). Kampania EN (strona /en/): 14 wyświetleń, 1 kliknięcie. Emisja pn–pt 7:30–17:45, głównie firmy w godzinach pracy.
- Grupy reklam → strony docelowe: „Lektor do reklamy” → /lektor-reklamy/ · „Cena i cennik” → /cennik/ · „Bank głosów i dobór lektora” → /bank-glosow/ · „Infolinia i IVR” → /lektor-infolinia/ · „E-learning i szkolenia” → /lektor-e-learning/ · „Film firmowy i narracja” → /lektor-film-narracja/ · „Nagrania lektorskie – ogólna” → / · „Audiobooki” (wstrzymana) → /lektor-audiobook/ · EN → /en/.
- **Zapytania: 3 w dwa tygodnie, wszystkie e-mailem, żadne przez formularz.** (2.12 wycena po kliknięciu reklamy spotów radiowych; 15.12 „reklama do filmiku” – źródło nieznane; 15.12 audiobook – po kliknięciu reklamy „Cena i cennik”.) Google Ads nie zarejestrował ani jednego wysłania formularza. To ważna wskazówka: sprawdź, dlaczego ludzie omijają formularz.
- Google bez reklam (28 dni): ok. 1060 wyświetleń, 12 kliknięć, średnia pozycja ok. 11. Frazy: lektor cena (poz. ok. 2–3), lektor cennik (4), bank głosu (4,5), lektor do reklamy (16), lektor do filmu (12–14), frazy o zapowiedziach telefonicznych (5–11, rosną).
- Pomiar: Google Ads (gtag, Consent Mode v2 – konwersje: wysłanie formularza, kliknięcie/skopiowanie telefonu i e-maila) oraz od 15.12 Cloudflare Web Analytics (bez cookies).

## Znane otwarte sprawy (czekają na właściciela – nie zgłaszaj ich jako odkrycia, ale możesz podnieść priorytet)
Opinie klientów (brak na stronie), zdjęcia studia (jest tylko portret), linki do profili społecznościowych, zgoda na pełny spot Klarny, kontener Google Tag Manager `GTM-KVX23RWC` o nieustalonym właścicielu (wstawiony na stronie obok bezpośredniego tagu Ads), domena blparda.com bez „www” nadal przez Squarespace.

## Technika
- Generator statyczny (Node, bez frameworka): `/home/claude/studio`. Źródła: `build.mjs`, `src/config.mjs`, `src/content.mjs` (treści usług), `src/layout.mjs` (szablon, nagłówek, stopka, formularz, baner cookies), `src/assets/` (`style.css`, `main.js`, czcionki, obrazy), `src/blog/*.html`, `src/_headers`, `src/_redirects`, `check.mjs`.
- **Gotowa, aktualna wersja strony jest w `/home/claude/studio/public/`** (identyczna z produkcją). Hosting: Cloudflare Pages.
- Formularz wysyła POST do Web3Forms (`api.web3forms.com/submit`) → e-mail do właściciela.

## Zasady pracy (obowiązują każdego)
- **Tylko analiza. Niczego nie zmieniaj w `/home/claude/studio`, nie uruchamiaj `node build.mjs` (kilka osób pracuje równolegle), nie rób commitów ani pushy.**
- Stronę oglądaj lokalnie: `cd /home/claude/studio/public && python3 -m http.server <TWÓJ_PORT>` (port podany w Twoim zadaniu), potem `http://localhost:<PORT>/`. Na koniec zatrzymaj swój serwer (po PID).
- Przeglądarka: Playwright jest zainstalowany (`node -e "const {chromium}=require('playwright') ..."` działa z dowolnego katalogu, np. skrypty w `/home/claude/review/tmp-<rola>/`). Sprawdzaj widok komputera (1366×768) **i telefonu (390×844, isMobile, hasTouch)**. Zrzuty ekranu zapisuj w `/home/claude/review/shots/<rola>/` i oglądaj narzędziem Read.
- Sieć w tym środowisku blokuje hosty zewnętrzne (Google, Cloudflare, Bandcamp, YouTube, Vimeo, Web3Forms). Błędy ładowania z tych hostów to cecha środowiska, nie błąd strony – nie zgłaszaj ich. **Nigdy nie wysyłaj prawdziwego formularza**: w testach przechwytuj żądanie do `api.web3forms.com` (`page.route(...)` z własną odpowiedzią).
- Jeśli potrzebujesz podejrzeć stronę na żywo, możesz użyć WebFetch na `https://www.blparda.com/...` (tylko odczyt).
- Czas: ok. 15 minut. Lepiej 8 dobrze udokumentowanych ustaleń niż 30 powierzchownych.

## Format raportu
Zapisz raport po polsku w pliku podanym w zadaniu. Każde ustalenie:
- **Tytuł** (jedno zdanie) i **waga**: krytyczne (blokuje zapytania lub coś nie działa) / ważne / drobne.
- **Dowód**: adres podstrony + co widać (zrzut ekranu) albo plik i linia w źródłach.
- **Propozycja zmiany** – konkretna (co, gdzie, jaki tekst), zgodna z twardymi zasadami.
- **Spodziewany efekt** na liczbę zapytań lub łatwość poruszania się.
- **Nakład**: mały (do 30 min) / średni / duży. **Czy potrzeba decyzji lub materiałów od właściciela**: tak/nie.
Na górze raportu: 3–5 zdań podsumowania i lista „3 rzeczy, które zrobiłbym najpierw”. Najważniejsze ustalenia na początku, najwyżej 15. Napisz też, co sprawdziłeś i **działa dobrze** (krótko), żeby nikt tego nie psuł.
W ostatniej wiadomości zwróć krótkie streszczenie (do 200 słów) i ścieżkę do raportu.
