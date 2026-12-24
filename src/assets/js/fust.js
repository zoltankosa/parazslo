// Hogyan működik: közeli út a füsttel, és kandalló / cserépkályha összevetés
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var K = document.querySelector('.fu'); if (!K) return;
  var $ = function (s, r) { return (r || K).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || K).querySelectorAll(s)); };
  function mix(a, b, k) { k = Math.max(0, Math.min(1, k)); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  var DATA = $$('.fu-data li').map(function (l) { return { t: l.dataset.t, b: l.dataset.b, h: $('b', l).textContent, x: l.lastChild.data.trim() }; });
  $('.fu-data').remove();
  var svg = $('.kl-svg'), path = $('.smoke'), stream = $('.stream'), ember = $('.ember'), L = path.getTotalLength();
  var h2 = $('.kl-tx h2'), p = $('.kl-tx p'), temp = $('[data-temp]'), go = $('[data-fgo]'), range = $('input'), fill = $('[data-fill]'), dot = $('.c-dot');
  function near(x, y) { var b = 0, bd = 1e9; for (var i = 0; i <= 400; i++) { var q = path.getPointAtLength(L * i / 400), d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; b = i / 400; } } return b; }
  // állomás: hol jár a füst, és mekkora részletet mutat a kép
  var AT = [0, near(251, 344), near(212, 272), near(173, 202), near(347, 24)], ZOOM = [[212, 396, 210], [212, 338, 190], [205, 280, 200], [160, 215, 220], [195, 260, 390]];
  var plates = $$('.p5b'), rows = $$('.p6'), hit = [near(251, 344), near(173, 297), near(251, 249), near(173, 202)], pos = 0, cur = -1, raf = 0;
  function lerp(a, k) { var i = Math.min(3, Math.floor(k)), t = k - i; t = t * t * (3 - 2 * t); return [i, t]; }
  function draw(v) { // v: 0–4, az állomások között folytonos
    pos = v; var q = lerp(AT, v), i = q[0], t = q[1], f = AT[i] + (AT[i + 1] - AT[i]) * (v - i), pt = path.getPointAtLength(L * f);
    var z = ZOOM[i].map(function (a, n) { return a + (ZOOM[i + 1][n] - a) * t; }), H = z[2] * 520 / 390;
    svg.setAttribute('viewBox', [z[0] - z[2] / 2, z[1] - H / 2, z[2], H].map(function (n) { return n.toFixed(1); }).join(' '));
    ember.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')'); ember.style.fill = mix([255, 170, 70], [190, 180, 168], f * 1.5); ember.style.opacity = v > 3.97 ? 0 : 1;
    stream.style.strokeDasharray = path.style.strokeDasharray = ''; stream.style.strokeDasharray = (L * f).toFixed(1) + ' ' + L;
    plates.forEach(function (e, n) { e.style.setProperty('--brk', mix([140, 74, 48], [255, 128, 46], (f - hit[n] + .05) * 9 * (1 - n * .14))); });
    var soak = Math.max(0, v - 1.6) / 2.4;
    rows.forEach(function (e, r) { var k = soak * 1.25 - Math.abs(r - 1) * .07; e.style.setProperty('--tile', mix([76, 127, 108], [222, 138, 52], k)); e.style.setProperty('--dish', mix([111, 166, 144], [246, 190, 92], k)); });
    K.style.setProperty('--heat', soak.toFixed(2)); K.style.setProperty('--back', mix([43, 29, 20], [118, 52, 20], v / 4)); K.style.setProperty('--brk', mix([160, 84, 54], [226, 108, 48], v / 4));
    fill.style.width = dot.style.left = (v / 4 * 100) + '%'; range.value = Math.round(v * 100);
    var n = Math.round(v); if (n !== cur) { cur = n; talk(n); }
  }
  function talk(n) {
    var d = DATA[n]; h2.textContent = d.h; p.textContent = d.x; temp.textContent = d.t || 'egyre hűvösebb'; temp.className = d.t ? '' : 'w'; go.innerHTML = d.b + ' <span aria-hidden="true">' + (n === 4 ? '↺' : '→') + '</span>';
    range.setAttribute('aria-valuetext', d.h); K.classList.toggle('cat', n === 4); var t = $('.kl-tx'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in');
  }
  function to(v) {
    cancelAnimationFrame(raf); raf = 0; if (reduce) { draw(v); return; }
    var a = pos, t0 = performance.now(), D = 1700 * Math.max(.5, Math.min(1.3, Math.abs(v - a)));
    raf = requestAnimationFrame(function f(t) { var k = Math.max(0, Math.min(1, (t - t0) / D)); k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; draw(a + (v - a) * k); raf = k < 1 ? requestAnimationFrame(f) : 0; });
  }
  go.addEventListener('click', function () {
    if (raf) return; var r = K.getBoundingClientRect(); if (innerWidth < 900 && Math.abs(r.top) > 12) K.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    var n = Math.floor(pos + .01) + 1; if (pos >= 3.99) { draw(0); return; } to(Math.min(4, n));
  });
  range.addEventListener('input', function () { cancelAnimationFrame(raf); raf = 0; draw(range.value / 100); });
  range.addEventListener('change', function () { to(Math.round(pos)); });
  range.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); to(Math.max(0, Math.min(4, Math.round(pos) + d))); } });
  K.style.setProperty('--fire', .8); draw(0);

  /* kandalló vagy cserépkályha */
  var V = document.querySelector('.vs'), vr = $('.vs-r', V), fk = $('[data-v=k]', V), fc = $('[data-v=c]', V);
  function hours(h) {
    var fire = h < 3 ? 1 - h * .25 : 0, k = h === 0 ? .25 : h < 3 ? 1 : Math.exp(-(h - 2) * .9), c = h < 5 ? Math.pow(h / 5 * Math.exp(1 - h / 5), 3) : Math.exp(-(h - 5) / 10);
    [[fk, k], [fc, c]].forEach(function (a) { a[0].style.setProperty('--w', a[1].toFixed(2)); a[0].style.setProperty('--f', fire.toFixed(2)); a[0].style.setProperty('--c', a[0] === fk ? mix([198, 190, 178], [226, 122, 44], a[1]) : mix([31, 58, 49], [226, 138, 52], a[1])); });
    $('[data-vk]', V).textContent = h === 0 ? 'pár perc, és meleget ad' : h < 3 ? 'forró' : h < 5 ? 'gyorsan hűl' : 'hideg';
    $('[data-vc]', V).textContent = h === 0 ? 'még hideg' : h < 3 ? 'lassan melegszik' : h < 10 ? 'meleg' : h < 20 ? 'még mindig meleg' : 'langyos';
    var o = (19 + h) % 24; $('[data-vh]', V).textContent = h === 0 ? 'Este hét, begyújtás' : (h < 24 ? o + ' óra' : 'Másnap este hét') + (h < 3 ? ', ég a tűz' : ', kialudt a tűz');
    vr.setAttribute('aria-valuetext', $('[data-vh]', V).textContent); vr.style.setProperty('--p', (h / 24 * 100) + '%');
  }
  vr.addEventListener('input', function () { hours(+vr.value); }); hours(0);
})();
