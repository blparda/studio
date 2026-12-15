// Treści wspólne: usługi, klienci, FAQ. Czysty Polski, fakty wyłącznie z docs/fakty-o-firmie.md.

export const clients = ['BIC', 'Klarna', 'Energa', 'Marvel', 'Warner Bros.', 'Cartoon Network', 'Wise', 'Kingston', 'DHL Express', 'L’Oréal', 'Renault Group', 'Danone Nutricia', 'Hertz', 'Ochnik', 'Josera', 'HILTI', 'Garmin', 'Autodesk', 'Shell', 'PKN Orlen', 'Pizza Hut', 'Subway', 'E. Wedel', 'Milka', 'Honda', 'BNP Paribas', 'Payback', 'Allegro', 'Netia', 'Plus', 'HBO GO', 'Rakuten TV', 'home.pl', 'Dekoral', 'Qarson', 'Gratka', 'RMF FM', 'RMF MAXXX', 'Radio Eska', 'Polskie Radio', 'TV4'];

export const services = [
  {
    key: 'reklamy',
    slug: 'lektor-reklamy',
    nav: 'Lektor do reklamy',
    listText: 'Spoty radiowe, reklamy telewizyjne, wideo na YouTubie i w mediach społecznościowych. Mogę też przygotować całą reklamę: tekst, muzykę i miks pod emisję.',
    formType: 'Reklama radiowa / TV / internet',
    album: 'portfolio',
    title: 'Lektor do reklamy radiowej, TV i internetowej – B. Ł. Parda',
    description: 'Lektor do reklamy radiowej, TV i internetowej: niski, ciepły męski głos, ponad 15 lat w radiu. Spot zwykle tego samego lub następnego dnia. Posłuchaj.',
    h1: 'Lektor do reklamy radiowej, telewizyjnej i internetowej',
    lead: 'Niski, ciepły męski głos, który słuchacz zapamiętuje. Nagrywam spoty po polsku i angielsku dla radia, telewizji, YouTube’a i mediów społecznościowych – sam głos albo cała produkcja spotu radiowego: tekst, muzyka i miks pod emisję.',
    proof: 'Lektor radiowy i telewizyjny od ponad 15 lat. Nagrywałem m.in. dla Klarny, BIC, BNP Paribas, Allegro, RMF FM i Polskiego Radia. Zwykle oddaję nagranie tego samego lub następnego dnia.',
    intro: `<p>Szukasz lektora do reklamy, który brzmi naturalnie, a nie jak odczytany komunikat? Przez ponad 15 lat przeczytałem tysiące tekstów reklamowych. Nagrywałem dla RMF FM, Radia Eska i Polskiego Radia oraz dla marek takich jak Klarna, BIC, Milka, E. Wedel czy Allegro. Wiem, jak zmieścić komunikat w 30 sekundach i gdzie położyć akcent, żeby nazwa marki i numer telefonu zostały w głowie.</p>`,
    bullets: ['spoty radiowe: ogólnopolskie i lokalne', 'reklamy TV i VOD', 'reklamy na YouTubie, Facebooku, Instagramie i TikToku', 'reklamy w sklepach, galeriach i środkach transportu', 'dubbing reklam zagranicznych i synchronizacja z obrazem', 'wersje 15-, 20-, 30- i 60-sekundowe z jednego tekstu', 'nagrania po polsku i angielsku'],
    extraTitle: 'Produkcja spotu radiowego: od tekstu do pliku pod emisję',
    extra: `<p>Jeśli nie masz jeszcze tekstu, pomogę go napisać. Dobiorę muzykę i efekty z licencjonowanej biblioteki, zmiksuję i zmasteruję nagranie tak, żeby brzmiało głośno i czysto na antenie. Dostajesz plik gotowy do wysłania do rozgłośni.</p>
<h2>Jaki głos do reklamy wybrać?</h2>
<p>Głos lektora mówi o marce tyle samo co tekst. Zanim wybierzesz lektora do reklamy, zastanów się, co słuchacz ma poczuć:</p>
<ul>
<li><strong>zaufanie</strong> – spokojny, ciepły głos sprawdza się w reklamach banków, ubezpieczeń, leków i marek premium,</li>
<li><strong>pośpiech i okazję</strong> – szybsze tempo i więcej energii pasują do promocji, wyprzedaży i ofert ograniczonych w czasie,</li>
<li><strong>sympatię</strong> – lekki ton z uśmiechem w głosie pasuje do produktów codziennych, jedzenia i marek dla rodzin,</li>
<li><strong>siłę</strong> – niski, mocny głos dobrze niesie motoryzację, technologię i zwiastuny.</li>
</ul>
<p>Mój głos jest niski i ciepły, ale w jednej sesji nagrywam kilka interpretacji tego samego tekstu. Jeśli reklama potrzebuje innej barwy głosu albo lektora w innym języku, zaproponuję głos z <a href="/bank-glosow/">banku głosów</a>.</p>
<h2>Co przesłać do wyceny reklamy</h2>
<ul>
<li>gdzie reklama będzie emitowana: radio lokalne lub ogólnopolskie, telewizja, internet, media społecznościowe, sklep,</li>
<li>jak długo będzie emitowana (okres licencji),</li>
<li>długość spotu albo tekst – tekst nie jest potrzebny do wyceny,</li>
<li>czy potrzebujesz samego głosu, czy gotowej reklamy z muzyką i miksem,</li>
<li>termin.</li>
</ul>
<p>Na tej podstawie podam konkretną kwotę netto (doliczam 23% VAT). Więcej o tym, <a href="/cennik/">od czego zależy cena nagrania</a>.</p>`,
    faq: [
      { q: 'Ile kosztuje nagranie spotu radiowego?', a: 'Cena zależy przede wszystkim od pola eksploatacji (radio lokalne, ogólnopolskie, internet, TV), okresu licencji i długości tekstu. Napisz, gdzie i jak długo spot będzie emitowany, a podam konkretną kwotę. Więcej na stronie <a href="/cennik/">Cena i wycena</a>.' },
      { q: 'Ile słów zmieści się w spocie 30-sekundowym?', a: 'Orientacyjnie 55–70 słów w naturalnym tempie. Szczegóły i tabela dla innych długości w artykule <a href="/blog/jak-napisac-tekst-spotu-radiowego/">jak napisać tekst spotu radiowego</a>.' },
      { q: 'Czy mogę reżyserować nagranie na żywo?', a: 'Tak. Łączymy się przez Source-Connect, Cleanfeed lub SessionLinkPRO – słyszysz nagranie w jakości studyjnej i od razu mówisz, co zmienić.' },
      { q: 'Czy dodasz muzykę i efekty?', a: 'Tak, korzystam z licencjonowanej biblioteki muzyki i efektów. Mogę też podłożyć głos pod Twoją muzykę i dopasować timing do obrazu.' },
    ],
    related: ['jak-napisac-tekst-spotu-radiowego', 'ile-kosztuje-lektor', 'lektor-ai-czy-prawdziwy-lektor'],
  },
  {
    key: 'infolinia',
    slug: 'lektor-infolinia',
    nav: 'Zapowiedzi na infolinię (IVR)',
    listText: 'Powitania, menu wyboru, komunikaty oczekiwania i poza godzinami pracy. Po polsku i angielsku, w formacie gotowym do wgrania na centralę.',
    formType: 'Zapowiedzi na infolinię (IVR)',
    album: 'infolinia',
    title: 'Zapowiedzi telefoniczne i nagrania na infolinię (IVR)',
    description: 'Zapowiedzi telefoniczne i komunikaty głosowe na infolinię: powitanie, menu IVR, czekanie. Lektor PL i EN, pliki gotowe do wgrania do centrali.',
    h1: 'Nagrania na infolinię, zapowiedzi telefoniczne i IVR',
    lead: 'Pierwszy głos, który słyszy Twój klient, kiedy dzwoni do firmy. Nagrywam powitania, menu wyboru i komunikaty dla central telefonicznych i call center – po polsku i angielsku, w formacie gotowym do wgrania.',
    proof: 'Lektor radiowy i telewizyjny od ponad 15 lat. Nagrywałem zapowiedzi m.in. dla firm Hertz i 1Core. Pliki u-Law WAV, 8 bit, 8 kHz, mono gotowe do wgrania. Pilne – nawet w ok. 4 godziny (dni robocze 10:00–21:00).',
    intro: `<p>Dobra zapowiedź telefoniczna jest krótka, spokojna i zrozumiała za pierwszym razem. Nagrywanie komunikatów głosowych do centrali telefonicznej to u mnie codzienna praca: komunikaty nagrywam z podkładem muzycznym, z logo dźwiękowym albo sam głos. Każdy plik dostajesz z poprawnymi parametrami technicznymi – najczęściej centrale wymagają formatu <strong>u-Law WAV, 8 bit, 8 kHz, mono</strong>, ale przygotuję też A-Law, MP3 czy inny format, który wskaże Twój dostawca.</p>`,
    bullets: ['zapowiedzi dla call center i biur obsługi klienta', 'powitanie i informacja o nagrywaniu rozmów', 'menu wyboru (IVR) z opcjami dla działów', 'komunikaty oczekiwania i muzyka na czekanie', 'komunikaty poza godzinami pracy, na weekendy i święta', 'poczta głosowa', 'wersje polska i angielska'],
    extraTitle: 'Nie masz jeszcze tekstu?',
    extra: `<p>Przygotowałem <a href="/blog/zapowiedzi-na-infolinie-przyklady/">gotowe wzory zapowiedzi na infolinię</a>, które możesz dopasować do swojej firmy.</p>`,
    faq: [
      { q: 'W jakim formacie dostanę nagrania na centralę?', a: 'W takim, jakiego wymaga Twoja centrala. Najczęściej jest to u-Law WAV, 8 bit, 8 kHz, mono. Jeśli nie wiesz, zapytaj dostawcę centrali albo przeczytaj <a href="/blog/format-plikow-centrala-telefoniczna/">poradnik o formatach plików</a>.' },
      { q: 'Jak szybko nagrasz zapowiedzi?', a: 'Krótkie komunikaty zwykle oddaję tego samego lub następnego dnia roboczego. W pilnej sytuacji – nawet w ok. 4 godziny w dni robocze.' },
      { q: 'Czy nagrasz też wersję angielską?', a: 'Tak, nagrywam po polsku i angielsku. Przy innych językach współpracuję z lektorami zagranicznymi z <a href="/bank-glosow/">banku głosów</a>.' },
      { q: 'Czy mogę dodać muzykę na czekanie?', a: 'Tak. Dobiorę licencjonowaną muzykę albo zmiksuję głos z Twoim podkładem lub logo dźwiękowym.' },
    ],
    related: ['zapowiedzi-na-infolinie-przyklady', 'nagrywanie-komunikatow-glosowych', 'komunikat-o-nagrywaniu-rozmow', 'format-plikow-centrala-telefoniczna', 'ile-kosztuje-lektor'],
  },
  {
    key: 'elearning',
    slug: 'lektor-e-learning',
    nav: 'E-learning i szkolenia',
    listText: 'Kursy online, szkolenia BHP i produktowe, onboarding, audioprzewodniki. Równe tempo, czytelna dykcja, timing pod slajdy.',
    formType: 'E-learning / szkolenie',
    album: 'narracja',
    title: 'Lektor e-learning – narracja do szkoleń i kursów online',
    description: 'Lektor e-learning: narracja do kursów online, szkoleń i prezentacji po polsku i angielsku. Timing pod moduły, postprodukcja i szybka realizacja.',
    h1: 'Lektor e-learning – narracja do szkoleń i kursów online',
    lead: 'Narracja, której słucha się przez cały moduł, a nie tylko pierwszy slajd. Nagrywam kursy online, szkolenia firmowe, prezentacje i filmy szkoleniowe – po polsku i angielsku, z równym tempem, dbałością o wymowę i plikami podzielonymi tak, jak potrzebujesz.',
    proof: 'Lektor radiowy i telewizyjny od ponad 15 lat. Narracje m.in. dla SolarEdge, DHL Express, Renault Group i Grupy Eurocash. Pliki nazwane według slajdów.',
    intro: `<p>W e-learningu głos pracuje dłużej niż w reklamie: kursant słucha go przez kilkanaście, czasem kilkadziesiąt minut. Dlatego stawiam na naturalną, spokojną narrację, poprawną wymowę terminów branżowych i nazw obcych oraz stałe brzmienie we wszystkich modułach – także wtedy, gdy kurs aktualizujesz po kilku miesiącach.</p>`,
    bullets: ['kursy e-learningowe (SCORM, LMS, platformy kursowe)', 'szkolenia BHP, compliance i produktowe', 'onboarding nowych pracowników', 'webinary i prezentacje szkoleniowe', 'audioprzewodniki po muzeach i wystawach', 'podział nagrań na pliki według slajdów lub scen', 'synchronizacja z animacją lub z wersją obcojęzyczną'],
    extraTitle: 'Spójne brzmienie całego kursu',
    extra: `<p>Nagrywam w tym samym studiu, na tym samym mikrofonie i z tymi samymi ustawieniami, więc moduł dograny po kilku miesiącach brzmi jak reszta kursu. Wymowę terminów branżowych i nazw ustalamy na początku – potem brzmi tak samo w każdym module.</p>`,
    faq: [
      { q: 'Jak wyceniasz nagranie e-learningu?', a: 'Głównie według długości tekstu (strona A4 to 1800 znaków ze spacjami) i pola eksploatacji, np. szkolenie wewnętrzne lub kurs sprzedawany publicznie. Ceny podaję netto – doliczam do nich 23% VAT i wystawiam fakturę VAT.' },
      { q: 'Czy podzielisz nagranie na pliki według slajdów?', a: 'Tak. Pliki nazywam zgodnie z Twoim skryptem, więc od razu wgrywasz je do programu, w którym tworzysz kurs.' },
      { q: 'Czy nagrasz kurs po angielsku?', a: 'Tak, nagrywam także po angielsku. Inne języki zapewniam we współpracy z lektorami zagranicznymi z <a href="/bank-glosow/">banku głosów</a>.' },
      { q: 'A co, jeśli za pół roku zmienimy treść kursu?', a: 'Nagram poprawione fragmenty w tym samym studiu i na tym samym sprzęcie, więc brzmienie będzie spójne z resztą kursu.' },
    ],
    related: ['jak-przygotowac-tekst-dla-lektora', 'lektor-ai-czy-prawdziwy-lektor', 'ile-kosztuje-lektor'],
  },
  {
    key: 'narracja',
    slug: 'lektor-film-narracja',
    nav: 'Narracja do filmów i prezentacji',
    listText: 'Filmy firmowe, dokumentalne, animacje, prezentacje produktowe i audiobooki. Także synchronizacja z istniejącym filmem.',
    formType: 'Film / narracja / prezentacja',
    album: 'narracja',
    title: 'Lektor do filmu – narracja do filmów firmowych i animacji',
    description: 'Lektor do filmu firmowego, promocyjnego, animacji i dokumentu. Narracja zsynchronizowana z obrazem, zdalna reżyseria na żywo. Posłuchaj próbek.',
    h1: 'Lektor do filmu – narracja do filmów firmowych, animacji i dokumentów',
    lead: 'Filmy firmowe, dokumenty, animacje explainer, prezentacje produktowe i audiobooki. Nagrywam narrację po polsku i angielsku i dopasowuję ją do obrazu – także do filmu, który ma już wersję obcojęzyczną.',
    proof: 'Lektor radiowy i telewizyjny od ponad 15 lat. Narracje m.in. dla BNP Paribas, DHL Express, L’Oréal i Kingston. Zdalna reżyseria na żywo: Source-Connect, Cleanfeed, SessionLinkPRO.',
    intro: `<p>Narracja w filmie prowadzi widza: nadaje tempo, buduje napięcie albo zaufanie. Nagrywam z podkładem muzycznym, z logo dźwiękowym lub sam głos – w zależności od tego, czy montaż robisz sam, czy chcesz dostać gotową ścieżkę.</p>`,
    bullets: ['filmy firmowe i wizerunkowe', 'filmy dokumentalne i reportaże', 'animacje explainer i motion design', 'prezentacje produktowe i targowe', 'audiobooki i podcasty', 'lokalizacja filmów: synchronizacja z oryginalnym lektorem'],
    extraTitle: 'Zdalnie, z całego świata',
    extra: `<p>Agencje i studia z zagranicy mogą podłączyć się do sesji przez Source-Connect, Cleanfeed lub SessionLinkPRO. Reżyser słyszy nagranie na żywo w jakości studyjnej, a ja wprowadzam poprawki od ręki.</p>`,
    faq: [
      { q: 'Czy zsynchronizujesz narrację z moim filmem?', a: 'Tak. Wyślij film lub wersję roboczą z kodem czasowym (timecode), a nagram narrację dopasowaną do obrazu.' },
      { q: 'Czy dostanę sam głos, czy gotowy miks?', a: 'Jak wolisz: sam głos do Twojego montażu albo gotową ścieżkę z muzyką i efektami.' },
      { q: 'Czy nagrywasz audiobooki?', a: 'Tak. Przy dłuższych formach ustalamy harmonogram i sposób dostarczania rozdziałów. Szczegóły na stronie <a href="/lektor-audiobook/">lektor do audiobooka</a>.' },
    ],
    related: ['jak-przygotowac-tekst-dla-lektora', 'ile-kosztuje-lektor', 'lektor-ai-czy-prawdziwy-lektor'],
  },
  {
    key: 'dubbing',
    slug: 'lektor-dubbing-zwiastuny',
    nav: 'Dubbing i zwiastuny filmowe',
    listText: 'Zwiastuny kinowe, dubbing reklam i postaci animowanych. Mój głos słychać m.in. w zwiastunie „Spider-Man: Bez drogi do domu”.',
    formType: 'Dubbing / zwiastun',
    album: 'portfolio',
    title: 'Lektor zwiastunów i dubbing reklam – Błażej Łukasz Parda',
    description: 'Lektor zwiastunów kinowych i dubbing reklam. Głos m.in. zwiastuna „Spider-Man: Bez drogi do domu”. Synchronizacja z obrazem i z obcojęzycznym lektorem.',
    h1: 'Lektor zwiastunów i dubbing reklam',
    lead: 'Niski głos, który niesie zwiastun kinowy, i postacie, które dają się polubić od pierwszej kwestii.',
    proof: 'Głos polskiego zwiastuna „Spider-Man: Bez drogi do domu” i zwiastuna „DC Liga Super-Pets” (Warner Bros.). Spoty dla Cartoon Network. Ponad 15 lat w radiu i telewizji.',
    intro: `<p>Nagrywałem narrację do zwiastuna filmu <strong>„Spider-Man: Bez drogi do domu”</strong> oraz zwiastun <strong>„DC Liga Super-Pets”</strong> dla Warner Bros. W dubbingowanych reklamach byłem już pchłą, psem i kleszczem – i każda z tych postaci miała swój charakter. Pracuję z obrazem, pilnuję synchronizacji ruchu ust i timingu.</p>`,
    bullets: ['lektor zwiastunów kinowych i VOD', 'dubbing reklam i spotów zagranicznych', 'głosy postaci animowanych', 'gry i aplikacje', 'zapowiedzi stacji i programów', 'synchronizacja z obrazem (lip-sync, timing)'],
    extraTitle: 'Produkcje międzynarodowe',
    extra: `<p>Pracowałem przy reklamie telewizyjnej BIC, realizowanej w Londynie, Warszawie i Bukareszcie. Z Twoim zespołem też mogę pracować zdalnie – przez Source-Connect, Cleanfeed lub SessionLinkPRO.</p>`,
    faq: [
      { q: 'Czy nagrywasz głosy postaci animowanych?', a: 'Tak, użyczam głosu postaciom prawdziwym i bajkowym – w reklamach, animacjach i grach.' },
      { q: 'Jak wygląda praca nad zwiastunem?', a: 'Dostaję obraz i tekst, nagrywam kilka interpretacji, a przy sesji zdalnej reżyser wybiera wersję na żywo.' },
      { q: 'Czy możesz nagrać polską wersję zagranicznej reklamy?', a: 'Tak, dopasowuję polski tekst do oryginalnego timingu i ruchu ust.' },
    ],
    related: ['lektor-ai-czy-prawdziwy-lektor', 'jak-napisac-tekst-spotu-radiowego', 'ile-kosztuje-lektor'],
  },
  {
    key: 'audiobook',
    slug: 'lektor-audiobook',
    nav: 'Audiobooki',
    inHomeList: false,
    listText: 'Nagranie audiobooka dla autora lub wydawnictwa: narracja, montaż i mastering. Spokojne tempo, którego słucha się do ostatniego rozdziału.',
    formType: 'Audiobook',
    album: 'narracja',
    title: 'Lektor do audiobooka – nagranie audiobooka | B. Ł. Parda',
    description: 'Nagranie audiobooka z prawdziwym lektorem: narracja, montaż i mastering. Dla autorów i wydawnictw. Wycena według długości tekstu. Posłuchaj próbek.',
    h1: 'Lektor do audiobooka – nagranie audiobooka dla autorów i wydawnictw',
    lead: 'Książka, której chce się słuchać do ostatniego rozdziału. Nagrywam audiobooki po polsku i angielsku – narrację, montaż i mastering – tak, żeby pliki były gotowe do publikacji.',
    proof: 'Lektor radiowy i telewizyjny od ponad 15 lat. Nagrałem m.in. całą serię audiobooków dla dzieci „Ja i mój pies”. Narracje także dla BNP Paribas, DHL Express i L’Oréal.',
    intro: `<p>Audiobook to najdłuższa forma, jaką nagrywa lektor: kilka, czasem kilkanaście godzin jednego głosu. Dlatego liczy się nie tylko barwa, ale też równe tempo, poprawna wymowa i stałe brzmienie od pierwszego do ostatniego rozdziału. Całą książkę nagrywam w tym samym studiu, na tym samym mikrofonie i z tymi samymi ustawieniami.</p>`,
    bullets: ['książki i serie dla dzieci', 'powieści i literatura faktu', 'poradniki i książki biznesowe', 'książki wydawane samodzielnie (self-publishing)', 'reportaże i biografie', 'audiobooki po polsku i angielsku', 'montaż i mastering', 'pliki podzielone na rozdziały'],
    termNote: 'Termin zależy od długości książki – przy dłuższych formach ustalamy harmonogram nagrań i dostarczania rozdziałów.',
    extraTitle: 'Ile kosztuje nagranie audiobooka?',
    extra: `<p>Audiobook wyceniam głównie według długości tekstu. Najprościej podać liczbę znaków ze spacjami (strona A4 to ok. 1800 znaków) albo przesłać plik książki. Znaczenie ma też, gdzie i jak audiobook będzie udostępniany. Ceny podaję netto, doliczam 23% VAT i wystawiam fakturę VAT. Więcej na stronie <a href="/cennik/">Cena i wycena</a>.</p>`,
    faq: [
      { q: 'Czy muszę wysłać całą książkę, żeby dostać wycenę?', a: 'Nie. Wystarczy liczba znaków lub stron i informacja, gdzie audiobook będzie dostępny. Krótki fragment przyda się, żebyśmy ustalili tempo i styl narracji.' },
      { q: 'Jak długo trwa nagranie audiobooka?', a: 'To zależy od długości książki. Przy dłuższych formach ustalamy harmonogram i sposób dostarczania rozdziałów – termin podam w wycenie.' },
      { q: 'W jakim formacie dostanę pliki?', a: 'Najczęściej WAV lub MP3, podzielone na rozdziały i nazwane tak, jak potrzebujesz. Jeśli serwis, w którym publikujesz audiobook, ma swoje wymagania techniczne, przygotuję pliki zgodnie z nimi.' },
      { q: 'Jak ustalamy wymowę imion i nazw?', a: 'Przed nagraniem przysyłasz listę imion, nazw własnych i trudnych słów, a ja dopytuję o wszystko, co budzi wątpliwości. Wymowa jest potem taka sama w całej książce.' },
      { q: 'Czy nagrasz audiobook po angielsku?', a: 'Tak, nagrywam po polsku i angielsku. Inne języki zapewniam we współpracy z <a href="/bank-glosow/">bankiem głosów</a>.' },
    ],
    related: ['jak-przygotowac-tekst-dla-lektora', 'ile-kosztuje-lektor', 'lektor-ai-czy-prawdziwy-lektor'],
  },
  {
    key: 'bank',
    slug: 'bank-glosow',
    nav: 'Bank głosów – inni lektorzy i języki',
    inHomeList: false,
    listText: 'Potrzebujesz innego głosu albo innego języka? Dobiorę lektora z banku głosów, z którym współpracuję – polskiego lub zagranicznego.',
    formType: 'Bank głosów – inny lektor lub język',
    album: 'portfolio',
    playerTitle: 'Mój głos – próbki',
    title: 'Bank głosów – lektorzy polscy i zagraniczni | B. Ł. Parda',
    description: 'Bank głosów: dobiorę lektora do briefu – polskiego lub zagranicznego, od angielskiego po fiński. Napisz, czego szukasz, a zaproponuję głosy i wycenę.',
    h1: 'Bank głosów – dobiorę lektora do Twojego projektu',
    lead: 'Potrzebujesz innego głosu niż mój albo nagrania w innym języku? Opisz projekt, a dobiorę lektora z banku głosów, z którym współpracuję – polskiego lub zagranicznego, od angielskiego po fiński. Jeden kontakt zamiast szukania każdego lektora osobno.',
    proof: 'Lektor radiowy i telewizyjny od ponad 15 lat. Głos dobieram do briefu: rodzaju nagrania, odbiorców i języka. Sam nagrywam po polsku i angielsku.',
    intro: `<p>Agencje i firmy często szukają kilku głosów naraz: innego do reklamy, innego do infolinii, wersji w kilku językach. Współpracuję z bankiem głosów, więc nie musisz sam szukać lektorów i porównywać próbek. Opisz projekt, a ja zaproponuję głosy, które do niego pasują.</p>`,
    bulletsTitle: 'W czym pomogę',
    bullets: ['dobór głosu do briefu i odbiorców', 'lektorzy polscy i zagraniczni', 'nagrania w językach od angielskiego po fiński', 'wersje językowe tej samej reklamy, infolinii lub szkolenia', 'mój głos po polsku i angielsku, gdy pasuje do projektu'],
    termNote: 'Termin i cena zależą od wybranego lektora i języka – podam je w propozycji, zanim cokolwiek zamówisz.',
    extraTitle: 'Kiedy warto skorzystać z banku głosów',
    extra: `<ul><li>potrzebujesz nagrania w języku, w którym sam nie nagrywam,</li><li>szukasz innej barwy głosu niż moja,</li><li>w jednym projekcie potrzebujesz kilku różnych głosów,</li><li>wolisz jeden kontakt zamiast szukać każdego lektora osobno.</li></ul>`,
    faq: [
      { q: 'W jakich językach mogę zamówić nagranie?', a: 'Sam nagrywam po polsku i angielsku. W innych językach współpracuję z lektorami zagranicznymi z banku głosów – od angielskiego po fiński. Napisz, jakiego języka potrzebujesz, a sprawdzę dostępne głosy.' },
      { q: 'Ile kosztuje lektor z banku głosów?', a: 'Cena zależy od lektora, języka, długości tekstu i pola eksploatacji. Podaję ją w propozycji, zanim cokolwiek zamówisz. Ogólne zasady wyceny opisuję na stronie <a href="/cennik/">Cena i wycena</a>.' },
      { q: 'Czy mogę posłuchać próbek przed wyborem?', a: 'Tak. Razem z propozycją głosów przesyłam próbki, żebyś mógł wybrać.' },
      { q: 'Czy mogę połączyć Twój głos z innymi lektorami?', a: 'Tak. Mój głos po polsku lub angielsku możesz połączyć z innymi lektorami, np. w wersjach językowych tej samej reklamy czy infolinii.' },
    ],
    related: ['ile-kosztuje-lektor', 'jak-przygotowac-tekst-dla-lektora', 'lektor-ai-czy-prawdziwy-lektor'],
  },
];

