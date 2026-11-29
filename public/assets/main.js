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
      dl.push({ event: 'generate_lead', form_type: type });
      if (endpoint) {
        status.textContent = 'Wysyłam…';
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error();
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
      window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Zapytanie o nagranie: ' + type) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = 'Otwieram program pocztowy z gotową wiadomością. Jeśli się nie otworzył, napisz na ' + mail + '.';
    });
  });

  // Zgoda na pliki cookies (Google Consent Mode v2)
  var bar = document.getElementById('consent');
  if (bar && !store('consent')) {
    bar.hidden = false;
    bar.addEventListener('click', function (e) {
      var choice = e.target.getAttribute('data-consent');
      if (!choice) return;
      var v = choice === 'all' ? 'granted' : 'denied';
      store('consent', v);
      gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
      dl.push({ event: 'consent_update', consent: v });
      bar.hidden = true;
    });
  }
})();
