// Główne ustawienia strony. Zmieniaj tutaj — reszta generuje się automatycznie.
export const site = {
  // Domena docelowa (bez ukośnika na końcu). Wpływa na canonical, sitemap, Open Graph.
  url: 'https://www.blparda.com',
  name: 'Błażej Łukasz Parda – lektor',
  shortName: 'Błażej Łukasz Parda',
  person: 'Błażej Łukasz Parda',
  phone: '+48 788 448 417',
  phoneShort: '788 448 417',
  phoneHref: '+48788448417',
  email: 'studio@blparda.com',
  // Google Tag Manager (obecnie używany na blparda.com). Pusty = brak GTM.
  gtm: 'GTM-KVX23RWC',
  // Adres odbioru formularza (np. Formspree: https://formspree.io/f/xxxx).
  // Pusty = formularz otwiera program pocztowy z gotową wiadomością.
  formEndpoint: 'https://api.web3forms.com/submit',
  // Web3Forms (konto studio@blparda.com, formularz „blparda.com – wycena nagrania”). Klucz publiczny – może być w kodzie strony.
  formKey: '0a7d0ab2-15c6-4d22-9b28-876d91c5b8b6',
  // Zdjęcia lektora (lokalnie w src/assets/img/): portret 4:5 w 3 rozmiarach, kwadrat do ramki autora, kadr 1200×630 do udostępnień
  portrait: '/assets/img/blazej-parda-750.jpg',
  portraitSizes: { 480: '/assets/img/blazej-parda-480.jpg', 750: '/assets/img/blazej-parda-750.jpg', 1100: '/assets/img/blazej-parda-1100.jpg' },
  avatar: '/assets/img/blazej-parda-160.jpg',
  ogImage: '/assets/img/og-blazej-parda.jpg',
  sameAs: ['https://www.youtube.com/@blparda'],
  // Data ostatniej istotnej zmiany treści stron (sitemap lastmod) – aktualizuj przy zmianach tekstów
  updated: '2026-11-29',
  albums: {
    portfolio: '3401355883',
    infolinia: '2519580823',
    narracja: '1713170785',
  },
};