export const homeFaq = [
  { q: 'Ile kosztuje nagranie lektorskie?', a: 'Cena zależy od pola eksploatacji (internet, social media, radio, TV, sklep, środki transportu), długości tekstu (strona A4 to 1800 znaków ze spacjami), okresu licencji, a przy lektorach zagranicznych – od języka. Ceny podaję netto, doliczam 23% VAT i wystawiam fakturę VAT. Szczegóły na stronie <a href="/cennik/">Cena i wycena</a>.' },
  { q: 'Jak szybko dostanę nagranie?', a: 'Popularne nagrania oddaję zwykle tego samego lub następnego dnia. Pilne zlecenia – nawet w ok. 4 godziny w dni robocze między 10:00 a 21:00.' },
  { q: 'Czy muszę wysłać tekst, żeby dostać wycenę?', a: 'Nie. Wystarczy, że napiszesz, co nagrywamy, mniej więcej jak długi jest tekst i gdzie nagranie będzie emitowane.' },
  { q: 'Czy mogę słuchać i reżyserować nagranie na żywo?', a: 'Tak. Łączymy się przez Source-Connect, Cleanfeed lub SessionLinkPRO – słyszysz nagranie w jakości studyjnej i na bieżąco wprowadzamy zmiany.' },
  { q: 'Czy nagrywasz w innych językach?', a: 'Sam nagrywam po polsku i angielsku. Przy innych językach – od niemieckiego po fiński – współpracuję z lektorami zagranicznymi i dobieram głos do briefu.' },
  { q: 'W jakim formacie dostanę pliki?', a: 'W takim, jakiego potrzebujesz: WAV, MP3, pliki pod emisję radiową lub telewizyjną, a dla central telefonicznych najczęściej u-Law WAV, 8 bit, 8 kHz, mono.' },
  { q: 'Czy lektor AI nie wystarczy?', a: 'Do roboczej wersji czasem tak. Gdy nagranie ma sprzedawać, budować zaufanie do marki albo wymaga interpretacji i poprawek na żywo, człowiek wygrywa. Piszę o tym uczciwie w artykule <a href="/blog/lektor-ai-czy-prawdziwy-lektor/">lektor AI czy prawdziwy lektor</a>.' },
];

