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
    var apply = function () { vimg.style.transform = 'translate(calc(-50% + ' + tx + 'px), calc(-50% + ' + ty + 'px)) scale(' + z + ')'; };
    var show = function (i) {
      vi = (i + plates.length) % plates.length; z = 1; tx = 0; ty = 0;
      var pl = plates[vi];
      vimg.src = pl.src; vimg.alt = pl.title;
      $('.count', viewer).textContent = (vi + 1) + ' / ' + plates.length;
      $('h2', viewer).textContent = pl.title;
      $('ul', viewer).innerHTML = pl.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('');
      apply();
    };
    var open = function (i) { lastFocus = document.activeElement; viewer.classList.add('open'); document.body.style.overflow = 'hidden'; show(i); $('.v-close', viewer).focus(); };
    var close = function () { viewer.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
    $$('.plate').forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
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
    var up = function (e) { delete pts[e.pointerId]; last = null; };
    vstage.addEventListener('pointerup', up); vstage.addEventListener('pointercancel', up);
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
  $$('.entry > button').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      $$('.entry > button').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); x.nextElementSibling.classList.remove('open'); });
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.nextElementSibling.classList.toggle('open', open);
    });
  });
})();
