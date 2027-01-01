// Főoldal: kályhasor. Oldalra lapozva a középső kályha neve, falszíne és linkje látszik.
(function () {
  var K = document.querySelector('.ks'); if (!K) return;
  var R = K.querySelector('.ks-row'), L = [].slice.call(R.children), B = [].slice.call(K.querySelectorAll('.ks-b')), h = K.querySelector('.ks-cap h3'), p = K.querySelector('.ks-cap p'), go = K.querySelector('.ks-go');
  var cur = -1, raf = 0, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function mid(i) { return L[i].offsetLeft + L[i].offsetWidth / 2 - R.clientWidth / 2; }
  function set(i) {
    if (i === cur) return; cur = i; var d = L[i].dataset;
    L.forEach(function (l, k) { l.classList.toggle('on', k === i); });
    K.style.setProperty('--w', d.w); h.textContent = d.n; p.textContent = d.t; go.href = L[i].firstChild.href; B[0].disabled = !i; B[1].disabled = i === L.length - 1;
  }
  function to(i, now) { i = Math.max(0, Math.min(L.length - 1, i)); R.scrollTo({ left: mid(i), behavior: now || calm ? 'instant' : 'smooth' }); }
  function read() { raf = 0; var x = R.scrollLeft, b = 0, m = 1e9; L.forEach(function (l, i) { var d = Math.abs(mid(i) - x); if (d < m) { m = d; b = i; } }); set(b); }
  R.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(read); }, { passive: true });
  B.forEach(function (b) { b.addEventListener('click', function () { to(cur + +b.dataset.d); }); });
  L.forEach(function (l, i) { l.firstChild.addEventListener('click', function (e) { if (i !== cur) { e.preventDefault(); to(i); } }); l.firstChild.tabIndex = -1; });
  R.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); to(cur + d); } });
  var w = 0; function fit() { if (R.clientWidth === w) return; w = R.clientWidth; to(cur < 0 ? +K.dataset.i : cur, true); read(); }
  addEventListener('resize', fit); fit();
})();
