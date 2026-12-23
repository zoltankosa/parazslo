// Főoldal: I. felvonás (hatszáz év), II. felvonás (kályhaépítés és begyújtás)
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;
  var cl = function (v) { return Math.max(0, Math.min(1, v)); };
  var mode = 'static';

  function pickMode() {
    var m = 'static';
    if (!reduce.matches && window.innerHeight <= 1300) m = window.innerWidth >= 900 ? 'story' : 'reveal';
    mode = m;
    root.classList.toggle('story', m === 'story');
    if (m === 'static') setBuild(1);
    measure();
  }

  /* ---------- I. felvonás ---------- */
  var act1 = document.querySelector('.act1');
  var stops = act1 ? act1.querySelectorAll('.stop') : [];
  var pics = act1 ? act1.querySelectorAll('.pic') : [];
  var yearBtns = act1 ? act1.querySelectorAll('.years button') : [];
  var fill = act1 ? act1.querySelector('.fill') : null;
  var current = 1;

  function showStop(i, progress) {
    current = i;
    stops.forEach(function (s, k) {
      s.classList.toggle('on', k === i); s.classList.toggle('before', k < i);
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    });
    pics.forEach(function (p, k) { p.classList.toggle('on', k === i); });
    yearBtns.forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    if (fill) fill.style.width = ((progress != null ? progress : i / 5) * 100).toFixed(1) + '%';
  }
  yearBtns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      if (mode === 'story') {
        var r = act1.getBoundingClientRect();
        var range = r.height - window.innerHeight;
        window.scrollTo({ top: window.scrollY + r.top + ((i + 0.5) / 6) * range, behavior: 'smooth' });
      } else showStop(i);
    });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        var n = (i + (e.key === 'ArrowRight' ? 1 : 5)) % 6;
        yearBtns[n].focus(); yearBtns[n].click();
      }
    });
  });

  /* ---------- II. felvonás ---------- */
  var act2 = document.querySelector('.act2');
  var stove = act2 ? act2.querySelector('.stove') : null;
  var rows = act2 ? act2.querySelectorAll('.s-row') : [];
  var base = act2 && act2.querySelector('.s-base');
  var core = act2 && act2.querySelector('.s-core');
  var crown = act2 && act2.querySelector('.s-crown');
  var door = act2 && act2.querySelector('.s-door');
  var steps = act2 ? act2.querySelectorAll('.steps li') : [];
  var btn = act2 && act2.querySelector('.light');
  var btnLabel = act2 && act2.querySelector('.light span');
  var say = act2 && act2.querySelector('.say');
  var hoursEl = act2 && act2.querySelector('[data-hours]');
  var tempEl = act2 && act2.querySelector('[data-temp]');
  var curve = act2 && act2.querySelector('[data-curve]');
  var curveAll = act2 && act2.querySelector('[data-curve-all]');
  var glow = act2 && act2.querySelector('.act2-glow');
  var halo = act2 && act2.querySelector('.s-halo');
  var warm = act2 && act2.querySelector('.s-warm');
  var flame = act2 && act2.querySelector('.s-door video');
  var build = 1, lit = false, hours = 0, raf = 0;

  function temp(h) { return 20 + 58 * (1 - Math.exp(-h / 0.8)) * Math.exp(-h / 18); }
  function pts(upTo) {
    var a = [];
    for (var x = 0; x <= upTo + 0.001; x += 0.25) a.push((x / 24 * 320).toFixed(1) + ',' + (160 - (temp(x) - 20) / 50 * 120).toFixed(1));
    return a.join(' ');
  }
  if (curveAll) curveAll.setAttribute('points', pts(24));

  function setBuild(p) {
    if (!act2) return;
    build = p;
    var o = function (el, v, dy) { if (!el) return; el.style.opacity = v; el.style.transform = 'translateY(' + Math.round((1 - v) * dy) + 'px)'; };
    o(base, cl(p / 0.08), 24);
    if (core) core.style.opacity = cl((p - 0.1) / 0.12);
    rows.forEach(function (r, i) { o(r, cl((p - (0.36 + i * 0.07)) / 0.07), -56); });
    if (door) door.style.opacity = cl((p - 0.43) / 0.07);
    o(crown, cl((p - 0.86) / 0.08), -56);
    var phase = p < 0.1 ? 0 : p < 0.36 ? 1 : p < 0.86 ? 2 : 3;
    var ready = p >= 0.97;
    steps.forEach(function (s, i) { s.classList.toggle('on', ready || i === phase); });
    if (btn) { btn.classList.toggle('ready', ready); btn.setAttribute('aria-disabled', ready ? 'false' : 'true'); }
    if (!lit && say) say.textContent = ready ? 'Kész a kályha. Gyújts be, és figyeld, meddig tart a meleg.' : 'Görgess tovább: a kályha sorról sorra felépül.';
  }

  function renderHeat() {
    var T = lit ? temp(hours) : 20;
    var heat = cl((T - 20) / 50);
    if (hoursEl) hoursEl.textContent = Math.floor(lit ? hours : 0) + ' óra';
    if (tempEl) { tempEl.textContent = Math.round(T) + ' °C'; tempEl.style.color = heat > 0.3 ? '#F2B270' : ''; }
    if (curve) curve.setAttribute('points', lit ? pts(hours) : '0,160');
    if (glow) glow.style.opacity = (heat * 0.9).toFixed(2);
    if (halo) halo.style.opacity = (heat * 0.8).toFixed(2);
    if (warm) warm.style.opacity = (heat * 0.55).toFixed(2);
    if (flame) flame.style.opacity = lit ? cl(1.4 - hours / 1.4) : 0;
    if (btnLabel) btnLabel.textContent = !lit ? 'Gyújtsd be' : hours < 23.9 ? 'Ég a tűz…' : 'Gyújtsd be újra';
    if (lit && say) say.textContent = hours < 1 ? 'Egyszerre, nagy lánggal ég: nagyjából egy óra.' : hours < 3 ? 'A tűz kialudt. A csempék most kezdenek igazán melegíteni.' : hours < 23.9 ? 'Lassan adja vissza, amit kapott.' : '12–24 órán át tartja a meleget egyetlen befűtés után.';
  }

  if (btn) btn.addEventListener('click', function () {
    if (build < 0.97) return;
    cancelAnimationFrame(raf);
    lit = true;
    if (flame) { try { flame.currentTime = 0; flame.play(); } catch (e) {} }
    if (reduce.matches) { hours = 24; renderHeat(); return; }
    hours = 0; renderHeat();
    var t0 = performance.now(), dur = 12000;
    var step = function (now) {
      var k = Math.min(1, (now - t0) / dur);
      hours = 24 * k; renderHeat();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  });

  /* ---------- görgetés ---------- */
  function measure() {
    var H = window.innerHeight;
    if (mode === 'story') {
      if (act1) {
        var r = act1.getBoundingClientRect();
        var p = cl(-r.top / (r.height - H));
        var i = Math.min(5, Math.floor(p * 6));
        if (i !== current || true) showStop(i, p);
      }
      if (act2) {
        var r2 = act2.getBoundingClientRect();
        setBuild(cl(-r2.top / ((r2.height - H) * 0.85)));
      }
    } else if (mode === 'reveal' && stove) {
      var rs = stove.getBoundingClientRect();
      setBuild(cl((H - rs.top) / (rs.height + H * 0.2)));
    }
  }
  window.addEventListener('scroll', measure, { passive: true });
  window.addEventListener('resize', pickMode);
  if (reduce.addEventListener) reduce.addEventListener('change', pickMode);

  showStop(1);
  setBuild(1);
  renderHeat();
  pickMode();
})();
