# SEO i Google Ads

> Aktualizacja 29.11.2026 po audycie (docs/audyt-tresci-i-ads.md): poprawione obietnice czasu („ok. 4 h”, dni robocze), nazwy zdarzeń (`generate_lead` liczone dopiero po wysłaniu formularza, `form_mailto_open`, `sample_play`, `video_play`) i część nagłówków RSA. Pozostałe uwagi do RSA – w audycie, sekcja 1. – plan dla nowej strony Błażeja Łukasza Pardy (lektor)

Data opracowania: 29.11.2026. Wszystkie fakty o firmie pochodzą z `docs/fakty-o-firmie.md`. W tekstach i reklamach nie ma cen, liczb klientów, nagród ani opinii spoza tego pliku.

> **Ważne zastrzeżenie o danych.** Nie miałem dostępu do narzędzi z wolumenami wyszukiwań (Planer słów kluczowych Google Ads, Senuto, Ahrefs). Wolumeny w tym dokumencie to **szacunki eksperckie (oznaczone „szac.”)**, a nie dane. Wyniki wyszukiwania sprawdzałem wyszukiwarką internetową, która nie jest wyszukiwarką Google, więc kolejność i skład wyników w Google mogą się różnić. Przed uruchomieniem kampanii sprawdź frazy w Planerze słów kluczowych (jest dostępny za darmo po założeniu konta Google Ads) i ręcznie przejrzyj wyniki Google w trybie incognito.

---

## 0. Najważniejsze wnioski (TL;DR)

1. **Słowo „lektor” jest wieloznaczne.** Szukają go nie tylko klienci, ale też: widzowie („film z lektorem”, „lektor pl”), uczniowie („lektor języka angielskiego”), użytkownicy narzędzi TTS („lektor tekstu online”, „lektor AI”). Dlatego **nie kupujemy w Ads samego słowa „lektor”**, nie używamy dopasowania przybliżonego na starcie i mamy rozbudowaną listę wykluczeń (sekcja 3.4).
2. **W wynikach wyszukiwania dominują platformy i narzędzia AI, a nie strony lektorów.** Na frazy usługowe wysoko są profile z Useme, Fiverr, Upwork i Bodalgo oraz strony generatorów głosu AI: ElevenLabs, noiz.ai, CloudTalk (darmowy generator powitań), Speechify. Strona Błażeja musi więc wprost odpowiadać na pytanie „po co mi lektor, skoro jest AI?” (sekcja 4).
3. **Największa luka u konkurencji to brak przejrzystości ceny i brak argumentacji „człowiek kontra AI”.** Polscy lektorzy zwykle nie publikują cen ani opinii. Agencje zagraniczne (np. Matinee) pokazują ceny „od” i obiecują wycenę w ciągu godziny.
4. **Atuty Błażeja, które warto mocno eksponować:** pilne nagranie nawet w ok. 4 godziny (konkurencja zwykle podaje 24–48 h), pliki IVR gotowe dla central (u-Law WAV 8 kHz), zwiastuny kinowe, zdalna reżyseria (Source-Connect, Cleanfeed, SessionLinkPRO) oraz pełna produkcja spotu radiowego.
5. **Technika:** jedna domena główna (rekomendacja: **www.blparda.com**) i przekierowania 301 strona-do-strony z blparda.pl. **Uwaga na Google Business Profile:** regulamin Google wyklucza firmy działające wyłącznie online. Profil ze strefą obsługi bez adresu jest ryzykowny (szczegóły w sekcji 5.2).

---

## 1. Badanie fraz i konkurencji

### 1.1. Jak Polacy szukają lektora – grupy fraz

| Grupa | Przykładowe frazy | Intencja | Popyt (szac.) | Uwagi |
|---|---|---|---|---|
| Ogólne usługowe | nagrania lektorskie, lektor do nagrań, profesjonalny lektor, studio lektorskie, męski głos lektor, lektor męski | zakup / porównanie | średni (setki/mies. łącznie) | rdzeń strony głównej |
| Reklama | lektor do reklamy, lektor reklama radiowa, głos do reklamy, nagranie spotu radiowego, produkcja reklamy radiowej, lektor reklama tv | zakup (agencje, firmy lokalne) | średni | najwyższa wartość zlecenia |
| Infolinia / IVR | nagrania na infolinię, lektor do infolinii, nagranie na centralę telefoniczną, powitanie na centralę, zapowiedzi IVR, zapowiedzi słowne, komunikaty IVR | zakup (MŚP, call center) | niski–średni | duża konkurencja ze strony generatorów AI i operatorów VoIP |
| E-learning | lektor e-learning, lektor do szkolenia, lektor do kursu online, lektor do prezentacji, narracja do szkolenia | zakup (L&D, firmy szkoleniowe) | niski | w wynikach dominują strony ElevenLabs i noiz.ai |
| Film / narracja | lektor do filmu, lektor do filmu firmowego, narracja do filmu, lektor do animacji, voice over do filmu | zakup / mieszana | średni, ale „zaśmiecony” | dużo zapytań od widzów („film z lektorem”) |
| Zwiastuny / dubbing | lektor zwiastunów, głos do trailera, dubbing reklam | zakup (niszowa) | bardzo niski | dużo zapytań od fanów („kto podkłada głos”) |
| Cena | lektor cena, ile kosztuje lektor, cennik lektora, cena nagrania lektorskiego, ile kosztuje nagranie na infolinię | zakup (porównanie) | niski–średni | brak cenników u konkurencji to szansa na treść |
| AI | lektor AI, głos AI do reklamy, generator głosu lektor, lektor AI za darmo | narzędzie / informacyjna | wysoki | **nie kupować w Ads** (poza opcjonalnym testem), za to pisać artykuły na blog |
| EN (zagranica) | polish voice over, polish voiceover artist, polish voice actor, polish male voice over, polish IVR voice | zakup (agencje zagraniczne) | niski–średni (globalnie) | konkurencja to Fiverr, Upwork, Bunny Studio, Matinee |

### 1.2. Kto pojawia się w wynikach i co to oznacza

