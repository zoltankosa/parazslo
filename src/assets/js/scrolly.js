// Görgetéssel léptetett jelenet: a kép a helyén marad, a görgetés viszi tovább a történetet.
window.scrolly = function (box, pin, n, on, opts) {
  opts = opts || {}; var per = opts.per || .55, when = opts.when, width = 0, raf = 0;
  function step() { return (box.offsetHeight - pin.offsetHeight) / (n - 1); }
  function active() { return !when || when.matches; }
  function size() {
    if (innerWidth === width) return; width = innerWidth; // a telefon címsora ne ugrassa a lapot
    box.style.height = ''; pin.style.position = '';
    if (!active()) return;
    pin.style.position = 'sticky'; pin.style.top = '0px';
    box.style.height = Math.round(pin.offsetHeight + (n - 1) * innerHeight * per) + 'px';
  }
  function read() { raf = 0; if (active()) on(Math.max(0, Math.min(n - 1, -box.getBoundingClientRect().top / step()))); }
  function ask() { if (!raf) raf = requestAnimationFrame(read); }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', function () { size(); ask(); });
  size(); read();
  if (opts.snap) snap(box, pin, n, step, matchMedia(opts.snap), opts.next);
  return { active: active, at: function (i) { return scrollY + box.getBoundingClientRect().top + i * step(); } };
};

// Telefonon: egy húzás = egy lépés. A képernyő áll, csak a rajz változik; az utolsó lépés után egyben jön a következő rész.
function snap(box, pin, n, step, mq, next) {
  var root = document.documentElement, marks = [], w = 0, last = scrollY, dir = 1, touch = false, timer = 0;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  for (var i = 0; i < n; i++) { var m = document.createElement('span'); m.className = 'sn-m'; m.setAttribute('aria-hidden', 'true'); box.appendChild(m); marks.push(m); }
  function lay() {
    if (innerWidth === w) return; w = innerWidth;
    root.classList.toggle('snap', mq.matches);
    marks.forEach(function (m, i) { m.style.top = Math.round(i * step()) + 'px'; });
  }
  function rest() { // ha két rész között állna meg, a mozgás irányába fejezi be
    if (!mq.matches || touch) return;
    var r = box.getBoundingClientRect(), H = pin.offsetHeight, y = null;
    if (r.bottom > 3 && r.bottom < H - 3) y = dir > 0 ? scrollY + next.getBoundingClientRect().top : scrollY + r.bottom - H;
    else if (r.top > 3 && r.top < innerHeight * .7 && dir > 0) y = scrollY + r.top;
    if (y !== null) scrollTo({ top: Math.round(y), behavior: calm ? 'auto' : 'smooth' });
  }
  function later() { clearTimeout(timer); timer = setTimeout(rest, 130); }
  addEventListener('scroll', function () { var y = scrollY; if (Math.abs(y - last) > 1) { dir = y > last ? 1 : -1; last = y; } later(); }, { passive: true });
  // rövid húzás is pontosan egy lépés, a rész két szélén pedig átlép a szomszédba
  var from = null, y0 = 0, k0 = 0;
  addEventListener('touchstart', function () {
    touch = true; y0 = scrollY; from = null; if (!mq.matches) return;
    var r = box.getBoundingClientRect(), near = function (v) { return Math.abs(v) < 4; };
    from = near(next.getBoundingClientRect().top) ? 'next' : near(r.bottom - pin.offsetHeight) ? 'end' : near(r.top) ? 'start' : r.top < 0 && r.bottom > pin.offsetHeight ? 'mid' : null;
    k0 = Math.max(0, Math.min(n - 1, Math.round(-r.top / step())));
  }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (e) { addEventListener(e, function () {
    touch = false; var d = scrollY - y0, r = box.getBoundingClientRect(), y = null;
    if (from === 'end' && d > 16) y = scrollY + next.getBoundingClientRect().top;
    else if (from === 'next' && d < -16) y = scrollY + r.bottom - pin.offsetHeight;
    else if (from === 'start' && d < -16) y = Math.max(0, scrollY + r.top - innerHeight);
    else if (from && from !== 'next' && Math.abs(d) > 16) y = scrollY + r.top + (k0 + (d > 0 ? 1 : -1)) * step();
    from = null;
    if (y === null) return later();
    clearTimeout(timer); root.classList.remove('snap'); scrollTo({ top: Math.round(y), behavior: calm ? 'auto' : 'smooth' });
    setTimeout(function () { root.classList.toggle('snap', mq.matches); }, 700);
  }, { passive: true }); });
  addEventListener('resize', lay); lay();
}
