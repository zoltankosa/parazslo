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

  /* ---------- II. felvonás: csempesor-rakó játék ---------- */
  var act2 = $('.act2'), btnStove = $('[data-stove="a"]'), svgA = $('svg', btnStove);
  var say = $('[data-say]'), go = $('[data-go]'), pop = $('.pop', btnStove);
  var rowCountEl = $('[data-rowcount]'), accEl = $('[data-acc]'), buildRes = $('[data-buildresult]'), palette = $('[data-palette]');
  var glaze = '#2F5246', glazeName = 'zöld';
  var ORDER = [6, 5, 4, 3, 2, 1, 0], ROWTXT = [
    'A legalsó sor viseli a legtöbb súlyt.', 'Ebben a sorban már ott a hely az ajtónak.', 'A csempék a samott maghoz simulnak, köztük nincs rés.',
    'A mázas felület egyenletesen sugározza a meleget.', 'Félúton: a kályha már magasabb nálad.', 'Még egy sor a párkány alatt.', 'Az utolsó sor. Pontosan!'];
  var gState = 'idle', gRow = -1, gT0 = 0, gSpeed = 2.2, gRaf = 0, gX = 0, gPhase = 0, accs = [];
  var A = 110;
  function sayIt(el, a, b) { el.innerHTML = a + (b ? '<small>' + b + '</small>' : ''); }
  function setupStove(svg) {
    return { svg: svg, rows: $$('.row', svg), base: $('.pt-base', svg), core: $('.pt-core', svg), door: $('.pt-door', svg), crown: $('.pt-crown', svg), coreRect: $('.core-reveal', svg), bp: $('.bp', svg) };
  }
  var SA = setupStove(svgA);
  function colorStove(S, c, wave) {
    $$('.t-scale', S.svg).forEach(function (t) { var r = +t.closest('.row').dataset.r; t.style.setProperty('--cd', wave ? ((6 - r) * 70) + 'ms' : '0ms'); t.style.color = c; });
    S.crown.style.color = c;
  }
  function coreTo(S, k) { S.coreRect.setAttribute('y', 596 - 525 * k); S.coreRect.setAttribute('height', 525 * k); }
  function resetA() {
    cancelAnimationFrame(gRaf); gState = 'idle'; gRow = -1; accs = [];
    SA.rows.forEach(function (r) { r.classList.remove('on', 'moving'); $('.row-in', r).style.transform = ''; });
    [SA.base, SA.door, SA.crown].forEach(function (x) { x.classList.remove('on'); });
    SA.core.classList.add('on'); coreTo(SA, 0); SA.bp.style.opacity = .75;
    rowCountEl.textContent = '0 / 7 sor'; accEl.textContent = 'pontosság –';
    sayIt(say, 'Ez a tervrajz.', 'Válassz mázat, aztán kezdjük. A csempesor ide-oda jár, és akkor koppints, amikor pont a helyén van.');
    go.textContent = 'Kezdjük'; go.hidden = false; palette.hidden = false; buildRes.hidden = true;
  }
  function popIt(t) { if (reduce) return; pop.textContent = t; pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show'); }
  function startA() {
    gState = 'intro'; palette.hidden = true; go.textContent = 'Le vele!';
    SA.base.classList.add('on'); sayIt(say, 'A lábazat és a samott mag a helyén.', 'Tűzálló tégla, benne a kanyargó füstjárat. Erre kerülnek a csempék.');
    var t0 = performance.now(), d = reduce ? 0 : 900;
    (function f(t) { var k = d ? Math.min(1, (t - t0) / d) : 1; k = 1 - Math.pow(1 - k, 3); coreTo(SA, k); SA.bp.style.opacity = .75 * (1 - k * .6); if (k < 1) requestAnimationFrame(f); else setTimeout(nextRow, reduce ? 0 : 400); })(t0);
  }
  function nextRow() {
    gRow++;
    if (gRow >= ORDER.length) return finishA();
    var r = SA.rows[ORDER[gRow]];
    r.classList.add('moving'); gState = 'moving'; gSpeed = 2.1 + gRow * .42; gPhase = Math.random() < .5 ? Math.PI / 2 : -Math.PI / 2; gT0 = performance.now();
    sayIt(say, (gRow + 1) + '. sor', ROWTXT[gRow]);
    (function f(t) {
      if (gState !== 'moving') return;
      gX = A * Math.sin(gPhase + (t - gT0) / 1000 * gSpeed);
      $('.row-in', r).style.transform = 'translate(' + gX.toFixed(1) + 'px,-10px)';
      gRaf = requestAnimationFrame(f);
    })(gT0);
  }
  function dropRow() {
    if (gState !== 'moving') return;
    gState = 'landing'; cancelAnimationFrame(gRaf);
    var r = SA.rows[ORDER[gRow]], inn = $('.row-in', r), x0 = gX, acc = Math.max(0, 1 - Math.abs(x0) / A);
    accs.push(acc);
    popIt(acc > .93 ? 'Tökéletes!' : acc > .78 ? 'Szép!' : acc > .55 ? 'Majdnem' : 'Ferde… kiigazítjuk');
    if (navigator.vibrate && acc > .93) try { navigator.vibrate(18); } catch (e) {}
    var t0 = performance.now(), d = reduce ? 0 : 380;
    (function f(t) {
      var k = d ? Math.min(1, (t - t0) / d) : 1, e = 1 - Math.pow(1 - k, 3);
      inn.style.transform = 'translate(' + (x0 * (1 - e)).toFixed(1) + 'px,' + (-10 * (1 - e)).toFixed(1) + 'px)';
      if (k < 1) return requestAnimationFrame(f);
      r.classList.remove('moving'); r.classList.add('on'); inn.style.transform = '';
      rowCountEl.textContent = (gRow + 1) + ' / 7 sor';
      accEl.textContent = 'pontosság ' + Math.round(accs.reduce(function (a, b) { return a + b; }, 0) / accs.length * 100) + '%';
      if (ORDER[gRow] === 5) { SA.door.classList.add('on'); sayIt(say, 'Bekerült az ajtó.', 'Öntöttvas ajtó a tűztér elé. Jöhet a következő sor.'); }
      setTimeout(nextRow, reduce ? 0 : (ORDER[gRow] === 5 ? 900 : 300));
    })(t0);
  }
  function finishA() {
    gState = 'done'; go.hidden = true; SA.crown.classList.add('on'); SA.bp.style.opacity = 0;
    if (!reduce) { btnStove.classList.add('celebrate'); setTimeout(function () { btnStove.classList.remove('celebrate'); }, 1200); }
    var avg = accs.reduce(function (a, b) { return a + b; }, 0) / accs.length, pct = Math.round(avg * 100);
    var rank = pct >= 90 ? 'Mester' : pct >= 72 ? 'Segéd' : 'Tanonc';
    sayIt(say, 'Kész a kályhád!', 'Felkerült a párkány is. Most már csak tűz kell bele.');
    buildRes.innerHTML = '<span class="rank">' + rank + '</span><b>' + pct + '% pontosság</b>, 7 sor, ' + glazeName + ' máz.' + (rank !== 'Mester' ? ' A mester 90% fölött kezdődik.' : ' Szép munka.')
      + '<br><button class="linkbtn" type="button" data-to-fire>Tovább: gyújts be ↓</button><button class="linkbtn" type="button" data-again>Újra</button>';
    buildRes.hidden = false;
    $('[data-again]', buildRes).addEventListener('click', resetA);
    $('[data-to-fire]', buildRes).addEventListener('click', function () { document.getElementById('tuz').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
    colorStove(SB, glaze, false);
  }
  function act() { if (gState === 'idle') startA(); else if (gState === 'moving') dropRow(); }
  go.addEventListener('click', act);
  btnStove.addEventListener('pointerdown', function (e) { if (gState === 'moving') { e.preventDefault(); dropRow(); } });
  btnStove.addEventListener('click', function () { if (gState === 'idle') startA(); });
  btnStove.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && gState === 'moving') { e.preventDefault(); dropRow(); } });
  $$('.sw', palette).forEach(function (b) {
    b.addEventListener('click', function () {
      glaze = b.dataset.c; glazeName = b.dataset.n.toLowerCase();
      $$('.sw', palette).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      colorStove(SA, glaze, true);
    });
  });

  /* ---------- III. felvonás: tűz ---------- */
  var act3 = $('.act3'), stoveB = $('[data-stove="b"]'), SB = setupStove($('svg', stoveB));
  SB.rows.forEach(function (r) { r.classList.add('on'); }); [SB.base, SB.door, SB.crown, SB.core].forEach(function (x) { x.classList.add('on'); }); coreTo(SB, 1); SB.bp.style.opacity = 0;
  colorStove(SA, glaze, false); colorStove(SB, glaze, false);
  var fsay = $('[data-fsay]'), fsteps = $$('.stepper li', act3), wood = null, holdFails = 0, autoT = 0, resultShown = false;
  function fstage(st) {
    $$('.ctl', act3).forEach(function (c) { c.hidden = c.dataset.ctl !== st; });
    var k = ['wood', 'fire', 'time'].indexOf(st);
    fsteps.forEach(function (li, i) { li.classList.toggle('now', i === k); li.classList.toggle('done', i < k); });
  }
  $$('.wood', act3).forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.wood === 'festett') {
        b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); b.setAttribute('aria-disabled', 'true');
        sayIt(fsay, 'Ezt ne.', 'A festék és a lakk füstje mérgező, és a kéményt is tönkreteszi. Válassz mást.'); return;
      }
      wood = b.dataset.wood; stoveB.classList.add('loaded'); stoveB.classList.toggle('wet', wood === 'friss');
      $$('.wood', act3).forEach(function (x) { if (x !== b) x.removeAttribute('aria-pressed'); }); b.setAttribute('aria-pressed', 'true');
      sayIt(fsay, wood === 'friss' ? 'Friss fa került be.' : 'Száraz bükk került be.', wood === 'friss' ? 'Égni fog, de a hő egy része a víz elpárologtatására megy el. Figyeld a füstöt.' : 'Két nyáron át száradt: forrón és tisztán ég.');
      setTimeout(function () { fstage('fire'); sayIt(fsay, 'Gyújtsd meg felülről.', 'Tartsd lenyomva a gombot, amíg a kör körbeér és a láng felcsap.'); }, reduce ? 0 : 1100);
    });
  });
  var hold = $('[data-hold]'), prog = $('.prog', hold), CIRC = 157.08, holding = false, h0 = 0, hRaf = 0;
  function holdStart(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (holding) return; if (holdFails >= 2) { ignite(); return; }
    holding = true; h0 = performance.now();
    (function f(t) {
      if (!holding) return;
      var k = Math.min(1, (t - h0) / 1000); prog.style.strokeDashoffset = CIRC * (1 - k); act3.style.setProperty('--flame', (k * .7).toFixed(2));
      if (k >= 1) { holding = false; ignite(); return; }
      hRaf = requestAnimationFrame(f);
    })(h0);
  }
  function holdEnd() {
    if (!holding) return; holding = false; cancelAnimationFrame(hRaf); prog.style.strokeDashoffset = CIRC; act3.style.setProperty('--flame', 0); holdFails++;
    sayIt(fsay, holdFails >= 2 ? 'Nem baj.' : 'Még egy kicsit.', holdFails >= 2 ? 'Most egy koppintás is elég.' : 'Tartsd lenyomva, amíg a kör körbeér.');
  }
  hold.addEventListener('pointerdown', holdStart);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { hold.addEventListener(ev, holdEnd); });
  hold.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  hold.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) holdStart(e); });
  hold.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') holdEnd(); });
  hold.addEventListener('click', function (e) { e.preventDefault(); });

  var range = $('#time-range'), hoursEl = $('[data-hours]'), tempEl = $('[data-temp]'), resultEl = $('[data-result]');
  var curve = $('[data-curve]'), curveAll = $('[data-curve-all]'), curveRef = $('[data-curve-ref]'), dot = $('[data-dot]'), vline = $('[data-vline]');
  function T(h, w) { var p = w === 'friss' ? [34, 1.6, 12] : [58, .8, 18]; return 20 + p[0] * (1 - Math.exp(-h / p[1])) * Math.exp(-h / p[2]); }
  function flame(h) { var f = h < 1.2 ? 1 : h < 3 ? 1 - (h - 1.2) / 1.8 * .8 : h < 4 ? .2 * (4 - h) : 0; return wood === 'friss' ? f * .7 : f; }
  var X = function (h) { return (h / 24 * 320).toFixed(1); };
  var Y = function (t) { return (150 - (t - 20) / 50 * 120).toFixed(1); };
  function line(w, upto) { var pts = []; for (var h = 0; h <= upto + 1e-6; h += .2) pts.push(X(h) + ',' + Y(T(h, w))); pts.push(X(upto) + ',' + Y(T(upto, w))); return pts.join(' '); }
  var shownH = 0, tw = 0;
  function draw(h) {
    var t = T(h, wood);
    curve.setAttribute('points', line(wood, h)); dot.setAttribute('cx', X(h)); dot.setAttribute('cy', Y(t)); vline.setAttribute('x1', X(h)); vline.setAttribute('x2', X(h));
    act3.style.setProperty('--heat', Math.max(0, Math.min(1, (t - 20) / 50)).toFixed(3));
    act3.style.setProperty('--flame', flame(h).toFixed(2));
    act3.style.setProperty('--ember', h > 1 && h < 5 ? (.35 * (1 - Math.abs(h - 2.5) / 2.5)).toFixed(2) : 0);
    stoveB.classList.toggle('smoky', wood === 'friss' ? h < 2.5 : h < .5);
  }
  function goHour(H) {
    H = Math.max(0, Math.min(24, Math.round(H))); range.value = H; range.style.setProperty('--p', (H / 24 * 100) + '%');
    hoursEl.textContent = H + ' óra'; tempEl.textContent = Math.round(T(H, wood)) + ' °C';
    if (H <= 1) sayIt(fsay, 'Nagy lánggal ég.', 'A csempék még hűvösek: a samott mag most nyeli el a hőt.');
    else if (H <= 3) sayIt(fsay, 'Csak parázs maradt.', 'A mag most adja át a hőt a csempéknek.');
    else if (H <= 9) sayIt(fsay, 'A tűz kialudt, a kályha a legmelegebb.', 'Ez a titka: a tűz után kezd igazán fűteni.');
    else sayIt(fsay, 'Még mindig langyos.', 'Pedig a tűz órák óta kialudt.');
    cancelAnimationFrame(tw); var from = shownH, t0 = performance.now(), d = reduce ? 0 : 420;
    (function f(t) { var k = d ? Math.min(1, (t - t0) / d) : 1, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; shownH = from + (H - from) * e; draw(shownH); if (k < 1) tw = requestAnimationFrame(f); })(t0);
    if (H >= 24 && !resultShown) showResult();
  }
  function showResult() {
    resultShown = true; fsteps.forEach(function (li) { li.classList.add('done'); li.classList.remove('now'); });
    var t12 = Math.round(T(12, wood)), extra = wood === 'friss' ? ' Száraz fával ' + Math.round(T(12, 'szaraz')) + ' °C lenne.' : '';
    resultEl.innerHTML = '<b>12 óra múlva is ' + t12 + ' °C</b> a csempe, pedig a tűz 4 óra után kialudt.' + extra + '<br><button class="linkbtn" type="button" data-fagain>Újra begyújtok</button>';
    resultEl.hidden = false; $('[data-fagain]', resultEl).addEventListener('click', resetB);
  }
  function ignite() {
    holding = false; stoveB.classList.add('lit'); fstage('time');
    if (!reduce) { act3.classList.remove('burst'); void act3.offsetWidth; act3.classList.add('burst'); }
    curveAll.setAttribute('points', line(wood, 24));
    curveRef.setAttribute('points', wood === 'friss' ? line('szaraz', 24) : '0,150');
    resultShown = false; resultEl.hidden = true; shownH = 0; goHour(0);
    var H = 0; clearInterval(autoT);
    autoT = setInterval(function () { H++; goHour(H); if (H >= 24) clearInterval(autoT); }, reduce ? 0 : 520);
  }
  range.addEventListener('input', function () { clearInterval(autoT); goHour(+range.value); });
  function resetB() {
    clearInterval(autoT); cancelAnimationFrame(tw);
    stoveB.classList.remove('loaded', 'lit', 'smoky', 'wet'); act3.classList.remove('burst');
    ['--flame', '--heat', '--ember'].forEach(function (v) { act3.style.setProperty(v, 0); });
    $$('.wood', act3).forEach(function (x) { x.classList.remove('no'); x.removeAttribute('aria-disabled'); x.removeAttribute('aria-pressed'); });
    prog.style.strokeDashoffset = CIRC; holdFails = 0; wood = null; resultShown = false; resultEl.hidden = true;
    fstage('wood'); sayIt(fsay, 'Mivel fűtesz?', 'Válassz fát. Az egyik nem kerülhet a tűzre.');
  }
  resetA();

  /* ---------- fejezetsáv ---------- */
  var CH = [['hatszaz-ev', 'I. Hatszáz év'], ['kalyha', 'II. Műhely'], ['tuz', 'III. Tűz'], ['galeria', 'Galéria'], ['kapcsolat', 'Kapcsolat']];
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
