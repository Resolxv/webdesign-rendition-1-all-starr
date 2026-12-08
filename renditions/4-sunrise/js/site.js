/* All Starr rendition 4: nav, phone menu, reveal on scroll, quick quote, quote form. */
(function () {
  var nav = document.getElementById('nav');
  var toggle = nav.querySelector('.nav__toggle');
  var links = document.getElementById('site-nav');
  var main = document.querySelector('main'), foot = document.querySelector('footer');
  function solid() { nav.classList.toggle('is-solid', window.scrollY > 40); }
  solid(); window.addEventListener('scroll', solid, { passive: true });
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (main) main.inert = open; if (foot) foot.inert = open;
    if (open) { var a = links.querySelector('a'); if (a) a.focus(); }
  }
  toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('is-open')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('is-in'); }); }

  // quick quote in the hero and "Quote ..." links fill the main form
  var fService = document.getElementById('f-service'), fTown = document.getElementById('f-town'), fName = document.getElementById('f-name');
  function goQuote(service, town) {
    if (service && fService) fService.value = service;
    if (town && fTown) fTown.value = town;
    document.getElementById('quote').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(function () { fName.focus({ preventScroll: true }); }, 600);
  }
  var quick = document.getElementById('quick');
  if (quick) quick.addEventListener('submit', function (e) {
    e.preventDefault();
    goQuote(document.getElementById('q-service').value, document.getElementById('q-town').value.trim());
  });
  document.querySelectorAll('a[data-service]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); goQuote(a.getAttribute('data-service')); });
  });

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
