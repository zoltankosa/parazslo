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
    // mobilon csak visszagörgetéskor vagy a lap alján látszik, hogy ne takarjon semmit
    var lastY = window.scrollY, idle = 0, small = window.matchMedia('(max-width:900px)');
    var onScroll = function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight, dy = y - lastY, end = y > max - 80;
      top.style.setProperty('--tt', max > 0 ? Math.max(0, Math.min(100, y / max * 100)).toFixed(1) : 0);
      if (y < window.innerHeight) top.classList.remove('show');
      else if (!small.matches || end || dy < -4) top.classList.add('show');
      else if (dy > 4) top.classList.remove('show');
      // ne takarja a lapozót vagy a játék gombjait, amíg azok töltik ki a képernyőt
      if (small.matches && [].some.call(document.querySelectorAll('.act1-fit,.kl-in'), function (b) { var r = b.getBoundingClientRect(); return r.top < 90 && r.bottom > window.innerHeight - 90; })) top.classList.remove('show');
      if (Math.abs(dy) > 4) lastY = y;
      clearTimeout(idle);
      if (small.matches && !end) idle = setTimeout(function () { top.classList.remove('show'); }, 2500);
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' }); });
  }


  // a füzet: melyik fejezetet láttad már
  var CH = ['tudastar/a-palotatol-a-paraszthazig/', 'tudastar/hogyan-mukodik/', 'tudastar/ot-szabaly/', 'csempetar/', 'tanoncnaplo/'];
  var seen = [];
  try { seen = JSON.parse(localStorage.getItem('parazslo-fuzet') || '[]'); } catch (e) {}
  var here = location.pathname.replace(/index\.html$/, '');
  CH.forEach(function (c) { if (here.slice(-c.length) === c && seen.indexOf(c) < 0) seen.push(c); });
  try { localStorage.setItem('parazslo-fuzet', JSON.stringify(seen)); } catch (e) {}
  document.querySelectorAll('.issue-list a, .arch a, .contents a').forEach(function (a) {
    var pth = a.pathname.replace(/index\.html$/, '');
    CH.forEach(function (c) { if (pth.slice(-c.length) === c && seen.indexOf(c) >= 0) { a.classList.add('seen'); if (!a.querySelector('.seen-m')) { var m = document.createElement('span'); m.className = 'seen-m'; m.textContent = '✓ olvastad'; (a.querySelector('.t') || a.querySelector('h2') || a).appendChild(m); } } });
  });
  document.querySelectorAll('[data-fuzet]').forEach(function (el) {
    var n = seen.length; el.innerHTML = '<span class="fz-bar"><i style="width:' + (n / CH.length * 100) + '%"></i></span><span class="fz-t">' + (n ? n + ' / ' + CH.length + ' fejezetet olvastál' + (n === CH.length ? ' · végigértél a füzeten!' : '') : 'Még egy fejezetet sem olvastál. Kezdd az elsővel!') + '</span>';
  });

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
