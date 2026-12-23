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

  /* ---------- II. felvonás: koppintós építés ---------- */
  var act2 = $('.act2'), btnStove = $('[data-stove="a"]'), svgA = $('svg', btnStove);
  var go = $('[data-go]'), factEl = $('[data-fact]'), pn = $('[data-pn]'), pname = $('[data-pname]'), pfill = $('[data-pfill]'), ring = $('.tap-ring', btnStove), buildRes = $('[data-buildresult]');
  var glaze = '#2F5246';
  function sayIt(el, a, b) { el.innerHTML = a + (b ? '<small>' + b + '</small>' : ''); }
  function setupStove(svg) {
    return { svg: svg, rows: $$('.row', svg), base: $('.pt-base', svg), core: $('.pt-core', svg), door: $('.pt-door', svg), crown: $('.pt-crown', svg), coreRect: $('.core-reveal', svg), bp: $('.bp', svg) };
  }
  var SA = setupStove(svgA);
  function colorStove(S, c) { $$('.t-scale', S.svg).forEach(function (t) { t.style.color = c; }); S.crown.style.color = c; }
  function coreTo(S, k) { S.coreRect.setAttribute('y', 596 - 525 * k); S.coreRect.setAttribute('height', 525 * k); }
  var coreK = 0, coreRaf = 0;
  function coreAnim(to) { cancelAnimationFrame(coreRaf); var from = coreK, t0 = performance.now(), d = reduce ? 0 : 500; (function f(t) { var k = d ? Math.min(1, (t - t0) / d) : 1, e = 1 - Math.pow(1 - k, 3); coreK = from + (to - from) * e; coreTo(SA, coreK); if (k < 1) coreRaf = requestAnimationFrame(f); })(t0); }
  function dropRow(r) {
    var row = SA.rows[r], inn = $('.row-in', row); row.classList.add('on');
    if (reduce) return; var t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 320), e = 1 - Math.pow(1 - k, 3); inn.style.transform = 'translateY(' + (-36 * (1 - e)).toFixed(1) + 'px)'; row.style.opacity = e; if (k < 1) requestAnimationFrame(f); else { inn.style.transform = ''; row.style.opacity = ''; } })(t0);
  }
  // (név, cím, szöveg, mit csinál, hol a koppintás-jel: x,y a 360×640-es rajzon)
  var STEPS = [
    ['Lábazat', 'Szilárd alap', 'Egy cserépkályha akár egy-két tonna. Ezért saját, vízszintes alapra épül, nem csak a padlóra.', function () { SA.base.classList.add('on'); }, [180, 520]],
    ['Tűztér', 'Samottból készül a tűztér', 'A samott égetett, tűzálló agyag. A 900 °C-os lángot is kibírja, és közben elnyeli a hőt.', function () { coreAnim(.29); }, [180, 330]],
    ['Füstjárat', 'A füst kanyarog', 'A forró füst nem megy egyenesen a kéménybe. Kanyargó járatokon halad, és útközben átadja a hőjét a falaknak.', function () { coreAnim(.64); }, [180, 230]],
    ['Füstjárat', 'Minél hosszabb az út', 'Annál több hő marad a kályhában, és annál hűvösebb füst távozik a kéményen.', function () { coreAnim(1); }, [180, 560]],
    ['1. csempesor', 'Jönnek a csempék', 'A mázas csempe nem dísz: ez a kályha bőre. Ezen át sugárzik ki a meleg a szobába.', function () { dropRow(6); }, [180, 485]],
    ['2. csempesor', 'Tele töltve', 'A csempék hátát agyaggal és téglatörmelékkel töltik ki. Ettől nehéz a kályha, és ettől tárolja a hőt.', function () { dropRow(5); }, [180, 520]],
    ['Ajtó', 'Öntöttvas ajtó', 'Ezen át kerül be a fa, és ezen jön be az égéshez szükséges levegő is.', function () { SA.door.classList.add('on'); }, [180, 410]],
    ['3. csempesor', 'Dróttal kötve', 'A csempéket dróttal és kapcsokkal kötik össze. A fugák vékonyak, hogy ne repedjen a melegtől.', function () { dropRow(4); }, [180, 335]],
    ['4. csempesor', 'Mint egy akkumulátor', 'A nagy tömeg rövid, forró tűzzel töltődik fel, aztán órákon át lassan adja vissza a meleget.', function () { dropRow(3); }, [180, 260]],
    ['5. csempesor', 'Nem éget, melegít', 'A felülete kellemesen meleg, nem tüzes. Hozzá lehet dőlni, rá lehet ülni.', function () { dropRow(2); }, [180, 185]],
    ['6. csempesor', 'Sugárzó hő', 'A cserépkályha főleg sugározza a hőt: a falat, a tárgyakat és téged melegít, nem csak a levegőt. Ezért olyan kellemes.', function () { dropRow(1); }, [180, 110]],
    ['7. csempesor', 'Még egy sor', 'Az utolsó sor a párkány alatt. A kályha teste kész.', function () { dropRow(0); }, [180, 44]],
    ['Párkány', 'Lezárva', 'A párkány zárja le a kályhát. Kész! Már csak tűz kell bele.', function () { SA.crown.classList.add('on'); SA.bp.style.opacity = 0; }, null]
  ];
  var bStep = 0;
  function placeRing(pt) {
    if (!pt) { ring.classList.remove('on'); return; }
    var r = svgA.getBoundingClientRect(), b = btnStove.getBoundingClientRect(), s = r.width / 360;
    ring.style.left = (r.left - b.left + pt[0] * s) + 'px'; ring.style.top = (r.top - b.top + pt[1] * s) + 'px'; ring.classList.add('on');
  }
  function showFact(h, p) { factEl.innerHTML = '<h3>' + h + '</h3><p>' + p + '</p>'; factEl.classList.remove('in'); void factEl.offsetWidth; factEl.classList.add('in'); }
  function resetA() {
    bStep = 0; SA.rows.forEach(function (r) { r.classList.remove('on', 'moving'); $('.row-in', r).style.transform = ''; });
    [SA.base, SA.door, SA.crown].forEach(function (x) { x.classList.remove('on'); }); SA.core.classList.add('on'); coreK = 0; coreTo(SA, 0); SA.bp.style.opacity = .75;
    pn.textContent = 0; pname.textContent = 'Tervrajz'; pfill.style.width = '0%';
    showFact('Ez a tervrajz.', 'Koppints a kályhára, vagy a gombra. Tizenhárom koppintás, és áll a kályhád.');
    if (window.__b3) window.__b3.reset();
    go.hidden = false; go.textContent = 'Koppints a kályhára'; buildRes.hidden = true; placeRing([180, 618]);
  }
  function stepA() {
    if (bStep >= STEPS.length) return;
    var st = STEPS[bStep]; st[3](); if (window.__b3) window.__b3.step(bStep); bStep++;
    pn.textContent = bStep; pname.textContent = st[0]; pfill.style.width = (bStep / STEPS.length * 100) + '%';
    showFact(st[1], st[2]);
    if (!window.__b3) placeRing(bStep < STEPS.length ? nextPoint() : null);
    if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
    if (bStep === 1) go.textContent = 'Tovább';
    if (bStep === STEPS.length) {
      go.hidden = true;
      if (!reduce) { btnStove.classList.add('celebrate'); setTimeout(function () { btnStove.classList.remove('celebrate'); }, 1200); }
      buildRes.innerHTML = '<b>Kész a kályhád.</b> Lábazat, samott mag, füstjárat, hét sor csempe, ajtó, párkány. Most már tudod, mi van a csempék mögött.<br>' + (window.__b3 ? '<button class="linkbtn" type="button" data-xray aria-pressed="false">Nézz bele</button>' : '') + '<button class="linkbtn" type="button" data-to-fire>Tovább: gyújts be ↓</button><button class="linkbtn" type="button" data-again>Újra</button>';
      buildRes.hidden = false;
      var xb = $('[data-xray]', buildRes);
      if (xb) xb.addEventListener('click', function () { var on = xb.getAttribute('aria-pressed') !== 'true'; xb.setAttribute('aria-pressed', on ? 'true' : 'false'); xb.textContent = on ? 'Csempék vissza' : 'Nézz bele'; window.__b3.setXray(on); });
      $('[data-again]', buildRes).addEventListener('click', resetA);
      $('[data-to-fire]', buildRes).addEventListener('click', function () { document.getElementById('tuz').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
    }
  }
  // a következő rész helye, ahová a jel mutat
  function nextPoint() { var NP = [[180, 618], [180, 520], [180, 330], [180, 160], [70, 558], [70, 483], [180, 521], [180, 408], [180, 333], [180, 258], [180, 183], [180, 108], [180, 44]]; return NP[bStep]; }
  go.addEventListener('click', stepA);
  btnStove.addEventListener('click', function () { if (window.__b3 && window.__b3.consumeDrag()) return; stepA(); });
  window.addEventListener('resize', function () { placeRing(bStep < STEPS.length ? nextPoint() : null); });

  /* ---------- III. felvonás: tűz ---------- */
  var act3 = $('.act3'), stoveB = $('[data-stove="b"]'), SB = setupStove($('svg', stoveB));
  SB.rows.forEach(function (r) { r.classList.add('on'); }); [SB.base, SB.door, SB.crown, SB.core].forEach(function (x) { x.classList.add('on'); }); coreTo(SB, 1); SB.bp.style.opacity = 0;
  colorStove(SA, glaze); colorStove(SB, glaze);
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
      if (window.__f3) window.__f3.fire({ loaded: true, wet: wood === 'friss', flame: 0, heat: 0, core: 0 });
      $$('.wood', act3).forEach(function (x) { if (x !== b) x.removeAttribute('aria-pressed'); }); b.setAttribute('aria-pressed', 'true');
      sayIt(fsay, wood === 'friss' ? 'Friss fa került be.' : 'Száraz bükk került be.', wood === 'friss' ? 'Égni fog, de a hő egy része a víz elpárologtatására megy el. Figyeld a füstöt.' : 'Két nyáron át száradt: forrón és tisztán ég.');
      setTimeout(function () { fstage('fire'); sayIt(fsay, 'Gyújtsd meg felülről.', 'Tartsd lenyomva a gombot, amíg a kör körbeér és a láng felcsap.'); }, reduce ? 0 : 1100);
    });
  });
  var hold = $('[data-hold]'), prog = $('.prog', hold), CIRC = 157.08, holding = false, h0 = 0, hRaf = 0, hTimer = 0;
  function holdStart(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (holding) return; if (holdFails >= 2) { ignite(); return; }
    holding = true; h0 = performance.now(); clearTimeout(hTimer); hTimer = setTimeout(function () { if (holding) { holding = false; cancelAnimationFrame(hRaf); ignite(); } }, 1000);
    (function f(t) {
      if (!holding) return;
      var k = Math.min(1, (performance.now() - h0) / 1000); prog.style.strokeDashoffset = CIRC * (1 - k); act3.style.setProperty('--flame', (k * .7).toFixed(2));
      if (window.__f3) window.__f3.fire({ loaded: true, wet: wood === 'friss', flame: k * .7, heat: 0, core: 0 });
      if (k >= 1) { holding = false; ignite(); return; }
      hRaf = requestAnimationFrame(f);
    })(h0);
  }
  function holdEnd() {
    if (!holding) return; holding = false; clearTimeout(hTimer); cancelAnimationFrame(hRaf); prog.style.strokeDashoffset = CIRC; act3.style.setProperty('--flame', 0); holdFails++;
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
    if (window.__f3) window.__f3.fire({ loaded: true, wet: wood === 'friss', flame: flame(h), heat: Math.max(0, Math.min(1, (t - 20) / 50)), core: Math.min(1, 1.6 * (1 - Math.exp(-h / .7)) * Math.exp(-h / 5)) });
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
    holding = false; stoveB.classList.add('lit'); fstage('time'); if ($('[data-fxray]')) $('[data-fxray]').hidden = !window.__f3;
    if (!reduce) { act3.classList.remove('burst'); void act3.offsetWidth; act3.classList.add('burst'); }
    curveAll.setAttribute('points', line(wood, 24));
    curveRef.setAttribute('points', wood === 'friss' ? line('szaraz', 24) : '0,150');
    resultShown = false; resultEl.hidden = true; shownH = 0; goHour(0);
    var H = 0; clearInterval(autoT);
    autoT = setInterval(function () { H++; goHour(H); if (H >= 24) clearInterval(autoT); }, reduce ? 0 : 520);
  }
  range.addEventListener('input', function () { clearInterval(autoT); goHour(+range.value); });
  var fx = $('[data-fxray]');
  if (fx) { fx.hidden = true;
    fx.addEventListener('click', function () { var on = fx.getAttribute('aria-pressed') !== 'true'; fx.setAttribute('aria-pressed', on ? 'true' : 'false'); fx.textContent = on ? 'Csempék vissza' : 'Nézz bele: hol van most a hő?'; if (window.__f3) window.__f3.setXray(on); }); }
  function resetB() {
    clearInterval(autoT); cancelAnimationFrame(tw);
    stoveB.classList.remove('loaded', 'lit', 'smoky', 'wet'); act3.classList.remove('burst');
    ['--flame', '--heat', '--ember'].forEach(function (v) { act3.style.setProperty(v, 0); });
    $$('.wood', act3).forEach(function (x) { x.classList.remove('no'); x.removeAttribute('aria-disabled'); x.removeAttribute('aria-pressed'); });
    prog.style.strokeDashoffset = CIRC; holdFails = 0; wood = null; resultShown = false; resultEl.hidden = true;
    if (window.__f3) { window.__f3.fire({ loaded: false, flame: 0, heat: 0, core: 0 }); window.__f3.setXray(false); }
    fstage('wood'); sayIt(fsay, 'Mivel fűtesz?', 'Válassz fát. Az egyik nem kerülhet a tűzre.');
  }
  resetA();

  /* ---------- IV. ízelítő-kvíz ---------- */
  var topts = $$('.t-opts button'), tfb = $('.t-fb');
  topts.forEach(function (b) {
    b.addEventListener('click', function () {
      var ok = b.dataset.c === '15';
      topts.forEach(function (x) { x.disabled = true; if (x.dataset.c === '15') x.className = 'right'; });
      if (!ok) b.className = 'wrong';
      tfb.innerHTML = '<b>' + (ok ? 'Így van!' : 'Nem egészen.') + '</b> 1480 körül készült a budai várban, és maga Mátyás király ül rajta, jogarral és országalmával.';
    });
  });
  /* ---------- a tanonc: hol tart a képzés ---------- */
  var tp = $('.tan-prog');
  if (tp) {
    var s0 = new Date(tp.dataset.start), e0 = new Date(tp.dataset.end), now = new Date();
    var tot = (e0.getFullYear() - s0.getFullYear()) * 12 + e0.getMonth() - s0.getMonth() + 1;
    var m = Math.max(1, Math.min(tot, (now.getFullYear() - s0.getFullYear()) * 12 + now.getMonth() - s0.getMonth() + 1));
    $('i', tp).style.width = (m / tot * 100) + '%';
    $('.tp-txt', tp).textContent = 'A kályhásképzés ' + m + '. hónapja a ' + tot + '-ból';
  }

  /* ---------- fejezetsáv ---------- */
  var CH = [['hatszaz-ev', 'I. Honnan jön'], ['kalyha', 'II. Miből áll'], ['tuz', 'III. Hogyan működik'], ['csempe', 'IV. Milyen szép lehet'], ['tanonc', 'A tanonc'], ['kapcsolat', 'Kapcsolat']];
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
