# Pomiary na żywej stronie (koordynator, 15.12.2026, Chrome na komputerze właściciela)

Tych rzeczy nie da się sprawdzić w środowisku lokalnym, więc sprawdziłem je na https://www.blparda.com/lektor-reklamy/:

- **Szybkość (komputer, szybkie łącze):** TTFB ok. 780 ms, DOMContentLoaded ok. 960 ms, LCP ok. 1,0 s (element H1), CLS 0. 28 żądań. Hosty zewnętrzne przy starcie: googletagmanager.com, pagead2.googlesyndication.com, static.cloudflareinsights.com, i.ytimg.com (miniatury YouTube).
- **Nagłówki cache:** HTML `max-age=0, must-revalidate`; style.css `max-age=31536000, immutable`; /assets/img/* tydzień; /media/* 30 dni. Brak nagłówka Content-Security-Policy.
- **Odtwarzacz próbek (Bandcamp) działa**, ale wymaga DWÓCH kliknięć: „Odtwórz próbki” wstawia ramkę Bandcamp, a potem trzeba jeszcze kliknąć mały przycisk ▶ w ramce. W ramce są też linki „buy” i „share”, które wyprowadzają ze strony. Próbki głosu to główny dowód lektora, więc to realne tarcie. Rozwiązanie w 1 kliknięcie wymagałoby własnych plików audio na stronie (materiał od właściciela – w repo są tylko pliki wideo).
- **Przekierowania starych adresów działają** (np. /lektordoinfolinii, /kontakt bez ukośnika → przekierowanie).
- **Baner cookies** na komputerze zajmuje lewy dolny róg i nie zasłania przycisków w nagłówku strony.