export const works = [
  { t: 'Zwiastun „Spider-Man: Bez drogi do domu”', d: 'Narracja polskiego zwiastuna filmu Marvela.' },
  { t: 'Zwiastun „DC Liga Super-Pets”', d: 'Lektor zwiastuna filmu Warner Bros.' },
  { t: 'Reklama telewizyjna BIC', d: 'Produkcja realizowana w Londynie, Warszawie i Bukareszcie.' },
  { t: 'Seria dubbingowanych reklam', d: 'Głosy pchły, psa i kleszcza – trzy postacie, trzy charaktery.' },
];

export const versus = [
  ['Interpretacja', 'Poprawnie przeczytany tekst, ale akcenty są uśrednione.', 'Akcent tam, gdzie ma sprzedawać: nazwa marki, oferta, numer telefonu.'],
  ['Poprawki', 'Generujesz kolejne wersje i liczysz, że któraś trafi.', 'Mówisz, co zmienić – także na żywo przez Source-Connect lub Cleanfeed.'],
  ['Nazwy, liczby, skróty', 'Częste potknięcia w odmianie, nazwach własnych i anglicyzmach.', 'Sprawdzam wymowę przed nagraniem i pytam, gdy coś budzi wątpliwość.'],
  ['Odbiór słuchacza', 'Część słuchaczy rozpoznaje syntezę mowy i ufa jej mniej.', 'Naturalny głos, któremu się wierzy – to buduje zaufanie do marki.'],
  ['Prawa do głosu', 'Zależą od regulaminu narzędzia i mogą się zmienić.', 'Jasna licencja na konkretne pola eksploatacji i okres.'],
  ['Gotowy plik', 'Zwykle sam głos.', 'Głos z muzyką, efektami i masteringiem, w formacie pod radio, TV lub centralę.'],
];

