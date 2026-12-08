/* All Starr editorial build: phone menu, quiet reveal, quote form. */
(function () {
  var top = document.querySelector('.top');
  var toggle = top.querySelector('.toggle');
  var menu = document.getElementById('site-nav');
  var main = document.querySelector('main'), foot = document.querySelector('footer');
  function setOpen(open) {
    if (open) document.documentElement.style.setProperty('--menu-top', top.getBoundingClientRect().bottom + 'px');
    top.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
    if (main) main.inert = open; if (foot) foot.inert = open;
    if (open) { var a = menu.querySelector('a'); if (a) a.focus(); }
  }
  toggle.addEventListener('click', function () { setOpen(!top.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a') && top.classList.contains('is-open')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 5) * 60 + 'ms'; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('is-in'); }); }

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
