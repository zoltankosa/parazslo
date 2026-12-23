// Főoldal: időgép (I.), műhely (II.), fejezetsáv
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ease = function (k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };

  /* ---------- I. felvonás: korszak-kártyák ---------- */
  var track = $('.era-track'), eras = $$('.era'), dots = $$('.era-dot'), efill = $('.era-fill');
  var prevB = $('[data-prev]'), nextB = $('[data-next]'), eCur = 0;
  function eraSet(i) {
    eCur = i;
    eras.forEach(function (e, k) { e.classList.toggle('on', k === i); });
    dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.classList.toggle('past', k < i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    efill.style.width = (i / (eras.length - 1) * 100) + '%';
    prevB.disabled = i === 0; nextB.disabled = i === eras.length - 1;
  }
  function eraGo(i) {
    i = Math.max(0, Math.min(eras.length - 1, i));
    var pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({ left: eras[i].offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
    eraSet(i);
  }
  var eRaf = 0;
  track.addEventListener('scroll', function () {
    cancelAnimationFrame(eRaf);
    eRaf = requestAnimationFrame(function () {
      var pad = parseFloat(getComputedStyle(track).paddingLeft) || 0, x = track.scrollLeft + pad, best = 0, bd = 1e9;
      eras.forEach(function (e, k) { var d = Math.abs(e.offsetLeft - x); if (d < bd) { bd = d; best = k; } });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = eras.length - 1;
      if (best !== eCur) eraSet(best);
    });
  }, { passive: true });
  dots.forEach(function (d) { d.addEventListener('click', function () { eraGo(+d.dataset.i); }); });
  prevB.addEventListener('click', function () { eraGo(eCur - 1); });
  nextB.addEventListener('click', function () { eraGo(eCur + 1); });
  eras.forEach(function (e, k) { e.addEventListener('click', function (ev) { if (k !== eCur && !ev.target.closest('a')) eraGo(k); }); });
  track.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); eraGo(eCur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); eraGo(eCur - 1); } });
  // egérrel húzható (asztali gépen)
  var dx0 = null, sl0 = 0, moved = false;
  track.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dx0 = e.clientX; sl0 = track.scrollLeft; moved = false; });
  window.addEventListener('pointermove', function (e) { if (dx0 === null) return; var d = e.clientX - dx0; if (Math.abs(d) > 4) { moved = true; track.classList.add('dragging'); track.scrollLeft = sl0 - d; } });
  window.addEventListener('pointerup', function (e) {
    if (dx0 === null) return; var d = e.clientX - dx0; dx0 = null;
    if (moved) { track.classList.remove('dragging'); eraGo(eCur + (d < -40 && eras[eCur].offsetLeft - track.scrollLeft > -10 ? 0 : 0)); }
  });
  track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  eraSet(0);

  /* ---------- II. felvonás: műhely ---------- */
  var act2 = $('.act2'), stove = $('.stove'), svg = $('.stove-svg');
  var say = $('[data-say]'), steps = $$('.stepper li');
  var build = $('#build-range'), range = $('#time-range');
  var tiles = $$('.tile', svg), coreRect = $('.core-reveal', svg);
  var base = $('.pt-base', svg), core = $('.pt-core', svg), door = $('.pt-door', svg), crown = $('.pt-crown', svg);
  var callout = $('.callout', svg), calloutText = $('text', callout);
  var glaze = '#2F5246', glazeName = 'zöld', wood = null, stage = 'build', autoRaf = 0, resultShown = false;
  // sorok alulról felfelé, és mikor jelennek meg (0–100)
  var ROW_AT = { 6: 26, 5: 34, 4: 48, 3: 56, 2: 64, 1: 72, 0: 80 };
  var DOOR_AT = 41, CROWN_AT = 90, BASE_AT = 4, Y_ROW = function (r) { return 71 + r * 75 + 37; };

  function sayIt(a, b) { var html = a + (b ? '<small>' + b + '</small>' : ''); if (say.innerHTML !== html) say.innerHTML = html; }
  function setStage(st) {
    stage = st; stove.dataset.stage = st;
    $$('.ctl').forEach(function (c) { c.hidden = c.dataset.ctl !== st && !(st === 'time' && c.dataset.ctl === 'time'); });
    var order = ['build', 'wood', 'fire'], cur = st === 'time' ? 2 : order.indexOf(st);
    steps.forEach(function (li, k) { li.classList.toggle('now', k === cur); li.classList.toggle('done', k < cur || (st === 'time' && resultShown)); });
  }
  function fill(el) { el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); }
  function showCallout(text, y) {
    if (!text) { callout.classList.remove('on'); return; }
    calloutText.textContent = text;
    var w = Math.max(90, text.length * 7.6 + 30);
    var r = $('rect', callout); r.setAttribute('x', -w / 2); r.setAttribute('width', w);
    callout.setAttribute('transform', 'translate(180 ' + y + ')'); callout.classList.add('on');
  }
  var calloutTimer = 0;
  function renderBuild(p) {
    base.classList.toggle('on', p >= BASE_AT);
    var k = Math.max(0, Math.min(1, (p - 8) / 16));
    coreRect.setAttribute('y', 596 - 525 * k); coreRect.setAttribute('height', 525 * k);
    var rows = 0;
    tiles.forEach(function (t) { var on = p >= ROW_AT[t.dataset.r]; t.classList.toggle('on', on); });
    Object.keys(ROW_AT).forEach(function (r) { if (p >= ROW_AT[r]) rows++; });
    door.classList.toggle('on', p >= DOOR_AT);
    crown.classList.toggle('on', p >= CROWN_AT); crown.style.color = glaze;
    // mit raksz épp
    var label = '', y = 0;
    if (p < BASE_AT) sayIt('Kezdjük alulról.', 'Húzd a csúszkát jobbra: rétegről rétegre felépül a kályha.');
    else if (p < 8) { sayIt('Lábazat.', 'Szilárd alap. Egy cserépkályha akár két tonna is lehet.'); label = 'Lábazat'; y = 618; }
    else if (p < 26) { sayIt('Samott mag.', 'Tűzálló tégla: tűztér és kanyargó füstjárat. Itt adja át a füst a hőjét.'); label = 'Samott mag'; y = 596 - 525 * k + 30; }
    else if (p < CROWN_AT) {
      sayIt('Csempék: ' + rows + ' / 7 sor.', p >= DOOR_AT && p < 48 ? 'Közben bekerül az öntöttvas ajtó is.' : 'A mázas csempék tárolják és sugározzák a meleget.');
      if (p >= DOOR_AT && p < 48) { label = 'Ajtó'; y = 521; }
      else { var top = 6; Object.keys(ROW_AT).forEach(function (r) { if (p >= ROW_AT[r]) top = Math.min(top, +r); }); label = (7 - top) + '. sor'; y = Y_ROW(top); }
    }
    else if (p < 97) { sayIt('Párkány.', 'Felül lezárja a kályhát. Még egy kicsit.'); label = 'Párkány'; y = 44; }
    else { sayIt('Kész a kályha!', 'Választhatsz mázat is, vagy koppints egy csempére, és átfested.'); }
    clearTimeout(calloutTimer);
    showCallout(label, y);
    if (label) calloutTimer = setTimeout(function () { callout.classList.remove('on'); }, 1400);
  }
  build.classList.add('idle');
  var doneTimer = 0;
  build.addEventListener('input', function () {
    build.classList.remove('idle'); fill(build); renderBuild(+build.value);
    clearTimeout(doneTimer); if (+build.value >= 97) doneTimer = setTimeout(finishBuild, 700);
  });
  build.addEventListener('change', finishBuild);
  function finishBuild() {
    clearTimeout(doneTimer);
    if (+build.value >= 97 && stage === 'build') {
      build.value = 100; fill(build); renderBuild(100);
      if (!reduce) { stove.classList.add('celebrate'); setTimeout(function () { stove.classList.remove('celebrate'); }, 1200); }
      stage = 'done';
      setTimeout(function () { setStage('wood'); sayIt('Mivel fűtesz?', 'Válassz fát. Az egyik nem kerülhet a tűzre.'); }, reduce ? 0 : 1300);
    }
  }
  // máz: az egész kályha átszíneződik, hullámban
  $$('.sw').forEach(function (b) {
    b.addEventListener('click', function () {
      glaze = b.dataset.c; glazeName = b.dataset.n.toLowerCase();
      $$('.sw').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      tiles.forEach(function (t) { var sc = $('.t-scale', t); sc.style.setProperty('--cd', ((6 - t.dataset.r) * 60) + 'ms'); sc.style.color = glaze; });
      crown.style.color = glaze;
    });
  });
  tiles.forEach(function (t) {
    var sc = $('.t-scale', t); sc.style.color = glaze;
    t.addEventListener('click', function () { if (!t.classList.contains('on')) return; sc.style.setProperty('--cd', '0ms'); sc.style.color = glaze; });
  });

  // fa
  $$('.wood').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.wood === 'festett') {
        b.classList.add('no'); b.setAttribute('aria-disabled', 'true');
        sayIt('Ezt ne.', 'A festék és a lakk füstje mérgező, és a kéményt is tönkreteszi. Válassz mást.'); return;
      }
      wood = b.dataset.wood; stove.classList.add('loaded'); stove.classList.toggle('wet', wood === 'friss');
      $$('.wood').forEach(function (x) { if (x !== b) x.removeAttribute('aria-pressed'); }); b.setAttribute('aria-pressed', 'true');
      sayIt(wood === 'friss' ? 'Friss fa került be.' : 'Száraz bükk került be.', wood === 'friss' ? 'Égni fog, de a hő egy része a víz elpárologtatására megy el. Figyeld a füstöt.' : '20% alatti nedvesség: forrón és tisztán ég.');
      setTimeout(function () { setStage('fire'); }, reduce ? 0 : 900);
    });
  });

  // gyújtás és egy nap
  var hoursEl = $('[data-hours]'), tempEl = $('[data-temp]'), resultEl = $('[data-result]');
  function T(h, w) { var p = w === 'friss' ? [34, 1.6, 12] : [58, .8, 18]; return 20 + p[0] * (1 - Math.exp(-h / p[1])) * Math.exp(-h / p[2]); }
  function flame(h) { var f = h < 1.2 ? 1 : h < 3 ? 1 - (h - 1.2) / 1.8 * .8 : h < 4 ? .2 * (4 - h) : 0; return wood === 'friss' ? f * .7 : f; }
  var fmtH = function (h) { return (Math.round(h * 2) / 2).toString().replace('.', ',') + ' óra'; };
  function render(h) {
    var t = T(h, wood);
    hoursEl.textContent = fmtH(h); tempEl.textContent = Math.round(t) + ' °C';
    act2.style.setProperty('--heat', Math.max(0, Math.min(1, (t - 20) / 50)).toFixed(3));
    act2.style.setProperty('--flame', flame(h).toFixed(2));
    act2.style.setProperty('--ember', h > 1 && h < 5 ? (.35 * (1 - Math.abs(h - 2.5) / 2.5)).toFixed(2) : 0);
    stove.classList.toggle('smoky', wood === 'friss' ? h < 2.5 : h < .4);
    if (h < 1.2) sayIt('Nagy lánggal ég.', 'A csempék még hűvösek: a samott mag most nyeli el a hőt.');
    else if (h < 3.5) sayIt('Csak parázs maradt.', 'A mag most adja át a hőt a csempéknek.');
    else if (h < 10) sayIt('A tűz kialudt, a kályha a legmelegebb.', 'Ez a titka: a tűz után kezd igazán fűteni.');
    else sayIt('Még mindig langyos.', 'Pedig a tűz órák óta kialudt.');
    fill(range);
    if (h >= 23.75 && !resultShown) showResult();
  }
  function showResult() {
    resultShown = true; steps.forEach(function (li) { li.classList.add('done'); li.classList.remove('now'); });
    var t12 = Math.round(T(12, wood)), extra = wood === 'friss' ? ' Száraz fával ' + Math.round(T(12, 'szaraz')) + ' °C lenne.' : '';
    resultEl.innerHTML = '<b>A te kályhád</b> (' + glazeName + ' máz, ' + (wood === 'friss' ? 'friss fa' : 'száraz bükk') + '): <b>12 óra múlva is ' + t12 + ' °C</b>, pedig a tűz 4 óra után kialudt.' + extra
      + '<br><button class="linkbtn" type="button" data-again>Építs még egyet</button>';
    resultEl.hidden = false; $('[data-again]').addEventListener('click', reset);
  }
  $('[data-light]').addEventListener('click', function () {
    stove.classList.add('lit'); setStage('time');
    if (!reduce) { act2.classList.remove('burst'); void act2.offsetWidth; act2.classList.add('burst'); }
    resultShown = false; resultEl.hidden = true; range.value = 0; render(0);
    if (reduce) { range.value = 24; render(24); return; }
    var t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 12000), h = 24 * (k * k * (3 - 2 * k)); range.value = h; render(h); if (k < 1) autoRaf = requestAnimationFrame(f); })(t0);
  });
  range.addEventListener('input', function () { cancelAnimationFrame(autoRaf); render(+range.value); });
  function reset() {
    cancelAnimationFrame(autoRaf);
    stove.classList.remove('loaded', 'lit', 'smoky', 'wet'); act2.classList.remove('burst');
    ['--flame', '--heat', '--ember'].forEach(function (v) { act2.style.setProperty(v, 0); });
    $$('.wood').forEach(function (x) { x.classList.remove('no'); x.removeAttribute('aria-disabled'); x.removeAttribute('aria-pressed'); });
    wood = null; resultShown = false; resultEl.hidden = true;
    build.value = 0; fill(build); build.classList.add('idle'); renderBuild(0); setStage('build');
    stove.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  fill(build); renderBuild(0); setStage('build');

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
