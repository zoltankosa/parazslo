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
  var dragEnd = function () { if (!rail.classList.contains('drag')) return; rail.classList.remove('drag'); animateTo(Math.round(pos)); };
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
  // első találkozáskor a parázs megmozdul: jelzi, hogy húzható
  if (!reduce && 'IntersectionObserver' in window) {
    var nudged = false;
    new IntersectionObserver(function (en, ob) {
      if (!en[0].isIntersecting || nudged || cur !== 0) return; nudged = true; ob.disconnect();
      var t0 = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - t0) / 1400); if (cur !== 0 && pos > .45) return;
        if (!rail.classList.contains('drag')) setPos(Math.sin(k * Math.PI) * .42);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: .6 }).observe(rail);
  }

  /* ---------- II. felvonás: műhely ---------- */
  var act2 = $('.act2'), stove = $('.stove'), ghost = $('.ghost');
  var parts = $$('.part', stove).sort(function (a, b) { return a.dataset.part - b.dataset.part; });
  var quest = $$('.quest li'), mini = $('[data-mini]'), consoleEl = $('.console');
  var STEPS = [
    { t: 'Lábazat', d: 'Szilárd, vízszintes alap. Egy cserépkályha akár két tonna is lehet, minden ezen áll.', b: 'Rakd le' },
    { t: 'Samott mag', d: 'Tűztér és kanyargó füstjáratok tűzálló samottból. Itt adja át a forró füst a hőjét.', b: 'Építsd meg' },
    { t: 'Csempék', d: 'Hét sor mázas csempe. Ők tárolják és sugározzák a meleget. A mázat lent választhatod.', b: 'Rakd fel a sorokat' },
    { t: 'Ajtó', d: 'Öntöttvas ajtó a tűztér elé. Ezen át kerül be a fa.', b: 'Tedd be' },
    { t: 'Párkány', d: 'Felül lezárja a kályhát. Utána már csak fa kell, és egy gyufa.', b: 'Zárd le' }
  ];
  var GLAZE = { zold: 'zöld', feher: 'fehér', kobalt: 'kobaltkék', okker: 'okker' };
  var WOOD = { szaraz: 'száraz bükk', friss: 'frissen vágott fa' };
  var step = 0, wood = null, glaze = 'zold', holdFails = 0, autoRaf = 0, resultShown = false;

  function setQuest(n) {
    quest.forEach(function (li, k) { li.classList.toggle('done', k < n); li.classList.toggle('now', k === n); });
    mini.textContent = Math.min(n + 1, 8) + ' / 8';
  }
  function showPanel(name, focus) {
    $$('.panel', consoleEl).forEach(function (p) { p.hidden = p.dataset.panel !== name; });
    if (window.matchMedia('(max-width: 900px)').matches) {
      var st = $('.act2-stove').getBoundingClientRect(), c = consoleEl.getBoundingClientRect();
      if (c.top < st.bottom + 8 || c.top > window.innerHeight - 120) window.scrollBy({ top: c.top - st.height - 16, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (focus) { var f = $('[data-panel="' + name + '"] button:not([disabled]), [data-panel="' + name + '"] input', consoleEl); f && f.focus({ preventScroll: true }); }
  }
  var focusInside = function () { return consoleEl.contains(document.activeElement) || document.activeElement === ghost; };
  function renderBuild() {
    var s = STEPS[step];
    $('[data-stepno]').textContent = (step + 1) + ' / 8';
    $('[data-steptitle]').textContent = s.t;
    $('[data-steptxt]').textContent = s.d;
    $('[data-buildlabel]').textContent = s.b;
  }
  function placeGhost() {
    var p = parts[step];
    if (!p) { ghost.classList.remove('show'); return; }
    ghost.style.left = p.offsetLeft + 'px'; ghost.style.top = p.offsetTop + 'px';
    ghost.style.width = p.offsetWidth + 'px'; ghost.style.height = p.offsetHeight + 'px';
    $('span', ghost).textContent = 'Ide jön: ' + STEPS[step].t.toLowerCase();
    ghost.setAttribute('aria-label', STEPS[step].t + ' lerakása');
    ghost.classList.add('show');
  }
  function build() {
    if (step > 4) return;
    var f = focusInside();
    parts[step].classList.add('placed');
    step++; setQuest(step);
    if (step > 4) { ghost.classList.remove('show'); setTimeout(function () { showPanel('wood', f); }, reduce ? 0 : 550); }
    else { renderBuild(); placeGhost(); }
  }
  $('[data-build]').addEventListener('click', build);
  ghost.addEventListener('click', build);
  $('[data-buildall]').addEventListener('click', function () {
    var f = focusInside();
    (function next() { if (step > 4) { f && setTimeout(function () { showPanel('wood', true); }, 0); return; } build(); setTimeout(next, reduce ? 0 : 260); })();
  });
  // máz
  $$('.sw').forEach(function (b) {
    b.addEventListener('click', function () {
      glaze = b.dataset.glaze; stove.dataset.glaze = glaze;
      $$('.sw').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (!reduce) $$('.tile', stove).forEach(function (t, i) { setTimeout(function () { t.classList.remove('ring'); void t.offsetWidth; t.classList.add('ring'); }, i * 18); });
    });
  });
  // kopogtasd meg a csempét
  $$('.tile', stove).forEach(function (t) {
    t.addEventListener('click', function () { if (reduce) return; t.classList.remove('ring'); void t.offsetWidth; t.classList.add('ring'); });
  });

  // fa
  var woodSay = $('[data-woodsay]');
  $$('.wood').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.wood === 'festett') {
        b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); b.setAttribute('aria-disabled', 'true');
        woodSay.innerHTML = 'Ezt ne. A festék és a lakk füstje mérgező, és a kéményt is tönkreteszi. Válassz mást.';
        return;
      }
      wood = b.dataset.wood; stove.classList.add('loaded'); stove.classList.toggle('wet', wood === 'friss');
      $$('.wood').forEach(function (x) { if (x.dataset.wood !== 'festett') x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      woodSay.innerHTML = (wood === 'friss'
        ? 'Ég majd, de a hő egy része a víz elpárologtatására megy el, és kátrány rakódik a kéménybe. Figyeld a füstöt.'
        : 'Jó választás: 20% alatti nedvesség, forrón és tisztán ég.')
        + '<br><button class="act-btn" type="button" data-tolight>Jöhet a gyufa <span class="arr" aria-hidden="true">→</span></button>';
      $('[data-tolight]').addEventListener('click', function () { setQuest(6); showPanel('light', true); });
      setQuest(5.5 | 0); quest[5].classList.add('done');
    });
  });

  // gyújtás: nyomva tartás
  var hold = $('[data-hold]'), prog = $('.prog', hold), holdSay = $('[data-holdsay]');
  var CIRC = 157.08, h0 = 0, hRaf = 0, holding = false;
  function holdStart(e) {
    if (holding) return; if (e && e.preventDefault) e.preventDefault();
    if (holdFails >= 2) { ignite(); return; }
    holding = true; hold.classList.add('holding'); h0 = performance.now();
    (function step(t) {
      if (!holding) return;
      var k = Math.min(1, (t - h0) / 900); prog.style.strokeDashoffset = CIRC * (1 - k);
      if (k >= 1) { holding = false; ignite(); return; }
      hRaf = requestAnimationFrame(step);
    })(h0);
  }
  function holdEnd() {
    if (!holding) return; holding = false; cancelAnimationFrame(hRaf); hold.classList.remove('holding');
    prog.style.strokeDashoffset = CIRC; holdFails++;
    holdSay.textContent = holdFails >= 2 ? 'Nem baj. Most egy kattintás is elég.' : 'Még egy kicsit. Tartsd lenyomva, amíg a gyufa lángra kap.';
  }
  hold.addEventListener('pointerdown', holdStart);
  hold.addEventListener('pointerup', holdEnd); hold.addEventListener('pointerleave', holdEnd); hold.addEventListener('pointercancel', holdEnd);
  hold.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  hold.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) holdStart(e); });
  hold.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') holdEnd(); });
  hold.addEventListener('click', function (e) { e.preventDefault(); });

  // egy nap
  var range = $('#time-range'), hoursEl = $('[data-hours]'), tempEl = $('[data-temp]'), statusEl = $('[data-status]');
  var curve = $('[data-curve]'), curveAll = $('[data-curve-all]'), curveRef = $('[data-curve-ref]'), dot = $('[data-dot]'), resultEl = $('[data-result]');
  var video = $('.s-door video');
  function T(h, w) {
    var p = w === 'friss' ? [34, 1.6, 12] : [58, .8, 18];
    return 20 + p[0] * (1 - Math.exp(-h / p[1])) * Math.exp(-h / p[2]);
  }
  function flame(h) { var f = h < 1.2 ? 1 : h < 3 ? 1 - (h - 1.2) / 1.8 * .75 : h < 4 ? .25 * (4 - h) : 0; return wood === 'friss' ? f * .65 : f; }
  var X = function (h) { return (h / 24 * 320).toFixed(1); };
  var Y = function (t) { return (160 - (t - 20) / 50 * 120).toFixed(1); };
  function line(w, upto) { var pts = []; for (var h = 0; h <= upto + 1e-6; h += .25) pts.push(X(h) + ',' + Y(T(h, w))); return pts.join(' '); }
  var fmtH = function (h) { return (Math.round(h * 2) / 2).toString().replace('.', ',') + ' óra'; };
  function render(h) {
    var t = T(h, wood), fl = flame(h);
    hoursEl.textContent = fmtH(h); tempEl.textContent = Math.round(t) + ' °C';
    curve.setAttribute('points', line(wood, h));
    dot.setAttribute('cx', X(h)); dot.setAttribute('cy', Y(t));
    act2.style.setProperty('--heat', Math.max(0, Math.min(1, (t - 20) / 58)).toFixed(3));
    stove.style.setProperty('--flame', fl.toFixed(2));
    stove.classList.toggle('smoky', wood === 'friss' ? h < 2.5 : h < .5);
    statusEl.textContent = h < 1.2 ? 'Nagy lánggal ég. A csempék még hűvösek, a samott most nyeli el a hőt.'
      : h < 3.5 ? 'Leégett, csak parázs maradt. A mag átadja a hőt a csempéknek.'
      : h < 10 ? 'A tűz kialudt, a kályha most a legmelegebb.'
      : 'Még mindig langyos, pedig a tűz órák óta kialudt.';
    if (h >= 23.75 && !resultShown) showResult();
  }
  function showResult() {
    resultShown = true;
    var t12 = Math.round(T(12, wood)), extra = wood === 'friss' ? ' Száraz fával ' + Math.round(T(12, 'szaraz')) + ' °C lenne.' : '';
    resultEl.innerHTML = '<b>A te kályhád:</b> ' + GLAZE[glaze] + ' máz, 24 csempe, ' + WOOD[wood] + '. <b>12 óra múlva is ' + t12 + ' °C</b> a csempe, pedig a tűz nagyjából 4 óra után kialudt.' + extra
      + '<button class="quiet" type="button" data-again>Építs még egyet</button>';
    resultEl.hidden = false; quest[7].classList.add('done'); quest[7].classList.remove('now');
    $('[data-again]').addEventListener('click', reset);
  }
  function ignite() {
    holding = false; stove.classList.add('lit'); hold.classList.remove('holding');
    if (video) { video.preload = 'auto'; var pr = video.play(); pr && pr.catch && pr.catch(function () {}); }
    setQuest(7); showPanel('time', focusInside());
    curveAll.setAttribute('points', line(wood, 24));
    curveRef.setAttribute('points', wood === 'friss' ? line('szaraz', 24) : '0,160');
    resultShown = false; resultEl.hidden = true; range.value = 0; render(0);
    if (reduce) { range.value = 24; render(24); return; }
    var t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / 11000), h = 24 * k;
      range.value = h; render(h);
      if (k < 1) autoRaf = requestAnimationFrame(step);
    })(t0);
  }
  range.addEventListener('input', function () { cancelAnimationFrame(autoRaf); render(+range.value); });
  function reset() {
    cancelAnimationFrame(autoRaf);
    parts.forEach(function (p) { p.classList.remove('placed'); });
    stove.classList.remove('loaded', 'lit', 'smoky', 'wet');
    stove.style.setProperty('--flame', 0); act2.style.setProperty('--heat', 0);
    if (video) video.pause();
    $$('.wood').forEach(function (x) { x.classList.remove('no'); x.removeAttribute('aria-disabled'); x.removeAttribute('aria-pressed'); });
    woodSay.textContent = ''; holdSay.textContent = ''; prog.style.strokeDashoffset = CIRC; holdFails = 0;
    step = 0; wood = null; resultShown = false; resultEl.hidden = true;
    setQuest(0); renderBuild(); showPanel('build', true); placeGhost();
    stove.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  setQuest(0); renderBuild(); placeGhost();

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