// Portfolio wideo. yt = YouTube ID, vimeo = Vimeo ID (+ thumb). cat: kulisy | reklamy | zwiastuny | narracja
const VC = 'https://i.vimeocdn.com/video/';
export const videoCats = [
  { key: 'reklamy', title: 'Reklamy telewizyjne i internetowe', lead: 'Gotowe spoty z moim głosem, opublikowane przez marki.' },
  { key: 'zwiastuny', title: 'Zwiastuny, dubbing i animacje', lead: 'Zwiastuny kinowe, dubbingowane reklamy i spoty dla Cartoon Network.' },
  { key: 'narracja', title: 'Filmy firmowe, szkoleniowe i promocyjne', lead: 'Narracja do filmów wizerunkowych, szkoleń i materiałów promocyjnych.' },
  { key: 'kulisy', title: 'Za kulisami: tak powstaje nagranie', lead: 'Krótkie filmy z mojego studia – widać i słychać, jak powstaje nagranie.' },
];
// Podpis na stronie: <strong>brand</strong> title – dlatego title nie powtarza marki. titleEn = podpis na /en/ (wymagany dla homeVideos).
export const videos = [
  { yt: 'mxCtQiqP2wo', cat: 'kulisy', brand: 'Wise', title: 'Nagranie reklamy – zza kulis studia' },
  { yt: 'OhxAq7dFSSU', cat: 'kulisy', brand: 'Wynajem aut', title: 'Nagranie dla firmy wynajmującej samochody' },
  { yt: 'IHS0-VjxHfc', cat: 'kulisy', brand: 'Perfumy', title: 'Tak nagrywam głos do reklamy perfum' },
  { yt: 'qypBzSIXG1w', cat: 'kulisy', brand: 'Klarna', title: 'Za kulisami: nagrywam głos do reklamy' },
  { yt: 'tE3UcIaHJV8', cat: 'kulisy', brand: 'BIC', title: 'Nagrywam głos do reklamy telewizyjnej' },
  { yt: '0BRnlsgDWic', cat: 'kulisy', brand: 'Kingston', title: 'Tak nagrywam głos do reklamy' },
  { yt: 'q0spNqD8zrA', cat: 'kulisy', brand: 'Ochnik', title: 'Nagrywam głos do reklamy' },
  { yt: 'HONJNcSQsUs', cat: 'kulisy', brand: 'Preparaty dla zwierząt', title: 'Nagrywam głos do reklamy preparatów dla zwierząt' },
  { yt: 'seB7-Enls5E', cat: 'kulisy', brand: 'Produkty eko', title: 'Lektor w akcji – reklama ekologicznych produktów' },
  { yt: '6_NN9ZTlnLA', cat: 'kulisy', brand: 'Corn Flakes', title: 'Nagrywam głos do reklamy płatków' },
  { yt: 'zrqgEWDfaJ0', cat: 'kulisy', brand: 'Marled', title: 'Nagranie lektorskie w studiu' },
  { yt: 'TuLLoXWm_Kc', cat: 'zwiastuny', brand: 'Marvel', title: 'Zwiastun „Spider-Man: Bez drogi do domu”' },
  { yt: '3EGUQuwByRo', cat: 'zwiastuny', brand: 'Warner Bros.', title: 'Zwiastun „DC Liga Super-Pets”' },
  { yt: 'q-QKk34p4Cg', cat: 'zwiastuny', brand: 'Zwiastun kinowy', title: '„Black Adam” – nagrywam głos do zwiastuna' },
  { yt: 'qYdhSPgY2FI', cat: 'zwiastuny', brand: 'Dubbing reklamy', title: 'Gram psa, pchłę, kleszcza i lektora' },
  { yt: 'f4KyLn8tEig', cat: 'zwiastuny', brand: 'Fiprex DUO', title: 'Pchły w szkole – dubbingowana reklama' },
  { yt: '0O2CAU0Mflk', cat: 'zwiastuny', brand: 'Fiprex DUO', title: 'Reklama z dubbingiem postaci' },
  { yt: 'AB5g9hcgaOI', cat: 'zwiastuny', brand: 'Cartoon Network', title: 'LEGO DREAMZzz – zapowiedź serialu', titleEn: 'LEGO DREAMZzz – series promo' },
  { yt: 'mmZvA8YnQ2I', cat: 'zwiastuny', brand: 'Cartoon Network', title: 'Bakugan – zapowiedź turnieju' },
  { yt: 'LUDrM2IYvtA', cat: 'zwiastuny', brand: 'Cartoon Network', title: 'Tech Deck: Tytani Fingerboardingu' },
  { id: 'irobot-roomba', mp4: '/media/irobot-roomba.mp4', thumb: '/media/irobot-roomba.jpg', cat: 'zwiastuny', brand: 'iRobot', title: 'Roomba Combo j7+ – reklama z dubbingiem postaci', titleEn: 'Roomba Combo j7+ – commercial with dubbed characters' },
  { id: 'klarna-tv', mp4: '/media/klarna.mp4', thumb: '/media/klarna.jpg', cat: 'reklamy', brand: 'Klarna', title: 'Spot telewizyjny', titleEn: 'TV commercial' },
  { id: 'bic-tv', mp4: '/media/bic-tv.mp4', thumb: '/media/bic-tv.jpg', cat: 'reklamy', brand: 'BIC', title: 'Reklama telewizyjna', titleEn: 'TV commercial' },
  { id: 'ochnik-1', mp4: '/media/ochnik-1.mp4', thumb: '/media/ochnik-1.jpg', cat: 'reklamy', brand: 'Ochnik', title: 'Reklama kolekcji podróżnej' },
  { id: 'ochnik-2', mp4: '/media/ochnik-2.mp4', thumb: '/media/ochnik-2.jpg', cat: 'reklamy', brand: 'Ochnik', title: 'Kampania „Życie to podróż”', titleEn: 'Campaign “Life is a journey”' },
  { yt: 'jfCY93nyji8', cat: 'reklamy', brand: 'Energa Obrót', title: 'Kampania „Moc równowagi w Twoim ekosystemie”', titleEn: 'Campaign “The power of balance in your ecosystem”' },
  { yt: 'PGfKrHPOImQ', cat: 'reklamy', brand: 'Sinupret', title: 'Sinupret extract – extra siła w leczeniu zatok', titleEn: 'Sinupret extract – extra strength for sinus treatment' },
  { yt: '9GuMhSLXCWE', cat: 'reklamy', brand: 'Josera', title: 'Karmy dla najbardziej wymagających psów', titleEn: 'Food for the most demanding dogs' },
  { yt: 'cRsVrhx_XRo', cat: 'reklamy', brand: 'BNP Paribas', title: 'Bankowość Premium', titleEn: 'Premium Banking' },
  { vimeo: '577569897', thumb: VC + '1194775675-ee869308b1164da72cb3230b38cfae1275c8b9d2167ba43fa6b8a3b22a4522e1-d_640', cat: 'reklamy', brand: 'Qarson', title: 'BMW 1 – nowe auto na abonament' },
  { yt: 'R7EqAzZ-qLU', cat: 'reklamy', brand: 'Jemy Eko', title: '„Przestaw się na eko!”', titleEn: '“Switch to eco!”' },
  { yt: 'lnwdzMU5hLw', cat: 'reklamy', brand: 'Refordog', title: 'Krople na pchły i kleszcze dla psów', titleEn: 'Flea and tick drops for dogs' },
  { yt: 'FENP2LTVyL8', cat: 'reklamy', brand: 'Fiprex', title: '„W trosce o tych, których kochasz”' },
  { yt: 'zGVngq-y2EY', cat: 'reklamy', brand: 'Fiprex DUO', title: 'Reklama produktu' },
  { yt: 'Yo5PTo7zQOo', cat: 'reklamy', brand: 'Teng Tools', title: 'Narzędzia – „Poczuj różnicę”' },
  { vimeo: '1051992283', thumb: VC + '1976974618-ac3ca707ef21d48c881fbca926cba673cc3ed66f72743df2fb68581bcd1d2b78-d_640', cat: 'narracja', brand: 'Kingston', title: 'Film wizerunkowy', titleEn: 'Corporate image film' },
  { yt: 'Xu6CPRufgLU', cat: 'narracja', brand: 'SolarEdge', title: 'Film o usługach szkoleniowych' },
  { vimeo: '564594501', thumb: VC + '1167162441-796d7419995a7f28abdc777f66b4cb3f2f862c4de0408302bd6d2f933d981922-d_640', cat: 'narracja', brand: 'Visit Hungary', title: 'Węgry – film promocyjny' },
  { yt: 'eORWohrjisY', cat: 'narracja', brand: 'Poradnik kulinarny', title: 'Owocowy koktajl z mango – film z poradami' },
];
// Strona główna: na górze gotowe reklamy, niżej (przy studiu) kulisy nagrań
export const homeVideos = ['klarna-tv', 'PGfKrHPOImQ', '9GuMhSLXCWE', 'jfCY93nyji8', '1051992283', 'lnwdzMU5hLw', 'R7EqAzZ-qLU', 'bic-tv', 'ochnik-2', 'irobot-roomba', 'cRsVrhx_XRo', 'AB5g9hcgaOI'];
export const homeBackstage = ['mxCtQiqP2wo', 'OhxAq7dFSSU', 'IHS0-VjxHfc'];

