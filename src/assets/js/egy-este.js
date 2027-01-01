// Főoldal: egy este a kályhával. Este, éjfél, reggel: koppintásra, először magától végigmegy.
(function () {
  var K = document.querySelector('.dy'); if (!K) return;
  var tabs = [].slice.call(K.querySelectorAll('.dy-tabs button')), tx = [].slice.call(K.querySelectorAll('.dy-tx > div')), timer = 0;
  // [napszak, osztályok, tűz, mag, meleg, csempe, tál, tégla, hátfal]
  var S = [['este', 'loaded lit', 1, .2, 0, '76,127,108', '111,166,144', '184,94,54', '60,35,20'],
    ['ej', 'dead cat', 0, .55, 1, '226,122,44', '250,180,84', '211,106,49', '90,46,21'],
    ['reggel', 'dead cat', 0, .14, .5, '206,152,62', '236,190,104', '221,117,70', '229,210,184']];
  function show(i) {
    var s = S[i], v = K.style; K.dataset.mood = s[0];
    ['loaded', 'lit', 'dead', 'cat'].forEach(function (c) { K.classList.toggle(c, s[1].split(' ').indexOf(c) >= 0); });
    v.setProperty('--fire', s[2]); v.setProperty('--core', s[3]); v.setProperty('--heat', s[4]);
    ['--tile', '--dish', '--brk', '--back'].forEach(function (n, k) { v.setProperty(n, 'rgb(' + s[5 + k] + ')'); });
    tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); tx.forEach(function (d, k) { d.classList.toggle('on', k === i); });
  }
  tabs.forEach(function (b, i) { b.addEventListener('click', function () { clearTimeout(timer); timer = -1; show(i); }); });
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting || timer) return; io.disconnect();
    timer = setTimeout(function () { show(1); timer = setTimeout(function () { show(2); }, 4200); }, 3200);
  }, { threshold: .6 });
  io.observe(K.querySelector('.dy-sc'));
})();
