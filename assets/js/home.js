// Főoldal: időgép (I.), műhely (II.), fejezetsáv
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ease = function (k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };

  /* ---------- I. felvonás: időgép ---------- */
  var data = JSON.parse($('#stops-data').textContent);
  var rail = $('.rail'), knob = $('.knob', rail), fill = $('.fill', rail);
  var notches = $$('.notch', rail), ticks = $$('.ticks button'), pics = $$('.pic');
  var yEl = $('[data-year]'), mEl = $('[data-meta]'), tEl = $('[data-txt]');
  var hints = [$('.hint'), $('.swipe-hint')].filter(Boolean);
  var cur = -1, pos = 0, countRaf = 0, moveRaf = 0;
  var yearNum = function (y) { return y === 'Ma' ? 2026 : parseInt(y, 10); };

  function countTo(from, to, final) {
    cancelAnimationFrame(countRaf);
    if (reduce || from === to) { yEl.textContent = final; return; }
    var t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / 650); k = 1 - Math.pow(1 - k, 3);
      yEl.textContent = k === 1 ? final : Math.round(from + (to - from) * k);
      if (k < 1) countRaf = requestAnimationFrame(step);
    })(t0);
  }
  function go(i) {
    var prev = cur; cur = i; var d = data[i];
    countTo(prev < 0 ? yearNum(d.y) : yearNum(data[prev].y), yearNum(d.y), d.y);
    mEl.textContent = d.meta; tEl.textContent = d.txt;
    if (prev >= 0) [mEl, tEl].forEach(function (e) { e.classList.remove('swap'); void e.offsetWidth; e.classList.add('swap'); });
    pics.forEach(function (p, k) { p.classList.toggle('on', k === i); });
    ticks.forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    rail.setAttribute('aria-valuenow', i);
    rail.setAttribute('aria-valuetext', d.y + ', ' + d.meta.split('· ').pop());
  }
  function setPos(p) {
    pos = Math.max(0, Math.min(5, p));
    var pct = pos / 5 * 100;
    knob.style.left = pct + '%'; fill.style.width = pct + '%';
    notches.forEach(function (n, k) { n.classList.toggle('past', k <= pos + .01); });
    var i = Math.round(pos); if (i !== cur) go(i);
    if (rail.classList.contains('drag')) {
      var lo = Math.floor(pos), hi = Math.min(5, lo + 1), f = pos - lo;
      var y = Math.round(yearNum(data[lo].y) + (yearNum(data[hi].y) - yearNum(data[lo].y)) * f);
      cancelAnimationFrame(countRaf); yEl.textContent = (pos > 4.98) ? 'Ma' : y;
    }
  }
  function animateTo(target) {
    cancelAnimationFrame(moveRaf);
    if (reduce) { setPos(target); return; }
    var from = pos, t0 = performance.now(), dur = Math.min(900, 260 + Math.abs(target - from) * 150);
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur); setPos(from + (target - from) * ease(k));
      if (k < 1) moveRaf = requestAnimationFrame(step);
    })(t0);
  }
  var used = function () { hints.forEach(function (h) { h.classList.add('gone'); }); };
  function dragMove(e) { var r = rail.getBoundingClientRect(); setPos((e.clientX - r.left) / r.width * 5); }
  rail.addEventListener('pointerdown', function (e) { cancelAnimationFrame(moveRaf); rail.setPointerCapture(e.pointerId); rail.classList.add('drag'); used(); dragMove(e); });
  rail.addEventListener('pointermove', function (e) { if (rail.classList.contains('drag')) dragMove(e); });
  var dragEnd = function () { if (!rail.classList.contains('drag')) return; rail.classList.remove('drag'); var t = Math.round(pos); animateTo(t); yEl.textContent = data[t].y; };
  rail.addEventListener('pointerup', dragEnd); rail.addEventListener('pointercancel', dragEnd);
  rail.addEventListener('keydown', function (e) {
    var t = null, k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowUp') t = Math.min(5, cur + 1);
    if (k === 'ArrowLeft' || k === 'ArrowDown') t = Math.max(0, cur - 1);
    if (k === 'Home') t = 0; if (k === 'End') t = 5;
    if (t !== null) { e.preventDefault(); used(); animateTo(t); }
  });
  ticks.forEach(function (b) { b.addEventListener('click', function () { used(); animateTo(+b.dataset.i); }); });
  var sw = $('[data-swipe]'), sx = null;
  sw.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  sw.addEventListener('pointercancel', function () { sx = null; });
  sw.addEventListener('pointerup', function (e) {
    if (sx === null) return; var dx = e.clientX - sx; sx = null; used();
    if (Math.abs(dx) > 40) animateTo(Math.max(0, Math.min(5, cur + (dx < 0 ? 1 : -1))));
    else animateTo((cur + 1) % 6);
  });
  setPos(0);
  /* ---------- II. felvonás: műhely ---------- */
  var act2 = $('.act2'), stove = $('.stove'), svg = $('.stove-svg');
  var quest = $$('.quest li'), say = $('[data-say]'), nEl = $('[data-n]'), nameEl = $('[data-name]');
  var actBtn = $('[data-act]'), actLabel = $('[data-actlabel]'), palette = $('.palette'), woodsEl = $('.woods');
  var holdBtn = $('[data-hold]'), timeEl = $('.time'), resultEl = $('[data-result]');
  var tiles = $$('.tile', svg), ghosts = $$('.gh', svg), coreRect = $('.core-reveal', svg);
  var NAMES = ['Lábazat', 'Samott mag', 'Csempék', 'Ajtó', 'Párkány', 'Fa', 'Gyújtás', 'Egy nap'];
  var SAY = [
    ['Kezdjük alulról.', 'Koppints a szaggatott vonalra: ide jön a lábazat. Egy cserépkályha akár két tonna is lehet, minden ezen áll.'],
    ['Most a szíve: a samott mag.', 'Tűzálló téglából épül a tűztér és a kanyargó füstjárat. Itt adja át a forró füst a hőjét.'],
    ['Rakd fel a csempéket.', 'Koppints egy helyre, vagy húzd végig az ujjad több helyen. Válassz mázat, és bármikor átfesthetsz egy csempét.'],
    ['Jöhet az ajtó.', 'Öntöttvas ajtó a tűztér elé. Koppints a helyére.'],
    ['Végül a párkány.', 'Felül lezárja a kályhát. Koppints rá, és kész.'],
    ['Kész a kályha. Mivel fűtesz?', 'Válassz fát. Az egyik nem kerülhet a tűzre.'],
    ['Gyújtsd be.', 'Felülről gyújts, nyitott levegővel. Tartsd lenyomva a gombot, amíg a láng felcsap.'],
    ['Egy nap a kályhával.', 'Húzd az órát, és figyeld, meddig tart a meleg.']
  ];
  var ACT = ['Lerakom', 'Felépítem', 'Kirakom a többit', 'Beteszem', 'Lezárom'];
  var step = 0, glaze = '#2F5246', glazeName = 'zöld', wood = null, painting = false, holdFails = 0, autoRaf = 0, resultShown = false;

  function setStep(n) {
    step = n; stove.dataset.step = n;
    quest.forEach(function (li, k) { li.classList.toggle('done', k < n); li.classList.toggle('now', k === n); });
    nEl.textContent = Math.min(n + 1, 8); nameEl.textContent = NAMES[Math.min(n, 7)];
    var t = SAY[Math.min(n, 7)]; say.innerHTML = t[0] + '<small>' + t[1] + '</small>';
    ghosts.forEach(function (g) { g.classList.toggle('on', +g.dataset.g === n); });
    actBtn.hidden = n > 4; if (n <= 4) actLabel.textContent = ACT[n];
    actBtn.classList.toggle('quiet', n === 2);
    palette.hidden = n < 2 || n > 4; woodsEl.hidden = n !== 5; holdBtn.hidden = n !== 6; timeEl.hidden = n !== 7;
    if (n === 2) updateCount();
  }
  var placedCount = function () { return tiles.filter(function (t) { return t.classList.contains('on'); }).length; };
  function updateCount() { if (step === 2) nameEl.textContent = 'Csempék · ' + placedCount() + ' / ' + tiles.length; }
  function show(sel) { $(sel, svg).classList.add('on'); }
  function revealCore(done) {
    var y0 = 596, H = 525, t0 = performance.now(), d = reduce ? 0 : 700;
    show('.pt-core');
    (function f(t) {
      var k = d ? Math.min(1, (t - t0) / d) : 1; k = 1 - Math.pow(1 - k, 3);
      coreRect.setAttribute('y', y0 - H * k); coreRect.setAttribute('height', H * k);
      if (k < 1) requestAnimationFrame(f); else done && done();
    })(t0);
  }
  coreRect.setAttribute('y', 596); coreRect.setAttribute('height', 0);
  function layTile(t) {
    var sc = $('.t-scale', t);
    if (!t.classList.contains('on')) { sc.style.color = glaze; t.classList.add('on'); updateCount(); if (placedCount() === tiles.length) setTimeout(function () { if (step === 2) setStep(3); }, 350); }
    else if (sc.style.color !== glaze) sc.style.color = glaze;
  }
  function advance() {
    if (step === 0) { show('.pt-base'); setStep(1); }
    else if (step === 1) { revealCore(); setStep(2); }
    else if (step === 2) {
      var rest = tiles.filter(function (t) { return !t.classList.contains('on'); });
      rest.forEach(function (t, i) { setTimeout(function () { layTile(t); }, reduce ? 0 : i * 35); });
    }
    else if (step === 3) { show('.pt-door'); setStep(4); }
    else if (step === 4) {
      var cr = $('.pt-crown', svg); cr.style.color = glaze; cr.classList.add('on');
      stove.classList.add('done-build'); setStep(5);
      if (!reduce) { stove.classList.add('celebrate'); setTimeout(function () { stove.classList.remove('celebrate'); }, 1200); }
    }
  }
  actBtn.addEventListener('click', advance);
  ghosts.forEach(function (g) {
    g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Lerakom');
    g.addEventListener('click', function () { if (+g.dataset.g === step) advance(); });
    g.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && +g.dataset.g === step) { e.preventDefault(); advance(); } });
  });
  // csempék: koppintás vagy húzás
  function tileAt(e) { var el = document.elementFromPoint(e.clientX, e.clientY); return el && el.closest ? el.closest('.tile') : null; }
  svg.addEventListener('pointerdown', function (e) {
    var t = tileAt(e);
    if (step === 2) { painting = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} if (t) layTile(t); e.preventDefault(); }
    else if (t && stove.classList.contains('done-build') && t.classList.contains('on')) layTile(t);
  });
  svg.addEventListener('pointermove', function (e) { if (!painting) return; var t = tileAt(e); if (t) layTile(t); });
  var stopPaint = function () { painting = false; };
  svg.addEventListener('pointerup', stopPaint); svg.addEventListener('pointercancel', stopPaint);
  // máz
  $$('.sw', palette).forEach(function (b) {
    b.addEventListener('click', function () {
      glaze = b.dataset.c; glazeName = b.dataset.n.toLowerCase();
      $$('.sw', palette).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  });

  // fa
  $$('.wood', woodsEl).forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.wood === 'festett') {
        b.classList.add('no'); b.setAttribute('aria-disabled', 'true');
        say.innerHTML = 'Ezt ne.<small>A festék és a lakk füstje mérgező, és a kéményt is tönkreteszi. Válassz mást.</small>';
        return;
      }
      wood = b.dataset.wood; stove.classList.add('loaded'); stove.classList.toggle('wet', wood === 'friss');
      $$('.wood', woodsEl).forEach(function (x) { if (x !== b) x.removeAttribute('aria-pressed'); });
      b.setAttribute('aria-pressed', 'true');
      setTimeout(function () {
        setStep(6);
        if (wood === 'friss') say.innerHTML = 'Gyújtsd be, de figyeld a füstöt.<small>A nedves fa hőjének egy része a víz elpárologtatására megy el, és kátrány rakódik a kéménybe. Tartsd lenyomva a gombot.</small>';
      }, reduce ? 0 : 500);
    });
  });

  // gyújtás
  var prog = $('.prog', holdBtn), CIRC = 157.08, holding = false, h0 = 0, hRaf = 0;
  function holdStart(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (holding || step !== 6) return;
    if (holdFails >= 2) { ignite(); return; }
    holding = true; h0 = performance.now();
    (function f(t) {
      if (!holding) return;
      var k = Math.min(1, (t - h0) / 1000);
      prog.style.strokeDashoffset = CIRC * (1 - k);
      act2.style.setProperty('--flame', (k * .6).toFixed(2));
      if (k >= 1) { holding = false; ignite(); return; }
      hRaf = requestAnimationFrame(f);
    })(h0);
  }
  function holdEnd() {
    if (!holding) return; holding = false; cancelAnimationFrame(hRaf);
    prog.style.strokeDashoffset = CIRC; act2.style.setProperty('--flame', 0); holdFails++;
    say.innerHTML = (holdFails >= 2 ? 'Nem baj.' : 'Még egy kicsit.') + '<small>' + (holdFails >= 2 ? 'Most egy koppintás is elég.' : 'Tartsd lenyomva, amíg a kör körbeér.') + '</small>';
  }
  holdBtn.addEventListener('pointerdown', holdStart);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { holdBtn.addEventListener(ev, holdEnd); });
  holdBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  holdBtn.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) holdStart(e); });
  holdBtn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') holdEnd(); });
  holdBtn.addEventListener('click', function (e) { e.preventDefault(); });

  // egy nap
  var range = $('#time-range'), hoursEl = $('[data-hours]'), tempEl = $('[data-temp]');
  var curve = $('[data-curve]'), curveAll = $('[data-curve-all]'), dot = $('[data-dot]');
  function T(h, w) { var p = w === 'friss' ? [34, 1.6, 12] : [58, .8, 18]; return 20 + p[0] * (1 - Math.exp(-h / p[1])) * Math.exp(-h / p[2]); }
  function flame(h) { var f = h < 1.2 ? 1 : h < 3 ? 1 - (h - 1.2) / 1.8 * .8 : h < 4 ? .2 * (4 - h) : 0; return wood === 'friss' ? f * .7 : f; }
  var X = function (h) { return (h / 24 * 320).toFixed(1); };
  var Y = function (t) { return (110 - (t - 20) / 55 * 100).toFixed(1); };
  function line(w, upto) { var pts = []; for (var h = 0; h <= upto + 1e-6; h += .25) pts.push(X(h) + ',' + Y(T(h, w))); return pts.join(' '); }
  var fmtH = function (h) { return (Math.round(h * 2) / 2).toString().replace('.', ',') + ' óra'; };
  function render(h) {
    var t = T(h, wood), fl = flame(h);
    hoursEl.textContent = fmtH(h); tempEl.textContent = Math.round(t) + ' °C';
    curve.setAttribute('points', line(wood, h)); dot.setAttribute('cx', X(h)); dot.setAttribute('cy', Y(t));
    act2.style.setProperty('--heat', Math.max(0, Math.min(1, (t - 20) / 50)).toFixed(3));
    act2.style.setProperty('--flame', fl.toFixed(2));
    act2.style.setProperty('--ember', h > 1 && h < 5 ? (.35 * (1 - Math.abs(h - 2.5) / 2.5)).toFixed(2) : 0);
    stove.classList.toggle('smoky', wood === 'friss' ? h < 2.5 : h < .4);
    var msg = h < 1.2 ? ['Nagy lánggal ég.', 'A csempék még hűvösek: a samott mag most nyeli el a hőt.']
      : h < 3.5 ? ['Leégett, csak parázs maradt.', 'A mag most adja át a hőt a csempéknek.']
      : h < 10 ? ['A tűz kialudt, a kályha a legmelegebb.', 'Ez a cserépkályha titka: a tűz után kezd igazán fűteni.']
      : ['Még mindig langyos.', 'Pedig a tűz órák óta kialudt.'];
    say.innerHTML = msg[0] + '<small>' + msg[1] + '</small>';
    if (h >= 23.75 && !resultShown) showResult();
  }
  function showResult() {
    resultShown = true; quest[7] && quest[7].classList.add('done');
    var t12 = Math.round(T(12, wood)), extra = wood === 'friss' ? ' Száraz fával ' + Math.round(T(12, 'szaraz')) + ' °C lenne.' : '';
    resultEl.innerHTML = '<b>A te kályhád</b>, ' + glazeName + ' mázzal és ' + (wood === 'friss' ? 'friss fával' : 'száraz bükkel') + ': <b>12 óra múlva is ' + t12 + ' °C</b> a csempe, pedig a tűz 4 óra után kialudt.' + extra
      + '<br><button class="linkbtn" type="button" data-again>Építs még egyet</button>';
    resultEl.hidden = false;
    $('[data-again]').addEventListener('click', reset);
  }
  function ignite() {
    holding = false; holdBtn.hidden = true; stove.classList.add('lit');
    setStep(7); curveAll.setAttribute('points', line(wood, 24));
    resultShown = false; resultEl.hidden = true; range.value = 0; render(0);
    if (reduce) { range.value = 24; render(24); return; }
    var t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 12000), h = 24 * k; range.value = h; render(h); if (k < 1) autoRaf = requestAnimationFrame(f); })(t0);
  }
  range.addEventListener('input', function () { cancelAnimationFrame(autoRaf); render(+range.value); });
  function reset() {
    cancelAnimationFrame(autoRaf);
    $$('.pt', svg).forEach(function (p) { p.classList.remove('on'); });
    tiles.forEach(function (t) { t.classList.remove('on'); });
    coreRect.setAttribute('y', 596); coreRect.setAttribute('height', 0);
    stove.classList.remove('loaded', 'lit', 'smoky', 'wet', 'done-build');
    ['--flame', '--heat', '--ember'].forEach(function (v) { act2.style.setProperty(v, 0); });
    $$('.wood', woodsEl).forEach(function (x) { x.classList.remove('no'); x.removeAttribute('aria-disabled'); x.removeAttribute('aria-pressed'); });
    prog.style.strokeDashoffset = CIRC; holdFails = 0; wood = null; resultShown = false; resultEl.hidden = true;
    setStep(0);
  }
  setStep(0);

  /* ---------- fejezetsáv ---------- */
  var CH = [['hatszaz-ev', 'I. Hatszáz év'], ['kalyha', 'II. Műhely'], ['galeria', 'Galéria'], ['kapcsolat', 'Kapcsolat']];
  var nav = document.createElement('nav'); nav.className = 'chap'; nav.setAttribute('aria-label', 'Fejezetek');
  nav.innerHTML = CH.map(function (c) { return '<a href="#' + c[0] + '"><span>' + c[1] + '</span><i aria-hidden="true"></i></a>'; }).join('');
  document.body.appendChild(nav);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { nav.classList.toggle('show', !en[0].isIntersecting); }).observe($('.hero'));
    var links = $$('a', nav);
    var ob = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.hash === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    CH.forEach(function (c) { var s = document.getElementById(c[0]); s && ob.observe(s); });
  }
})();