// Które filmy pokazać na której podstronie usługi
export const serviceVideos = {
  // 9 gotowych spotów (3 rzędy na desktopie); reszta w portfolio
  reklamy: ['klarna-tv', 'PGfKrHPOImQ', '9GuMhSLXCWE', 'jfCY93nyji8', 'lnwdzMU5hLw', 'bic-tv', 'ochnik-2', 'irobot-roomba', 'cRsVrhx_XRo'],
  elearning: ['Xu6CPRufgLU', '1051992283'],
  narracja: ['1051992283', '564594501', 'Xu6CPRufgLU', 'eORWohrjisY'],
  dubbing: ['TuLLoXWm_Kc', '3EGUQuwByRo', 'q-QKk34p4Cg', 'irobot-roomba', 'qYdhSPgY2FI', 'AB5g9hcgaOI', 'mmZvA8YnQ2I', 'LUDrM2IYvtA', 'f4KyLn8tEig'],
  infolinia: [],
};
export const pickVideos = (ids) => ids.map((id) => videos.find((v) => v.yt === id || v.vimeo === id || v.id === id)).filter(Boolean);
// Gotowe reklamy przed filmami zza kulis (kolejność w obrębie grup bez zmian)
export const finishedFirst = (list) => [...list.filter((v) => v.cat !== 'kulisy'), ...list.filter((v) => v.cat === 'kulisy')];

