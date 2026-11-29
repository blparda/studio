(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  function gtag() { dl.push(arguments); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  // Menu mobilne
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // Rozwijane „Usługi”
  document.querySelectorAll('.nav-drop > button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var p = b.parentElement, open = p.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-drop.open').forEach(function (p) {
      p.classList.remove('open');
      p.querySelector('button').setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.body.click();
  });

  // Wideo ładowane dopiero po kliknięciu
  document.querySelectorAll('button.video').forEach(function (b) {
    b.addEventListener('click', function () {
      var yt = b.getAttribute('data-yt'), vm = b.getAttribute('data-vimeo'), mp4 = b.getAttribute('data-mp4');
      if (mp4) {
        var v = document.createElement('video');
        v.src = mp4; v.controls = true; v.autoplay = true; v.playsInline = true;
        var w = document.createElement('div'); w.className = 'video'; w.appendChild(v);
        b.replaceWith(w); v.play && v.play();
        dl.push({ event: 'video_play', video: mp4 });
        return;
      }
      var src = yt ? 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0' : 'https://player.vimeo.com/video/' + vm + '?autoplay=1&dnt=1';
      var f = document.createElement('iframe');
      f.src = src; f.title = b.getAttribute('aria-label') || 'Film';
      f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
      b.replaceWith(f.parentNode ? f : (function () { var d = document.createElement('div'); d.className = 'video'; d.appendChild(f); return d; })());
      dl.push({ event: 'video_play', video: yt || vm });
    });
  });

  // Zdarzenia konwersji dla GTM / Google Ads
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) dl.push({ event: 'click_phone', link_location: a.dataset.loc || 'page' });
    else if (href.indexOf('mailto:') === 0) dl.push({ event: 'click_email', link_location: a.dataset.loc || 'page' });
  });

  // Formularz wyceny
  document.querySelectorAll('form.qf').forEach(function (form) {
    var status = form.querySelector('.status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.querySelector('.hp input').value) return;
      var data = new FormData(form);
      var endpoint = form.getAttribute('data-endpoint');
      var type = data.get('rodzaj') || 'nagranie';
      if (endpoint) {
        status.textContent = 'Wysyłam…';
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            // Konwersja liczona dopiero po faktycznym wysłaniu
            dl.push({ event: 'generate_lead', form_type: type, page: location.pathname });
            form.reset();
            status.textContent = 'Dziękuję! Wiadomość dotarła. Odpiszę z wyceną i terminem.';
          })
          .catch(function () {
            status.textContent = 'Nie udało się wysłać formularza. Napisz na studio@blparda.com lub zadzwoń: 788 448 417.';
          });
        return;
      }
      var lines = [];
      data.forEach(function (v, k) { if (k !== 'firma_www' && v) lines.push(k.replace(/_/g, ' ') + ': ' + v); });
      var mail = form.getAttribute('data-mail');
      dl.push({ event: 'form_mailto_open', form_type: type, page: location.pathname });
      window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Zapytanie o nagranie: ' + type) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = 'Otwieram program pocztowy z gotową wiadomością. Jeśli się nie otworzył, napisz na ' + mail + '.';
    });
  });

  // Zgoda na pliki cookies (Google Consent Mode v2) – można ją zmienić w stopce
  var bar = document.getElementById('consent');
  if (bar) {
    if (!store('consent')) bar.hidden = false;
    bar.addEventListener('click', function (e) {
      var choice = e.target.getAttribute('data-consent');
      if (!choice) return;
      var v = choice === 'all' ? 'granted' : 'denied';
      store('consent', v);
      gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
      dl.push({ event: 'consent_update', consent: v });
      bar.hidden = true;
    });
    document.querySelectorAll('[data-consent-open]').forEach(function (b) {
      b.addEventListener('click', function () { bar.hidden = false; var f = bar.querySelector('button'); if (f) f.focus(); });
    });
  }

  // Próbki audio (Bandcamp) ładowane dopiero po kliknięciu
  document.querySelectorAll('button.audio-facade').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.title = b.getAttribute('data-title') || 'Próbki nagrań';
      f.src = 'https://bandcamp.com/EmbeddedPlayer/album=' + b.getAttribute('data-album') + '/size=large/bgcol=ffffff/linkcol=b02a13/artwork=none/tracklist=true/transparent=true/';
      f.setAttribute('seamless', '');
      (b.closest('.audio-wrap') || b).replaceWith(f);
      dl.push({ event: 'sample_play', sample_name: b.getAttribute('data-title') || '' });
    });
  });
})();
