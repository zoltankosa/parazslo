// Kályhatervezés: görgetésre darabonként összeálló kályha. A modell a tervezőé (tervezo/*.js).
(function () {
  var box = document.querySelector('.kt-build'); if (!box) return;
  var cv = box.querySelector('canvas'), V = null, ok = window.Stove && window.View3D && window.StoveGuide && window.STOVE_DEF;
  try { V = ok && View3D.create(cv); } catch (e) { V = null; }
  if (!V) { box.classList.add('no3d'); return; }
  var S = Object.assign({}, STOVE_DEF), sh = Stove.shell(S), c = Stove.core(S, sh), M = StoveGuide.model(S, sh, c, 1);
  V.load(M.parts.filter(function (p) { return p.sub.some(function (x) { return x.a.length; }); }));
  var steps = [].slice.call(box.querySelectorAll('.kt-steps li')), capT = box.querySelector('.kt-cap h2'), capP = box.querySelector('.kt-cap p'), cnt = box.querySelector('.kt-cnt'), bar = box.querySelector('.kt-bar i');
  // jelenetek: [darabok, sor, fajta]
  var sc = steps.map(function (li) {
    var k = li.dataset.k, i = +li.dataset.i;
    return { k: k, i: i, t: li.querySelector('b').textContent, p: li.querySelector('span').textContent,
      items: k === 'base' ? [M.plinth] : k === 'row' ? M.rows[i] : k === 'in' ? M.inner[i] : k === 'top' ? [M.cover] : [] };
  });
  var tiles = {}; M.rows.forEach(function (r) { r.forEach(function (p) { if (p.cnt) tiles[M.parts.indexOf(p)] = 1; }); });
  var lastS = -1, lastN = -1, seen = true;
  function set(s, n) {
    var cur = sc[s], on = new Set(), now = performance.now(), xr = cur.k === 'gas', fresh = 0;
    for (var j = 0; j < s; j++) sc[j].items.forEach(function (p) { on.add(p); });
    cur.items.slice(0, n).forEach(function (p) { on.add(p); });
    var laid = 0;
    V.parts.forEach(function (p) {
      var o = on.has(p); if (o && !p.on && Math.abs(s - lastS) < 2 && lastS >= 0) { p.t = now + fresh * 40; fresh++; }
      p.on = o ? 1 : 0; p.ghost = 0; p.mark = 0;
      p.x = xr ? (p.kind === 'core' ? ({ part: .2, fire: .16, ceil: .25, grate: .8, pipe: .7 }[p.g] || .03) : p.kind === 'door' ? .6 : p.kind === 'plinth' ? .12 : .035) : 0;
      if (xr && (p.kind === 'wire' || p.kind === 'fill')) p.on = 0;
      if (o && tiles[M.parts.indexOf(p)]) laid++;
    });
    cnt.textContent = laid ? laid + ' csempedarab a helyén' : '';
    if (s !== lastS) {
      capT.textContent = cur.t; capP.textContent = cur.p;
      var R = Math.hypot(sh.w, sh.d) / 2, all = cur.k === 'top' || xr, top = all ? c.Htot : cur.k === 'base' ? S.plinth + 10 : S.plinth + (cur.i + 1) * (S.tH + S.joint), lo = all ? 0 : Math.max(0, top - 95), hh = (top - lo) / 2, pt = cur.k === 'in' ? .95 : xr ? .28 : .42;
      V.look({ tx: sh.w / 2, ty: sh.d / 2, tz: (top + lo) / 2, pitch: pt, yaw: xr ? -.42 : -.62 + 1.15 * (s / sc.length), dist: Math.max(R * 1.12, hh * Math.cos(pt) + R * Math.sin(pt) * .9 + 4) / .277 + R * .5 });
    }
    lastS = s; lastN = n; gas();
  }
  function gas() { V.gas(seen && sc[lastS] && sc[lastS].k === 'gas' ? M.gas : null); }
  var tick = 0;
  function run() {
    tick = 0; var r = box.getBoundingClientRect(), len = r.height - innerHeight, q = Math.max(0, Math.min(.99999, -r.top / Math.max(1, len))), f = q * sc.length, s = Math.floor(f), it = sc[s].items.length, n = Math.min(it, Math.ceil(Math.max(.0001, (f - s) / .8) * it));
    if (-r.top < -innerHeight * .2 && lastS < 0) n = Math.min(n, 1);
    bar.style.transform = 'scaleX(' + q + ')';
    if (s !== lastS || n !== lastN) set(s, n);
  }
  function ask() { if (!tick) tick = requestAnimationFrame(run); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (lastS >= 0) gas(); }).observe(box);
  box.classList.add('on'); run();
})();