- **Platformy dla freelancerów zajmują wyniki na frazy usługowe.** Na „lektor reklamy nagrania lektorskie” wyświetlały się prawie wyłącznie profile lektorów na Useme, np. [Useme – Kamil M. nagrania lektorskie](https://useme.com/pl/roles/contractor/kamil-m-nagrania-lektorskie,515491/), [Useme – Studio lektorskie](https://useme.com/pl/roles/contractor/studio-lektorskie,127627/), [Useme – Megaglos](https://useme.com/en/roles/contractor/megaglos,211646/), [Useme – Multilektor](https://useme.com/en/roles/contractor/multilektor-pl,142854/), a także [Fiverr](https://fiverr.com/bartopr/record-polish-male-voiceover-for-you). **Wniosek:** profil na Useme to tani i szybki sposób, by pojawić się w wynikach, zanim nowa strona zdobędzie pozycje (sekcja 5.3).
- **Generatory AI zajmują frazy z obszaru IVR i e-learningu.** Przykłady: [ElevenLabs – IVR voice over](https://elevenlabs.io/pl/voice-library/ivr-voice-over), [ElevenLabs – elearning voice over](https://elevenlabs.io/pl/voice-library/elearning-voice-over), [noiz.ai – generator głosów do e-learningu](https://noiz.ai/use-cases/pl/e-learning-voice-generator), [noiz.ai – głos AI do reklam radiowych](https://noiz.ai/use-cases/pl/ai-voice-radio-ads), [CloudTalk – darmowy generator powitań głosowych](https://www.cloudtalk.io/pl/generator-powitan-glosowych/), [Speechify – blog o cenach voice over](https://speechify.com/pl/blog/voice-over-pricing/). **Wniosek:** to bezpośredni substytut dla klientów z IVR i e-learningu. Podstrony usług muszą zawierać sekcję „Dlaczego nie AI” i porównanie.
- **Poradniki o IVR piszą operatorzy telekomunikacyjni i firmy VoIP**, np. [CloudTalk – skrypty IVR](https://www.cloudtalk.io/pl/blog/skrypty-ivr/), [Orange – poradnik dla firm](https://www.orange.pl/poradnik-dla-firm/?p=3837), [Thulium – przygotowanie komunikatów na infolinię](https://support.thulium.com/en/show/213). **Wniosek:** na blogu warto napisać lepszy, praktyczny poradnik („gotowe teksty zapowiedzi IVR + wymagany format pliku”), który będzie linkował do /lektor-infolinia/.
- **Na Useme są zlecenia od klientów**, np. [nagranie na centralę telefoniczną](https://useme.com/pl/jobs/nagranie-na-centrale-telefoniczna,81461/), [lektor do spotów w sklepie](https://useme.com/pl/jobs/poszukuje-lektora-do-spotow-puszczanych-w-sklepie,72064/), [podkładanie głosu do prezentacji](https://useme.com/pl/jobs/podkadanie-gosu-do-prezentacji,114564/). Pokazują one, jakimi słowami opisują potrzebę sami klienci: „nagranie na centralę”, „spoty w sklepie”, „podkładanie głosu”. Warto użyć tych słów w treściach.

### 1.3. Co mają konkurenci na swoich stronach (obserwacje)

| Konkurent | Co ma | Czego brakuje | Źródło |
|---|---|---|---|
| Piotr Bajtlik (lektor, Warszawa) | Hero z trzema wskaźnikami (lata pracy, realizacja 24–48 h, studio). Dema podzielone na typy (reklama TV, explainer, dubbing), loga marek, cztery kategorie usług, opis studia i zdalnej reżyserii, FAQ z czterema pytaniami „zanim wyślesz brief”, formularz | Brak cen, brak opinii, nic o AI | [bajtlik.com](https://bajtlik.com) |
| Powitania.pl (studio IVR) | Bank 236 głosów z filtrami (język, płeć, ton), darmowe próbki, wycena w 30 minut w dni robocze, realizacja 24–48 h, ekspres tego samego dnia, działa od 2001 r. | (według katalogu) brak publicznego cennika | [profil na DesignRush](https://www.designrush.com/agency/profile/powitania-pl-voice-over-studio) |
| Matinee (agencja z UK, „Polish Voice Over Agency”) | Ceny „od” (pakiet podstawowy od 380 GBP), wycena „w ciągu godziny”, lista lektorów z demami oznaczonymi według zastosowania (Commercial, Corporate, IVR…), case study, opinie | Nie jest to bezpośredni lektor, tylko pośrednik | [matinee.co.uk/voice-over-agency/polish](https://matinee.co.uk/voice-over-agency/polish/) |
| Clutch – kategoria Voiceover w Polsce | Lista zdominowana przez studia wideo i animacji, a nie przez lektorów | Mało prawdziwych lektorów, więc łatwo się wyróżnić | [clutch.co – voiceovers Poland](https://clutch.co/pl/agencies/video-production/voiceovers) |
| Platformy (Bodalgo, Voices.com, Fiverr, Upwork, Bunny Studio) | Profile z demami, ceny pakietów, opinie | Brak relacji z lektorem, brak lokalnego kontaktu i faktury VAT od polskiej firmy | np. [Bunny Studio – male Polish](https://bunnystudio.com/book/presentations/male-polish/), [Upwork – voice talent PL](https://www.upwork.com/hire/voice-talent/pl/) |

**Obecne strony Błażeja (audyt skrócony):**
- [blparda.com](https://www.blparda.com): title „Nagrania Lektorskie - Niski Męski Głos - Polish Voice Over”. Menu z podstronami (infolinia, film i animacja, dubbing), FAQ (czas realizacji, czynniki ceny, VAT, bank głosów), loga klientów, GTM. **Braki:** brak formularza, próbki nie są osadzone na stronie głównej (odesłanie do Portfolio), brak podstron e-learning, reklama i cennik.
- [blparda.pl](https://www.blparda.pl): osobna strona z formularzem (pole „skąd o nas wiesz”), odtwarzaczem Bandcamp i informacją o przejściu na blparda.com. To **nie jest przekierowanie 301**, tylko komunikat z linkiem. **Niespójności:** „ponad 10 lat” (w faktach: ponad 15 lat) oraz dwa adresy e-mail (studio@blparda.pl i studio@blparda.com). Do ujednolicenia.

### 1.4. Luki, które może zająć nowa strona

1. **Przejrzystość ceny.** Strona /cennik/ z jasnym wyjaśnieniem, od czego zależy cena (pole eksploatacji, długość tekstu, strona A4 = 1800 znaków, okres licencji, język), z przykładowymi scenariuszami wyceny i formularzem „wycena w 3 krokach”. *Decyzja dla Błażeja:* czy podać widełki „od … zł netto” dla najprostszych usług (np. pakiet zapowiedzi IVR). To zwykle wyraźnie zwiększa liczbę zapytań. Bez decyzji Błażeja **nie publikujemy żadnych kwot**.
2. **Próbki podzielone na zastosowania**, osadzone bezpośrednio na każdej podstronie (reklama, IVR, narracja, zwiastun), z krótkim opisem.
3. **Sekcja „Lektor czy AI?”** na każdej podstronie usługowej i osobny artykuł na blogu.
4. **Szybkość jako wyróżnik:** „pilne nawet w ok. 4 godziny w dni robocze” (konkurencja zwykle podaje 24–48 h).
5. **IVR „pod klucz”:** informacja o formacie pliku dla central (u-Law WAV, 8 bit, 8 kHz, mono), gotowe przykładowe teksty zapowiedzi, nagrania z muzyką lub bez.
6. **Opinie klientów:** obecnie nie mamy żadnych w faktach. Warto je zebrać (np. od agencji) i dopiero wtedy opublikować. Nie wymyślamy ich.

---

## 2. Mapa słów kluczowych (URL → frazy, title, meta description, H1)

Liczba znaków podana w nawiasie (title ≤ 60, description 140–158).

### `/` – strona główna
- **Fraza główna:** nagrania lektorskie
- **Poboczne:** lektor męski głos, profesjonalny lektor, lektor radiowy i telewizyjny, studio lektorskie, lektor do nagrań, niski męski głos lektor, lektor polski i angielski, zdalne nagrania lektorskie, lektor online (z wykluczeniem kontekstu filmów)
- **Title:** Nagrania lektorskie – Błażej Parda, niski męski głos (52 zn.)
- **Meta description:** Lektor radiowy i TV z niskim, ciepłym męskim głosem. Ponad 15 lat doświadczenia: reklamy, infolinie, e-learning, filmy. Pilne nagrania nawet w 4 h. (147 zn.)
- **H1:** Nagrania lektorskie – lektor z niskim, przyjaznym głosem

### `/lektor-reklamy/`
- **Fraza główna:** lektor do reklamy
- **Poboczne:** lektor reklama radiowa, lektor do spotu radiowego, nagranie spotu reklamowego, produkcja reklamy radiowej, głos do reklamy, lektor reklama tv, lektor do reklamy internetowej, lektor do reklamy na YouTube, spot reklamowy do sklepu, reklama dźwiękowa
- **Title:** Lektor do reklamy radiowej, TV i internetowej | Parda (53 zn.)
- **Meta description:** Lektor reklam radiowych, TV i internetowych. Nagranie dopasowane do timingu spotu, produkcja z muzyką i masteringiem pod emisję. Posłuchaj próbek. (146 zn.)
- **H1:** Lektor do reklamy radiowej, telewizyjnej i internetowej

### `/lektor-infolinia/`
- **Fraza główna:** nagrania na infolinię
- **Poboczne:** lektor do infolinii, zapowiedzi IVR, nagranie IVR, nagranie na centralę telefoniczną, powitanie na centralę telefoniczną, zapowiedzi słowne, komunikaty IVR, menu IVR nagranie, zapowiedź telefoniczna dla firmy, nagrania IVR u-law 8 kHz
- **Title:** Nagrania na infolinię i zapowiedzi IVR – lektor Parda (53 zn.)
- **Meta description:** Nagrania na infolinię i zapowiedzi IVR: powitanie, menu, komunikaty. Głos z muzyką lub bez, pliki u-Law WAV 8 kHz gotowe do wgrania do centrali. (144 zn.)
- **H1:** Nagrania na infolinię i zapowiedzi IVR

### `/lektor-e-learning/`
- **Fraza główna:** lektor e-learning
- **Poboczne:** lektor do szkolenia, lektor do kursu online, narracja e-learning, nagranie lektorskie do szkolenia, lektor do prezentacji, lektor do filmu szkoleniowego, voice over e-learning, lektor do filmów instruktażowych, lektor do szkoleń BHP
- **Title:** Lektor e-learning – narracja do szkoleń i kursów online (55 zn.)
- **Meta description:** Lektor e-learning: narracja do kursów online, szkoleń i prezentacji po polsku i angielsku. Timing pod moduły, postprodukcja i szybka realizacja. (144 zn.)
- **H1:** Lektor e-learning – narracja do szkoleń i kursów online

### `/lektor-film-narracja/`
- **Fraza główna:** lektor do filmu
- **Poboczne:** narracja do filmu, lektor do filmu firmowego, lektor do filmu promocyjnego, lektor do animacji, lektor do filmu dokumentalnego, voice over do filmu, lektor do wideo, lektor do explainera, narrator do filmu
- **Title:** Lektor do filmu – narracja do filmów firmowych i animacji (57 zn.)
- **Meta description:** Lektor do filmu firmowego, promocyjnego, animacji i dokumentu. Narracja zsynchronizowana z obrazem, zdalna reżyseria na żywo. Posłuchaj próbek. (143 zn.)
- **H1:** Lektor do filmu – narracja do filmów firmowych, animacji i dokumentów

### `/lektor-dubbing-zwiastuny/`
- **Fraza główna:** lektor zwiastunów
- **Poboczne:** głos do zwiastuna, lektor do trailera, voice over trailer, dubbing reklam, dubbing reklamy, głosy postaci do reklam, lektor do zapowiedzi, synchronizacja z lektorem obcojęzycznym
- **Title:** Lektor zwiastunów i dubbing reklam – Błażej Parda (49 zn.)
- **Meta description:** Lektor zwiastunów kinowych i dubbing reklam. Głos m.in. zwiastuna „Spider-Man: Bez drogi do domu”. Synchronizacja z obrazem i lektorem obcym. (141 zn.)
- **H1:** Lektor zwiastunów i dubbing reklam

### `/cennik/`
- **Fraza główna:** lektor cena
- **Poboczne:** ile kosztuje lektor, cennik lektora, cena nagrania lektorskiego, stawki lektorskie, ile kosztuje nagranie na infolinię, ile kosztuje spot radiowy lektor, wycena nagrania lektorskiego, pola eksploatacji nagranie lektorskie, lektor cena za stronę A4
- **Title:** Lektor – cena. Ile kosztuje nagranie lektorskie? (48 zn.)
- **Meta description:** Ile kosztuje lektor? Sprawdź, od czego zależy cena nagrania lektorskiego: pole eksploatacji, długość tekstu i okres licencji. Wycena indywidualna. (146 zn.)
- **H1:** Ile kosztuje lektor? Jak wyceniam nagrania lektorskie
- *Treść:* czynniki ceny (z faktów), ceny netto + 23% VAT, przykładowe scenariusze bez kwot (np. „spot 30 s do radia lokalnego na rok” – co trzeba podać do wyceny), formularz, FAQ. Opcjonalnie widełki „od” – **tylko po decyzji Błażeja**.

### `/o-mnie/`
- **Fraza główna:** Błażej Parda lektor
- **Poboczne:** Błażej Łukasz Parda, lektor radiowy, lektor telewizyjny, lektor zwiastunów kinowych, studio lektorskie Sennheiser MKH 416, doświadczony lektor, lektor z bankiem głosów
- **Title:** Błażej Łukasz Parda – lektor radiowy i telewizyjny (50 zn.)
- **Meta description:** Błażej Łukasz Parda – lektor radiowy i telewizyjny z ponad 15-letnim stażem. Studio z mikrofonem Sennheiser MKH 416, nagrania dla marek z całego świata. (152 zn.)
- **H1:** Błażej Łukasz Parda – lektor radiowy i telewizyjny

### `/kontakt/`
- **Fraza główna:** zamów nagranie lektorskie
- **Poboczne:** wycena nagrania lektorskiego, lektor kontakt, zamówienie lektora, lektor pilnie, lektor na dziś, ekspresowe nagranie lektorskie
- **Title:** Kontakt i wycena nagrania lektorskiego – Błażej Parda (53 zn.)
- **Meta description:** Zamów nagranie lektorskie lub zapytaj o wycenę: studio@blparda.com, tel. +48 788 448 417. Pracuję w dni robocze 10–21. Pilne nagrania nawet w 4 h. (146 zn.)
- **H1:** Zamów nagranie lektorskie – kontakt i wycena

### `/blog/`
- **Fraza główna:** blog lektora (strona zbiorcza). Ruch dają pojedyncze wpisy z frazami informacyjnymi.
- **Tematy wpisów (fraza docelowa):** „ile słów ma spot 30 sekund” / „jak napisać tekst reklamy radiowej”; „gotowe teksty zapowiedzi IVR” / „powitanie na infolinię przykłady”; „format plików IVR u-law 8 kHz”; „lektor AI czy prawdziwy lektor”; „oznaczanie głosu AI w reklamie – AI Act”; „pola eksploatacji nagrania lektorskiego – co to jest”; „jak przygotować scenariusz do e-learningu dla lektora”; „zdalna sesja lektorska Source-Connect – jak to działa”; „jak wybrać głos do reklamy”
- **Title:** Blog lektora – reklama audio, infolinie i głos a AI (51 zn.)
- **Meta description:** Blog lektora: jak napisać tekst do spotu radiowego, przygotować zapowiedzi IVR, wybrać głos do e-learningu i kiedy lektor AI to naprawdę zły pomysł. (148 zn.)
- **H1:** Blog lektora – praktycznie o głosie w reklamie, IVR i e-learningu

### `/en/` – Polish voice over
- **Main keyword:** polish voice over
- **Secondary:** polish voiceover artist, polish voice actor, polish male voice over, polish voice talent, native polish voice over, polish IVR voice, polish e-learning narration, polish trailer voice, polish voice over Source-Connect, english voice over poland
- **Title:** Polish Voice Over – Native Male Voice Actor | B. Parda (54 zn.)
- **Meta description:** Native Polish male voice over artist with 15+ years in radio and TV. Commercials, trailers, IVR, e-learning. Live sessions via Source-Connect. Get a quote. (155 zn.)
- **H1:** Polish Voice Over – Native Polish Male Voice Actor
- Dodaj `hreflang="en"` (oraz `pl` i `x-default` na stronie głównej). Podaj godziny pracy w CET i formaty dostarczania plików.

### Zasady linkowania wewnętrznego
- Strona główna linkuje do każdej usługi anchorem z frazą główną („lektor do reklamy”, „nagrania na infolinię”…).
- Każda usługa linkuje do /cennik/ („od czego zależy cena”) i /kontakt/ oraz do 1–2 wpisów blogowych.
- Wpisy blogowe linkują do odpowiedniej usługi, np. wpis o tekstach IVR prowadzi do /lektor-infolinia/.

---

## 3. Plan kampanii Google Ads

### 3.1. Struktura

| Kampania | Cel | Grupy reklam (strona docelowa) | Kierowanie |
|---|---|---|---|
| **PL – Search – Usługi lektorskie** | leady (formularz, telefon, e-mail) | 1. Ogólne – nagrania lektorskie (`/`) · 2. Reklamy (`/lektor-reklamy/`) · 4. E-learning (`/lektor-e-learning/`) · 5. Film i narracja (`/lektor-film-narracja/`) · 6. Zwiastuny i dubbing (`/lektor-dubbing-zwiastuny/`) · 7. Cena (`/cennik/`) | Polska, język polski |
| **PL – Search – Infolinie IVR** (osobno, bo to inny klient – MŚP – i inny budżet) | leady | 3. Infolinia / IVR (`/lektor-infolinia/`) | Polska, język polski |
| **EN – Search – Polish voice over** | leady z zagranicy | 8. Polish voice over (`/en/`) | UK, Niemcy, Holandia, kraje nordyckie, USA, Kanada, Irlandia (start: 3–4 kraje), język angielski (+ niemiecki dla DE) |
| *(opcjonalnie)* **PL – Brand** | ochrona marki | Błażej Parda, blparda | Polska, 3–5 zł/dzień |

Grupa 7 (cena) korzysta z reklam grupy 1, ale z nagłówkami „Ile kosztuje lektor?” i „Cena zależy od licencji”. Celem jest odfiltrowanie osób szukających „za darmo”.

### 3.2. Słowa kluczowe i dopasowania

Start **wyłącznie [ścisłe] i „do wyrażenia”**. Dopasowanie przybliżone włączamy dopiero po zebraniu ok. 30 konwersji miesięcznie i tylko ze strategią „Maksymalizacja konwersji”. Funkcję AI Max dla kampanii w sieci wyszukiwania na starcie wyłączamy, żeby kontrolować zapytania.

| Grupa | Słowa kluczowe (start) |
|---|---|
| 1. Ogólne | [nagrania lektorskie], "nagrania lektorskie", "nagranie lektorskie", "profesjonalny lektor", "lektor męski głos", "męski głos lektor", "studio lektorskie", "lektor do nagrań", "zamówić lektora" |
| 2. Reklamy | "lektor do reklamy", "lektor reklama radiowa", "lektor do spotu", "nagranie spotu radiowego", "produkcja reklamy radiowej", "produkcja spotu radiowego", "głos do reklamy", "lektor reklama tv", "lektor do reklamy internetowej" |
| 3. Infolinia | "nagrania na infolinię", "lektor do infolinii", "zapowiedzi ivr", "nagranie ivr", "nagranie na centralę telefoniczną", "powitanie na centralę", "zapowiedzi słowne", "komunikaty ivr", "nagranie powitania telefonicznego", "zapowiedź na infolinię" |
| 4. E-learning | "lektor e-learning", "lektor elearning", "lektor do szkolenia", "lektor do kursu online", "nagranie lektorskie do szkolenia", "lektor do prezentacji", "lektor do filmu szkoleniowego", "narracja e-learning" |
| 5. Film | "lektor do filmu firmowego", "lektor do filmu promocyjnego", "lektor do animacji", "narracja do filmu", "lektor do filmu reklamowego", "voice over do filmu", [lektor do filmu] *(tylko ścisłe – fraza bardzo „zaśmiecona”)* |
| 6. Zwiastuny / dubbing | "lektor zwiastunów", "lektor do trailera", "głos do zwiastuna", "dubbing reklam", "dubbing reklamy" |
| 7. Cena | "lektor cena", "ile kosztuje lektor", "cennik lektora", "cena nagrania lektorskiego", "ile kosztuje nagranie lektorskie", "ile kosztuje nagranie na infolinię" |
| 8. EN | "polish voice over", "polish voiceover", "polish voice actor", "polish male voice over", "polish voice talent", "polish voiceover artist", "polish narrator", "polish ivr voice", "polish e-learning voice over" |

**Nie kupujemy:** samego słowa „lektor”, „głos lektora”, „lektor online”, „lektor ai”, „lektor pl”.

**Opcjonalny test po 4–6 tygodniach:** osobna grupa [lektor ai reklama], [głos ai do reklamy] z reklamą „Lektor AI? Posłuchaj różnicy”, budżet 10 zł/dzień i limit CPC. Wyłączyć, jeśli po 300 kliknięciach nie będzie leadów.

### 3.3. Ustawienia i budżet startowy

- **Sieci:** tylko sieć wyszukiwania. Odznacz partnerów wyszukiwania i sieć reklamową. Wyłącz automatyczne stosowanie rekomendacji.
- **Lokalizacja:** Polska, opcja **„Obecność: osoby przebywające w lokalizacji lub regularnie w niej bywające”** (a nie „zainteresowane”). Dla EN: wybrane kraje i ta sama opcja.
- **Język:** polski (PL). Angielski oraz opcjonalnie niemiecki (EN).
- **Harmonogram:** reklamy całą dobę (formularz działa także w nocy), ale **zasób z numerem telefonu tylko pn–pt 10:00–21:00** (godziny pracy z faktów). Na start obniż stawki w weekendy o 30%, a po 4 tygodniach skoryguj według danych.
- **Urządzenia:** wszystkie. Po 4 tygodniach sprawdź skuteczność: IVR i agencje częściej szukają na komputerach, osoby, które dzwonią, częściej na telefonach.
- **Strategia ustalania stawek:** tygodnie 1–4 to „Maksymalizacja liczby kliknięć” z limitem CPC (np. 5 zł, szac.). Po zebraniu ok. 15–30 konwersji przejdź na „Maksymalizację konwersji”, a potem na docelowy CPA.
- **Budżet startowy (szac.):**
  - PL – Usługi: **40–50 zł/dzień** (ok. 1200–1500 zł/mies.)
  - PL – Infolinie: **15–20 zł/dzień** (ok. 450–600 zł/mies.)
  - EN: **15–20 zł/dzień** (ok. 450–600 zł/mies.)
  - Brand (opcjonalnie): 3–5 zł/dzień
  - **Łącznie ok. 2000–2700 zł netto miesięcznie przez pierwsze 2–3 miesiące.** Szacowany CPC w niszy lektorskiej to 2–6 zł (szac.; sprawdź w Planerze). Przy wolumenie niszowym budżet może się nie wyczerpywać. To normalne, nie trzeba wtedy poszerzać fraz na siłę.
- **Konwersje (podstawowe):** wysłanie formularza, kliknięcie `tel:`, kliknięcie `mailto:`, połączenie z reklamy (≥ 60 s). Szczegóły w sekcji 3.8.

### 3.4. Wykluczające słowa kluczowe (lista na poziomie konta)

Wykluczenia **nie obejmują odmian bliskoznacznych**, dlatego dodaj formy liczby mnogiej i odmiany. Domyślnie dodawaj je jako „do wyrażenia” albo przybliżone.

- **Darmowe / tanie narzędzia:** darmowy, darmowa, darmowe, darmowo, za darmo, free, gratis, bezpłatny, bezpłatnie, generator, generatora, syntezator, syntezatora, text to speech, tts, czytnik, czytanie tekstu, lektor tekstu, przeczytaj tekst, zamiana tekstu na mowę, mowa z tekstu, aplikacja, aplikacji, program, programu, apk, ai za darmo, lektor ai online, głos ai online, elevenlabs, speechify, capcut, tiktok, google tłumacz, narrator windows, lektor windows, edge, word
- **Praca i edukacja:** praca, pracy, oferty pracy, zatrudnię, zatrudnie, rekrutacja, zlecenia dla lektora, zarobki, ile zarabia, stawki zus, kurs, kursy, kursu, szkolenie lektorskie, warsztaty, emisja głosu, dykcja ćwiczenia, jak zostać lektorem, zostać lektorem, szkoła lektorów, casting, castingi
- **Nauczyciele języków:** języka, angielskiego, niemieckiego, hiszpańskiego, francuskiego, rosyjskiego, lektorat, szkoła językowa, korepetycje, uczelnia, studium, native speaker lekcje
- **Widzowie filmów:** z lektorem, film z lektorem, filmy z lektorem, lektor pl, cda, zalukaj, chomikuj, vider, ekino, filman, online film, cały film, napisy, netflix, hbo max, disney, seriale, serial z lektorem, kto czyta, kto jest lektorem, lektor w filmie, głos z filmu
- **Fani i rozrywka (głównie dubbing / zwiastuny i EN):** obsada, kto podkłada głos, aktor głosowy postaci, gra, gry, wiedźmin, cyberpunk, anime, bajka, bajki, film animowany obsada; dla EN: who is, cast, voice actor of, witcher, geralt, cyberpunk, game, anime, jobs, hiring, salary, course, free, ai, generator, text to speech
- **Pobieranie:** mp3, pobierz, download, ściągnij, dzwonek, dzwonki
- **Znani lektorzy (zapytania o osoby, nie o usługę):** knapik, brzostyński, szołowski, zborowski. Rozbudowuj tę listę na podstawie raportu wyszukiwanych haseł.
- **Inne:** audiobook (jeśli Błażej nie chce zleceń na audiobooki, warto potwierdzić), lektor w autobusie, lektor ikea, przystanek (komunikaty komunikacji miejskiej to zwykle przetargi, a nie zapytania z wyszukiwarki)

**Rutyna:** przez pierwszy miesiąc **2× w tygodniu** przeglądaj raport „Wyszukiwane hasła” i dopisuj wykluczenia, potem raz w tygodniu.

### 3.5. Reklamy RSA (2 na grupę)

Limity: nagłówek ≤ 30 znaków, opis ≤ 90 znaków (spacje i polskie znaki liczą się jako 1). Liczby w tabelach obliczył skrypt. **Nie umieszczaj numeru telefonu w tekście reklamy**, bo Google na to nie pozwala; numer idzie do zasobu „połączenie”. **Unikaj nazw marek klientów i tytułów filmów w reklamach** (ryzyko zastrzeżeń znaków towarowych). Na stronie można je pokazywać jako realizacje. Przypnij (pin) nagłówek nr 1 na pozycji 1 w reklamie A.

#### Grupa 1 – Ogólne: nagrania lektorskie (`/`)

**RSA 1A – jakość i szybkość**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Nagrania lektorskie | 19 |
| 2 | Profesjonalny lektor męski | 26 |
| 3 | Lektor radiowy i telewizyjny | 28 |
| 4 | Ponad 15 lat doświadczenia | 26 |
| 5 | Pilne nawet w ok. 4 h | 26 |
| 6 | Niski, ciepły męski głos | 24 |
| 7 | Mikrofon Sennheiser MKH 416 | 27 |
| 8 | Zdalna reżyseria na żywo | 24 |
| 9 | Nagrania po polsku i angielsku | 30 |
| 10 | Wyślij tekst do wyceny | 22 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Reklamy, infolinie, e-learning, narracja i zwiastuny. Głos, który brzmi jak Twoja marka. | 88 |
| 2 | Popularne nagrania zwykle tego samego lub następnego dnia. Pilne nawet w ok. 4 godziny. | 87 |
| 3 | Nagrywam zdalnie dla całej Polski przez Source-Connect, Cleanfeed i SessionLinkPRO. | 83 |
| 4 | Postprodukcja, mastering i pliki gotowe do emisji. Zadzwoń lub napisz po wycenę. | 80 |

**RSA 1B – człowiek zamiast AI**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Prawdziwy lektor, nie AI | 24 |
| 2 | Ludzki głos dla Twojej marki | 28 |
| 3 | Lektor z 15-letnim stażem | 25 |
| 4 | Interpretacja, nie synteza | 26 |
| 5 | Poprawki w trakcie sesji | 24 |
| 6 | Licencja na pola eksploatacji | 29 |
| 7 | Wycena indywidualna | 19 |
| 8 | Nagrania lektorskie PL i EN | 27 |
| 9 | Głos z reklam radia i TV | 24 |
| 10 | Posłuchaj próbek głosu | 22 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Słuchacze wyczuwają syntetyczny głos. Postaw na lektora, który rozumie tekst i kontekst. | 88 |
| 2 | Poprawna wymowa nazw, liczb i skrótów. Akcent, emocje i tempo dopasowane do briefu. | 83 |
| 3 | Jasna licencja na wybrane pola eksploatacji: internet, radio, TV, sklep. Faktura VAT. | 85 |
| 4 | Posłuchaj próbek i wyślij brief. Wysłanie tekstu do wyceny nie jest obowiązkowe. | 80 |

#### Grupa 2 – Reklamy (`/lektor-reklamy/`)

**RSA 2A**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Lektor do reklamy | 17 |
| 2 | Lektor reklam radiowych i TV | 28 |
| 3 | Spot radiowy od A do Z | 22 |
| 4 | Głos do reklamy internetowej | 28 |
| 5 | Copywriting, muzyka, mastering | 30 |
| 6 | Pliki gotowe do emisji | 22 |
| 7 | Ponad 15 lat w radiu i TV | 25 |
| 8 | Timing idealnie pod spot | 24 |
| 9 | Pilne nawet w ok. 4 h | 26 |
| 10 | Niski, przyjazny męski głos | 27 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Lektor reklam radiowych, telewizyjnych i internetowych. Nagranie idealnie w timingu. | 84 |
| 2 | Produkcja spotu: pomysł, tekst, licencjonowana muzyka, efekty, mastering pod emisję. | 84 |
| 3 | Zdalna reżyseria na żywo przez Source-Connect lub Cleanfeed – słuchasz i poprawiasz. | 84 |
| 4 | Cena zależy od pola eksploatacji i okresu licencji. Napisz po indywidualną wycenę. | 82 |

**RSA 2B**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Reklama, która brzmi pewnie | 27 |
| 2 | Lektor do spotu radiowego | 25 |
| 3 | Prawdziwy głos zamiast AI | 25 |
| 4 | Reklama w radiu, TV i sieci | 27 |
| 5 | Głos do reklam w social media | 29 |
| 6 | Reżyseria zdalna na żywo | 24 |
| 7 | Nagrywam dla agencji i firm | 27 |
| 8 | Spoty do sklepów i galerii | 26 |
| 9 | Licencja na pola eksploatacji | 29 |
| 10 | Wyceń swój spot | 15 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Głos reklamy buduje zaufanie. Lektor rozumie tekst i podkreśla to, co ma sprzedawać. | 84 |
| 2 | Spoty radiowe, reklamy TV, wideo na YouTube i social media. Nagrania PL oraz EN. | 80 |
| 3 | Synchronizacja z obrazem i z lektorem obcojęzycznym. Pliki w formacie dla stacji. | 81 |
| 4 | Popularne nagrania zwykle tego samego lub następnego dnia. Wyślij brief już dziś. | 81 |

#### Grupa 3 – Infolinia / IVR (`/lektor-infolinia/`)

**RSA 3A**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Nagrania na infolinię | 21 |
| 2 | Zapowiedzi IVR z lektorem | 25 |
| 3 | Powitanie na centralę | 21 |
| 4 | Pliki u-Law 8 kHz gotowe | 24 |
| 5 | Głos z muzyką lub bez | 21 |
| 6 | Menu IVR i komunikaty | 21 |
| 7 | Nagrania IVR po polsku i EN | 27 |
| 8 | Pilne nawet w ok. 4 h | 26 |
| 9 | Lektor radiowy i TV | 19 |
| 10 | Format pod Twoją centralę | 25 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Powitania, menu IVR, komunikaty w kolejce i poza godzinami pracy. Głos, muzyka, logo. | 85 |
| 2 | Pliki gotowe do wgrania: najczęściej u-Law WAV 8 kHz mono, inne formaty na życzenie. | 84 |
| 3 | Nagrania IVR po polsku i angielsku, a z banku głosów także w innych językach. | 77 |
| 4 | Popularne nagrania zwykle tego samego lub następnego dnia. Wyślij treść zapowiedzi. | 83 |

**RSA 3B**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Profesjonalne powitanie IVR | 27 |
| 2 | Klient słyszy Twoją firmę | 25 |
| 3 | Zapowiedzi telefoniczne | 23 |
| 4 | Nie syntezator, a lektor | 24 |
| 5 | Plik zgodny z Twoją centralą | 28 |
| 6 | Muzyka i logo dźwiękowe | 23 |
| 7 | Nagrania dla call center | 24 |
| 8 | Ponad 15 lat doświadczenia | 26 |
| 9 | Wycena indywidualna | 19 |
| 10 | Zamów nagranie IVR | 18 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Pierwsze sekundy rozmowy budują obraz firmy. Ciepły męski głos zamiast automatu. | 80 |
| 2 | Przygotuję pliki w formacie dla Twojej centrali, np. u-Law WAV 8 bit, 8 kHz, mono. | 82 |
| 3 | Komplet zapowiedzi: powitanie, menu, kolejka, poczta głosowa, święta, godziny pracy. | 84 |
| 4 | Nagrywam też po angielsku. Inne języki – lektorzy zagraniczni z banku głosów. | 77 |

#### Grupa 4 – E-learning (`/lektor-e-learning/`)

**RSA 4A**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Lektor do e-learningu | 21 |
| 2 | Narracja do szkoleń online | 26 |
| 3 | Lektor do kursu online | 22 |
| 4 | Lektor do prezentacji | 21 |
| 5 | Timing pod moduły e-learning | 28 |
| 6 | Spójny głos w całym kursie | 26 |
| 7 | Nagrania po polsku i angielsku | 30 |
| 8 | Zdalna reżyseria na żywo | 24 |
| 9 | Ponad 15 lat doświadczenia | 26 |
| 10 | Wyślij scenariusz do wyceny | 27 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Narracja do kursów e-learning, szkoleń BHP i produktowych, prezentacji i webinarów. | 83 |
| 2 | Nagranie w timingu pod slajdy i animacje. Postprodukcja i pliki w wybranym formacie. | 84 |
| 3 | Spokojny, wyraźny głos, którego dobrze się słucha także w długich modułach. | 75 |
| 4 | Wersja angielska w tym samym głosie. Inne języki z banku lektorów polskich i obcych. | 84 |

**RSA 4B**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Szkolenie, którego słuchasz | 27 |
| 2 | Lektor zamiast głosu AI | 23 |
| 3 | Narracja e-learning PL i EN | 27 |
| 4 | Kurs online z lektorem | 22 |
| 5 | Głos do filmów szkoleniowych | 28 |
| 6 | Narracja do onboardingu | 28 |
| 7 | Poprawna wymowa terminów | 24 |
| 8 | Szybki termin realizacji | 24 |
| 9 | Wycena wg długości tekstu | 25 |
| 10 | Posłuchaj próbek narracji | 25 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Monotonny głos szybko męczy kursantów. Lektor nadaje tekstowi tempo i sens. | 75 |
| 2 | Poprawnie wymówię nazwy produktów, terminy branżowe, skróty i liczby w Twoim kursie. | 84 |
| 3 | Cena zależy od długości tekstu (strona A4 = 1800 znaków) i pola eksploatacji. | 77 |
| 4 | Nagrywam zdalnie dla firm z całej Polski. Zwykle tego samego lub następnego dnia. | 81 |

#### Grupa 5 – Film i narracja (`/lektor-film-narracja/`)

**RSA 5A**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Lektor do filmu firmowego | 25 |
| 2 | Narracja do filmu | 17 |
| 3 | Lektor do animacji | 18 |
| 4 | Głos do filmu promocyjnego | 26 |
| 5 | Narracja dokumentalna | 21 |
| 6 | Synchronizacja z obrazem | 24 |
| 7 | Zdalna reżyseria na żywo | 24 |
| 8 | Lektor radiowy i TV | 19 |
| 9 | Nagrania po polsku i angielsku | 30 |
| 10 | Pilne nawet w ok. 4 h | 26 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Narracja do filmów firmowych, promocyjnych, animacji i dokumentów. Niski, ciepły głos. | 86 |
| 2 | Nagrywam pod obraz: timing, synchronizacja, postprodukcja i mastering w jednym miejscu. | 87 |
| 3 | Reżyseruj sesję na żywo przez Source-Connect, Cleanfeed lub SessionLinkPRO. | 75 |
| 4 | Popularne nagrania zwykle tego samego lub następnego dnia. Wyślij link do filmu. | 80 |

**RSA 5B**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Profesjonalny głos do filmu | 21 |
| 2 | Narrator z doświadczeniem TV | 28 |
| 3 | Prawdziwy głos, nie AI | 22 |
| 4 | Lektor do wideo i explainerów | 29 |
| 5 | Głos dopasowany do obrazu | 25 |
| 6 | Lektor do filmu PL i EN | 23 |
| 7 | Postprodukcja i mastering | 25 |
| 8 | Ponad 15 lat doświadczenia | 26 |
| 9 | Wycena indywidualna | 19 |
| 10 | Posłuchaj próbek narracji | 25 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Dobra narracja prowadzi widza. Akcenty, pauzy i emocje dopasuję do montażu. | 75 |
| 2 | Wersja polska i angielska w jednym głosie. Inne języki z banku lektorów. | 72 |
| 3 | Licencja dopasowana do miejsca emisji: internet, social media, TV, strona www. | 78 |
| 4 | Prześlij scenariusz lub film, a przygotuję indywidualną wycenę nagrania. | 72 |

#### Grupa 6 – Zwiastuny i dubbing (`/lektor-dubbing-zwiastuny/`)

**RSA 6A**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Lektor zwiastunów | 17 |
| 2 | Głos do trailera | 16 |
| 3 | Dubbing reklam i postaci | 24 |
| 4 | Lektor zwiastunów kinowych | 26 |
| 5 | Mocny, niski męski głos | 23 |
| 6 | Synchronizacja z oryginałem | 27 |
| 7 | Zdalna reżyseria na żywo | 24 |
| 8 | Ponad 15 lat w radiu i TV | 25 |
| 9 | Nagrania po polsku i angielsku | 30 |
| 10 | Wycena indywidualna | 19 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Zwiastuny filmów, seriali i wydarzeń. Głos, który słychać w kinowych zwiastunach. | 81 |
| 2 | Dubbing reklam: głosy postaci, synchronizacja z obrazem i z lektorem obcojęzycznym. | 83 |
| 3 | Studio z mikrofonem Sennheiser MKH 416 i reżyserią na żywo przez Source-Connect. | 80 |
| 4 | Popularne nagrania zwykle w 1 dzień roboczy, pilne nawet w ok. 4 godziny. | 73 |

**RSA 6B**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Głos z kinowych zwiastunów | 26 |
| 2 | Zwiastun pełen napięcia | 23 |
| 3 | Lektor promo i zapowiedzi | 25 |
| 4 | Dubbing spotów reklamowych | 26 |
| 5 | Głosy postaci do reklam | 23 |
| 6 | Lektor trailerów PL i EN | 24 |
| 7 | Prawdziwy głos, nie AI | 22 |
| 8 | Nagranie nawet w ok. 4 h | 20 |
| 9 | Reżyseria zdalna na żywo | 24 |
| 10 | Wyślij brief zwiastuna | 22 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Lektor zwiastunów filmów kinowych dla dużych dystrybutorów. Posłuchaj próbek. | 77 |
| 2 | Dynamika, pauzy i napięcie budowane głosem, nie algorytmem. Nagrania PL i EN. | 77 |
| 3 | Synchronizacja z obrazem i z obcojęzycznym lektorem, np. angielskim lub niemieckim. | 83 |
| 4 | Cena zależy od pola eksploatacji, długości tekstu i okresu licencji. Zapytaj o wycenę. | 86 |

> Uwaga do 6A, opis 4: „w 1 dzień roboczy” to skrót faktu „tego samego lub następnego dnia”. Jeśli wolisz dosłownie, użyj wersji z grupy 1A, opis 2.

#### Grupa 7 – Cena (`/cennik/`)

**RSA 7A**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Ile kosztuje lektor? | 20 |
| 2 | Lektor – cena i wycena | 22 |
| 3 | Od czego zależy cena nagrania | 29 |
| 4 | Ceny netto + 23% VAT | 20 |
| 5 | Wycena indywidualna | 19 |
| 6 | Wycena bez wysyłania tekstu | 27 |
| 7 | Licencja na pola eksploatacji | 29 |
| 8 | Profesjonalny lektor męski | 26 |
| 9 | Ponad 15 lat doświadczenia | 26 |
| 10 | Pilne nawet w ok. 4 h | 26 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Cena zależy od pola eksploatacji, długości tekstu i okresu licencji. Sprawdź szczegóły. | 87 |
| 2 | Internet, social media, radio, TV czy sklep? Podaj, gdzie wyemitujesz nagranie. | 79 |
| 3 | Wysłanie tekstu do wyceny nie jest obowiązkowe. Wystarczy krótki opis projektu. | 79 |
| 4 | Reklamy, infolinie, e-learning, narracja i zwiastuny. Nagrania PL i EN, faktura VAT. | 84 |

**RSA 7B**

| # | Nagłówek | Znaki |
|---|---|---|
| 1 | Cennik lektora – jak liczę | 26 |
| 2 | Cena nagrania lektorskiego | 26 |
| 3 | Strona A4 = 1800 znaków | 23 |
| 4 | Płacisz za realną licencję | 26 |
| 5 | Przejrzyste zasady wyceny | 23 |
| 6 | Faktura VAT | 11 |
| 7 | Nagrania lektorskie PL i EN | 27 |
| 8 | Lektor radiowy i TV | 19 |
| 9 | Zapytaj o wycenę | 16 |
| 10 | Zwykle dziś lub jutro | 28 |

| # | Opis | Znaki |
|---|---|---|
| 1 | Wyjaśniam, jak powstaje cena nagrania: czas emisji, media, licencja i język lektora. | 84 |
| 2 | Ceny netto + 23% VAT. Wycena indywidualna, dopasowana do Twojego projektu. | 74 |
| 3 | Popularne nagrania zwykle tego samego lub następnego dnia. Pilne nawet w ok. 4 h. | 81 |
| 4 | Lektor z 15-letnim stażem w radiu i TV. Posłuchaj próbek i zapytaj o termin. | 76 |

> „Przejrzyste zasady wyceny” to skrót myślowy (poprawki, czas, ryzyko prawne). Jeśli Google lub Błażej uzna go za niejasny, zamień na „Przejrzyste zasady wyceny”.

#### Grupa 8 – EN: Polish voice over (`/en/`)

**RSA 8A**

| # | Headline | Chars |
|---|---|---|
| 1 | Polish Voice Over | 17 |
| 2 | Native Polish Male Voice | 24 |
| 3 | 15+ Years in Radio & TV | 23 |
| 4 | Polish Commercials & Trailers | 29 |
| 5 | Polish IVR & E-learning | 23 |
| 6 | Source-Connect Sessions | 23 |
| 7 | Live Directed Sessions | 22 |
| 8 | Same or Next-Day Delivery | 25 |
| 9 | Rush Jobs in About 4 Hours | 26 |
| 10 | Request a Quote Today | 21 |

| # | Description | Chars |
|---|---|---|
| 1 | Deep, warm Polish male voice for ads, trailers, e-learning, IVR and corporate films. | 84 |
| 2 | Remote live-directed sessions via Source-Connect, Cleanfeed or SessionLinkPRO. | 78 |
| 3 | Broadcast-ready files: editing, mastering, sync to picture and timing to spot length. | 85 |
| 4 | Typical jobs delivered the same or next business day. Rush orders in about 4 hours. | 83 |

**RSA 8B**

| # | Headline | Chars |
|---|---|---|
| 1 | Polish Voice Actor for Hire | 27 |
| 2 | Real Human Voice, Not AI | 24 |
| 3 | Polish & English Voice Over | 27 |
| 4 | Polish Trailer Voice | 20 |
| 5 | Sennheiser MKH 416 Studio | 25 |
| 6 | Polish Voices for Agencies | 26 |
| 7 | Polish Dubbing & Sync | 21 |
| 8 | Polish IVR Prompts in u-Law | 27 |
| 9 | Pro Polish Narration | 20 |
| 10 | Send Your Script | 16 |

| # | Description | Chars |
|---|---|---|
| 1 | Localize your campaign for Poland with a native voice who understands the culture. | 82 |
| 2 | Need more voices? I cast Polish and foreign talent from a trusted voice bank. | 77 |
| 3 | Pricing depends on usage, media, licence period and script length. Ask for a quote. | 83 |
| 4 | Trusted by global brands and studios. Listen to Polish demos and book a session. | 80 |

### 3.6. Komponenty (rozszerzenia)

**Linki do podstron** (tekst ≤ 25, opisy ≤ 35 znaków)

| Tekst linku | Znaki | Opis 1 | Znaki | Opis 2 | Znaki | URL |
|---|---|---|---|---|---|---|
| Lektor do reklamy | 17 | Spoty radiowe, TV i internet | 28 | Produkcja spotu od A do Z | 25 | /lektor-reklamy/ |
| Nagrania na infolinię | 21 | Zapowiedzi IVR i powitania | 26 | Pliki u-Law 8 kHz gotowe | 24 | /lektor-infolinia/ |
| Lektor e-learning | 17 | Narracja do szkoleń i kursów | 28 | Timing pod moduły | 17 | /lektor-e-learning/ |
| Lektor do filmu | 15 | Filmy firmowe i animacje | 24 | Synchronizacja z obrazem | 24 | /lektor-film-narracja/ |
| Zwiastuny i dubbing | 19 | Głos kinowych zwiastunów | 24 | Dubbing reklam i postaci | 24 | /lektor-dubbing-zwiastuny/ |
| Jak liczę cenę | 14 | Pole eksploatacji i licencja | 28 | Wycena indywidualna | 19 | /cennik/ |
| Posłuchaj próbek | 16 | Reklamy, IVR, narracja | 22 | Nagrania PL i EN | 16 | /#probki |
| Kontakt i wycena | 16 | Pn–pt 10:00–21:00 | 17 | Pilne nawet w ok. 4 h | 21 | /kontakt/ |

W grupie danej usługi nie pokazuj linku do tej samej podstrony. Ustaw linki na poziomie grupy albo zaakceptuj powtórzenie. W kampanii EN użyj linków po angielsku: „Listen to Demos”, „IVR Prompts”, „Trailers & Promos”, „Contact & Quote” → `/en/#...`.

**Objaśnienia** (≤ 25 znaków)

| Objaśnienie | Znaki |
|---|---|
| 15+ lat doświadczenia | 21 |
| Pilne nawet w ok. 4 h | 21 |
| Nagrania PL i EN | 16 |
| Zdalna reżyseria na żywo | 24 |
| Mastering pod emisję | 20 |
| Pliki u-Law dla central | 23 |
| Bank głosów zagranicznych | 25 |
| Licencjonowana muzyka | 21 |
| Faktura VAT | 11 |
| Prawdziwy głos, nie AI | 22 |

**Rozszerzenie informacji:** nagłówek „Usługi”, wartości: Reklamy radiowe · Reklamy TV · Infolinie IVR · E-learning · Narracja filmowa · Zwiastuny · Dubbing.

**Połączenie:** +48 788 448 417, harmonogram pn–pt 10:00–21:00. Konwersja „Połączenia z reklam” liczona od 60 s.

**Obrazy:** zdjęcie Błażeja przy mikrofonie lub zdjęcie studia (format 1:1 i 1,91:1), bez tekstu na grafice.

**Formularz kontaktowy w reklamie (lead form):** opcjonalny test po 1–2 miesiącach. Pola: imię, e-mail, telefon, rodzaj nagrania. Daje dużo leadów, ale ich jakość bywa niższa.

### 3.7. Strony docelowe – minimum pod Ads
- Nad pierwszym przewinięciem: H1 z frazą, 1 zdanie korzyści, **odtwarzacz z 2–3 próbkami dla danej usługi**, przyciski „Zadzwoń” (`tel:`), „Napisz” (`mailto:`) i „Wyceń nagranie” (prowadzi do formularza).
- Sekcja „Lektor czy AI?” (3–4 punkty z sekcji 4).
- FAQ 5–8 pytań (czas realizacji, formaty plików, licencje, VAT, zdalna sesja, języki).
- Krótki formularz: e-mail, telefon, rodzaj nagrania, gdzie będzie emitowane, termin, tekst (opcjonalnie) i „skąd o mnie wiesz”.

### 3.8. Pomiar konwersji – GA4 + GTM (kontener GTM-KVX23RWC)

1. **Kontener.** Na nowej stronie użyj **tego samego kontenera GTM-KVX23RWC** i tej samej usługi GA4, żeby zachować historię danych. Przed wdrożeniem zrób eksport (backup) kontenera i usuń nieużywane tagi starej strony. Fragment GTM wstaw w `<head>` i `<noscript>` po `<body>` na **każdej** stronie statycznej (najlepiej w szablonie lub partialu).
2. **Zgody (obowiązkowe w UE).** Baner CMP z obsługą **Consent Mode v2** (np. Cookiebot, CookieYes, Complianz lub inny CMP certyfikowany przez Google), skonfigurowany w GTM (szablon CMP + „Ustawienia zgody”). Bez tego Google Ads w EOG mocno ograniczy pomiar i remarketing. Zalecany tryb zaawansowany (modelowanie konwersji).
3. **Tagi i reguły w GTM:**

| Zdarzenie GA4 | Reguła (trigger) w GTM | Google Ads |
|---|---|---|
| `click_phone` | Kliknięcie – tylko linki, `Click URL` zaczyna się od `tel:` | konwersja **podstawowa** „Kliknięcie tel.” (wartość np. 50 zł) |
| `click_email` | Kliknięcie – tylko linki, `Click URL` zaczyna się od `mailto:` | konwersja **podstawowa** „Kliknięcie e-mail” (wartość np. 30 zł) |
| `copy_email` | Zdarzenie niestandardowe `copy_email` (JS: nasłuch `copy` na elemencie z adresem) | dodatkowa (obserwacja) |
| `generate_lead` | **Wyświetlenie strony** `/kontakt/dziekuje/` (strona z `noindex`) **lub** zdarzenie niestandardowe `generate_lead` wysłane przez JS po udanej wysyłce | konwersja **podstawowa** „Formularz” (wartość np. 150 zł) + **konwersje rozszerzone** (e-mail z formularza) |
| `sample_play` | Zdarzenie niestandardowe z JS (`audio.addEventListener('play', …)` → `dataLayer.push({event:'sample_play', sample_name:'…'})`) | dodatkowa (sygnał zaangażowania, nie optymalizujemy pod nią) |
| – | Zasób z numerem telefonu w reklamie, połączenie ≥ 60 s | konwersja **podstawowa** „Połączenie z reklamy” |

   Przykładowe wywołanie po udanej wysyłce formularza (np. Formspree, Web3Forms, Netlify Forms):
   ```js
   window.dataLayer = window.dataLayer || [];
   dataLayer.push({ event: 'generate_lead', form_id: 'wycena', service: 'infolinia' });
   ```
4. **Google Ads.** Dodaj tag **Łącznik konwersji (Conversion Linker)** na wszystkich stronach oraz tagi „Śledzenie konwersji Google Ads” dla powyższych akcji. **Nie importuj tych samych akcji jeszcze raz z GA4**, bo konwersje liczyłyby się podwójnie. GA4 traktuj jako źródło do analiz, a Ads tagi jako źródło do optymalizacji. Połącz GA4 z Google Ads i z Search Console.
5. **Jakość leadów (opcjonalnie, po 1–2 miesiącach).** W formularzu dodaj ukryte pole `gclid` (odczyt z URL lub cookie). Zrealizowane zlecenia importuj do Ads jako konwersję offline „Zamówienie” z wartością netto. Wtedy można optymalizować pod sprzedaż, a nie tylko pod zapytania.
6. **Test.** Sprawdź wszystko w trybie podglądu GTM i Tag Assistant, w GA4 DebugView oraz w Google Ads (Cele → Konwersje → Diagnostyka). Wykonaj testowe kliknięcia tel/mailto i testową wysyłkę formularza.

---

## 4. Argumenty „lektor kontra AI” – do treści, reklam i rozmów

Krótkie, gotowe do użycia. Korzystaj z nich uczciwie: AI ma swoje zastosowania, a my pokazujemy, kiedy człowiek wygrywa.

1. **Zaufanie odbiorców.** Według badania agencji Tears of Joy opisanego przez [Instalki.pl](https://www.instalki.pl/news/internet/polacy-mowia-dosc-reklamy-ai-wywoluja-fale-rezygnacji-z-zakupow/) ponad połowa Polaków deklaruje, że reklamy zrobione przez AI wyraźnie obniżają ich zaufanie do marki, a prawie co piąty rezygnuje z zakupu. Według [IAB](https://www.iab.com/insights/the-ai-ad-gap-widens/) 82% menedżerów reklamy uważa, że konsumenci dobrze odbierają reklamy AI, a myśli tak tylko 45% konsumentów. *(Uczciwie: IAB podaje też, że dla 73% konsumentów sama informacja o użyciu AI nie zmniejsza chęci zakupu. Zaufanie bardziej zależy od jakości niż od samej etykiety.)*
   - *Do treści:* „Twoja reklama ma budować zaufanie, a nie budzić podejrzenia, że ktoś na niej oszczędzał.”
2. **Obowiązki prawne od 2 sierpnia 2026 (AI Act).** Według [Ministerstwa Cyfryzacji](https://www.gov.pl/web/cyfryzacja/ai-act--co-sie-zmienilo-2-sierpnia-2026-roku) osoby i firmy udostępniające realistyczne treści audio lub wideo wygenerowane przez AI (deepfake) muszą informować odbiorców o ich pochodzeniu. Dostawcy narzędzi AI muszą znakować treści w sposób czytelny maszynowo. Zobacz też [Gazeta Prawna – poradnik o oznaczaniu treści AI](https://www.gazetaprawna.pl/nowe-technologie/ai/artykuly/11283612,ai-act-2-sierpnia-2026-oznaczanie-deepfake-chatboty.html).
   - *Do treści:* „Nagranie lektora nie wymaga oznaczania jako treść AI. Zero wątpliwości prawnych i zero etykiet w Twojej reklamie.” *(Formułuj ostrożnie: to, czy dany głos AI wymaga oznaczenia, zależy od przypadku. Nie strasz karami, których nie potrafimy podać.)*
3. **Ryzyko sporu o głos.** W Sądzie Okręgowym w Warszawie toczy się sprawa lektora Jarosława Łukomskiego przeciwko JFC Polska o głos AI w reklamach, który miał przypominać jego głos ([Super Biznes, XI 2026](https://superbiz.se.pl/wiadomosci/sztuczna-inteligencja-na-wokandzie-precedensowa-sprawa-w-sadzie-o-glos-ai-aa-HqZH-zNzr-QwuQ.html)). Sprawa jest w toku.
   - *Do treści:* „Z lektorem wiesz, czyj to głos, na jakich polach eksploatacji i na jak długo możesz go używać. Wszystko w umowie i na fakturze.”
4. **Interpretacja i reżyseria na żywo.** Lektor rozumie, co ma sprzedać dane zdanie, i od razu zmienia akcent, tempo czy emocję. Klient może słuchać i reżyserować przez Source-Connect, Cleanfeed lub SessionLinkPRO. AI trzeba „przepromptowywać” bez gwarancji efektu.
5. **Polska wymowa.** Nazwy własne, marki, liczby, daty, skróty, odmiana, akcent wyrazowy i intonacja pytań to obszary, w których syntetyczny głos najczęściej się myli i brzmi „obco”. Słuchacz wyczuwa to podświadomie.
6. **Unikalność marki.** Głos z biblioteki AI może jednocześnie czytać reklamę Twojej konkurencji. Głos lektora kojarzy się z Twoją kampanią.
7. **Gotowe pod emisję.** Lektor dostarcza nagranie w timingu (np. równo 30 s), po masteringu i kompresji pod radio i TV, zsynchronizowane z obrazem albo w formacie dla centrali (u-Law WAV, 8 kHz). Z AI dostajesz surowy plik i resztę robisz sam.
8. **Realny koszt.** Generator bywa „za darmo”, ale kosztuje czas marketera, poprawki i ryzyko wizerunkowe. Lektor oddaje pilne nagranie nawet w ok. 4 godziny.
9. **Uczciwie o AI (buduje wiarygodność).** Do makiety, animatika czy testu wewnętrznego AI wystarczy. *Pomysł na ofertę:* „Masz makietę z głosem AI? Prześlij ją, a nagram finalną wersję w tym samym timingu.”

---

## 5. Rekomendacje techniczne SEO

### 5.1. Domena główna i przekierowania

**Rekomendacja: `https://www.blparda.com` jako jedyna domena główna, a `blparda.pl` przekierowana 301.**

Uzasadnienie:
- .com jest już kanoniczną stroną główną (blparda.pl kieruje do niej komunikatem), ma kontener GTM i adres e-mail studio@blparda.com.
- Strona ma wersję /en/ dla klientów zagranicznych, a domena .com jest neutralna geograficznie. Polska treść z `lang="pl"` i hreflang rankuje w Google.pl bez problemu.
- *Warunek do sprawdzenia przed decyzją:* w Google Search Console (raport „Linki”) i w darmowym sprawdzeniu linków (np. Ahrefs Backlink Checker) porównaj, która domena ma więcej linków zewnętrznych i wyświetleń. Jeśli .pl jest wyraźnie silniejsza, rozważ odwrotny kierunek. W polskim wyniku wyszukiwania .pl daje niewielką przewagę w CTR, ale nie jest to czynnik decydujący.

Wdrożenie:
1. **Hosting statyczny z obsługą prawdziwych 301:** Netlify, Cloudflare Pages lub Vercel (plik `_redirects` lub `vercel.json`). **GitHub Pages nie obsługuje przekierowań 301** (tylko meta refresh), więc nie nadaje się jako hosting docelowy przy migracji.
2. Wybierz jedną wersję adresu (`https://www.` – zgodnie z obecnym kanonicznym adresem) i przekieruj 301 na nią: `http://`, wersję bez `www`, `blparda.pl`, `www.blparda.pl`.
3. **Mapa przekierowań strona-do-strony.** Przeskanuj obie stare strony (np. Screaming Frog, darmowy do 500 URL), wyeksportuj adresy z GSC (Strony, Skuteczność) i przypisz każdemu staremu URL najbliższy nowy, np. stare „Lektor do infolinii” → `/lektor-infolinia/`, „Lektor do filmu i animacji” → `/lektor-film-narracja/`, „Lektor do dubbingu” → `/lektor-dubbing-zwiastuny/`, „Portfolio” → `/#probki`, „O mnie” → `/o-mnie/`, „Kontakt” → `/kontakt/`, angielska wersja .pl → `/en/`. Bez łańcuchów przekierowań i bez przekierowywania wszystkiego hurtem na stronę główną.
4. Utrzymuj domenę .pl i przekierowania **bezterminowo** (co najmniej rok, najlepiej na zawsze).
5. W GSC dla blparda.pl użyj narzędzia **„Zmiana adresu”** (wskaż blparda.com).
6. Ujednolić dane: jeden e-mail (studio@blparda.com), „ponad 15 lat” wszędzie, ten sam telefon.

Pozostałe:
- Spójny ukośnik na końcu (`/lektor-reklamy/`), `rel="canonical"` na każdej stronie, `sitemap.xml`, `robots.txt`, własna strona 404, `noindex` na `/kontakt/dziekuje/`.
- **hreflang:** `/` ↔ `/en/` (`pl`, `en`, `x-default` → `/`).
- **Dane strukturalne JSON-LD:** `Person` (Błażej Łukasz Parda, jobTitle „Lektor”, `sameAs`: Bandcamp, YouTube, LinkedIn, profile na platformach), `ProfessionalService` lub `Organization` bez adresu, z `areaServed` (Polska, świat), `telephone` i `email`. Na podstronach `Service` (z `serviceType`), `FAQPage`, `AudioObject` dla próbek i `BreadcrumbList`.
- **Próbki:** zamiast ciężkich iframe'ów Bandcamp na każdej stronie użyj własnych plików MP3 i `<audio preload="none">` z opisem (i krótką transkrypcją) każdej próbki. Bandcamp zostaw jako link lub „fasadę” ładowaną dopiero po kliknięciu. To korzystne dla Core Web Vitals i dla SEO, bo próbki stają się treścią strony.
- Open Graph i Twitter Cards, `alt` dla zdjęć, favicon, HTTPS i HSTS.
- Treść podstron usługowych: 600–1200 słów unikalnego tekstu, „Wybrane realizacje” z faktów (np. BIC, zwiastuny Spider-Man i DC Liga Super-Pets), FAQ, CTA.

### 5.2. Google Business Profile – uwaga na regulamin

- Według [wytycznych Google](https://support.google.com/business/answer/13763036?hl=en) firma kwalifikuje się do profilu tylko wtedy, gdy **ma osobisty kontakt z klientami w podanych godzinach**. Wprost wykluczone są „marki, organizacje, artyści i inne firmy działające wyłącznie online”.
- Błażej pracuje zdalnie i nie ma publicznego adresu, więc **profil ze strefą obsługi bez adresu jest ryzykowny** (zawieszenie, utrata opinii). Strefa obsługi jest przewidziana dla firm, które dojeżdżają do klienta.
- **Opcje:**
  1. Jeśli Błażej faktycznie przyjmuje klientów w studiu (np. sesje z udziałem klienta, po umówieniu), może założyć profil **z adresem studia** (widocznym).
  2. Jeśli realnie dojeżdża do klientów (np. nagrania u klienta), może założyć profil **ze strefą obsługi** i ukrytym adresem. Weryfikacja zwykle odbywa się przez nagranie wideo.
  3. Jeśli żadna z opcji nie pasuje, **lepiej nie zakładać profilu.** Frazy lektorskie i tak rzadko mają intencję lokalną. Wysiłek lepiej przeznaczyć na katalogi i linki (5.3).
- *Decyzja należy do Błażeja.* Nie podajemy w profilu nieprawdziwej strefy obsługi.

### 5.3. Katalogi, profile i linki

**Profile o wysokim priorytecie** (pojawiają się w wynikach i dają linki): Useme (bardzo widoczny w polskich wynikach dla fraz lektorskich), Bodalgo, Voices.com, Voice123, Fiverr i Upwork (dla /en/), Clutch i DesignRush (w kategorii Voiceover w Polsce dominują studia wideo, więc lektor się wyróżni), LinkedIn (profil i strona firmy), YouTube (showreel i próbki z opisami i linkami do podstron), Bandcamp (już jest, warto dodać link do nowej strony), SoundCloud.

**Polskie katalogi firm** (niski wpływ, ale spójne dane NAP): Oferteo, Panorama Firm, pkt.pl, Aleo, firmy.net.

**Linki z autorytetem:**
- Poproś agencje i klientów o podpis „Lektor: Błażej Łukasz Parda” z linkiem w opisach realizacji, na kanałach YouTube i w case studies.
- PR ekspercki na temat „lektor kontra AI”, AI Act i sprawy Łukomskiego: komentarze lub artykuły dla mediów marketingowych (Wirtualnemedia, Press.pl, NowyMarketing, Marketing przy Kawie) i występy w podcastach o marketingu i e-learningu.
- Współpraca z firmami VoIP i producentami central: poradnik „jak nagrać zapowiedzi do centrali X”, link do /lektor-infolinia/.
- Wpis gościnny o tym, „jak przygotować scenariusz e-learningu pod lektora”, na blogach branży L&D.

### 5.4. Google Search Console (i Bing)
1. Dodaj **usługi typu „Domena”** (weryfikacja przez DNS) dla `blparda.com` i `blparda.pl`.
2. Po starcie nowej strony prześlij `sitemap.xml` i sprawdź ważne URL-e w „Sprawdzeniu adresu URL” (poproś o zindeksowanie).
3. Dla .pl wykonaj „Zmianę adresu” na .com (po wdrożeniu 301).
4. Przez pierwsze 8 tygodni monitoruj co tydzień: Strony (indeksowanie, błędy 404), Skuteczność (frazy i CTR; poprawiaj title i description stron z dużą liczbą wyświetleń i niskim CTR), Core Web Vitals.
5. Połącz GSC z GA4.
6. Zaimportuj stronę do **Bing Webmaster Tools** (import z GSC zajmuje ok. 2 minut). Indeks Binga zasila też m.in. Copilota i część wyszukiwarek AI.

---

## 6. Plan wdrożenia (kolejność)

1. Tydzień 0: decyzja o domenie, mapa przekierowań, GSC (DNS), backup GTM, CMP.
2. Tydzień 1: publikacja strony (wszystkie podstrony, próbki, formularz, JSON-LD), 301, sitemap, Zmiana adresu, Bing.
3. Tydzień 1–2: GTM/GA4/Ads (konwersje i testy), konto Ads, kampanie PL (Usługi i Infolinie), potem EN.
4. Tydzień 2–6: dwa razy w tygodniu wykluczenia, testy RSA, profile na Useme, Bodalgo, Clutch i LinkedIn, pierwsze 3 wpisy na blogu (IVR – gotowe teksty, Lektor czy AI, Ile kosztuje lektor – od czego zależy cena).
5. Miesiąc 2–3: zmiana strategii na Maksymalizację konwersji, ewentualny test „lektor AI”, konwersje offline, zbieranie opinii klientów (do publikacji dopiero po ich uzyskaniu).

---

## Źródła

- Useme – profile lektorów: https://useme.com/pl/roles/contractor/kamil-m-nagrania-lektorskie,515491/ · https://useme.com/pl/roles/contractor/studio-lektorskie,127627/ · https://useme.com/en/roles/contractor/megaglos,211646/ · https://useme.com/en/roles/contractor/multilektor-pl,142854/
- Useme – zlecenia: https://useme.com/pl/jobs/nagranie-na-centrale-telefoniczna,81461/ · https://useme.com/pl/jobs/poszukuje-lektora-do-spotow-puszczanych-w-sklepie,72064/ · https://useme.com/pl/jobs/podkadanie-gosu-do-prezentacji,114564/
- Fiverr: https://fiverr.com/bartopr/record-polish-male-voiceover-for-you
- ElevenLabs: https://elevenlabs.io/pl/voice-library/ivr-voice-over · https://elevenlabs.io/pl/voice-library/elearning-voice-over
- noiz.ai: https://noiz.ai/use-cases/pl/e-learning-voice-generator · https://noiz.ai/use-cases/pl/ai-voice-radio-ads
- CloudTalk: https://www.cloudtalk.io/pl/generator-powitan-glosowych/ · https://www.cloudtalk.io/pl/blog/skrypty-ivr/
- Speechify: https://speechify.com/pl/blog/voice-over-pricing/
- Orange: https://www.orange.pl/poradnik-dla-firm/?p=3837 · Thulium: https://support.thulium.com/en/show/213
- Piotr Bajtlik: https://bajtlik.com
- Powitania.pl (DesignRush): https://www.designrush.com/agency/profile/powitania-pl-voice-over-studio
- Matinee: https://matinee.co.uk/voice-over-agency/polish/
- Clutch – voiceovers Poland: https://clutch.co/pl/agencies/video-production/voiceovers
- Bunny Studio: https://bunnystudio.com/book/presentations/male-polish/ · Upwork: https://www.upwork.com/hire/voice-talent/pl/
- Obecne strony: https://www.blparda.com · https://www.blparda.pl
- AI Act (Ministerstwo Cyfryzacji): https://www.gov.pl/web/cyfryzacja/ai-act--co-sie-zmienilo-2-sierpnia-2026-roku · Gazeta Prawna: https://www.gazetaprawna.pl/nowe-technologie/ai/artykuly/11283612,ai-act-2-sierpnia-2026-oznaczanie-deepfake-chatboty.html
- Sprawa Łukomski vs JFC Polska: https://superbiz.se.pl/wiadomosci/sztuczna-inteligencja-na-wokandzie-precedensowa-sprawa-w-sadzie-o-glos-ai-aa-HqZH-zNzr-QwuQ.html
- Badanie Tears of Joy (Instalki.pl): https://www.instalki.pl/news/internet/polacy-mowia-dosc-reklamy-ai-wywoluja-fale-rezygnacji-z-zakupow/
- IAB „The AI Ad Gap Widens”: https://www.iab.com/insights/the-ai-ad-gap-widens/
- Google Business Profile – wytyczne: https://support.google.com/business/answer/13763036?hl=en
