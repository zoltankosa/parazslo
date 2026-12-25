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
  var fit = $('.act1-fit');
  function fitScreen() { // telefonon a fejezet lapozáskor beáll egy képernyőre
    if (!fit || innerWidth > 900) return;
    var t = fit.getBoundingClientRect().top;
    if (Math.abs(t) > 8 && Math.abs(t) < innerHeight * .4) window.scrollTo({ top: window.pageYOffset + t, behavior: reduce ? 'auto' : 'smooth' });
  }
  if (fit) { fit.addEventListener('click', function (e) { if (!e.target.closest('a')) fitScreen(); }); track.addEventListener('touchend', function () { setTimeout(fitScreen, 350); }, { passive: true }); }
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
  var CH = [['hatszaz-ev', 'I. Honnan jön'], ['kalyha', 'II. Hogyan működik'], ['csempe', 'III. Milyen szép lehet'], ['tanonc', 'A tanonc']];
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
