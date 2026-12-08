/* All Starr: phone menu, service photo swap, quote form checks and Netlify send. */
(function () {
  // phone menu
  var top = document.querySelector('.top');
  var toggle = document.querySelector('.top__toggle');
  var nav = document.getElementById('site-nav');
  var main = document.querySelector('main');
  var foot = document.querySelector('footer');
  var bars = toggle ? toggle.innerHTML : '';
  var cross = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function setOpen(open) {
    top.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open ? cross : bars;
    document.body.style.overflow = open ? 'hidden' : '';
    if (main) main.inert = open;
    if (foot) foot.inert = open;
    if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setOpen(!top.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && top.classList.contains('is-open')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  // service list swaps the photo beside it
  var img = document.getElementById('svc-img');
  var links = document.querySelectorAll('.svc__list a[data-photo]');
  var current = 'ground-mount-solar';
  function show(a) {
    var p = a.getAttribute('data-photo');
    links.forEach(function (l) { l.classList.toggle('is-on', l === a); });
    if (!img || p === current) return;
    current = p;
    img.classList.add('is-fading');
    var next = new Image();
    next.onload = function () {
      img.srcset = '../../../img/' + p + '-sm.webp 720w, img/' + p + '.webp ' + next.naturalWidth + 'w';
      img.src = '../../../img/' + p + '-sm.webp';
      img.alt = a.getAttribute('data-alt') || '';
      img.width = next.naturalWidth; img.height = next.naturalHeight;
      img.classList.remove('is-fading');
    };
    next.src = '../../../img/' + p + '.webp';
  }
  links.forEach(function (a) {
    a.addEventListener('mouseenter', function () { show(a); });
    a.addEventListener('focus', function () { show(a); });
  });
  if (links[0]) links[0].classList.add('is-on');

  // quote form
  var form = document.querySelector('form.form');
  if (!form) return;
  var status = form.querySelector('.form__status');
  var checks = {
    'f-name': function (v) { return v.trim().length > 0; },
    'f-phone': function (v) { return v.replace(/\D/g, '').length >= 10; },
    'f-email': function (v) { return v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    'f-service': function (v) { return v !== ''; },
    'f-town': function (v) { return v.trim().length > 1; }
  };
  function check(id) {
    var el = document.getElementById(id), err = document.getElementById(id + '-err');
    var ok = checks[id](el.value);
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) err.hidden = ok;
    return ok;
  }
  Object.keys(checks).forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener('blur', function () { if (el.value !== '' || el.getAttribute('aria-invalid') === 'true') check(id); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(checks).filter(function (id) { return !check(id); });
    if (bad.length) {
      status.textContent = bad.length === 1 ? '1 field to fix.' : bad.length + ' fields to fix.';
      document.getElementById(bad[0]).focus();
      return;
    }
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    status.textContent = 'Sending…';
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.textContent = 'Your quote request is in. We’ll call you back at the number you gave us.';
      })
      .catch(function () {
        status.textContent = 'That didn’t send. Please call (559) 676-5729 instead.';
      })
      .then(function () { btn.disabled = false; });
  });
})();
