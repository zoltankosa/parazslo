// Aloldalak interakciói
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* idővonal (I.) */
  var tl = $('.tl');
  if (tl) {
    var tbtns = $$('.tl-line button', tl), panel = $('.tl-panel', tl);
    var sel = function (i, focus) {
      tbtns.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
      var b = tbtns[i];
      panel.innerHTML = '<p>' + b.dataset.text + '</p><a class="link" href="#' + b.dataset.target + '">Tovább a cikkben <span class="arr" aria-hidden="true">→</span></a>';
      panel.classList.remove('tl-fade'); void panel.offsetWidth; panel.classList.add('tl-fade');
      if (focus) { b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' }); }
    };
    tbtns.forEach(function (b, i) {
      b.addEventListener('click', function () { sel(i); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); sel(Math.min(tbtns.length - 1, i + 1), true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); sel(Math.max(0, i - 1), true); }
      });
    });
    sel(0);
  }

  /* metszet (II.) */
  var cut = $('.cut');
  if (cut) {
    var markers = $$('.marker', cut), listBtns = $$('.cut-list button', cut);
    var num = $('.cut-panel .num'), title = $('.cut-panel h2'), text = $('.cut-panel .desc');
    var pick = function (i) {
      markers.forEach(function (m, k) { m.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      listBtns.forEach(function (m, k) { m.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      $$('.part', cut).forEach(function (p) { p.classList.toggle('on', p.dataset.part === String(i + 1)); });
      var m = markers[i];
      num.textContent = '0' + (i + 1); title.textContent = m.dataset.title; text.textContent = m.dataset.text;
    };
    markers.forEach(function (m, i) {
      m.addEventListener('click', function () { pick(i); });
      m.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } });
    });
    listBtns.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
    pick(0);
    var smokeBtn = $('[data-smoke]'), smoke = $('.smoke', cut);
    if (smokeBtn && smoke) smokeBtn.addEventListener('click', function () {
      smoke.classList.add('show');
      if (reduce.matches || !smoke.animate) return;
      var len = smoke.getTotalLength();
      smoke.style.strokeDasharray = len; smoke.style.strokeDashoffset = len;
      var a = smoke.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 3200, easing: 'ease-in-out', fill: 'forwards' });
      a.onfinish = function () { smoke.style.strokeDasharray = '6 8'; smoke.style.strokeDashoffset = 0; };
    });
  }

  /* Kövesd a füstöt */
  var fol = $('.follow');
  if (fol) {
    var fsvg = $('.follow-svg', fol), trail = $('.trail', fol), puff = $('.puff', fol), puffC = $('.puff-c', fol);
    var fr = $('#follow-range'), ft = $('[data-ft]', fol), fk = $('[data-fk]', fol), fbar = $('[data-fbar]', fol), ffact = $('[data-ffact]', fol), fplay = $('[data-fplay]', fol), exitT = $('.exit-t', fol);
    var bafs = $$('.baf .glow', fol), L = trail.getTotalLength(), S = [], NS = 240;
    for (var k = 0; k <= NS; k++) { var pt = trail.getPointAtLength(L * k / NS); S.push([pt.x, pt.y]); }
    trail.style.strokeDasharray = L; trail.style.strokeDashoffset = L;
    // a járat szakaszai (hossz-arány), hol melyik terelőlap fölött jár a füst
    var segs = [], acc = 0, P = [[180,420],[180,372],[276,372],[276,312],[84,312],[84,252],[276,252],[276,192],[84,192],[84,132],[276,132],[276,72],[338,72],[338,8]];
    for (var q = 1; q < P.length; q++) { acc += Math.hypot(P[q][0] - P[q-1][0], P[q][1] - P[q-1][1]); segs.push(acc / L); }
    var legEnd = [segs[1], segs[3], segs[5], segs[7], segs[9], 1];
    var FACTS = [
      '<b>Tűztér, 800–900 °C.</b> Itt ég el a fa, nagy lánggal. Ilyen forrón ég tisztán, kevés füsttel.',
      '<b>Első forduló.</b> A forró füst nekiütközik az első samott terelőlapnak, és a hője nagy részét már itt átadja.',
      '<b>Második forduló.</b> A füst visszafordul. A samott falak egyre melegebbek, a füst egyre hűvösebb.',
      '<b>Harmadik forduló.</b> Ezért kanyarog a járat: minél hosszabb az út, annál több hő marad a kályhában.',
      '<b>Negyedik forduló.</b> Már csak langyos füst jár itt. A felső csempék is kapnak a melegből.',
      '<b>Kémény.</b> A kéménybe már csak kb. 150 °C-os füst jut. A hő többi része a kályha tömegében maradt: ezt adja vissza órákon át.'
    ];
    var f = 0, playing = 0, lastLeg = -1;
    function temp(x) { return 150 + 750 * Math.exp(-3.4 * x) - 750 * Math.exp(-3.4) * x; }
    function heatCol(T) { var k = Math.max(0, Math.min(1, (T - 150) / 750)); var r = Math.round(150 + 105 * Math.min(1, k * 1.6)), g = Math.round(140 + 60 * k), b = Math.round(130 - 90 * k); return 'rgb(' + r + ',' + g + ',' + b + ')'; }
    function setF(x, fromRange) {
      f = Math.max(0, Math.min(1, x));
      var pt = trail.getPointAtLength(L * f), T = temp(f);
      puff.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
      puff.style.color = heatCol(T); puffC.setAttribute('r', (16 + 6 * f).toFixed(1));
      puff.setAttribute('aria-valuenow', Math.round(f * 100));
      trail.style.strokeDashoffset = L * (1 - f);
      ft.textContent = Math.round(T / 10) * 10 + ' °C';
      var kept = Math.round((900 - T) / (900 - 20) * 100); fk.textContent = kept + '%'; fbar.style.width = kept + '%';
      var leg = 0; while (leg < legEnd.length - 1 && f > legEnd[leg] + 0.001) leg++;
      bafs.forEach(function (g, i) {
        var passed = f >= legEnd[i] - 0.02; var Ti = temp(legEnd[i]);
        g.style.opacity = passed ? (0.15 + 0.7 * (Ti - 150) / 750).toFixed(2) : 0;
      });
      if (leg !== lastLeg) { ffact.innerHTML = FACTS[leg]; lastLeg = leg; }
      exitT.textContent = f > 0.97 ? 'kb. 150 °C' : '';
      if (!fromRange) fr.value = Math.round(f * 1000);
      fr.style.setProperty('--p', (f * 100) + '%');
    }
    fr.addEventListener('input', function () { stopPlay(); setF(fr.value / 1000, true); });
    function svgPt(e) { var r = fsvg.getBoundingClientRect(), vb = fsvg.viewBox.baseVal, s = Math.min(r.width / vb.width, r.height / vb.height), ox = (r.width - vb.width * s) / 2, oy = (r.height - vb.height * s) / 2; return [(e.clientX - r.left - ox) / s, (e.clientY - r.top - oy) / s]; }
    var dragging = false;
    function near(e) {
      var p = svgPt(e), best = -1, bd = 1e9, lo = Math.max(0, Math.floor((f - 0.12) * NS)), hi = Math.min(NS, Math.ceil((f + 0.12) * NS));
      for (var k = lo; k <= hi; k++) { var dx = S[k][0] - p[0], dy = S[k][1] - p[1], d = dx * dx + dy * dy; if (d < bd) { bd = d; best = k; } }
      return best / NS;
    }
    puff.addEventListener('pointerdown', function (e) { dragging = true; stopPlay(); puff.setPointerCapture(e.pointerId); e.preventDefault(); });
    puff.addEventListener('pointermove', function (e) { if (dragging) setF(near(e)); });
    puff.addEventListener('pointerup', function () { dragging = false; });
    puff.addEventListener('pointercancel', function () { dragging = false; });
    puff.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setF(f + 0.04); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setF(f - 0.04); e.preventDefault(); } });
    function stopPlay() { if (playing) { cancelAnimationFrame(playing); playing = 0; fplay.innerHTML = 'Indítsd el <span aria-hidden="true">▶</span>'; } }
    fplay.addEventListener('click', function () {
      if (playing) { stopPlay(); return; }
      if (f >= 0.999) setF(0);
      if (reduce.matches) { setF(1); return; }
      fplay.innerHTML = 'Megállítom <span aria-hidden="true">❚❚</span>';
      var t0 = performance.now(), f0 = f;
      (function tick(t) { var x = f0 + (t - t0) / 9000; setF(x); if (x < 1) playing = requestAnimationFrame(tick); else { playing = 0; fplay.innerHTML = 'Újra <span aria-hidden="true">↺</span>'; } })(t0);
    });
    setF(0);
  }

  /* Rakd meg a tüzet */
  var stk = $('.stack');
  if (stk) {
    var ssvg = $('.stack-svg', stk), layers = $$('.layer', stk), smsg = $('[data-smsg]', stk), sres = $('[data-sreset]', stk), tb = $$('.tray-b', stk), need = 0;
    var NEXT = ['Mi kerül legalulra?', 'Jó: alul a vastag hasábok. Mi jön rájuk?', 'Keresztben, hogy legyen hely a levegőnek. És most?', 'A gyújtós felülre kerül. Mivel kap lángra könnyen?', 'Minden a helyén. Mi hiányzik még?'];
    var DONE = '<b>Ég a tűz, felülről lefelé.</b> Így a füst átmegy a forró lángon, és elég. Tisztább égés, kevesebb korom, és nem kell piszkálni.';
    function sset(t, bad) { smsg.innerHTML = t; smsg.classList.toggle('bad', !!bad); }
    tb.forEach(function (b) {
      b.addEventListener('click', function () {
        b.classList.remove('nope'); void b.offsetWidth;
        if (b.dataset.kind === 'no') { b.classList.add('nope', 'used'); sset('<b>' + $('b', b).textContent + ': nem.</b> ' + b.dataset.why, true); return; }
        var i = +b.dataset.i;
        if (i !== need) { b.classList.add('nope'); sset('Még nem. Felülről gyújtunk: alul a vastag fa, fölötte a vékonyabb, legfelül a gyújtós.', true); return; }
        b.classList.add('used'); layers[i].classList.add('on'); need++;
        if (need === 5) { ssvg.classList.add('lit'); sset(DONE); sres.hidden = false; tb.forEach(function (x) { x.classList.add('used'); }); }
        else sset(NEXT[need]);
      });
    });
    sres.addEventListener('click', function () { need = 0; layers.forEach(function (l) { l.classList.remove('on'); }); ssvg.classList.remove('lit'); tb.forEach(function (x) { x.classList.remove('used', 'nope'); }); sres.hidden = true; sset(NEXT[0]); });
  }

  /* olvasási csík és képnagyítás a cikkben */
  var art = $('.article-body');
  if (art) {
    var rb = document.createElement('div'); rb.className = 'read-bar'; document.body.appendChild(rb);
    var rq = 0, upd = function () { rq = 0; var r = art.getBoundingClientRect(), tot = r.height - innerHeight * 0.6; rb.style.transform = 'scaleX(' + Math.max(0, Math.min(1, -r.top / Math.max(1, tot))).toFixed(3) + ')'; };
    addEventListener('scroll', function () { if (!rq) rq = requestAnimationFrame(upd); }, { passive: true }); upd();
  }
  $$('img[data-zoom]').forEach(function (im) {
    (im.closest('button') || im).addEventListener('click', function () {
      var ov = document.createElement('div'); ov.className = 'zoom-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', im.alt);
      var big = new Image(); big.src = im.currentSrc || im.src; big.alt = im.alt; ov.appendChild(big); document.body.appendChild(ov);
      requestAnimationFrame(function () { ov.classList.add('on'); });
      var close = function () { ov.classList.remove('on'); setTimeout(function () { ov.remove(); }, 250); removeEventListener('keydown', esc); };
      var esc = function (e) { if (e.key === 'Escape') close(); };
      ov.addEventListener('click', close); addEventListener('keydown', esc);
    });
  });

  /* kapcsolat: cím másolása */
  $$('[data-copy]').forEach(function (b) {
    var t = $('span', b), old = t.textContent, back = 0;
    if (!navigator.clipboard) { b.hidden = true; return; }
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.dataset.copy).then(function () { t.textContent = 'Kimásolva'; b.classList.add('ok'); }, function () { t.textContent = 'Nem sikerült, jelöld ki a címet'; });
      clearTimeout(back); back = setTimeout(function () { t.textContent = old; b.classList.remove('ok'); }, 2500);
    });
  });

  /* szerszámos láda: jelzőpontok */
  $$('.tl-rail').forEach(function (rail) {
    var cs = $$('.tl-card', rail), ds = $$('i', rail.nextElementSibling);
    var dot = function () {
      var end = rail.scrollLeft > 0 && rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8, k = end ? cs.length - 1 : Math.round(rail.scrollLeft / (cs[1].offsetLeft - cs[0].offsetLeft));
      ds.forEach(function (d, i) { d.classList.toggle('on', i === k); });
    };
    rail.addEventListener('scroll', dot, { passive: true }); dot();
    // a vonal akkor rajzolódik meg, amikor a kártya először látszik
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      rail.classList.add('anim');
      var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .1 });
      cs.forEach(function (c) { io.observe(c); });
    }
  });
  var seg = $('.seg');
  if (seg) {
    var sbtns = $$('button', seg);
    sbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        sbtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.cmp-chart .ln').forEach(function (l) {
          var on = l.dataset.k === b.dataset.k;
          l.style.opacity = on ? 1 : 0.25; l.style.strokeWidth = on ? 3 : 1.5;
        });
      });
    });
    sbtns[1].click();
  }

  /* kártyák (III.) */
  $$('.card').forEach(function (c) {
    c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
  });

  /* kvíz (III.) */
  var quiz = $('.quiz');
  if (quiz) {
    var data = JSON.parse($('#quiz-data').textContent), qi = 0, score = 0;
    var qc = $('.q-count', quiz), q = $('.q', quiz), ans = $('.ans', quiz), fb = $('.fb', quiz);
    var render = function () {
      fb.className = 'fb'; fb.innerHTML = '';
      if (qi >= data.length) {
        qc.textContent = 'Eredmény'; q.textContent = score + ' / ' + data.length;
        ans.innerHTML = '<button class="btn" type="button">Újra</button>';
        ans.firstChild.addEventListener('click', function () { qi = 0; score = 0; render(); });
        ans.firstChild.focus(); return;
      }
      qc.textContent = (qi + 1) + ' / ' + data.length; q.textContent = data[qi][0];
      ans.innerHTML = '<button class="btn ghost" type="button" data-v="1">Igaz</button><button class="btn ghost" type="button" data-v="0">Hamis</button>';
      $$('button', ans).forEach(function (b) {
        b.addEventListener('click', function () {
          var right = (b.dataset.v === '1') === data[qi][1];
          if (right) score++;
          fb.className = 'fb ' + (right ? 'ok' : 'no');
          fb.innerHTML = '<b>' + (right ? 'Így van.' : 'Nem egészen.') + '</b> ' + (data[qi][1] ? 'Igaz' : 'Hamis') + ': ' + data[qi][2];
          ans.innerHTML = '<button class="btn" type="button">' + (qi === data.length - 1 ? 'Eredmény' : 'Következő') + '</button>';
          ans.firstChild.addEventListener('click', function () { qi++; render(); });
          ans.firstChild.focus();
        });
      });
    };
    render();
  }

  /* tábla-néző (IV.) */
  var viewer = $('.viewer');
  if (viewer) {
    var plates = JSON.parse($('#plates-data').textContent);
    var vimg = $('.v-stage img', viewer), vstage = $('.v-stage', viewer);
    var vi = 0, z = 1, tx = 0, ty = 0, last = null, lastFocus = null;
    var apply = function () { vimg.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + z + ')'; };
    // a kép soha nem maradhat az előzőn: előbb a már betöltött kicsi, aztán a nagy
    var ready = {}, smalls = {};
    $$('.plate').forEach(function (b, i) { smalls[b.dataset.i !== undefined ? +b.dataset.i : i] = $('img', b); });
    var load = function (i, cb) {
      i = (i + plates.length) % plates.length;
      if (ready[i]) { cb && cb(); return; }
      var im = new Image(); im.onload = function () { ready[i] = true; cb && cb(); }; im.src = plates[i].src;
    };
    var setPic = function (i) {
      var sm = smalls[i], has = sm && sm.complete && sm.naturalWidth;
      vimg.alt = plates[i].title;
      if (ready[i]) vimg.src = plates[i].src;
      else if (has) vimg.src = sm.currentSrc || sm.src;
      else vimg.removeAttribute('src');
      vstage.classList.toggle('loading', !ready[i] && !has);
      if (!ready[i] && !has && sm) {
        sm.loading = 'eager';
        sm.addEventListener('load', function () { if (vi === i && !ready[i]) { vimg.src = sm.currentSrc || sm.src; vstage.classList.remove('loading'); } }, { once: true });
      }
      load(i, function () {
        if (vi !== i) return;
        vimg.src = plates[i].src; vstage.classList.remove('loading');
        load(i + 1); load(i - 1);
      });
    };
    var show = function (i) {
      vi = (i + plates.length) % plates.length; z = 1; tx = 0; ty = 0;
      var pl = plates[vi];
      setPic(vi);
      $('.count', viewer).textContent = (vi + 1) + ' / ' + plates.length;
      $('h2', viewer).textContent = pl.title;
      var sub = $('.v-sub', viewer), cr = $('.v-cred', viewer);
      if (sub) sub.textContent = pl.sub || '';
      if (cr) cr.innerHTML = pl.cred ? (pl.url ? '<a href="' + pl.url + '" target="_blank" rel="noopener">' + pl.cred + '</a>' : pl.cred) : '';
      $('ul', viewer).innerHTML = pl.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('');
      apply();
    };
    var open = function (i) { lastFocus = document.activeElement; viewer.classList.add('open'); document.body.style.overflow = 'hidden'; show(i); $('.v-close', viewer).focus(); };
    var close = function () { viewer.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
    $$('.plate').forEach(function (b, i) {
      var k = b.dataset.i !== undefined ? +b.dataset.i : i, sx = 0, sy = 0;
      b.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
      b.addEventListener('click', function (e) { if (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8) return; open(k); });
    });
    $('.v-close', viewer).addEventListener('click', close);
    $('[data-prev]', viewer).addEventListener('click', function () { show(vi - 1); });
    $('[data-next]', viewer).addEventListener('click', function () { show(vi + 1); });
    $('[data-zin]', viewer).addEventListener('click', function () { z = Math.min(5, z * 1.4); apply(); });
    $('[data-zout]', viewer).addEventListener('click', function () { z = Math.max(1, z / 1.4); if (z === 1) { tx = ty = 0; } apply(); });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(vi + 1);
      if (e.key === 'ArrowLeft') show(vi - 1);
      if (e.key === '+' || e.key === '=') { z = Math.min(5, z * 1.4); apply(); }
      if (e.key === '-') { z = Math.max(1, z / 1.4); apply(); }
      if (e.key === 'Tab') { // fókusz bent tartása
        var f = $$('button', viewer), first = f[0], lastB = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastB.focus(); }
        else if (!e.shiftKey && document.activeElement === lastB) { e.preventDefault(); first.focus(); }
      }
    });
    vstage.addEventListener('wheel', function (e) { e.preventDefault(); z = Math.max(1, Math.min(5, z * (e.deltaY < 0 ? 1.15 : 1 / 1.15))); if (z === 1) { tx = ty = 0; } apply(); }, { passive: false });
    var pts = {};
    vstage.addEventListener('pointerdown', function (e) { vstage.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY }; last = null; });
    vstage.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      var prev = pts[e.pointerId]; pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (last) { z = Math.max(1, Math.min(5, z * d / last)); apply(); }
        last = d;
      } else if (z > 1) { tx += e.clientX - prev.x; ty += e.clientY - prev.y; apply(); }
    });
    var sw0 = null;
    vstage.addEventListener('pointerdown', function (e) { sw0 = { x: e.clientX, y: e.clientY }; });
    var up = function (e) {
      delete pts[e.pointerId]; last = null;
      if (sw0 && z === 1 && e.type === 'pointerup') { var dx = e.clientX - sw0.x; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - sw0.y)) show(vi + (dx < 0 ? 1 : -1)); }
      sw0 = null;
    };
    vstage.addEventListener('pointerup', up); vstage.addEventListener('pointercancel', up);
  }

  /* csempetár: fejezet-chipek */
  var chipLinks = $$('.chips a');
  if (chipLinks.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (!e.isIntersecting) return; chipLinks.forEach(function (a) { var on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); if (on && a.scrollIntoView) a.parentNode.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' }); }); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('.era-ch, .game').forEach(function (s) { cio.observe(s); });
  }

  /* galéria: szűrés, kedvencek, keverés */
  var gal = $('.gallery2');
  if (gal) {
    var favs = {}; try { favs = JSON.parse(localStorage.getItem('parazslo-kedvencek') || '{}'); } catch (e) {}
    var saveF = function () { try { localStorage.setItem('parazslo-kedvencek', JSON.stringify(favs)); } catch (e) {} };
    var favN = $('[data-favn]'), empty = $('.gempty'), filt = 'mind';
    var apply = function () {
      var n = 0, shown = 0;
      $$('.gcard', gal).forEach(function (c) {
        var f = !!favs[c.dataset.id]; if (f) n++;
        $('.heart', c).setAttribute('aria-pressed', f ? 'true' : 'false');
        var vis = filt === 'mind' || (filt === 'kedvenc' ? f : c.dataset.c === filt);
        c.hidden = !vis; if (vis) shown++;
      });
      favN.textContent = n; empty.hidden = !(filt === 'kedvenc' && shown === 0);
    };
    $$('.heart', gal).forEach(function (h) {
      h.addEventListener('click', function () {
        var id = h.closest('.gcard').dataset.id; if (favs[id]) delete favs[id]; else favs[id] = 1; saveF();
        h.classList.remove('pulse'); void h.offsetWidth; h.classList.add('pulse'); apply();
      });
    });
    $$('.gchips button').forEach(function (b) {
      b.addEventListener('click', function () { filt = b.dataset.f; $$('.gchips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); apply(); });
    });
    $('[data-shuffle]').addEventListener('click', function () {
      var cs = $$('.gcard', gal);
      gal.classList.add('mixing');
      setTimeout(function () {
        for (var i = cs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); gal.appendChild(cs[j]); cs.splice(j, 1); }
        gal.classList.remove('mixing');
      }, reduce.matches ? 0 : 250);
    });
    apply();
  }

  /* játék: melyik századból? */
  var gd = $('#game-data');
  if (gd) {
    var G = JSON.parse(gd.textContent), gi = 0, gs = 0, order = [];
    var gimg = $('[data-gimg]'), gn = $('[data-gn]'), gq = $('[data-gq]'), gfb = $('[data-gfb]'), gnext = $('[data-gnext]'), gopts = $$('.g-opts button');
    var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    var gRender = function () {
      if (gi >= order.length) {
        var rank = gs >= 7 ? 'Kályhás szem!' : gs >= 5 ? 'Jó szemed van.' : 'Még nézelődj egy kicsit.';
        gq.innerHTML = '<b>' + gs + ' / ' + order.length + '</b> ' + rank;
        gfb.textContent = 'A korokat a fenti fejezetekben újra végignézheted.';
        gopts.forEach(function (b) { b.hidden = true; });
        gnext.textContent = 'Újra'; gnext.hidden = false; gi = -1; return;
      }
      var it = G[order[gi]];
      gimg.src = it.src; gimg.alt = it.title; gn.textContent = (gi + 1) + ' / ' + order.length;
      gq.textContent = 'Melyik századból való ez a csempe?'; gfb.textContent = '';
      gopts.forEach(function (b) { b.hidden = false; b.disabled = false; b.className = ''; });
      gnext.hidden = true;
    };
    gopts.forEach(function (b) {
      b.addEventListener('click', function () {
        var it = G[order[gi]], ok = +b.dataset.c === it.c;
        if (ok) gs++;
        gopts.forEach(function (x) { x.disabled = true; if (+x.dataset.c === it.c) x.className = 'right'; });
        if (!ok) b.className = 'wrong';
        gfb.innerHTML = '<b>' + (ok ? 'Így van!' : 'Nem egészen.') + '</b> ' + it.title + ' · ' + it.sub + '.';
        gnext.textContent = gi === order.length - 1 ? 'Eredmény' : 'Következő'; gnext.hidden = false; gnext.focus({ preventScroll: true });
      });
    });
    gnext.addEventListener('click', function () { if (gi === -1) { gs = 0; gi = 0; order = shuffle(G.map(function (_, i) { return i; })); } else gi++; gRender(); });
    order = shuffle(G.map(function (_, i) { return i; })); gRender();
  }

  /* napló (V.) */
  var prog = $('.progress');
  if (prog) {
    var s = new Date(prog.dataset.start), e2 = new Date(prog.dataset.end), now = new Date();
    var total = (e2.getFullYear() - s.getFullYear()) * 12 + e2.getMonth() - s.getMonth() + 1;
    var m = Math.max(1, Math.min(total, (now.getFullYear() - s.getFullYear()) * 12 + now.getMonth() - s.getMonth() + 1));
    var f = Math.max(0, Math.min(1, (now - s) / (e2 - s)));
    $('.done', prog).style.width = (f * 100).toFixed(1) + '%';
    $('.dot', prog).style.left = (f * 100).toFixed(1) + '%';
    $('.now', prog).textContent = m + '. hónap a ' + total + '-ból';
  }
  var tags = $('.tags');
  if (tags) {
    $$('button', tags).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', tags).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.entry').forEach(function (en) { en.hidden = !(b.dataset.tag === '*' || en.dataset.tags.split(',').indexOf(b.dataset.tag) > -1); });
      });
    });
  }
  $$('.entry > button[aria-expanded]').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      $$('.entry > button[aria-expanded]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); x.nextElementSibling.classList.remove('open'); });
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.nextElementSibling.classList.toggle('open', open);
    });
  });
})();
