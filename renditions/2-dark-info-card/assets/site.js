/* Page fixes from the accessibility pass: keep focus inside the open phone menu, and keep it on the Services link after Escape. */
(function () {
  var nav = document.querySelector('header.nav');
  var toggle = nav && nav.querySelector('.nav__toggle');
  if (!nav || !toggle) return;
  var main = document.querySelector('main'), footer = document.querySelector('footer');
  new MutationObserver(function () {
    var open = nav.classList.contains('is-open');
    if (main) main.inert = open;
    if (footer) footer.inert = open;
    if (open) { var first = nav.querySelector('.nav__links .nav__link'); if (first) first.focus(); }
  }).observe(nav, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var item = document.activeElement && document.activeElement.closest && document.activeElement.closest('.nav__item');
    if (!item || nav.classList.contains('is-open')) return;
    var link = item.querySelector('.nav__link');
    item.classList.add('menu-shut');
    item.addEventListener('mouseleave', function () { item.classList.remove('menu-shut'); }, { once: true });
    item.addEventListener('focusout', function f(ev) { if (!item.contains(ev.relatedTarget)) { item.classList.remove('menu-shut'); item.removeEventListener('focusout', f); } });
    setTimeout(function () { if (link) link.focus(); }, 0);
  }, true);
})();