// Albumy próbek na Bandcamp (listy utworów z odtwarzaczy, stan 29.11.2026)
export const albums = {
  portfolio: { id: '3401355883', title: 'Demo: reklamy, narracje, zwiastuny', tracks: ['Qarson – reklama', 'Tabac Wild Ride – reklama', 'Eurocash – narracja', 'Signal – komunikat telefoniczny', 'AE Group – narracja', '„Spider-Man: Bez drogi do domu” – zwiastun', 'Piekarnia Familijna – reklama', 'Suplementy IHS – narracja', 'Prolab Ucholek – zapowiedź sponsorska', 'Jubiler – reklama', 'Rysunkowo – narracja', 'Rakuten TV – zapowiedź', 'Hertz Poland – zapowiedź telefoniczna (EN)', 'Nutricia Foundation – narracja (EN)', 'Nie Chrap – reklama'],
    titleEn: 'Demo: commercials, narration, trailers',
    tracksEn: ['Qarson – commercial', 'Tabac Wild Ride – commercial', 'Eurocash – narration', 'Signal – phone message', 'AE Group – narration', '“Spider-Man: No Way Home” – Polish trailer', 'Piekarnia Familijna (bakery) – commercial', 'IHS supplements – narration', 'Prolab Ucholek – sponsor message', 'Jeweller – commercial', 'Rysunkowo – narration', 'Rakuten TV – promo', 'Hertz Poland – phone message (English)', 'Nutricia Foundation – narration (English)', 'Nie Chrap (anti-snoring) – commercial'] },
  infolinia: { id: '2519580823', title: 'Zapowiedzi na infolinię PL i EN', tracks: ['Kancelaria podatkowa Mencel – centrala telefoniczna', '1Core – powitanie', '1Core – powitanie (EN)', 'Hertz – wynajem samochodów, infolinia', 'Hertz – infolinia (EN)', 'Pomysłowa Łazienka – infolinia', 'Abask – centrala telefoniczna', '1Core – komunikat sobotni', '1Core – Samsung', '1Core – konsultanci', '1Core – Samsung (EN)'],
    titleEn: 'IVR messages – Polish and English',
    tracksEn: ['Mencel tax advisory – phone system', '1Core – welcome message', '1Core – welcome message (English)', 'Hertz car rental – helpline', 'Hertz – helpline (English)', 'Pomysłowa Łazienka – helpline', 'Abask – phone system', '1Core – Saturday message', '1Core – Samsung line', '1Core – customer service agents', '1Core – Samsung line (English)'] },
  narracja: { id: '1713170785', title: 'Narracja do filmów PL i EN', tracks: ['BNP Paribas – Bankowość Premium', 'DHL Express – narracja', 'Grupa Eurocash – narracja', 'L’Oréal – narracja', 'Rysunkowo – „Emocje”', 'Renault Group – narracja', 'Danone Nutricia – zapowiedź', 'AE Group – narracja'],
    titleEn: 'Narration – Polish and English',
    tracksEn: ['BNP Paribas – Premium Banking', 'DHL Express – narration', 'Eurocash Group – narration', 'L’Oréal – narration', 'Rysunkowo – “Emotions”', 'Renault Group – narration', 'Danone Nutricia – announcement', 'AE Group – narration'] },
};
const col = (h, body) => `<div class="prose"><h2>${h}</h2>${body}</div>`;
const ul = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const cennik = '<a href="/cennik/">od czego zależy cena nagrania</a>';

