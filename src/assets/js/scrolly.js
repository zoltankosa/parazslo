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
  return { active: active, at: function (i) { return scrollY + box.getBoundingClientRect().top + i * step(); } };
};
