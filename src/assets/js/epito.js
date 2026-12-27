// Kályhaépítő: egész csempékből rakott, mindig kész kályha. Minden méret centiméter.
(function () {
  var K = document.querySelector('.ke'); if (!K) return;
  var $ = function (s, r) { return (r || K).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || K).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var INK = '#161412', KX = .42, KY = .2;
  var stage = $('.ke-stage'), S = $('.ke-svg'), defs = document.getElementById('ke-defs');

  /* ---------- szín ---------- */
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mix(a, b, t) { a = rgb(a); b = rgb(b); return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(''); }
  function lum(h) { var c = rgb(h); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; }
  var COL = [['Zöld', '#3F7A5E'], ['Méz', '#D99A32'], ['Barna', '#7F4728'], ['Fehér', '#F3EBDC'], ['Kék', '#34638F'], ['Fekete', '#34302D'], ['Agyag', '#CB6B43'], ['Türkiz', '#5AA39B'], ['Bordó', '#8E1F2B'], ['Homok', '#D8C4A0'], ['Szürke', '#8D9490'], ['Olíva', '#7F8447']];
  var pal = COL.map(function (c) {
    var g = c[1], l = lum(g);
    return { g: g, v: [g, mix(g, '#ffffff', .08), mix(g, INK, .08)], gl: mix(g, '#ffffff', l > .8 ? .55 : .26), gd: mix(g, INK, l > .8 ? .16 : .32), gi: l < .24 ? mix(g, '#ffffff', .42) : mix(g, INK, .78), p: l > .6 ? ['#34638F', '#D9982F', '#4F7F6C'] : ['#F3E3BF', '#E9A948', '#F3E3BF'] };
  });
  function vars(c) { var p = pal[c]; return '--g:' + p.g + ';--gl:' + p.gl + ';--gd:' + p.gd + ';--gi:' + p.gi + ';--p1:' + p.p[0] + ';--p2:' + p.p[1] + ';--p3:' + p.p[2]; }

  /* ---------- csempeminták, 100×100 egységben ---------- */
  var ln = 'fill="none" stroke="var(--gi)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"', li = 'stroke="var(--gi)" stroke-width="2.4" stroke-linejoin="round"';
  function rep(n, f) { var o = ''; for (var i = 0; i < n; i++) o += f(i); return o; }
  var MOT = [
    ['Sima', ''],
    ['Keretes', '<path fill="var(--gd)" d="M14 14H86V86H14Z"/><path fill="var(--gl)" d="M14 86L25 75H75L86 86Z"/><path fill="var(--gl)" d="M86 14L75 25V75L86 86Z" opacity=".6"/><path fill="var(--g)" ' + li + ' d="M25 25H75V75H25Z"/><path ' + ln + ' d="M14 14H86V86H14ZM14 14L25 25M86 14L75 25M86 86L75 75M14 86L25 75"/>'],
    ['Tálas', '<circle cx="50" cy="50" r="40" fill="var(--gd)" ' + li + '/><circle cx="53" cy="54" r="31" fill="var(--g)"/><circle cx="56" cy="59" r="20" fill="var(--gl)"/><path ' + ln + ' d="M24 44Q28 26 46 21"/><circle cx="50" cy="50" r="31" ' + ln + ' opacity=".55"/>'],
    ['Gyémánt', '<path fill="var(--gl)" d="M12 12H88L50 50Z"/><path fill="var(--gd)" d="M12 88H88L50 50Z"/><path fill="var(--gd)" opacity=".5" d="M88 12V88L50 50Z"/><path ' + ln + ' d="M12 12H88V88H12ZM12 12L88 88M88 12L12 88"/>'],
    ['Gótikus', '<circle cx="50" cy="50" r="40" fill="var(--gd)" ' + li + '/>' + rep(4, function (i) { return '<g transform="rotate(' + i * 90 + ' 50 50)"><circle cx="50" cy="31" r="15" fill="var(--gl)" ' + li + '/><circle cx="50" cy="31" r="7.5" fill="var(--gd)"/><path fill="var(--gl)" d="M9 9H20Q18 18 9 20Z"/></g>'; }) + '<path fill="var(--g)" ' + li + ' d="M50 38L62 50L50 62L38 50Z"/>'],
    ['Rozettás', rep(8, function (i) { return '<path transform="rotate(' + i * 45 + ' 50 50)" fill="' + (i % 2 ? 'var(--gd)' : 'var(--gl)') + '" ' + li + ' d="M50 50Q36 28 50 12Q64 28 50 50Z"/>'; }) + '<circle cx="50" cy="50" r="9" fill="var(--g)" ' + li + '/>' + rep(4, function (i) { return '<path transform="rotate(' + i * 90 + ' 50 50)" ' + ln + ' d="M8 24Q22 22 24 8"/>'; })],
    ['Virágos', '<path fill="none" stroke="var(--p3)" stroke-width="4" stroke-linecap="round" d="M50 90V52M50 78Q30 76 24 56M50 78Q70 76 76 56"/><path fill="var(--p3)" d="M50 88Q34 90 28 78Q42 76 50 88ZM50 88Q66 90 72 78Q58 76 50 88Z"/><path fill="var(--p1)" ' + li + ' d="M50 54Q28 50 32 20Q42 24 50 14Q58 24 68 20Q72 50 50 54Z"/><path fill="var(--p2)" d="M50 48Q42 38 50 24Q58 38 50 48Z"/><circle cx="22" cy="48" r="9" fill="var(--p2)" ' + li + '/><circle cx="78" cy="48" r="9" fill="var(--p2)" ' + li + '/><circle cx="22" cy="48" r="3" fill="var(--p1)"/><circle cx="78" cy="48" r="3" fill="var(--p1)"/>'],
    ['Indás', '<path fill="none" stroke="var(--gl)" stroke-width="6" stroke-linecap="round" d="M14 98C10 60 34 58 50 62C76 68 84 40 66 30C52 23 42 36 52 44"/><path fill="var(--gl)" ' + li + ' d="M30 62Q18 40 34 16Q50 38 30 62Z"/><path fill="var(--gd)" ' + li + ' d="M58 65Q82 62 92 84Q66 92 58 65Z"/><path ' + ln + ' d="M31 56Q32 40 34 26M63 69Q76 74 86 82"/><circle cx="55" cy="38" r="5" fill="var(--gd)"/>']
  ];
  defs.innerHTML = '<defs>' + MOT.map(function (m, i) {
    return '<symbol id="ke-m' + i + '" viewBox="0 0 100 100" overflow="visible"><rect x="1" y="1" width="98" height="98" rx="4" fill="var(--gv,var(--g))"/>' + m[1] + '<path d="M8 20V12Q8 7 13 7H40" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".45"/><rect x="1" y="1" width="98" height="98" rx="4" fill="none" stroke="#161412" stroke-width="3"/></symbol>';
  }).join('') + '<radialGradient id="ke-glow"><stop offset="0" stop-color="#F2A65A" stop-opacity=".75"/><stop offset="1" stop-color="#F2A65A" stop-opacity="0"/></radialGradient></defs>';

  /* ---------- állapot ---------- */
  var SZ = [16, 22, 30];
  // s csempeméret, w/d/h csempében; up felső test, bl/br padka, ni fülke; m minta, c szín; pat 1 sakktábla, 2 szegélysorok
  var KEYS = ['s', 'w', 'd', 'h', 'up', 'bl', 'br', 'ni', 'm', 'c', 'base', 'door', 'top', 'pat', 'm2', 'c2'];
  function mk(a) { var o = { o: {} }; KEYS.forEach(function (k, i) { o[k] = a[i]; }); return o; }
  var STY = [
    ['Gótikus', mk([1, 5, 3, 8, 1, 0, 0, 0, 4, 0, 0, 0, 2, 2, 5, 0])],
    ['Habán', mk([1, 4, 3, 7, 1, 0, 0, 0, 6, 3, 1, 1, 3, 0, 0, 0])],
    ['Népi', mk([1, 4, 3, 6, 0, 1, 0, 0, 2, 1, 0, 0, 0, 0, 0, 0])],
    ['Polgári', mk([1, 4, 3, 8, 0, 0, 0, 1, 1, 3, 1, 1, 1, 0, 0, 0])],
    ['Szecessziós', mk([1, 4, 3, 8, 1, 0, 0, 0, 7, 7, 0, 0, 3, 2, 5, 1])],
    ['Modern', mk([2, 4, 2, 5, 0, 0, 1, 0, 0, 5, 2, 2, 0, 0, 0, 0])]
  ];
  var BASE = [['Lábazat', 14], ['Lábakon', 20], ['Fatárolós', 34]], DOOR = [['Íves ajtó'], ['Szögletes ajtó'], ['Üvegajtó']], TOP = [['Lapos tető', 6], ['Lépcsős párkány', 14], ['Pártázat', 24], ['Oromzat', 34]];
  var X = [['up', 'Felső test'], ['bl', 'Padka balra'], ['br', 'Padka jobbra'], ['ni', 'Fülke']];
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lim(q) { var s = SZ[q.s]; return { w: [Math.ceil(64 / s), Math.floor(180 / s)], d: [Math.ceil(42 / s), Math.floor(100 / s)], h: [Math.max(3, Math.ceil(84 / s)), Math.floor((240 - BASE[q.base][1] - TOP[q.top][1] - (q.up ? 5 : 0)) / s)] }; }
  function norm(q) { var l = lim(q); ['w', 'd', 'h'].forEach(function (k) { q[k] = clamp(q[k], l[k][0], l[k][1]); }); return q; }
  function copy(q) { return JSON.parse(JSON.stringify(q)); }
  // a kályha testének részei
  function geo(q) {
    var s = SZ[q.s], dr = clamp(Math.round(40 / s), 1, 3), g = { s: s, dr: dr };
    g.up = q.up ? Math.min(Math.max(1, Math.round(q.h * .42)), q.h - dr) : 0; if (g.up < 1) g.up = 0;
    g.lo = q.h - g.up; g.W = q.w * s; g.D = q.d * s; g.b = BASE[q.base][1];
    var best = 1; for (var i = 1; i < q.w; i++) if (Math.abs(i * s - 44) + (i % 2 === q.w % 2 ? 0 : 6) < Math.abs(best * s - 44) + (best % 2 === q.w % 2 ? 0 : 6)) best = i;
    g.dc = best; g.r0 = g.lo > dr ? 1 : 0;
    g.uw = q.w > 3 ? q.w - 1 : q.w; g.ud = q.d > 2 ? q.d - 1 : q.d; g.ux = (g.W - g.uw * s) / 2; g.uz = (g.D - g.ud * s) / 2;
    g.y1 = g.b + g.lo * s; g.y2 = g.up ? g.y1 + 5 + g.up * s : g.y1; g.H = g.y2 + TOP[q.top][1];
    g.bc = Math.max(1, Math.round(46 / s)); g.br = Math.min(g.lo - 1, Math.max(1, Math.round((46 - g.b) / s))); g.bw = g.bc * s;
    g.xl = q.bl ? -g.bw : 0; g.xr = g.W + (q.br ? g.bw : 0); g.cx = Math.max(g.W + g.D * KX + 16, g.xr + 8);
    g.nr = g.up ? Math.max(1, Math.min(g.up, Math.round(30 / s))) : Math.max(1, Math.round(30 / s));
    g.nok = g.up ? true : g.lo - g.r0 - dr >= g.nr + 1;
    return g;
  }
  function count(q, g) {
    var n = (q.w + 2 * q.d) * g.lo + (g.uw + 2 * g.ud) * g.up - g.dc * g.dr;
    n += (q.bl + q.br) * (g.bc * g.br); // a padka oldala a kályhatest takart oldalát váltja ki
    if (q.ni && g.nok) n -= g.dc * g.nr;
    return Math.round(n);
  }

  /* ---------- rajz ---------- */
  function f(n) { return Math.round(n * 100) / 100; }
  function pt(x, y, z) { return f(x + z * KX) + ' ' + f(-y - z * KY); }
  function poly(a, fill, extra) { return '<path d="M' + a.map(function (p) { return pt(p[0], p[1], p[2]); }).join('L') + 'Z" fill="' + fill + '" ' + (extra === undefined ? 'stroke="' + INK + '" stroke-width="1" stroke-linejoin="round"' : extra) + '/>'; }
  function slab(x, y, z, w, h, d, c) {
    return poly([[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], mix(c, '#ffffff', .22)) + poly([[x + w, y, z], [x + w, y + h, z], [x + w, y + h, z + d], [x + w, y, z + d]], mix(c, INK, .3)) + poly([[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]], c);
  }
  function tileAt(q, k, r, c, nr) {
    var m = q.m, col = q.c, o = q.o[k + r + '.' + c];
    if (q.pat && (q.pat === 1 ? (r + c) % 2 : r === nr - 1)) { m = q.m2; col = q.c2; }
    if (o) { if (o[0] !== null) m = o[0]; if (o[1] !== null) col = o[1]; }
    return [m, col];
  }
  function tiles(q, k, nr, nc, s, x, y, z, side, y00) {
    var o = '', t = s / 100;
    for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) {
      var a = tileAt(q, k, r, c, nr), v = pal[a[1]].v[(r * 7 + c * 5 + (side ? 2 : 0)) % 3], top = y + (r + 1) * s, X0, Y0, mt;
      if (side) { X0 = x + (z + c * s) * KX; Y0 = -top - (z + c * s) * KY; mt = [t * KX, -t * KY, 0, t]; } else { X0 = x + c * s + z * KX; Y0 = -top - z * KY; mt = [t, 0, 0, t]; }
      if (a[0] === 7 && (r + c) % 2) { X0 += 100 * mt[0]; Y0 += 100 * mt[1]; mt[0] *= -1; mt[1] *= -1; }
      o += '<use href="#ke-m' + a[0] + '" width="100" height="100" data-p="tile" data-k="' + k + r + '.' + c + '" transform="matrix(' + mt.map(function (n) { return Math.round(n * 1e4) / 1e4; }).join(' ') + ' ' + f(X0) + ' ' + f(Y0) + ')" style="' + (a[1] !== q.c ? vars(a[1]) + ';' : '') + '--gv:' + v + ';--dl:' + (r + (y00 || 0)) + '"/>';
    }
    return o;
  }
  function box(q, kf, ks, x, y, z, nc, nr, nd, s, y00) {
    var W = nc * s, H = nr * s, D = nd * s, mo = mix(pal[q.c].gd, INK, .35);
    return poly([[x, y + H, z], [x + W, y + H, z], [x + W, y + H, z + D], [x, y + H, z + D]], pal[q.c].gl) +
      (ks ? poly([[x + W, y, z], [x + W, y + H, z], [x + W, y + H, z + D], [x + W, y, z + D]], mo) + tiles(q, ks, nr, nd, s, x + W, y, z, true, y00) + poly([[x + W, y, z], [x + W, y + H, z], [x + W, y + H, z + D], [x + W, y, z + D]], INK, 'opacity=".24" pointer-events="none"') : '') +
      poly([[x, y, z], [x + W, y, z], [x + W, y + H, z], [x, y + H, z]], mo) + tiles(q, kf, nr, nc, s, x, y, z, false, y00);
  }
  var st = 'stroke="' + INK + '" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"';
  function flame(x, y, w, h) { return '<g class="ke-fl" transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(w / 40) + ' ' + f(h / 44) + ')"><path fill="#E5642A" d="M0 0C-22-2-20-20-12-28C-11-20-7-19-6-23C-8-34 2-42 6-46C5-36 12-32 15-24C20-10 16-1 0 0Z"/><path fill="#F7C25C" d="M0 0C-11-1-10-12-4-17C-2-12 2-14 3-22C10-14 11-1 0 0Z"/></g>'; }
  function logs(x, y, w) { var r = w / 7; return [[-1.1, 0], [1.1, 0], [0, -1.7]].map(function (p) { return '<circle cx="' + f(x + p[0] * r) + '" cy="' + f(y - r + p[1] * r) + '" r="' + f(r) + '" fill="#C98A4E" ' + st + '/><circle cx="' + f(x + p[0] * r) + '" cy="' + f(y - r + p[1] * r) + '" r="' + f(r * .45) + '" fill="none" stroke="' + INK + '" stroke-width=".7"/>'; }).join(''); }
  function door(q, g, lit) {
    var w = g.dc * g.s, h = g.dr * g.s, x = (g.W - w) / 2, y = -(g.b + g.r0 * g.s), t = y - h, o = '<g data-p="door">', ir = '#34302D', hi = '#57514C', e = 3.2, slit = lit ? '#F2A65A' : INK;
    o += '<rect x="' + f(x + .6) + '" y="' + f(t + .6) + '" width="' + f(w - 1.2) + '" height="' + f(h - 1.2) + '" rx="1.4" fill="' + ir + '" ' + st + '/>';
    var ix = x + e, iw = w - 2 * e, ah = h * .24, fy = t + e, fh = h - ah - 3 * e;
    if (q.door === 2) {
      fh = h - 2 * e;
      o += '<rect x="' + f(ix) + '" y="' + f(fy) + '" width="' + f(iw) + '" height="' + f(fh) + '" rx="1" fill="' + (lit ? '#6B2A12' : '#5D6B69') + '" ' + st + '/>' + (lit ? '<ellipse cx="' + f(x + w / 2) + '" cy="' + f(fy + fh) + '" rx="' + f(iw / 2) + '" ry="' + f(fh * .8) + '" fill="url(#ke-glow)"/>' : '') + logs(x + w / 2, fy + fh - .5, iw * .72) + (lit ? flame(x + w / 2, fy + fh - iw * .16, iw * .6, fh * .62) : '') + '<path d="M' + f(ix + 3) + ' ' + f(fy + fh * .4) + 'L' + f(ix + iw * .35) + ' ' + f(fy + 3) + '" stroke="#fff" stroke-width="1.2" opacity=".45"/>';
    } else {
      var rr = q.door === 0 ? Math.min(iw / 2, fh * .55) : 0;
      o += '<path d="M' + f(ix) + ' ' + f(fy + fh) + 'V' + f(fy + rr) + (rr ? 'A' + f(iw / 2) + ' ' + f(rr) + ' 0 0 1 ' + f(ix + iw) + ' ' + f(fy + rr) : 'H' + f(ix + iw)) + 'V' + f(fy + fh) + 'Z" fill="' + hi + '" ' + st + '/>';
      var cx = x + w / 2, cy = fy + fh * .54, a = Math.min(iw, fh) * .2;
      o += q.door === 0 ? '<path d="M' + f(cx) + ' ' + f(cy + a) + 'C' + f(cx - a * 1.5) + ' ' + f(cy + a * .8) + ' ' + f(cx - a) + ' ' + f(cy - a * .4) + ' ' + f(cx + a * .1) + ' ' + f(cy - a * 1.5) + 'C' + f(cx) + ' ' + f(cy - a * .5) + ' ' + f(cx + a * 1.7) + ' ' + f(cy) + ' ' + f(cx) + ' ' + f(cy + a) + 'Z" fill="' + slit + '"/>' : '<path d="M' + f(cx) + ' ' + f(cy - a * 1.5) + 'L' + f(cx + a * 1.7) + ' ' + f(cy) + 'L' + f(cx) + ' ' + f(cy + a * 1.5) + 'L' + f(cx - a * 1.7) + ' ' + f(cy) + 'Z" fill="none" stroke="' + slit + '" stroke-width="1.4"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(a * .45) + '" fill="' + slit + '"/>';
      var ay = t + h - e - ah;
      o += '<rect x="' + f(ix) + '" y="' + f(ay) + '" width="' + f(iw) + '" height="' + f(ah) + '" fill="' + hi + '" ' + st + '/>' + [.35, .65].map(function (k) { return '<path d="M' + f(ix + iw * .22) + ' ' + f(ay + ah * k) + 'H' + f(ix + iw * .78) + '" stroke="' + slit + '" stroke-width="1.3" stroke-linecap="round"/>'; }).join('');
    }
    return o + '<circle cx="' + f(x + w - e - 2.6) + '" cy="' + f(fy + fh * .55) + '" r="1.7" fill="#E5A53A" ' + st + '/></g>';
  }
  function base(q, g) {
    var c = '#8C7B6B', x = g.xl, w = g.xr - g.xl, o = '<g data-p="base">';
    if (q.base === 1) {
      var leg = function (lx, z) { var X0 = lx + z * KX, Y0 = -z * KY; return '<path transform="translate(' + f(X0) + ' ' + f(Y0) + ')" d="M-5 -15H5Q7 -9 3 -6Q5 -2 4 0H-4Q-5 -2 -3 -6Q-7 -9 -5 -15Z" fill="#6E5D50" ' + st + '/>'; };
      o += poly([[x, .4, 0], [x + w, .4, 0], [x + w, .4, g.D], [x, .4, g.D]], INK, 'opacity=".16"') + leg(x + w - 7, g.D - 6) + leg(x + 7, 4) + leg(x + w - 7, 4) + (w > 120 ? leg(x + w / 2, 4) : '') + slab(x - 2, 15, -2, w + 4, 5, g.D + 4, c);
    } else {
      o += slab(x - 2, 0, -2, w + 4, g.b, g.D + 4, c);
      if (q.base === 2) { var a = Math.min(g.W * .62, 80), X1 = g.W / 2 - a / 2 - 2 * KX, by = 2 * KY - 3; o += '<path d="M' + f(X1) + ' ' + f(by) + 'V-17Q' + f(X1 + a / 2) + ' -37 ' + f(X1 + a) + ' -17V' + f(by) + 'Z" fill="#2B211B" ' + st + '/>' + logs(X1 + a * .3, by, 34) + logs(X1 + a * .7, by, 34); }
    }
    return o + '</g>';
  }
  function crown(q, g) {
    var x = g.up ? g.ux : 0, z = g.up ? g.uz : 0, w = g.up ? g.uw * g.s : g.W, d = g.up ? g.ud * g.s : g.D, y = g.y2, c = pal[q.c].g, dk = pal[q.c].gd, o = '<g data-p="top">';
    if (q.top === 0) o += slab(x - 3, y, z - 3, w + 6, 6, d + 6, c);
    if (q.top === 1) o += slab(x - 1.5, y, z - 1.5, w + 3, 4, d + 3, dk) + slab(x - 5, y + 4, z - 5, w + 10, 6, d + 10, c) + slab(x - 1, y + 10, z - 1, w + 2, 4, d + 2, dk);
    if (q.top === 2) {
      o += slab(x - 3, y, z - 3, w + 6, 7, d + 6, c); var n = Math.max(3, Math.round(w / 13)), mw = w / n, nd = Math.max(2, Math.round(d / 13)), md = d / nd, i;
      var me = function (W) { return 'M.6 0V-9Q' + f(W * .14) + ' -12 ' + f(W / 2) + ' -17Q' + f(W * .86) + ' -12 ' + f(W - .6) + ' -9V0Z'; };
      for (i = nd - 1; i >= 0; i--) o += '<path transform="matrix(' + KX + ' ' + -KY + ' 0 1 ' + pt(x + w, y + 7, z + i * md) + ')" d="' + me(md) + '" fill="' + mix(dk, INK, .2) + '" ' + st + '/>';
      for (i = 0; i < n; i++) o += '<g transform="translate(' + pt(x + i * mw, y + 7, z) + ')"><path d="' + me(mw) + '" fill="' + c + '" ' + st + '/><circle cx="' + f(mw / 2) + '" cy="-8.4" r="' + f(Math.min(2.4, mw * .2)) + '" fill="' + dk + '" stroke="' + INK + '" stroke-width=".7"/></g>';
    }
    if (q.top === 3) {
      o += slab(x - 3, y, z - 3, w + 6, 6, d + 6, c);
      var W = w * .9, pd = 'M0 0V-6C' + f(W * .06) + ' -13 ' + f(W * .16) + ' -4 ' + f(W * .24) + ' -11C' + f(W * .3) + ' -24 ' + f(W * .4) + ' -28 ' + f(W / 2) + ' -28C' + f(W * .6) + ' -28 ' + f(W * .7) + ' -24 ' + f(W * .76) + ' -11C' + f(W * .84) + ' -4 ' + f(W * .94) + ' -13 ' + f(W) + ' -6V0Z';
      o += '<path transform="translate(' + pt(x + w * .05, y + 6, z + 8) + ')" d="' + pd + '" fill="' + mix(dk, INK, .2) + '" ' + st + '/><g transform="translate(' + pt(x + w * .05, y + 6, z) + ')"><path d="' + pd + '" fill="' + c + '" ' + st + '/><g transform="translate(' + f(W / 2) + ' -14)"><circle r="8" fill="' + dk + '" ' + st + '/>' + rep(6, function (i) { return '<path transform="rotate(' + i * 60 + ')" d="M0 0Q-3 -4 0 -7Q3 -4 0 0Z" fill="' + pal[q.c].gl + '" stroke="' + INK + '" stroke-width=".6"/>'; }) + '</g></g>';
    }
    return o + '</g>';
  }
  function niche(q, g) {
    var s = g.s, w = g.dc * s, h = g.nr * s, z = g.up ? g.uz : 0, y = g.up ? g.y1 + 5 + Math.floor((g.up - g.nr) / 2) * s : g.b + (g.r0 + g.dr + 1) * s, x = g.W / 2 - w / 2;
    if (!g.up && g.lo - g.r0 - g.dr - g.nr < 1) y -= s;
    var r = Math.min(h * .5, w / 2), i = 2.5;
    return '<g data-p="ni" transform="translate(' + pt(x, y, z) + ')"><rect x=".6" y="' + f(-h + .6) + '" width="' + f(w - 1.2) + '" height="' + f(h - 1.2) + '" fill="' + pal[q.c].gl + '" ' + st + '/><path d="M' + i + ' -' + i + 'V' + f(-h + r + i) + 'A' + f(w / 2 - i) + ' ' + f(r) + ' 0 0 1 ' + f(w - i) + ' ' + f(-h + r + i) + 'V-' + i + 'Z" fill="#2B211B" ' + st + '/><g transform="translate(' + f(w / 2) + ' -' + i + ')"><path d="M-7 0Q-9 -9 -5 -11H5Q9 -9 7 0Z" fill="#B0102A" ' + st + '/><path d="M-6 -11H6M0 -11V-13.5M8 -8Q13 -8 12 -3" fill="none" ' + st + ' /></g></g>';
  }
  var CAT = '<g pointer-events="none" transform="translate(TX) scale(.52)"><path d="M10 0C2 -30 24 -52 48 -44C66 -52 82 -38 76 -18C74 -6 66 0 58 0Z" fill="#2F5D50"/><path d="M4 -2C-4 -36 22 -58 44 -48L45 -62L55 -53L67 -60L69 -44C76 -32 70 -18 56 -18C46 -18 40 -26 42 -34M4 -2C14 4 48 3 58 -4C64 -10 56 -16 46 -12C36 -9 24 -8 18 -14M50 -38C52 -36 55 -36 57 -38M61 -38C63 -36 65 -37 66 -39" fill="none" stroke="CK" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>';
  function draw(q, g, lit, mini) {
    var o = '', s = g.s, ck = lit ? '#F3E8D6' : INK;
    if (!mini) {
      o += '<rect x="-900" y="' + f(-g.D * KY - 3) + '" width="1900" height="600" class="ke-floor"/><path d="M-900 ' + f(-g.D * KY - 3) + 'H1000" class="ke-line"/>';
      if (lit) o += '<ellipse cx="' + f(g.W / 2) + '" cy="-' + f(g.b + g.s * 1.5) + '" rx="' + f(g.W * .95) + '" ry="' + f(g.H * .62) + '" fill="url(#ke-glow)" opacity=".6"/>';
    }
    // kémény a falnál
    var cx = g.cx, bot = -g.D * KY; o += '<path d="M' + f(cx) + ' ' + f(bot) + 'V' + (mini ? f(-g.H - 6) : -700) + 'H' + f(cx + 26) + 'V' + f(bot) + 'Z" fill="' + (lit ? '#8E4A2E' : '#D9734A') + '" ' + st + '/>';
    for (var y = 24; y < (mini ? g.H : 640); y += 26) o += '<path d="M' + f(cx + (y % 52 < 26 ? 3 : 11)) + ' ' + f(bot - y) + 'h12" stroke="' + INK + '" stroke-width=".9" opacity=".6"/>';
    if (q.bl) o += '';
    o += base(q, g);
    if (q.bl) o += '<g>' + box(q, 'e', '', -g.bw, g.b, 0, g.bc, g.br, q.d, s, 0) + slabTop(-g.bw, g) + '</g>';
    o += box(q, 'a', 'b', 0, g.b, 0, q.w, g.lo, q.d, s, 0);
    if (g.up) o += slab(-2.5, g.y1, -2.5, g.W + 5, 5, g.D + 5, pal[q.c].gd) + box(q, 'c', 'd', g.ux, g.y1 + 5, g.uz, g.uw, g.up, g.ud, s, g.lo);
    // füstcső a kéménybe
    var sx = g.up ? g.ux + g.uw * s : g.W, py = g.y2 - s * .55, z = g.D / 2, a = pt(sx, py, z).split(' ');
    o += '<path d="M' + a[0] + ' ' + f(+a[1] - 6) + 'H' + f(cx + 2) + 'v12H' + a[0] + 'Z" fill="#57514C" ' + st + '/><ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="4" ry="9" fill="#34302D" ' + st + '/><path d="M' + f(cx) + ' ' + f(+a[1] - 9) + 'v18" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    o += crown(q, g) + door(q, g, lit); if (q.ni && g.nok) o += niche(q, g);
    if (q.br) o += '<g>' + box(q, 'f', 'g', g.W, g.b, 0, g.bc, g.br, q.d, s, 0) + slabTop(g.W, g) + '</g>';
    var by = g.b + g.br * s + 4;
    if (!mini) o += CAT.replace('CK', ck).replace('TX', q.br ? pt(g.W + g.bw / 2 - 19, by, g.D * .3) : q.bl ? pt(-g.bw / 2 - 21, by, g.D * .3) : f(g.W + 9) + ' 3');
    return o;
  }
  function slabTop(x, g) { return '<g data-p="bench">' + slab(x - (x < 0 ? 2 : 0), g.b + g.br * g.s, -2, g.bw + 2, 4, g.D + 2, '#C9955A') + '</g>'; }

  /* ---------- színpad: nézet, méretvonalak ---------- */
  var q, g, lit = false, vb = null, raf = 0, hist = [], tab = 'stilus', paint = false, brush = [5, 1], drag = null;
  function fit() {
    var r = stage.getBoundingClientRect(), pw = r.width, ph = r.height, big = pw > 700, L = big ? 110 : 58, R = big ? 50 : 10, T = big ? 96 : 60, B = big ? 84 : 52;
    var w = g.cx + 26 - g.xl, h = Math.max(150, g.H + (g.up ? g.uz + g.ud * g.s : g.D) * KY + 2), u = Math.max(w / (pw - L - R), h / (ph - T - B));
    var x0 = (g.xl + g.cx + 26) / 2 - (pw + L - R) / 2 * u;
    return { v: [x0, -(ph - B) * u, pw * u, ph * u], u: u };
  }
  // a fogantyúk és a rétegek megmaradnak, hogy húzás közben ne tűnjön el az ujj alatti elem
  S.innerHTML = '<g class="ke-body"></g><g class="ke-dm"></g>' + [['w', 0, 'Húzd: szélesség'], ['h', 90, 'Húzd: magasság']].map(function (a) { return '<g class="ke-kn" data-d="' + a[0] + '"><title>' + a[2] + '</title><circle r="24" fill="transparent"/><circle r="13" class="ke-kc"/><path transform="rotate(' + a[1] + ')" d="M-3 -4L-7 0L-3 4M3 -4L7 0L3 4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>'; }).join('');
  function knob(d, x, y, u) { $('.ke-kn[data-d="' + d + '"]').setAttribute('transform', 'translate(' + f(x) + ' ' + f(y) + ') scale(' + Math.round(u * 1e4) / 1e4 + ')'); }
  function dims(u) {
    var x = g.xl - 26 * u, y = 26 * u, fs = 13 * u, W = g.W; knob('w', W, y, u); knob('h', x, -g.H, u);
    return '<g class="ke-dim" stroke-width="' + f(1.2 * u) + '"><path d="M0 ' + f(y) + 'H' + f(W) + 'M0 ' + f(y - 5 * u) + 'v' + f(10 * u) + 'M' + f(x) + ' 0V' + f(-g.H) + 'M' + f(x - 5 * u) + ' 0h' + f(10 * u) + '"/><text x="' + f(W / 2) + '" y="' + f(y + 17 * u) + '" font-size="' + f(fs) + '" text-anchor="middle">' + W + ' cm</text><text transform="translate(' + f(x - 8 * u) + ' ' + f(-g.H / 2) + ') rotate(-90)" font-size="' + f(fs) + '" text-anchor="middle">' + Math.round(g.H) + ' cm</text></g>';
  }
  function render(anim) {
    g = geo(q); var t = fit();
    S.setAttribute('style', vars(q.c)); S.classList.toggle('grow', !!anim && !calm);
    $('.ke-body').innerHTML = draw(q, g, lit); $('.ke-dm').innerHTML = dims(t.u);
    S.setAttribute('aria-label', 'A te kályhád: ' + sum());
    cancelAnimationFrame(raf); var a = vb, b = t.v, t0 = performance.now();
    if (!a || calm) { vb = b; S.setAttribute('viewBox', b.map(f).join(' ')); }
    else raf = requestAnimationFrame(function go(n) { var k = clamp((n - t0) / 320, 0, 1), e = 1 - Math.pow(1 - k, 3); vb = a.map(function (v, i) { return v + (b[i] - v) * e; }); S.setAttribute('viewBox', vb.map(f).join(' ')); if (k < 1) raf = requestAnimationFrame(go); });
    K.classList.toggle('lit', lit); K.classList.toggle('paint', paint && (tab === 'csempe' || tab === 'szin'));
    $('.ke-sum').textContent = g.W + ' × ' + g.D + ' × ' + Math.round(g.H) + ' cm' + (q.bl || q.br ? ' + padka' : '') + ' · kb. ' + count(q, g) + ' csempe';
    $('[data-a="undo"]').disabled = !hist.length;
  }
  function sum() { return MOT[q.m][0].toLowerCase() + ' csempe, ' + COL[q.c][0].toLowerCase() + ', ' + g.W + ' cm széles, ' + g.D + ' cm mély, ' + Math.round(g.H) + ' cm magas'; }

  /* ---------- mentés a címbe és a böngészőbe ---------- */
  function enc() { return KEYS.map(function (k) { return q[k].toString(36); }).join('') + Object.keys(q.o).map(function (k) { var o = q.o[k], p = k.slice(1).split('.'); return k[0] + (+p[0]).toString(36) + (+p[1]).toString(36) + (o[0] === null ? '_' : o[0].toString(36)) + (o[1] === null ? '_' : o[1].toString(36)); }).join(''); }
  var MAX = { s: 2, up: 1, bl: 1, br: 1, ni: 1, m: 7, c: 11, base: 2, door: 2, top: 3, pat: 2, m2: 7, c2: 11 };
  function dec(t) {
    if (!t || !/^[0-9a-z_]{16,}$/.test(t)) return null;
    var o = mk(KEYS.map(function (k, i) { return parseInt(t[i], 36); }));
    for (var k in MAX) if (!(o[k] >= 0 && o[k] <= MAX[k])) return null;
    if (!(o.w >= 0 && o.d >= 0 && o.h >= 0)) return null;
    for (var i = 16; i + 5 <= t.length; i += 5) { if (!/[a-g]/.test(t[i])) return null; var m = t[i + 3] === '_' ? null : parseInt(t[i + 3], 36), c = t[i + 4] === '_' ? null : parseInt(t[i + 4], 36); if ((m === null || m <= 7) && (c === null || c <= 11)) o.o[t[i] + parseInt(t[i + 1], 36) + '.' + parseInt(t[i + 2], 36)] = [m, c]; }
    return norm(o);
  }
  function keep() { var t = enc(); try { localStorage.setItem('parazslo-kalyha', t); } catch (e) { } try { history.replaceState(null, '', '#k=' + t); } catch (e) { } }
  function push() { hist.push(JSON.stringify(q)); if (hist.length > 60) hist.shift(); }
  function change(fn, anim) { push(); fn(); norm(q); render(anim); panel(); keep(); }

  /* ---------- kezelőpanel ---------- */
  var P = $('.ke-panel');
  function mini(p, z) {
    p = norm(copy(p)); var h = geo(p), w = h.cx + 26 - h.xl, v = [h.xl - 8, -h.H - 12, w + 14, h.H + 20], m = h.W * .5;
    if (z === 'top') v = [-8, -h.H - h.D * KY - 3, h.W + h.D * KX + 14, h.W + h.D * KX + 14];
    if (z === 'base') v = [-10, 6 - h.W - h.D * KX - 6, h.W + h.D * KX + 18, h.W + h.D * KX + 18];
    if (z === 'door') { var dw = h.dc * h.s, dh = h.dr * h.s, e = Math.max(dw, dh) + 14; v = [m - e / 2, -(h.b + h.r0 * h.s + dh / 2) - e / 2, e, e]; }
    return '<svg viewBox="' + v.map(f).join(' ') + '" style="' + vars(p.c) + '" aria-hidden="true">' + draw(p, h, false, true).replace(/ data-[pk]="[^"]*"/g, '') + '</svg>';
  }
  function chip(attr, on, img, t, dis) { return '<button type="button" class="ke-ch" ' + attr + ' aria-pressed="' + !!on + '"' + (dis ? ' disabled' : '') + '><span class="ke-im">' + img + '</span><span class="ke-t">' + t + '</span></button>'; }
  function seg(attr, items, val) { return '<div class="ke-seg" role="group">' + items.map(function (t, i) { return '<button type="button" ' + attr + '="' + i + '" aria-pressed="' + (i === val) + '">' + t + '</button>'; }).join('') + '</div>'; }
  var styHTML = '';
  function part(k, v) { var p = copy(q); p.bl = p.br = p.up = p.ni = 0; p.h = 0; p.w = p.s === 0 ? 5 : p.s === 1 ? 4 : 3; p.d = 0; p.o = {}; p[k] = v; return mini(p, k); }
  function panel() {
    var fresh = P.dataset.tab !== tab, h = '', l = lim(q), sx = P.dataset.tab === tab && P.firstChild ? P.querySelector('.ke-rail') && P.querySelector('.ke-rail').scrollLeft : 0, foc = document.activeElement && P.contains(document.activeElement) ? document.activeElement.getAttribute('data-f') : null;
    if (tab === 'stilus') { styHTML = styHTML || STY.map(function (s) { return mini(s[1]); }); h = '<div class="ke-rail">' + STY.map(function (s, i) { return chip('data-sty="' + i + '" data-f="s' + i + '"', false, styHTML[i], s[0]); }).join('') + '</div>'; }
    if (tab === 'meret') {
      h = '<div class="ke-size">' + [['w', 'Szélesség', g.W], ['d', 'Mélység', g.D], ['h', 'Magasság', Math.round(g.H)]].map(function (a) {
        return '<div class="ke-st"><span>' + a[1] + '</span><button type="button" data-n="' + a[0] + '" data-v="-1" data-f="' + a[0] + '-" aria-label="' + a[1] + ' csökkentése"' + (q[a[0]] <= l[a[0]][0] ? ' disabled' : '') + '>−</button><output>' + a[2] + ' cm</output><button type="button" data-n="' + a[0] + '" data-v="1" data-f="' + a[0] + '+" aria-label="' + a[1] + ' növelése"' + (q[a[0]] >= l[a[0]][1] ? ' disabled' : '') + '>+</button></div>';
      }).join('') + '<div class="ke-st"><span>Csempe</span>' + seg('data-s', ['16 cm', '22 cm', '30 cm'], q.s) + '</div></div>';
    }
    if (tab === 'csempe' || tab === 'szin') {
      h = seg('data-paint', ['Egész kályha', 'Csempénként'], paint ? 1 : 0) + '<div class="ke-rail">';
      if (tab === 'csempe') h += MOT.map(function (m, i) { return chip('data-m="' + i + '" data-f="m' + i + '"', paint ? brush[0] === i : q.m === i, '<svg viewBox="-2 -2 104 104" style="' + vars(q.c) + '" aria-hidden="true"><use href="#ke-m' + i + '" width="100" height="100"/></svg>', m[0]); }).join('');
      else h += COL.map(function (c, i) { return chip('data-c="' + i + '" data-f="c' + i + '"', paint ? brush[1] === i : q.c === i, '<svg viewBox="-2 -2 104 104" style="' + vars(i) + '" aria-hidden="true"><use href="#ke-m' + (paint ? 0 : q.m) + '" width="100" height="100"/></svg>', c[0]); }).join('');
      h += '</div>';
    }
    if (tab === 'reszek') {
      var gr = function (t, k, list) { return '<div class="ke-gr" data-g="' + k + '"><p>' + t + '</p><div>' + list.map(function (b, i) { return chip('data-r="' + k + '" data-v="' + i + '" data-f="' + k + i + '"', q[k] === i, part(k, i), b[0]); }).join('') + '</div></div>'; };
      h = '<div class="ke-rail">' + '<div class="ke-gr" data-g="x"><p>Hozzáadás</p><div>' + X.map(function (x) { var off = x[0] === 'ni' && !g.nok && !q.ni; return chip('data-x="' + x[0] + '" data-f="' + x[0] + '"', q[x[0]], q[x[0]] ? '<b class="ke-pm">✓</b>' : '<b class="ke-pm">+</b>', x[1], off); }).join('') + '</div></div>' + gr('Tető', 'top', TOP) + gr('Ajtó', 'door', DOOR) + gr('Alap', 'base', BASE) + '</div>';
    }
    P.innerHTML = h; P.dataset.tab = tab; var ra = $('.ke-rail', P); if (ra) { ra.scrollLeft = sx || 0; var on = fresh && tab !== 'reszek' && $('[aria-pressed="true"]', ra); if (on) ra.scrollLeft = on.offsetLeft - ra.clientWidth / 2 + on.offsetWidth / 2; }
    if (foc) { var e = P.querySelector('[data-f="' + foc + '"]'); if (e) e.focus({ preventScroll: true }); }
    $$('.ke-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab); });
    hint();
  }
  function hint() { $('.ke-hint').textContent = paint && tab === 'csempe' ? 'Válassz mintát, aztán húzd az ujjad a csempéken.' : paint && tab === 'szin' ? 'Válassz színt, aztán húzd az ujjad a csempéken.' : ''; }
  function open(t, grp) {
    tab = t; if (t !== 'csempe' && t !== 'szin') paint = false; panel(); K.classList.toggle('paint', paint);
    if (grp) { var e = $('[data-g="' + grp + '"]', P), r = $('.ke-rail', P); if (e && r) { r.scrollTo({ left: e.offsetLeft - 16, behavior: calm ? 'auto' : 'smooth' }); e.classList.add('ping'); } }
  }
  var toastT = 0; function toast(t) { var e = $('.ke-toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove('on'); }, 2600); }

  P.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.sty) return change(function () { q = copy(STY[+d.sty][1]); }, true);
    if (d.n) return change(function () { q[d.n] += +d.v; });
    if (d.s) { if (+d.s === q.s) return; return change(function () { var a = SZ[q.s], n = SZ[+d.s]; ['w', 'd', 'h'].forEach(function (k) { q[k] = Math.round(q[k] * a / n); }); q.s = +d.s; q.o = {}; }, true); }
    if (d.paint) { paint = d.paint === '1'; panel(); K.classList.toggle('paint', paint); return; }
    if (d.m) { if (paint) { brush[0] = +d.m; return panel(); } return change(function () { q.m = +d.m; q.pat = 0; wipe(0); }); }
    if (d.c) { if (paint) { brush[1] = +d.c; return panel(); } return change(function () { q.c = +d.c; if (q.pat) q.c2 = q.c; wipe(1); }); }
    if (d.r) return change(function () { q[d.r] = +d.v; });
    if (d.x) return change(function () { q[d.x] = q[d.x] ? 0 : 1; if (d.x === 'up' && q.up && q.h < 6) q.h = 6; });
  });
  function wipe(i) { Object.keys(q.o).forEach(function (k) { q.o[k][i] = null; if (q.o[k][0] === null && q.o[k][1] === null) delete q.o[k]; }); }
  $('.ke-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) open(b.dataset.tab); });
  $('.ke-tabs').addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; var a = $$('.ke-tabs button'), i = (a.indexOf(document.activeElement) + d + a.length) % a.length; a[i].focus(); open(a[i].dataset.tab); });

  /* ---------- kéz a rajzon ---------- */
  function dab(el) {
    var k = el && el.getAttribute && el.getAttribute('data-k'); if (!k || k === drag.last) return; drag.last = k;
    var i = tab === 'csempe' ? 0 : 1, o = q.o[k] || [null, null]; if (o[i] === brush[i]) return;
    o[i] = brush[i]; q.o[k] = o; drag.did = true;
    var c = o[1] === null ? q.c : o[1]; el.setAttribute('href', '#ke-m' + (o[0] === null ? el.getAttribute('href').slice(5) : o[0])); if (i) el.setAttribute('style', vars(c) + ';--gv:' + pal[c].g);
  }
  S.addEventListener('pointerdown', function (e) {
    var kn = e.target.closest('.ke-kn');
    if (kn) { e.preventDefault(); S.setPointerCapture(e.pointerId); drag = { t: kn.dataset.d, x: e.clientX, y: e.clientY, v: q[kn.dataset.d], u: vb[2] / stage.clientWidth, b: JSON.stringify(q) }; K.classList.add('drag'); return; }
    drag = { t: 'tap', x: e.clientX, y: e.clientY, el: e.target, b: JSON.stringify(q) };
    if (K.classList.contains('paint') && e.target.closest('[data-k]')) { e.preventDefault(); drag.t = 'dab'; try { S.setPointerCapture(e.pointerId); } catch (x) { } dab(e.target); }
  });
  S.addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (drag.t === 'dab') return dab(document.elementFromPoint(e.clientX, e.clientY));
    if (drag.t === 'tap') return;
    var px = drag.t === 'w' ? e.clientX - drag.x : drag.y - e.clientY, l = lim(q)[drag.t], n = clamp(drag.v + Math.round(px * drag.u / SZ[q.s]), l[0], l[1]);
    if (n !== q[drag.t]) { q[drag.t] = n; drag.did = true; render(); if (tab === 'meret') panel(); }
  });
  function up(e) {
    if (!drag) return; var d = drag; drag = null; K.classList.remove('drag');
    if (d.did) { hist.push(d.b); keep(); render(); return; }
    if (e.type !== 'pointerup' || d.t !== 'tap' || Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 10) return;
    var p = d.el.closest('[data-p]'); if (!p) return; p = p.getAttribute('data-p');
    if (p === 'tile') { if (tab !== 'csempe' && tab !== 'szin') open('csempe'); } else open('reszek', p === 'bench' || p === 'ni' ? 'x' : p);
  }
  S.addEventListener('pointerup', up); S.addEventListener('pointercancel', up);

  /* ---------- gombok ---------- */
  function link() { return location.href.split('#')[0] + '#k=' + enc(); }
  function copyText(t) { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t); return Promise.reject(); }
  K.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
    if (a === 'undo' && hist.length) { q = JSON.parse(hist.pop()); render(); panel(); keep(); }
    if (a === 'dice') change(function () { var R = function (n) { return Math.floor(Math.random() * n); }, n = copy(STY[R(STY.length)][1]); n.c = R(COL.length); n.m = R(MOT.length); n.top = R(4); n.base = R(3); n.door = R(3); n.s = R(3) ? 1 : R(2) * 2; var k = 22 / SZ[n.s]; n.w = Math.round((3 + R(4)) * k); n.d = Math.round((2 + R(2)) * k); n.h = Math.round((5 + R(4)) * k); n.up = n.h > 5 ? R(2) : 0; n.bl = R(3) ? 0 : 1; n.br = n.bl || R(3) ? 0 : 1; n.ni = R(3) ? 0 : 1; n.pat = R(3); n.m2 = R(MOT.length); n.c2 = R(2) ? n.c : R(COL.length); q = n; }, true);
    if (a === 'fire') { lit = !lit; b.setAttribute('aria-pressed', lit); $('span', b).textContent = lit ? 'Oltsd el' : 'Gyújts be'; render(); }
    if (a === 'link') {
      var u = link(); if (navigator.share) navigator.share({ title: 'A kályhám', text: 'Ezt a kályhát raktam össze:', url: u }).catch(function () { });
      else copyText(u).then(function () { toast('A linket kimásoltam. Illeszd be bárhová.'); }, function () { toast('A link a böngésző címsorában van.'); });
    }
    if (a === 'img') save();
  });
  function save() {
    var r = stage.getBoundingClientRect(), k = 1600 / Math.max(r.width, r.height), W = Math.round(r.width * k), H = Math.round(r.height * k), t = fit(), c = S.cloneNode(true);
    $$('.ke-dim,.ke-kn', c).forEach(function (n) { n.remove(); }); c.classList.remove('grow');
    var fc = lit ? '#241B16' : '#EFE8DC', lc = lit ? 'rgba(243,232,214,.3)' : 'rgba(22,20,18,.35)';
    $$('.ke-floor', c).forEach(function (n) { n.setAttribute('fill', fc); }); $$('.ke-line', c).forEach(function (n) { n.setAttribute('stroke', lc); });
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('viewBox', t.v.join(' ')); c.setAttribute('width', W); c.setAttribute('height', H);
    c.insertAdjacentHTML('afterbegin', defs.innerHTML);
    var im = new Image(), src = new XMLSerializer().serializeToString(c);
    im.onload = function () {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d'); x.fillStyle = lit ? '#17120F' : '#FAF8F5'; x.fillRect(0, 0, W, H); x.drawImage(im, 0, 0, W, H);
      x.fillStyle = lit ? '#F3E8D6' : INK; x.textBaseline = 'top'; x.font = '300 ' + Math.round(W * .045) + 'px "Noto Serif Display", Georgia, serif'; x.fillText('Parázsló', W * .04, W * .035);
      x.font = '400 ' + Math.round(W * .02) + 'px "Inter Tight", Arial, sans-serif'; x.fillText('parazslo.hu · ' + $('.ke-sum').textContent, W * .04, W * .1);
      cv.toBlob(function (bl) {
        var file = window.File ? new File([bl], 'kalyham.png', { type: 'image/png' }) : null;
        if (matchMedia('(pointer:coarse)').matches && file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file] }).catch(function () { });
        var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'kalyham.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); toast('A képet letöltöttem.');
      }, 'image/png');
    };
    im.onerror = function () { toast('A képet nem sikerült elkészíteni.'); };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
  }

  /* ---------- indulás ---------- */
  var saved = null; try { saved = localStorage.getItem('parazslo-kalyha'); } catch (e) { }
  q = dec((location.hash.match(/^#k=(.+)$/) || [])[1]) || dec(saved) || copy(STY[0][1]); norm(q);
  render(true); panel();
  addEventListener('hashchange', function () { var n = dec((location.hash.match(/^#k=(.+)$/) || [])[1]); if (n) { q = n; render(true); panel(); } });
  if ('ResizeObserver' in window) new ResizeObserver(function () { vb = null; render(); }).observe(stage); else addEventListener('resize', function () { vb = null; render(); });
})();
