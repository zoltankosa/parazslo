// II. fejezet: építés, begyújtás, egy éjszaka – egyetlen félbevágott kályhán
(function () {
  var K = document.querySelector('.kl'); if (!K) return;
  var $ = function (s) { return K.querySelector(s); }, $$ = function (s) { return [].slice.call(K.querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var h3 = $('.kl-tx h3'), p = $('.kl-tx p'), spots = $$('.spot'), dots = $$('.kl-dots i'), dotName = $('.kl-dots span');
  var match = $('.match'), range = $('.kl-curve input'), go = $('[data-go]'), next = $('[data-next]');
  var step = 0, wood = '', hour = 0, timer = 0, goFn = null, lock = false;
  K.classList.add('on');

  var STEPS = [
    ['Kémény', 'Először a kémény helye.', 'Ide csatlakozik majd a kályha. A kémény huzata viszi át a füstöt az egész testen.'],
    ['Lábazat', 'Szilárd alap.', 'Egy nagy cserépkályha akár két tonnát is nyomhat. Vízszintes, erős alap kell alá.'],
    ['Ajtó', 'Öntöttvas ajtó.', 'Itt jön be a fa, és itt kap levegőt a tűz.'],
    ['Tűztér', 'Samott a láng köré.', 'Tűzálló tégla. Kibírja a lángot, és magába szívja a hőt.'],
    ['Füstjárat', 'A füst kanyarog.', 'Hosszú úton halad, és közben a falaknak adja a hőjét.'],
    ['Csempék', 'Csempe, sorról sorra.', 'A valóságban a belsővel együtt épül. Hátulról agyaggal és cseréppel bélelik.'],
    ['Párkány és füstcső', 'Kész a kályhád.', 'Félbevágva hagytuk, hogy lásd, mi történik benne.']
  ];
  function say(a, b) { h3.textContent = a; p.textContent = b; var t = $('.kl-tx'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in'); }
  function ctl(c) { $$('.kl-ct > [data-c]').forEach(function (e) { e.hidden = e.dataset.c !== c; }); }
  function phase(i, name) { K.dataset.phase = name; $$('.kl-ph li').forEach(function (l, k) { l.className = k === i ? 'on' : k < i ? 'ok' : ''; }); }
  function mood(m) { K.dataset.mood = m; }
  function put(n) { $$('.p' + n).forEach(function (e) { e.classList.add('in'); }); }
  function spot(i) { spots.forEach(function (s, k) { var on = k === i; s.classList.toggle('on', on); s.setAttribute('tabindex', on ? '0' : '-1'); }); }
  function button(t, f) { go.innerHTML = t; goFn = f; ctl('go'); }
  function align() { // a játék egy képernyőre kerüljön
    var r = K.getBoundingClientRect(); if (innerWidth < 900 && Math.abs(r.top) > 12) K.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  go.addEventListener('click', function () { goFn && goFn(); });

  /* ---- építés ---- */
  function dotsTo(i) { dots.forEach(function (d, k) { d.className = k < i ? 'ok' : k === i ? 'on' : ''; }); dotName.textContent = i < 7 ? 'Következik: ' + STEPS[i][0].toLowerCase() : ''; }
  function reset() {
    stop(); step = 0; wood = ''; K.classList.remove('ask', 'open', 'loaded', 'lit', 'wet', 'dead', 'cat', 'built', 'routed', 'bad');
    $$('.p').forEach(function (e) { e.classList.remove('in'); }); heat(0, 0, 0); phase(0, 'build'); mood('nap'); ctl('dots'); dotsTo(0); spot(0);
    say('Koppints a jelre.', 'Hét lépés, és áll a kályhád.');
  }
  function advance() {
    if (lock || step > 6 || K.classList.contains('ask')) return;
    align();
    if (step === 4) { // kérdés: merre menjen a füst
      put('5a'); spot(-1); K.classList.add('ask'); ctl('dots'); say('Merre menjen a füst?', 'Koppints a rajzon arra az útra, amelyiket választod.'); return;
    }
    place(step === 2 ? 3 : step === 3 ? 4 : step + 1);
  }
  function place(n) {
    put(n); var s = STEPS[step]; step++; spot(-1); say(s[1], s[2]); dotsTo(step); lock = true;
    setTimeout(function () {
      lock = false; if (step < 7) spot(step);
      else { K.classList.add('built'); button('Gyújts be <span aria-hidden="true">→</span>', evening); }
    }, reduce ? 0 : step === 6 ? 1300 : 750);
  }
  spots.forEach(function (s) { s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); if (spots[step]) setTimeout(function () { spots[step] && spots[step].focus({ preventScroll: true }); }, 800); } }); });
  $('.kl-scene').addEventListener('click', function () { if (K.dataset.phase === 'build') advance(); });
  $$('[data-way]').forEach(function (b) {
    function choose(e) {
      e.stopPropagation(); if (!K.classList.contains('ask')) return;
      if (b.getAttribute('data-way') === 'straight') { K.classList.remove('bad'); void K.offsetWidth; K.classList.add('bad'); say('Így hamar kint van.', 'És viszi magával a hőt. Koppints a másik útra.'); return; }
      K.classList.remove('ask', 'bad'); K.classList.add('routed'); ctl('dots'); place('5b');
    }
    b.addEventListener('click', choose);
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(e); } });
  });

  /* ---- begyújtás ---- */
  function evening() {
    align(); phase(1, 'fire'); mood('este'); K.classList.remove('routed', 'loaded', 'lit', 'wet', 'dead', 'cat'); K.classList.add('open'); heat(0, 0, 0); wood = '';
    $$('[data-wood]').forEach(function (b) { b.disabled = false; }); ctl('wood'); say('Este hét. Mivel fűtesz?', 'Kint hideg van. Az egyik nem való a tűzre.');
  }
  $$('[data-wood]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.wood === 'festett') { b.disabled = true; say('Ezt soha.', 'A festék füstje mérgező, és a kéménynek is árt. Válassz mást.'); return; }
      wood = b.dataset.wood; K.classList.add('loaded'); K.classList.toggle('wet', wood === 'friss'); ctl('match');
      say('Gyújtsd meg felülről.', 'Húzd a gyufát a gyújtóshoz.'); match.setAttribute('tabindex', '0'); place0(0, 0); K.classList.add('strike');
    });
  });
  var HX = 66, HY = 38, mx = 0, my = 0, drag = null;
  function place0(x, y) { mx = x; my = y; match.setAttribute('transform', 'translate(' + (HX + x) + ' ' + (HY + y) + ')'); }
  function toSvg(e) { var m = $('.kl-svg').getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; }
  match.addEventListener('pointerdown', function (e) { var q = toSvg(e); drag = [q[0] - mx, q[1] - my]; match.setPointerCapture(e.pointerId); e.preventDefault(); });
  match.addEventListener('pointermove', function (e) { if (!drag) return; var q = toSvg(e); place0(q[0] - drag[0], q[1] - drag[1]); if (Math.hypot(HX + mx + 250 - 216, HY + my + 398 - 404) < 34) { drag = null; ignite(); } });
  match.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false }); // a gyufa húzása ne görgesse a lapot
  function drop() { if (!drag) return; drag = null; place0(0, 0); say('Majdnem.', 'Vidd a lángot egészen a gyújtósig.'); }
  match.addEventListener('pointerup', drop); match.addEventListener('pointercancel', drop);
  match.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ignite(); } });
  $('[data-light]').addEventListener('click', ignite);
  function ignite() {
    if (!K.classList.contains('strike')) return;
    K.classList.remove('strike'); match.setAttribute('tabindex', '-1'); K.classList.add('lit'); heat(1, .1, 0);
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) {}
    if (wood === 'friss') say('Füstöl és sistereg.', 'A hő egy része a vizet forralja ki a fából.'); else say('Lángra kapott.', 'Fentről lefelé ég, forrón, kevés füsttel.');
    button('Csukd be az ajtót', night);
  }

  /* ---- egy éjszaka: h = begyújtás óta eltelt órák ---- */
  function T(h) { var x = h / 5; return (wood === 'friss' ? .62 : 1) * Math.pow(x * Math.exp(1 - x), h < 5 ? 3 : 1.3); }
  function Fl(h) { return h >= 3 ? 0 : Math.pow(Math.sin(Math.PI * Math.pow(h / 3, .55)), .8) * (wood === 'friss' ? .7 : 1); }
  function mix(a, b, k) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function warm(a, m, b, t) { return t < .5 ? mix(a, m, t * 2) : mix(m, b, (t - .5) * 2); }
  function heat(fire, core, t) {
    var s = K.style, ev = K.dataset.mood !== 'nap'; s.setProperty('--fire', fire.toFixed(2)); s.setProperty('--core', core.toFixed(2)); s.setProperty('--heat', t.toFixed(2));
    s.setProperty('--tile', warm(ev ? [76, 127, 108] : [31, 58, 49], [206, 152, 62], [226, 122, 44], Math.min(1, t))); s.setProperty('--dish', warm(ev ? [111, 166, 144] : [217, 115, 74], [236, 190, 104], [250, 180, 84], Math.min(1, t)));
    s.setProperty('--brk', mix(ev ? [168, 88, 56] : [217, 115, 74], [246, 120, 44], core)); s.setProperty('--back', mix(ev ? [43, 29, 20] : [239, 227, 204], [150, 66, 22], core * (ev ? .8 : 0)));
  }
  var X = function (h) { return h / 12 * 342; };
  function area(f, H, k, close) { var d = '', n = 60; for (var i = 0; i <= n; i++) { var h = H * i / n; d += (i ? 'L' : 'M') + X(h).toFixed(1) + ' ' + (88 - f(h) * k).toFixed(1); } return d + (close ? 'L' + X(H).toFixed(1) + ' 88L0 88Z' : ''); }
  var STOPS = [0, 3, 5, 12], shown = 0, raf = 0;
  function draw(h) {
    shown = h; var el = h < 3 ? 1 : 0;
    $('.c-fire').setAttribute('d', area(Fl, Math.max(.01, Math.min(3, h)), 80, true)); $('.c-heat').setAttribute('d', area(T, Math.max(.01, h), 78, true)); $('.c-line').setAttribute('d', area(T, Math.max(.01, h), 78));
    var d = $('.c-dot'); d.style.left = (h / 12 * 100) + '%'; d.style.top = ((88 - T(h) * 78) / 92 * 100) + '%';
    heat(h < .3 ? 1 : el * (.25 + .75 * Math.pow(1 - h / 3, .7)), Math.min(1, h < 2 ? .35 + h * .32 : Math.exp(-(h - 2) / 5)), T(h));
  }
  function talk(h) {
    if (h === 0) say('Este hét. Ég a tűz.', 'A csempe még hideg. A hőt most a samott nyeli el.');
    else if (h <= 2) say(['', 'Este nyolc.', 'Este kilenc.'][h], 'A láng már kisebb. A hő a samottból elindul a csempék felé.');
    else if (h <= 4) say(h === 3 ? 'Este tíz. Kialudt a tűz.' : 'Este tizenegy.', 'A csempe mégis egyre melegebb.');
    else if (h === 5) say('Éjfél. Most a legmelegebb.', 'Pedig már két órája nem ég semmi.');
    else if (h < 12) say(['', 'Hajnali egy.', 'Hajnali kettő.', 'Hajnali három.', 'Hajnali négy.', 'Hajnali öt.', 'Reggel hat.'][h - 5], 'Mindenki alszik. A kályha lassan visszaadja, amit este kapott.');
    else say('Reggel hét. Még mindig meleg.', wood === 'friss' ? 'A tűz rég kialudt. Száraz fával több meleg maradt volna reggelre.' : 'A tűz rég kialudt. Ezért fűt még másnap is.');
  }
  function to(H, quiet) {
    hour = H; range.value = H; range.setAttribute('aria-valuetext', H + ' óra telt el'); mood(H >= 12 ? 'reggel' : H >= 11 ? 'hajnal' : H >= 4 ? 'ej' : 'este');
    K.classList.toggle('dead', H >= 3); K.classList.toggle('cat', H >= 5); if (!quiet) talk(H);
    cancelAnimationFrame(raf); var a = shown, t0 = performance.now(), D = reduce ? 0 : 360;
    (function f(t) { var k = D ? Math.max(0, Math.min(1, (t - t0) / D)) : 1; draw(a + (H - a) * k); if (k < 1) raf = requestAnimationFrame(f); })(t0);
    var i = STOPS.filter(function (s) { return s <= H; }).length;
    next.innerHTML = ['', 'Teljen az este <span aria-hidden="true">→</span>', 'Várjunk éjfélig <span aria-hidden="true">→</span>', 'Aludjunk reggelig <span aria-hidden="true">→</span>', 'Gyújtok még egyszer <span aria-hidden="true">↺</span>'][i];
  }
  function stop() { clearInterval(timer); timer = 0; K.classList.remove('run'); }
  function night() { K.classList.remove('open'); phase(2, 'day'); ctl('day'); shown = 0; $('.c-all').setAttribute('d', area(T, 12, 78)); to(0); }
  next.addEventListener('click', function () {
    if (timer) return; if (hour >= 12) { evening(); return; }
    var goal = STOPS.filter(function (s) { return s > hour; })[0];
    if (reduce) { to(goal); return; }
    K.classList.add('run'); timer = setInterval(function () { var last = hour + 1 >= goal; to(hour + 1, !last); if (last) stop(); }, 430);
  });
  range.addEventListener('input', function () { stop(); to(+range.value); });
  reset();
})();
