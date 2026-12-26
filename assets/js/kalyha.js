// I. fejezet: görgetésre felépül, begyullad és átmelegszik a kályha
(function () {
  var K = document.querySelector('.kl'); if (!K) return;
  var $ = function (s) { return K.querySelector(s); }, $$ = function (s) { return [].slice.call(K.querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var h3 = $('.kl-tx h3'), p = $('.kl-tx p'), dots = $$('.kl-dots i'), hint = $('.kl-dots span'), curve = $('[data-c="day"]');
  K.classList.add('on');
  var SNAP = '(max-width:900px) and (min-height:520px)';
  var ALL = ['1', '2', '3', '4', '5a', '5b', '6', '7'];
  // [cím, szöveg, részek száma, állapotok, napszak, fázis, óra]
  var S = [
    ['Alap és kémény.', 'Erős, vízszintes alap kell: egy nagy kályha akár két tonna is lehet.', 2, '', 'nap', 0],
    ['Ajtó és tűztér.', 'Öntöttvas ajtó, mögötte tűzálló samott. Ez szívja magába a hőt.', 4, '', 'nap', 0],
    ['A füst kanyarog.', 'Egyenesen fel elszökne a meleg. A kanyarokban a falaknak adja át.', 6, 'routed', 'nap', 0],
    ['Csempe és párkány.', 'Kész a kályhád. Félbevágva hagytuk, hogy lásd, mi történik benne.', 8, 'built', 'nap', 0],
    ['Este hét: begyújtás.', 'Száraz fa, felülről meggyújtva. Nagy láng, kevés füst.', 8, 'built loaded lit', 'este', 1],
    ['Éjfél: már nem ég.', 'A csempe mégis most a legmelegebb.', 8, 'built dead cat', 'ej', 2, 5],
    ['Reggel hét: még meleg.', 'A tűz rég kialudt. Ezért fűt még másnap is.', 8, 'built dead cat', 'reggel', 2, 12]
  ];
  function mix(a, b, k) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function warm(a, m, b, t) { return t < .5 ? mix(a, m, t * 2) : mix(m, b, (t - .5) * 2); }
  function heat(fire, core, t) {
    var s = K.style, ev = K.dataset.mood !== 'nap'; s.setProperty('--fire', fire.toFixed(2)); s.setProperty('--core', core.toFixed(2)); s.setProperty('--heat', t.toFixed(2));
    s.setProperty('--tile', warm(ev ? [76, 127, 108] : [31, 58, 49], [206, 152, 62], [226, 122, 44], Math.min(1, t))); s.setProperty('--dish', warm(ev ? [111, 166, 144] : [217, 115, 74], [236, 190, 104], [250, 180, 84], Math.min(1, t)));
    s.setProperty('--brk', mix(ev ? [168, 88, 56] : [217, 115, 74], [246, 120, 44], core)); s.setProperty('--back', mix(ev ? [43, 29, 20] : [239, 227, 204], [150, 66, 22], core * (ev ? .8 : 0)));
  }
  var X = function (h) { return h / 12 * 342; };
  function T(h) { var x = h / 5; return Math.pow(x * Math.exp(1 - x), h < 5 ? 3 : 1.3); }
  function Fl(h) { return h >= 3 ? 0 : Math.pow(Math.sin(Math.PI * Math.pow(h / 3, .55)), .8); }
  function area(f, H, k, close) { var d = '', n = 60; for (var i = 0; i <= n; i++) { var h = H * i / n; d += (i ? 'L' : 'M') + X(h).toFixed(1) + ' ' + (88 - f(h) * k).toFixed(1); } return d + (close ? 'L' + X(H).toFixed(1) + ' 88L0 88Z' : ''); }
  var shown = 0, raf = 0;
  function draw(h) {
    shown = h;
    $('.c-fire').setAttribute('d', area(Fl, Math.max(.01, Math.min(3, h)), 80, true)); $('.c-heat').setAttribute('d', area(T, Math.max(.01, h), 78, true)); $('.c-line').setAttribute('d', area(T, Math.max(.01, h), 78));
    var d = $('.c-dot'); d.style.left = (h / 12 * 100) + '%'; d.style.top = ((88 - T(h) * 78) / 92 * 100) + '%';
    heat(h < 3 ? .25 + .75 * Math.pow(1 - h / 3, .7) : 0, Math.min(1, h < 2 ? .35 + h * .32 : Math.exp(-(h - 2) / 5)), T(h));
  }
  function night(goal) {
    cancelAnimationFrame(raf); var a = shown, t0 = performance.now(), D = reduce ? 0 : 1600;
    raf = requestAnimationFrame(function f(t) { var k = D ? Math.max(0, Math.min(1, (t - t0) / D)) : 1; draw(a + (goal - a) * k); if (k < 1) raf = requestAnimationFrame(f); });
  }
  var cur = -1;
  function show(i) {
    if (i === cur) return; cur = i; var s = S[i];
    K.dataset.mood = s[4]; K.dataset.phase = ['build', 'fire', 'day'][s[5]];
    $$('.kl-ph li').forEach(function (l, k) { l.className = k === s[5] ? 'on' : k < s[5] ? 'ok' : ''; });
    ALL.forEach(function (n, k) { $$('.p' + n).forEach(function (e) { e.classList.toggle('in', k < s[2]); }); });
    ['routed', 'built', 'loaded', 'lit', 'dead', 'cat'].forEach(function (c) { K.classList.toggle(c, s[3].split(' ').indexOf(c) >= 0); });
    h3.textContent = s[0]; p.textContent = s[1]; var t = $('.kl-tx'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in');
    dots.forEach(function (d, k) { d.className = k < i ? 'ok' : k === i ? 'on' : ''; }); hint.textContent = i < S.length - 1 ? 'Görgess tovább ↓' : matchMedia(SNAP).matches ? 'Honnan jön? ↓' : '';
    curve.hidden = s[5] !== 2;
    if (s[5] === 2) night(s[6]); else { cancelAnimationFrame(raf); shown = 0; heat(s[5] ? 1 : 0, s[5] ? .2 : 0, 0); }
  }
  $('.c-all').setAttribute('d', area(T, 12, 78));
  window.scrolly(K, $('.kl-in'), S.length, function (v) { show(Math.round(v)); }, { per: .5, snap: SNAP, next: document.getElementById('hatszaz-ev') });
})();
