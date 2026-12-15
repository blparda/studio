(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  function gtag() { dl.push(arguments); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  // Teksty zależne od języka strony (<html lang>)
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = EN ? {
    sending: 'Sending…',
    okTitle: 'Thank you – your enquiry has been sent.',
    okText: 'I’ll reply with a quote and delivery time – on working days often within the hour. Urgent? Call',
    okHours: '(working days 10:00–21:00 Polish time).',
    err: 'Sorry, the form could not be sent.',
    mailInstead: 'Send this message by email',
    orCall: 'or call',
    formSubject: 'Enquiry: ', plainSubject: 'Voice-over enquiry',
    noPlayer: 'Player not loading?', seeVideos: 'Watch the videos', videosHref: '/en/#videos',
    mailOpen: 'Opening your email app with a ready-made message. If nothing opens, please email ',
    subject: 'Polish voice-over enquiry: ',
    fallbackType: 'recording',
    labels: { imie: 'Name', email: 'Email', telefon: 'Phone', rodzaj: 'Type of recording', termin: 'Deadline', pole_eksploatacji: 'Usage', wiadomosc: 'Message' },
    video: 'Video', samples: 'Voice samples'
  } : {
    sending: 'Wysyłam…',
    okTitle: 'Dziękuję, zapytanie zostało wysłane.',
    okText: 'Odpiszę z wyceną i terminem – w dni robocze często jeszcze w tej samej godzinie. Pilne? Zadzwoń:',
    okHours: '(dni robocze 10:00–21:00).',
    err: 'Nie udało się wysłać formularza.',
    mailInstead: 'Wyślij tę wiadomość e-mailem',
    orCall: 'albo zadzwoń:',
    formSubject: 'Zapytanie: ', plainSubject: 'Zapytanie o nagranie',
    noPlayer: 'Odtwarzacz się nie wczytał?', seeVideos: 'Zobacz reklamy wideo z moim głosem', videosHref: '/portfolio/#reklamy',
    mailOpen: 'Otwieram program pocztowy z gotową wiadomością. Jeśli się nie otworzył, napisz na ',
    subject: 'Zapytanie o nagranie: ',
    fallbackType: 'nagranie',
    labels: { imie: 'Imię', email: 'E-mail', telefon: 'Telefon', rodzaj: 'Rodzaj nagrania', termin: 'Termin', pole_eksploatacji: 'Pole eksploatacji', wiadomosc: 'Wiadomość' },
    video: 'Film', samples: 'Próbki nagrań'
  };
  var title = function (b) { return (b.getAttribute('aria-label') || '').replace(/^(Play|Odtwórz)(?: [^:]*)?: /, ''); };

  // Menu mobilne
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  // Wysokość menu liczona od jego faktycznej górnej krawędzi – nad nagłówkiem bywa pasek z podpowiedzią języka,
  // a ostatnia pozycja („Wyceń nagranie”) musi dać się przewinąć nad dolny pasek i baner cookies.
  function fitMenu() {
    if (!nav) return;
    if (!nav.classList.contains('open') || toggle.offsetParent === null) { nav.style.maxHeight = ''; return; }
    nav.style.maxHeight = Math.max(160, window.innerHeight - nav.getBoundingClientRect().top) + 'px';
  }
  function closeMenu(focusBack) {
    if (!nav || !nav.classList.contains('open')) return;
    nav.classList.remove('open');
    fitMenu();
    toggle.setAttribute('aria-expanded', 'false');
    if (focusBack) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      fitMenu();
    });
    window.addEventListener('resize', fitMenu);
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
    // Zamknij menu, gdy fokus (Tab) lub dotknięcie wyjdzie poza nagłówek
    nav.addEventListener('focusout', function (e) { if (e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== toggle) closeMenu(false); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.site-header')) closeMenu(false); });
  }
  // Rozwijane „Usługi”
  document.querySelectorAll('.nav-drop > button').forEach(function (b) {
    var p = b.parentElement;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = p.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    p.addEventListener('focusout', function (e) {
      if (!p.contains(e.relatedTarget)) { p.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-drop.open').forEach(function (p) {
      p.classList.remove('open');
      p.querySelector('button').setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.nav-drop.open');
    // Menu na telefonie: Escape zamyka i oddaje fokus przyciskowi „Menu”
    if (!open && nav && nav.classList.contains('open')) { closeMenu(true); return; }
    document.body.click();
    if (open) open.querySelector('button').focus();
  });

  // Podpowiedź wersji językowej (bez automatycznego przekierowania – przyjazne dla Google)
  var hint = document.getElementById('lang-hint');
  if (hint && !store('langHint')) {
    var pageLang = document.documentElement.lang;
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(function (l) { return String(l).toLowerCase(); });
    var wantsPl = langs.some(function (l) { return l.indexOf('pl') === 0; });
    if ((pageLang === 'pl' && !wantsPl) || (pageLang === 'en' && wantsPl)) hint.hidden = false;
    hint.addEventListener('click', function (e) {
      if (e.target.closest('[data-lang-close]')) { store('langHint', 'closed'); hint.hidden = true; }
      if (e.target.closest('[data-lang-go]')) { store('langHint', 'switched'); dl.push({ event: 'language_switch', from: pageLang }); }
    });
  }

  // Wideo ładowane dopiero po kliknięciu
  document.querySelectorAll('button.video').forEach(function (b) {
    b.addEventListener('click', function () {
      var yt = b.getAttribute('data-yt'), vm = b.getAttribute('data-vimeo'), mp4 = b.getAttribute('data-mp4');
      if (mp4) {
        var v = document.createElement('video');
        v.src = mp4; v.controls = true; v.autoplay = true; v.playsInline = true;
        v.setAttribute('aria-label', title(b) || T.video);
        var im = b.querySelector('img'); if (im) v.poster = im.src;
        var w = document.createElement('div'); w.className = 'video'; w.appendChild(v);
        b.replaceWith(w); v.play && v.play(); v.focus();
        dl.push({ event: 'video_play', video: mp4 });
        return;
      }
      var src = yt ? 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0' : 'https://player.vimeo.com/video/' + vm + '?autoplay=1&dnt=1';
      var f = document.createElement('iframe');
      f.src = src; f.title = title(b) || T.video;
      f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
      var box = document.createElement('div'); box.className = 'video'; box.appendChild(f);
      b.replaceWith(box); f.focus();
      dl.push({ event: 'video_play', video: yt || vm });
    });
  });

  // Konwersje Google Ads (etykiety z config.mjs → window.adsConv w layout.mjs)
  function conv(k) { var c = window.adsConv; if (c && c[k]) gtag('event', 'conversion', { send_to: c[k] }); }

  // Zdarzenia konwersji dla GTM / Google Ads
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) { dl.push({ event: 'click_phone', link_location: a.dataset.loc || 'page' }); conv('phone'); }
    else if (href.indexOf('mailto:') === 0) { dl.push({ event: 'click_email', link_location: a.dataset.loc || 'page' }); conv('email'); }
  });

  // Skopiowany adres e-mail lub numer telefonu liczy się jak kliknięcie (raz na stronę)
  var copied = {};
  document.addEventListener('copy', function () {
    var s = String(window.getSelection ? window.getSelection() : '');
    var k = /@blparda\.com/i.test(s) ? 'email' : s.replace(/\D/g, '').indexOf('788448417') > -1 ? 'phone' : '';
    if (!k || copied[k]) return;
    copied[k] = true;
    dl.push({ event: 'copy_' + k, page: location.pathname });
    conv(k);
  });

  // Formularz wyceny
  document.querySelectorAll('form.qf').forEach(function (form) {
    var status = form.querySelector('.status');
    var btn = form.querySelector('[type=submit]');
    var btnText = btn ? btn.textContent : '';
    var mail = form.getAttribute('data-mail');
    var tel = form.getAttribute('data-tel'), telTxt = form.getAttribute('data-tel-label');
    function link(href, text, loc) { var a = document.createElement('a'); a.href = href; a.textContent = text; a.setAttribute('data-loc', loc); return a; }
    // Wynik wysyłki zawsze widoczny: ramka nad przyciskiem, przewinięta na środek ekranu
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
      var kind = data.get('rodzaj');
      var type = kind || T.fallbackType;
      // Treść awaryjnego e-maila: tylko pola wypełnione przez człowieka (bez klucza i pól technicznych)
      var lines = [];
      data.forEach(function (v, k) { if (T.labels[k] && v) lines.push(T.labels[k] + ': ' + v); });
      var mailto = 'mailto:' + mail + '?subject=' + encodeURIComponent(kind ? T.subject + kind : T.plainSubject) + '&body=' + encodeURIComponent(lines.join('\r\n').slice(0, 1800));
      if (!endpoint) {
        dl.push({ event: 'form_mailto_open', form_type: type, page: location.pathname });
        window.location.href = mailto;
        show('ok', [T.mailOpen + mail + '.']);
        return;
      }
      // Blokada podwójnego wysłania (jedno zapytanie = jedna konwersja generate_lead)
      if (form.getAttribute('data-busy')) return;
      form.setAttribute('data-busy', '1');
      if (btn) { btn.disabled = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = T.sending; }
      var done = function () { form.removeAttribute('data-busy'); if (btn) { btn.disabled = false; btn.removeAttribute('aria-disabled'); btn.textContent = btnText; } };
      // Temat z rodzajem nagrania i nadawcą oraz strona, z której wysłano zapytanie
      var who = data.get('imie') || data.get('email') || '';
      data.set('subject', (kind ? T.formSubject + kind : T.plainSubject) + (who ? ' – ' + who : ''));
      data.append('strona', location.pathname);
      // Sam znacznik wejścia z reklamy – bez identyfikatora kliknięcia
      if (/[?&](gclid|gbraid|wbraid)=/.test(location.search)) data.append('z_reklamy', 'tak');
      // Limit czasu: po 15 s bez odpowiedzi pokazujemy wyjście awaryjne zamiast „Wysyłam…” bez końca
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
      fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j || !j.success) throw new Error(); }); })
        .then(function () {
          clearTimeout(timer);
          // Konwersja liczona dopiero po potwierdzonej wysyłce
          dl.push({ event: 'generate_lead', form_type: type, page: location.pathname });
          conv('lead');
          form.reset();
          done();
          form.classList.add('sent');
          var s = document.createElement('strong'); s.textContent = T.okTitle;
          show('ok', tel ? [s, ' ' + T.okText + ' ', link('tel:' + tel, telTxt, 'form_ok'), ' ' + T.okHours] : [s]);
        })
        .catch(function () {
          clearTimeout(timer);
          done();
          var parts = [T.err + ' ', link(mailto, T.mailInstead, 'form_error')];
          if (tel) parts.push(' ' + T.orCall + ' ', link('tel:' + tel, telTxt, 'form_error'));
          parts.push('.');
          show('err', parts);
        });
    });
  });

  // Telefon: gdy sekcja formularza jest na ekranie, dolny pasek znika (jego „Wyceń” nic by tu nie robił)
  var q = document.getElementById('wycena') || document.getElementById('quote');
  if (q && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { document.documentElement.classList.toggle('at-quote', es[0].isIntersecting); }, { rootMargin: '-25% 0px -25% 0px' }).observe(q);
  }

  // Zgoda na pliki cookies (Google Consent Mode v2) – można ją zmienić w stopce
  var bar = document.getElementById('consent');
  if (bar) {
    var root = document.documentElement;
    var opener = null;
    if (!store('consent')) { bar.hidden = false; root.classList.add('consent-open'); }
    bar.addEventListener('click', function (e) {
      var choice = e.target.getAttribute('data-consent');
      if (!choice) return;
      var v = choice === 'all' ? 'granted' : 'denied';
      store('consent', v);
      gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
      dl.push({ event: 'consent_update', consent: v });
      bar.hidden = true;
      root.classList.remove('consent-open');
      // Fokus wraca tam, skąd otwarto baner (albo na początek treści)
      var back = opener || document.getElementById('main');
      opener = null;
      if (back) back.focus({ preventScroll: true });
    });
    document.querySelectorAll('[data-consent-open]').forEach(function (b) {
      b.addEventListener('click', function () { opener = b; bar.hidden = false; root.classList.add('consent-open'); var f = bar.querySelector('button'); if (f) f.focus(); });
    });
  }

  // Próbki audio (Bandcamp) ładowane dopiero po kliknięciu
  document.querySelectorAll('button.audio-facade').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.title = (b.getAttribute('aria-label') || b.getAttribute('data-title') || T.samples).replace(/^(Play samples|Odtwórz próbki): /, '');
      f.src = 'https://bandcamp.com/EmbeddedPlayer/album=' + b.getAttribute('data-album') + '/size=large/bgcol=ffffff/linkcol=b02a13/artwork=none/tracklist=true/transparent=true/';
      f.setAttribute('seamless', '');
      // Gdy sieć firmowa blokuje Bandcamp: odnośnik do filmów odtwarzanych z własnego serwera
      var help = document.createElement('p'); help.className = 'audio-help';
      var a2 = document.createElement('a'); a2.href = T.videosHref; a2.textContent = T.seeVideos;
      help.append(T.noPlayer + ' ', a2, '.');
      (b.closest('.audio-wrap') || b).replaceWith(f);
      f.after(help);
      f.focus();
      dl.push({ event: 'sample_play', sample_name: b.getAttribute('data-title') || '', album: b.getAttribute('data-album') || '', page: location.pathname });
    });
  });
})();
