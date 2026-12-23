// Parázsló – közös viselkedés
document.documentElement.classList.add('js');
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // mobil menü
  var btn = document.querySelector('[data-menu-open]');
  var panel = document.getElementById('menu');
  if (btn && panel) {
    var close = panel.querySelector('[data-menu-close]');
    var open = function () { panel.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; close && close.focus(); };
    var shut = function () { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; btn.focus(); };
    btn.addEventListener('click', open);
    close && close.addEventListener('click', shut);
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
    panel.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { panel.classList.remove('open'); document.body.style.overflow = ''; }); });
  }

  // vissza a tetejére
  var top = document.querySelector('.to-top');
  if (top) {
    var onScroll = function () { top.classList.toggle('show', window.scrollY > window.innerHeight); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' }); });
  }

  // megjelenés görgetéskor
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