export const serviceExtra = {
  reklamy: {
    listTitle: 'Lektor do reklamy',
    mailTopic: 'reklama',
    versusTitle: 'Lektor AI czy człowiek w reklamie?',
    versus: [['Rozpoznawalność', 'Gładki, ale anonimowy głos, który łatwo przeoczyć.', 'Charakter głosu i akcent, które budują rozpoznawalność marki.']],
    more: col('Jak powstaje spot z moim głosem', `<ol>
      <li><strong>Brief i tekst.</strong> Dostaję gotowy tekst albo piszemy go razem. Sprawdzam, czy mieści się w czasie spotu, i proponuję skróty, zanim wejdę do studia.</li>
      <li><strong>Nagranie.</strong> Nagrywam kilka interpretacji – energiczną, ciepłą, poważną. Na sesji zdalnej wybierasz wersję na żywo.</li>
      <li><strong>Muzyka i miks.</strong> Jeśli chcesz gotowy spot, dobieram muzykę i efekty z licencjonowanej biblioteki, miksuję i masteruję pod radio, telewizję albo internet.</li>
      <li><strong>Wersje i formaty.</strong> Z jednego nagrania przygotuję wersje 15-, 20-, 30- i 60-sekundowe oraz pliki dla każdej rozgłośni czy platformy.</li>
    </ol>`) + col('Wybrane realizacje reklamowe', ul(['Klarna – spot telewizyjny', 'BIC – reklama telewizyjna', 'Ochnik – kampania „Życie to podróż”', 'iRobot – Roomba Combo j7+ (dubbing postaci)', 'BNP Paribas – Bankowość Premium', 'Wise – nagranie reklamy (film zza kulis)', 'Josera – karmy dla psów', 'Energa Obrót – kampania „Moc równowagi”', 'Sinupret (Bionorica) – reklama leku', 'Qarson – BMW 1 na abonament', 'Refordog, Teng Tools, Jemy Eko, Fiprex', 'spoty dla RMF FM, Radia Eska i Polskiego Radia']) + '<p><a href="/portfolio/#reklamy">Zobacz reklamy w portfolio</a></p>'),
    faqMore: [
      { q: 'Czy zrobisz cały spot radiowy, a nie tylko nagranie głosu?', a: 'Tak. Pomogę napisać tekst, dobiorę muzykę i efekty z licencjonowanej biblioteki, zmiksuję i zmasteruję spot. Dostajesz plik gotowy do wysłania do rozgłośni.' },
      { q: 'Ile trwa nagranie spotu?', a: 'Popularne spoty oddaję zwykle tego samego lub następnego dnia. Pilne – nawet w ok. 4 godziny w dni robocze. Gotowa reklama z muzyką i miksem wymaga zwykle trochę więcej czasu – termin podam w wycenie.' },
      { q: 'Jak wybrać lektora do reklamy?', a: 'Posłuchaj próbek w stylu podobnym do Twojej reklamy, nie tylko ogólnego demo. Zapytaj o termin, o to, czy lektor nagra kilka interpretacji, i czy możesz reżyserować nagranie na żywo. Przy wycenie podaj pole eksploatacji i okres emisji – od nich zależy cena.' },
      { q: 'Czy nagrywasz reklamy po angielsku?', a: 'Tak, nagrywam reklamy po polsku i po angielsku. Inne języki zapewniam we współpracy z lektorami zagranicznymi z <a href="/bank-glosow/">banku głosów</a>.' },
      { q: 'Czy muszę mieć gotowy tekst, żeby dostać wycenę?', a: 'Nie. Wystarczy, że napiszesz, gdzie i jak długo reklama będzie emitowana oraz jak długi ma być spot. Tekst możemy też przygotować razem.' },
      { q: 'Czy reklama internetowa kosztuje tyle samo co radiowa?', a: `Nie zawsze. Cena zależy od pola eksploatacji, czasu emisji i zasięgu kampanii. Wyjaśniam to dokładnie na stronie ${cennik}.` },
    ],
  },
  infolinia: {
    listTitle: 'Nagrania na infolinię',
    mailTopic: 'infolinia',
    versusTitle: 'Syntezator czy lektor na infolinii?',
    versus: [['Pierwszy kontakt z firmą', 'Darmowy generator powitań brzmi jak automat, a klient często dzwoni z problemem.', 'Spokojny, ciepły głos, który obniża napięcie i prowadzi przez menu.']],
    more: col('Od tekstu do pliku na centralę', `<ol>
      <li><strong>Tekst.</strong> Przysyłasz treść komunikatów albo korzystasz z <a href="/blog/zapowiedzi-na-infolinie-przyklady/">gotowych wzorów zapowiedzi</a>. Podpowiem, jak skrócić menu, żeby dzwoniący szybko trafiał we właściwe miejsce.</li>
      <li><strong>Nagranie PL i EN.</strong> Nagrywam wszystkie komunikaty jednym, spójnym głosem – po polsku i po angielsku.</li>
      <li><strong>Muzyka.</strong> Dodaję licencjonowaną muzykę na czekanie, Twoje logo dźwiękowe albo zostawiam sam głos.</li>
      <li><strong>Format.</strong> Eksportuję pliki w formacie Twojej centrali – najczęściej u-Law WAV, 8 bit, 8 kHz, mono. Szczegóły w <a href="/blog/format-plikow-centrala-telefoniczna/">poradniku o formatach plików</a>.</li>
      <li><strong>Aktualizacje.</strong> Zmiana godzin, komunikat świąteczny, nowy dział – dogram je później tym samym głosem.</li>
    </ol>`) + col('Komu nagrywałem zapowiedzi', ul(['Hertz – infolinia wypożyczalni samochodów, PL i EN', '1Core – powitania i komunikaty, m.in. linia Samsung, PL i EN', 'Kancelaria podatkowa Mencel – centrala telefoniczna', 'Abask – centrala telefoniczna', 'Pomysłowa Łazienka – infolinia']) + '<p>Każdy z tych komunikatów usłyszysz w odtwarzaczu na górze strony.</p>'),
    faqMore: [
      { q: 'Ile kosztują zapowiedzi na infolinię?', a: `Zależy to od liczby i długości komunikatów, okresu licencji, języków oraz tego, czy dodaję muzykę. Wyjaśniam to na stronie ${cennik}.` },
      { q: 'Czy później nagrasz zmianę godzin albo komunikat świąteczny?', a: 'Tak. Dogrywam nowe komunikaty tym samym głosem i na tym samym sprzęcie, więc brzmią spójnie z resztą centrali.' },
    ],
  },
  elearning: {
    listTitle: 'Lektor e-learning',
    mailTopic: 'e-learning',
    versusTitle: 'Syntezator czy lektor w szkoleniu?',
    versus: [['Długie słuchanie', 'Monotonia męczy już po kilku minutach modułu.', 'Naturalne tempo i intonacja, które utrzymują uwagę do końca kursu.']],
    more: col('Jak pracuję z kursem', `<ol>
      <li><strong>Skrypt.</strong> Najlepiej w arkuszu lub dokumencie: numer slajdu, tekst, uwagi. Jak zapisywać liczby, skróty i nazwy obce – podpowiadam w artykule <a href="/blog/jak-przygotowac-tekst-dla-lektora/">jak przygotować tekst dla lektora</a>.</li>
      <li><strong>Wymowa.</strong> Przed nagraniem sprawdzam terminy branżowe, nazwy obce i skróty. Gdy coś budzi wątpliwość, pytam, zamiast zgadywać.</li>
      <li><strong>Nagranie.</strong> Równe tempo i poziom we wszystkich modułach, po polsku lub po angielsku.</li>
      <li><strong>Pliki.</strong> Dzielę nagranie i nazywam pliki według Twojego skryptu, więc od razu wgrywasz je do programu, w którym tworzysz kurs.</li>
    </ol>`) + col('Wybrane narracje szkoleniowe i firmowe', ul(['SolarEdge – usługi szkoleniowe', 'DHL Express – narracja', 'Grupa Eurocash – narracja', 'Renault Group – narracja', 'L’Oréal – narracja', 'Danone Nutricia – zapowiedź', 'AE Group – narracja']) + '<p><a href="/portfolio/#narracja">Zobacz filmy szkoleniowe i firmowe</a></p>'),
    faqMore: [
      { q: 'Czy poprawnie przeczytasz terminy branżowe i nazwy angielskie?', a: 'Tak. Przed nagraniem sprawdzam wymowę, a przy nazwach własnych proszę o listę z wymową, jeśli firma ma swoją wersję. Wymowa jest potem taka sama we wszystkich modułach.' },
    ],
    faqPriceLink: true,
  },
  narracja: {
    listTitle: 'Lektor do filmu',
    mailTopic: 'film i narracja',
    versusTitle: 'Syntezator czy lektor w filmie?',
    versus: [['Dopasowanie do obrazu', 'Tempo trzeba dopasowywać ręcznie, często kosztem naturalności.', 'Narracja nagrana pod obraz i kod czasowy, z oddechem tam, gdzie scena go potrzebuje.']],
    more: col('Lokalizacja filmów na polski', `<p>Masz film z angielskim lub niemieckim lektorem i potrzebujesz wersji polskiej? Nagram polską narrację zsynchronizowaną z obrazem albo z oryginalnym lektorem – tak, żeby polskie zdania zaczynały się i kończyły w tych samych miejscach.</p>
`) + col('Wybrane narracje', ul(['BNP Paribas – Bankowość Premium', 'DHL Express – narracja', 'L’Oréal – narracja', 'Renault Group – narracja', 'Kingston – film wizerunkowy', 'Visit Hungary – film promocyjny', 'Grupa Eurocash – narracja', 'Rysunkowo – narracja „Emocje”']) + '<p><a href="/portfolio/#narracja">Zobacz filmy w portfolio</a></p>'),
    faqMore: [
      { q: 'Ile kosztuje narracja do filmu?', a: `Liczy się długość tekstu, pole eksploatacji (np. strona www, targi, telewizja) i okres licencji. Szczegóły na stronie ${cennik}.` },
      { q: 'W jakim formacie dostanę nagranie?', a: 'Najczęściej WAV lub MP3, w parametrach dopasowanych do Twojego montażu. Mogę też podzielić narrację na pliki według scen.' },
    ],
  },
  dubbing: {
    listTitle: 'Lektor zwiastunów i dubbing',
    mailTopic: 'dubbing i zwiastuny',
    versusTitle: 'Syntezator czy lektor w zwiastunie i dubbingu?',
    versus: [['Postać i emocja', 'Trudno o charakter postaci i komediowy timing.', 'Głos z charakterem – od pchły w reklamie po narratora kinowego zwiastuna.']],
    more: col('Zwiastuny kinowe', ul(['„Spider-Man: Bez drogi do domu” – polski zwiastun', '„DC Liga Super-Pets” (Warner Bros.) – zwiastun', '„Black Adam” – zwiastun']) + '<p>W zwiastunie liczy się napięcie i tempo – każde zdanie musi trafić w cięcie montażowe.</p>') + col('Dubbing i animacja', ul(['dubbingowana seria reklam – głosy psa, pchły i kleszcza', 'Fiprex DUO – reklamy z postaciami', 'Cartoon Network – LEGO DREAMZzz, Turniej Bakugan, Tech Deck']) + '<p><a href="/portfolio/#zwiastuny">Zobacz zwiastuny i dubbing w portfolio</a></p>'),
    faqMore: [
      { q: 'Ile kosztuje nagranie zwiastuna lub dubbingu?', a: `Zależy od pola eksploatacji (kino, telewizja, internet), okresu licencji i liczby postaci. Szczegóły na stronie ${cennik}.` },
    ],
  },
  audiobook: {
    listTitle: 'Lektor do audiobooka',
    mailTopic: 'audiobook',
    versusTitle: 'Syntezator czy lektor w audiobooku?',
    versus: [['Wiele godzin słuchania', 'Po kilkunastu minutach monotonia męczy, a zły akcent wybija z historii.', 'Narracja, która prowadzi przez całą książkę: tempo, pauzy i emocje tam, gdzie wymaga ich tekst.']],
    more: col('Jak powstaje audiobook', `<ol>
      <li><strong>Tekst i ustalenia.</strong> Dostaję plik książki, listę imion i nazw z wymową oraz Twoje uwagi o stylu narracji.</li>
      <li><strong>Nagranie.</strong> Nagrywam rozdział po rozdziale w tym samym studiu i na tych samych ustawieniach, żeby brzmienie było spójne od początku do końca.</li>
      <li><strong>Montaż i mastering.</strong> Usuwam pomyłki i zbędne dźwięki, wyrównuję poziom i przygotowuję nagranie do publikacji.</li>
      <li><strong>Pliki.</strong> Dzielę nagranie na rozdziały i eksportuję w formacie, którego potrzebujesz.</li>
    </ol>`) + col('Dla kogo nagrywam audiobooki', '<p>Nagrałem m.in. całą serię audiobooków dla dzieci „Ja i mój pies”.</p>' + ul(['autorów wydających książki samodzielnie', 'wydawnictw', 'firm i organizacji, które chcą udostępnić publikację w wersji audio', 'platform edukacyjnych i kursów']) + '<p>Posłuchaj próbek narracji w odtwarzaczu na górze strony.</p>'),
  },
  bank: {
    listTitle: 'Bank głosów',
    mailTopic: 'bank głosów',
    cta: 'Opisz, jakiego głosu szukasz',
    quoteHeading: 'Napisz, jakiego głosu szukasz – dobiorę lektora i odpiszę z wyceną',
    msgPlaceholder: 'np. inny głos do spotu 30 s albo film firmowy w innym języku, ok. 2 minut tekstu',
    versusTitle: 'Bank głosów czy generator AI?',
    versusLead: 'Syntezator przeczyta tekst. Prawdziwy lektor go zinterpretuje – tak, żeby słuchacz uwierzył marce.',
    versus: [['Wybór głosu', 'Dziesiątki syntetycznych głosów, które brzmią podobnie.', 'Prawdziwi lektorzy dobrani do briefu, z naturalną interpretacją i akcentem w danym języku.']],
  },
};
