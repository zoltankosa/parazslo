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
  var COL = [['Zöld', '#3F7A5E'], ['Méz', '#D99A32'], ['Barna', '#7F4728'], ['Fehér', '#F3EBDC'], ['Kék', '#34638F'], ['Fekete', '#34302D'], ['Agyag', '#CB6B43'], ['Türkiz', '#5AA39B'], ['Bordó', '#8E1F2B'], ['Homok', '#D8C4A0'], ['Szürke', '#8D9490'], ['Olíva', '#7F8447'],
    ['Smaragd', '#1F5B4A'], ['Zsálya', '#A3B59A'], ['Menta', '#BFD8CB'], ['Égkék', '#8FB4CF'], ['Kobalt', '#24479A'], ['Éjkék', '#26345A'], ['Levendula', '#9A8FB5'], ['Szilva', '#5F3252'], ['Rózsa', '#D9A49A'], ['Tégla', '#A8472E'], ['Narancs', '#E07B2E'], ['Napsárga', '#EFC548']];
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
    ['Indás', '<path fill="none" stroke="var(--gl)" stroke-width="6" stroke-linecap="round" d="M14 98C10 60 34 58 50 62C76 68 84 40 66 30C52 23 42 36 52 44"/><path fill="var(--gl)" ' + li + ' d="M30 62Q18 40 34 16Q50 38 30 62Z"/><path fill="var(--gd)" ' + li + ' d="M58 65Q82 62 92 84Q66 92 58 65Z"/><path ' + ln + ' d="M31 56Q32 40 34 26M63 69Q76 74 86 82"/><circle cx="55" cy="38" r="5" fill="var(--gd)"/>'],
    ['Pikkelyes', rep(4, function (r) { return rep(r % 2 ? 4 : 3, function (c) { var x = (r % 2 ? 8 : 22) + c * 28, y = 16 + r * 19; return '<path fill="' + ((r + c) % 2 ? 'var(--gl)' : 'var(--gd)') + '" ' + li + ' d="M' + Math.max(6, x - 14) + ' ' + y + 'H' + Math.min(94, x + 14) + 'Q' + Math.min(94, x + 14) + ' ' + (y + 14) + ' ' + x + ' ' + (y + 21) + 'Q' + Math.max(6, x - 14) + ' ' + (y + 14) + ' ' + Math.max(6, x - 14) + ' ' + y + 'Z"/>'; }); })],
    ['Csillagos', '<path fill="var(--gd)" ' + li + ' d="M14 14H86V86H14Z"/>' + rep(8, function (i) { return '<g transform="rotate(' + i * 45 + ' 50 50)"><path fill="var(--gl)" d="M50 50L50 12L59 28Z"/><path fill="var(--g)" d="M50 50L50 12L41 28Z"/></g>'; }) + '<path ' + ln + ' d="M50 12L59 28L77 23L72 41L88 50L72 59L77 77L59 72L50 88L41 72L23 77L28 59L12 50L28 41L23 23L41 28Z"/><circle cx="50" cy="50" r="6" fill="var(--p2)" ' + li + '/>'],
    ['Szíves', '<path fill="var(--p1)" ' + li + ' d="M50 78C20 58 18 30 34 25C44 22 50 32 50 38C50 32 56 22 66 25C82 30 80 58 50 78Z"/><path fill="var(--p2)" d="M50 64C36 54 34 40 41 38C46 37 50 42 50 46C50 42 54 37 59 38C66 40 64 54 50 64Z"/>' + rep(4, function (i) { return '<g transform="rotate(' + i * 90 + ' 50 50)"><path fill="none" stroke="var(--p3)" stroke-width="4" stroke-linecap="round" d="M10 26Q12 12 26 10"/><circle cx="14" cy="14" r="4.5" fill="var(--p2)"/></g>'; })],
    ['Madaras', '<path fill="none" stroke="var(--p3)" stroke-width="4" stroke-linecap="round" d="M14 84Q48 92 86 80M70 83Q78 68 86 62"/><path fill="var(--p3)" d="M86 62Q74 60 72 70Q82 72 86 62ZM30 87Q34 76 44 78Q42 88 30 87Z"/><path fill="var(--p1)" ' + li + ' d="M14 44Q22 40 26 42Q30 24 46 28Q54 32 54 44Q66 46 88 34Q82 66 54 70Q30 70 26 50Z"/><path fill="var(--p2)" ' + li + ' d="M44 50Q58 46 70 52Q60 64 48 60Q42 56 44 50Z"/><circle cx="38" cy="38" r="3" fill="var(--g)"/><path ' + ln + ' d="M46 70L44 82M54 70L55 83"/>'],
    ['Gombos', rep(4, function (i) { var x = i % 2 ? 70 : 30, y = i > 1 ? 70 : 30; return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="var(--gd)" ' + li + '/><circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="11" fill="var(--g)"/><circle cx="' + (x - 5) + '" cy="' + (y - 5) + '" r="5" fill="var(--gl)"/>'; }) + '<circle cx="50" cy="50" r="5" fill="var(--gl)" ' + li + '/>'],
    ['Rácsos', '<path fill="var(--gd)" ' + li + ' d="M10 10H90V90H10Z"/><path fill="none" stroke="var(--gi)" stroke-width="13" d="M10 50L50 10M10 90L90 10M50 90L90 50M50 10L90 50M10 10L90 90M10 50L50 90"/><path fill="none" stroke="var(--gl)" stroke-width="8" d="M10 50L50 10M10 90L90 10M50 90L90 50M50 10L90 50M10 10L90 90M10 50L50 90"/><path ' + ln + ' d="M10 10H90V90H10Z"/>'],
    ['Csúcsíves', '<path fill="var(--gd)" ' + li + ' d="M12 90V46Q14 22 50 8Q86 22 88 46V90Z"/><path fill="var(--g)" ' + li + ' d="M20 90V58Q21 46 33 38Q46 46 47 58V90ZM53 90V58Q54 46 67 38Q79 46 80 58V90Z"/><circle cx="50" cy="28" r="10" fill="var(--gl)" ' + li + '/><circle cx="50" cy="28" r="4" fill="var(--gd)"/><path fill="var(--gl)" d="M27 90V60L33 50L40 60V90ZM60 90V60L67 50L73 60V90Z"/>'],
    ['Köríves', '<path fill="var(--gd)" d="M4 96V4A92 92 0 0 1 96 96Z"/><path fill="var(--gl)" d="M4 96V27A69 69 0 0 1 73 96Z"/><path fill="var(--gd)" d="M4 96V50A46 46 0 0 1 50 96Z"/><path fill="var(--g)" d="M4 96V73A23 23 0 0 1 27 96Z"/><path ' + ln + ' d="M4 4A92 92 0 0 1 96 96M4 27A69 69 0 0 1 73 96M4 50A46 46 0 0 1 50 96M4 73A23 23 0 0 1 27 96"/>'],
    ['Bordás', rep(5, function (i) { var x = 10 + i * 16; return '<path fill="var(--gd)" d="M' + (x + 9) + ' 8h7v84h-7Z"/><path fill="var(--gl)" d="M' + (x + 2) + ' 8h4v84h-4Z"/><path ' + ln + ' d="M' + (x + 16) + ' 8v84"/>'; }) + '<path ' + ln + ' d="M10 8v84"/>'],
    ['Életfás', '<path fill="none" stroke="var(--p3)" stroke-width="5" stroke-linecap="round" d="M50 90V20M50 74Q28 72 24 54M50 74Q72 72 76 54M50 52Q34 50 32 36M50 52Q66 50 68 36"/><path fill="var(--p2)" ' + li + ' d="M36 92Q38 80 50 80Q62 80 64 92Z"/>' + [[24, 48, 1], [76, 48, 1], [32, 30, 2], [68, 30, 2]].map(function (a) { return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="8" fill="var(--p' + a[2] + ')" ' + li + '/>'; }).join('') + '<path fill="var(--p1)" ' + li + ' d="M50 28Q38 22 42 8Q47 12 50 6Q53 12 58 8Q62 22 50 28Z"/>'],
    ['Kapus', '<path fill="var(--gd)" d="M12 12H88V88H12Z"/><path fill="var(--g)" ' + li + ' d="M18 18H82V82H18Z"/><path fill="var(--gd)" ' + li + ' d="M28 82V46Q28 26 50 26Q72 26 72 46V82Z"/><path fill="var(--gl)" d="M36 82V48Q36 35 50 35Q64 35 64 48V82Z"/><path ' + ln + ' d="M12 12H88V88H12Z"/>'],
    ['Gyűrt', function (h) { return '<path fill="var(--gl)" d="M4 4L38 ' + h * .16 + 'L22 ' + h * .44 + 'L4 ' + h * .3 + 'ZM60 4L96 ' + h * .22 + 'L68 ' + h * .4 + 'ZM36 ' + h * .62 + 'L74 ' + h * .56 + 'L58 ' + h * .88 + 'Z"/><path fill="var(--gd)" opacity=".75" d="M38 ' + h * .16 + 'L68 ' + h * .4 + 'L36 ' + h * .62 + 'L22 ' + h * .44 + 'ZM74 ' + h * .56 + 'L96 ' + h * .72 + 'L96 ' + (h - 4) + 'L58 ' + h * .88 + 'ZM4 ' + h * .66 + 'L36 ' + h * .62 + 'L20 ' + (h - 4) + 'H4Z"/><path ' + ln + ' stroke-width="1.6" opacity=".6" d="M4 4L38 ' + h * .16 + 'L68 ' + h * .4 + 'L36 ' + h * .62 + 'L22 ' + h * .44 + 'L38 ' + h * .16 + 'M74 ' + h * .56 + 'L58 ' + h * .88 + 'L36 ' + h * .62 + 'L74 ' + h * .56 + 'L96 ' + h * .72 + 'M68 ' + h * .4 + 'L96 ' + h * .22 + '"/>'; }],
    ['Napraforgós', '<path fill="none" stroke="var(--gl)" stroke-width="5" stroke-linecap="round" d="M50 92V60"/><path fill="var(--gl)" ' + li + ' d="M50 90Q30 92 24 76Q42 72 50 90ZM50 84Q70 86 76 70Q58 66 50 84Z"/>' + rep(12, function (i) { return '<path transform="rotate(' + i * 30 + ' 50 38)" fill="' + (i % 2 ? 'var(--gd)' : 'var(--gl)') + '" ' + li + ' d="M50 38Q42 20 50 9Q58 20 50 38Z"/>'; }) + '<circle cx="50" cy="38" r="12" fill="var(--g)" ' + li + '/><path ' + ln + ' stroke-width="1.5" d="M43 32L57 44M57 32L43 44M50 28V48M40 38H60"/>'],
    ['Ginkós', [[50, 90, 0, 1], [30, 66, -28, .7], [72, 64, 26, .7]].map(function (a) { return '<g transform="translate(' + a[0] + ' ' + a[1] + ') rotate(' + a[2] + ') scale(' + a[3] + ')"><path fill="none" stroke="var(--gl)" stroke-width="4" stroke-linecap="round" d="M0 0Q-2 -18 0 -30"/><path fill="var(--gl)" ' + li + ' d="M0 -30Q-36 -36 -34 -62Q-18 -78 -2 -68L0 -56L2 -68Q18 -78 34 -62Q36 -36 0 -30Z"/><path ' + ln + ' stroke-width="1.5" d="M0 -32L-22 -62M0 -32L-10 -66M0 -32L22 -62M0 -32L10 -66"/></g>'; }).join('')],
    ['Szarvasos', '<path fill="var(--gd)" d="M12 90V46Q14 12 50 12Q86 12 88 46V90Z"/><path ' + ln + ' d="M12 90V46Q14 12 50 12Q86 12 88 46V90Z"/><path fill="var(--gl)" ' + li + ' d="M28 52Q26 62 30 68L28 84H33L38 68H58L62 84H67L65 64Q68 54 66 48L74 44Q78 42 74 37L66 33L60 38Q58 48 48 50Q36 48 28 52Z"/><path fill="none" stroke="var(--gl)" stroke-width="3.4" stroke-linecap="round" d="M64 34Q56 28 57 18M58 26L50 23M68 34Q74 28 73 18M73 27L80 23"/><path fill="var(--g)" d="M22 84Q50 78 80 84V89H22Z"/><circle cx="69" cy="39" r="1.6" fill="var(--gi)"/>'],
    ['Tulipános', '<path fill="var(--gd)" d="M14 14H86V86H14Z"/><path fill="none" stroke="var(--gl)" stroke-width="5" stroke-linecap="round" d="M50 88V46"/><path fill="var(--gl)" ' + li + ' d="M50 84Q28 82 24 54Q44 58 50 84ZM50 84Q72 82 76 54Q56 58 50 84Z"/><path fill="var(--g)" ' + li + ' d="M50 52Q28 48 32 18Q42 24 50 13Q58 24 68 18Q72 48 50 52Z"/><path fill="var(--gl)" ' + li + ' d="M50 50Q40 36 50 20Q60 36 50 50Z"/><path ' + ln + ' d="M14 14H86V86H14Z"/>'],
    ['Pipacsos', '<path fill="none" stroke="var(--p3)" stroke-width="4" stroke-linecap="round" d="M50 92Q46 72 50 52M50 80Q66 74 72 58M48 78Q34 74 28 62"/><path fill="var(--p3)" d="M49 88Q30 90 20 78Q38 72 49 88ZM52 88Q70 92 82 80Q64 74 52 88Z"/><path fill="#B8352C" ' + li + ' d="M50 56Q22 56 22 32Q26 14 42 20Q50 8 60 20Q76 14 78 32Q78 56 50 56Z"/><path ' + ln + ' d="M34 24Q38 40 48 46M66 24Q62 40 52 46"/><circle cx="50" cy="42" r="7" fill="#2B211B"/><path fill="#B8352C" ' + li + ' d="M72 60Q64 52 72 46Q80 52 72 60ZM28 64Q20 58 27 52Q35 56 28 64Z"/>'],
    ['Barokk', '<path fill="var(--gd)" d="M10 10H90V90H10Z"/><path fill="var(--g)" ' + li + ' d="M50 16Q60 24 76 22Q74 34 84 50Q74 66 76 78Q60 76 50 84Q40 76 24 78Q26 66 16 50Q26 34 24 22Q40 24 50 16Z"/><path fill="var(--gl)" ' + li + ' d="M50 28Q58 34 66 33Q65 42 72 50Q65 58 66 67Q58 66 50 72Q42 66 34 67Q35 58 28 50Q35 42 34 33Q42 34 50 28Z"/><path ' + ln + ' d="M10 10H90V90H10ZM12 26Q20 24 24 12M88 26Q80 24 76 12M12 74Q20 76 24 88M88 74Q80 76 76 88"/><path fill="var(--gd)" d="M50 42Q56 46 58 50Q56 54 50 58Q44 54 42 50Q44 46 50 42Z"/>']
  ], FLIP = { 22: 1, 7: 1, 11: 1, 15: 1 };
  // magas formátumban három minta van: sima, bordás, gyűrt
  var TALL = { 0: 1, 16: 1, 19: 1 }, RIB = function (h) { return rep(5, function (i) { var x = 10 + i * 16; return '<path fill="var(--gd)" d="M' + (x + 9) + ' 8h7v' + (h - 16) + 'h-7Z"/><path fill="var(--gl)" d="M' + (x + 2) + ' 8h4v' + (h - 16) + 'h-4Z"/><path ' + ln + ' d="M' + (x + 16) + ' 8v' + (h - 16) + '"/>'; }) + '<path ' + ln + ' d="M10 8v' + (h - 16) + '"/>'; };
  function sym(id, i, h) { var a = MOT[i][1], b = typeof a === 'function' ? a(h) : i === 16 ? RIB(h) : a; return '<symbol id="' + id + '" viewBox="0 0 100 ' + h + '" overflow="visible"><rect x="1" y="1" width="98" height="' + (h - 2) + '" rx="4" fill="var(--gv,var(--g))"/>' + b + '<path d="M8 20V12Q8 7 13 7H40" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".45"/><rect x="1" y="1" width="98" height="' + (h - 2) + '" rx="4" fill="none" stroke="#161412" stroke-width="3"/></symbol>'; }
  defs.innerHTML = '<defs>' + MOT.map(function (m, i) { return sym('ke-m' + i, i, 100); }).join('') + [150, 175, 200, 300, 400].map(function (h) { return Object.keys(TALL).map(function (i) { return sym('ke-m' + i + 'h' + h, +i, h); }).join(''); }).join('') + '<radialGradient id="ke-glow"><stop offset="0" stop-color="#F2A65A" stop-opacity=".75"/><stop offset="1" stop-color="#F2A65A" stop-opacity="0"/></radialGradient></defs>';

  /* ---------- állapot ---------- */
  /* gyártók: f = csempeformátumok cm-ben [széles, magas, csak ezek a minták], m = mintacsaládok, amelyeket a saját oldalukon mutatnak, x = méretet nem közöl
     Források: a gyártók honlapja, 2026. december. */
  var MK = [
    { n: 'Szentesi Cserépkályha', s: 'Szentesi', t: 'Szentes', u: 'https://www.szentesicserepkalyha.hu/', f: [[22.7, 22.7, [0, 1, 2, 18, 20, 21]], [22.7, 34.05, [0, 19]], [22.7, 45.4, [0, 19]]], m: [18, 0, 1, 2, 20, 21, 19], p: 1 },
    { n: 'Nádasd Kerámia', s: 'Nádasd', t: 'Borsodnádasd', u: 'https://www.nadasdkeramia.hu/', f: [[22.5, 25.5]], m: [18, 0, 23, 22, 24, 6, 17], p: 1 },
    { n: 'Kályhaház', s: 'Kályhaház', t: 'Bánd', u: 'https://www.kalyhahaz.hu/kalyhacsempe/', f: [[22, 22, [18, 0, 1]], [22, 25, [18, 0]]], m: [18, 0, 1], p: 1 },
    { n: 'Költőcsempe', s: 'Költő', t: 'Szada', u: 'https://www.koltocsempe.hu/', f: [[22.5, 22.5, [14, 18, 0, 1, 2, 3, 12]], [22.5, 27.5, [0, 18]], [22.5, 30, [0]], [22.5, 45.3, [0]]], m: [14, 18, 3, 2, 12, 1, 0] },
    { n: 'MatKerámia', s: 'MatKerámia', t: 'Magyarszombatfa', u: 'https://www.matkeramia.hu/kalyhacsempe/', f: [[22, 22], [22, 25], [22, 44, [0]], [22, 66, [0]]], m: [24, 6, 18, 2, 1, 0] },
    { n: 'KeramikArt', s: 'KeramikArt', t: 'Pécs', u: 'https://keramikart.hu/viszonteladoknak/kalyhacsempek/', f: [[22, 22]], m: [2, 18, 25], x: 1 },
    { n: 'Vilmos Kályha', s: 'Vilmos', t: 'Marcali', u: 'https://www.vilmoskalyha.hu/kalyhacsempe/', f: [[22, 22]], m: [6, 5, 18, 0], x: 1 },
    { n: 'Lehr', s: 'Lehr', t: 'Esztergom', u: 'http://www.lehr.hu/kalyhacsempe/', f: [[22, 22, [18, 22, 6, 1, 0]], [22, 28, [25]]], m: [22, 18, 6, 1, 0, 25] },
    { n: 'Amrita', s: 'Amrita', t: 'Kézdivásárhely', u: 'https://www.amrita.ro/', f: [[23, 23]], m: [13, 5, 6, 1, 0] },
    { n: 'Teracota Mediaș', s: 'Mediaș', t: 'Medgyes', u: 'https://teracota.ro/', f: [[22, 24]], m: [17, 4, 5, 11, 0], p: 2 },
    { n: 'Sommerhuber', s: 'Sommerhuber', t: 'Steyr', u: 'https://www.sommerhuber.com/', f: [[22.2, 22.2, [18, 1, 0]], [22.2, 25.3, [18, 1, 0]], [22.2, 89, [16, 0]]], m: [16, 18, 1, 0] },
    { n: 'Angermayer', s: 'Angermayer', t: 'Eberschwang', u: 'https://www.angermayer.at/', f: [[22, 22]], m: [8, 16, 0], x: 1 }
  ];
  var U = 22.7, HF = 11.35, KER = 5, KV = 34.05; // csempe szélessége, fele, a kerek kályha íves csempéjének magassága
  function sz(q) { var F = MK[q.mk].f[q.s] || MK[q.mk].f[0]; U = F[0]; HF = U / 2; return F; }
  function sh(q) { if (q.up === KER) return 175; var F = sz(q), r = F[1] / F[0]; return r < 1.4 ? 100 : r < 1.8 ? 150 : r < 2.5 ? 200 : r < 3.5 ? 300 : 400; }
  function makers(m) { return MK.map(function (k, i) { return i; }).filter(function (i) { return MK[i].m.indexOf(m) >= 0; }); }
  function allow(q) { var F = MK[q.mk].f[q.s] || MK[q.mk].f[0]; return q.up === KER ? MK[q.mk].m.filter(function (m) { return TALL[m]; }) : F[2] || MK[q.mk].m; }
  function ok(q, m) { return allow(q).indexOf(m) >= 0 || (sh(q) === 100 && !makers(m).length); }
  /* idomok magassága cm-ben gyártónként: mi = minimál párkány, hu = profilos párkány, lb = lábazat, la = áttört lábazat, fr = fríz.
     Ami hiányzik, azt a gyártó oldalán nem találtuk; -1 = van náluk, de méretet nem közölnek (ilyenkor a szokásos mérettel rajzoljuk). */
  var EL = [
    { mi: 7.5, hu: 7.3, lb: 18.2, la: 18.2, fr: 11.35 }, { hu: 7.4, lb: 18, la: 18 }, { mi: 5, hu: 5, lb: 16, fr: 5 }, { mi: 5.5, hu: 7.3, lb: 17.5, la: 17.5, fr: 5 },
    { hu: -1, lb: -1 }, {}, { mi: -1, hu: -1, fr: -1 }, { mi: 5, hu: 6, lb: 16 }, { mi: 6, hu: 7, lb: 16 }, {}, { mi: 6, hu: 11 }, { mi: -1, hu: -1, lb: -1, la: -1, fr: -1 }
  ], USU = { mi: 6, hu: 7.3, lb: 17.5, la: 17.5, fr: 8 }, NEV = { mi: 'minimál párkány', hu: 'párkány', lb: 'lábazat', la: 'áttört lábazat', fr: 'fríz' };
  // egy idom: a saját gyártóé, vagy ha nála nincs, a csempéjéhez szélességben legközelebb álló gyártóé
  var FRH = { 0: 11.35, 2: 5, 3: 5, 6: 8 };
  function el(q, k) {
    if (k === 'fr' && q.belt > 3) { var mm = maker(q, 'belt', q.belt), F0 = MK[q.mk].f[q.s] || MK[q.mk].f[0]; return { i: mm, h: q.belt === 9 ? 11.1 : FRH[mm], own: mm === q.mk ? 1 : 0, x: mm === 6 ? 1 : 0, d: Math.round((MK[mm].f[0][0] - F0[0]) * 10) }; }
    var F = MK[q.mk].f[q.s] || MK[q.mk].f[0], h = EL[q.mk][k], b = -1, i; if (h) return { i: q.mk, h: h > 0 ? h : USU[k], own: 1, x: h < 0 ? 1 : 0, d: 0 };
    for (i = 0; i < MK.length; i++) if (EL[i][k] > 0 && (b < 0 || Math.abs(MK[i].f[0][0] - F[0]) < Math.abs(MK[b].f[0][0] - F[0]) - .01)) b = i;
    return { i: b, h: EL[b][k], own: 0, x: 0, d: Math.round((MK[b].f[0][0] - F[0]) * 10) };
  }
  function topK(q) { return q.top === 0 ? 'mi' : 'hu'; }
  function baseK(q) { return q.base === 5 ? 'la' : 'lb'; }
  function topH(q) { return q.top === 0 || q.top === 7 ? el(q, topK(q)).h : TOP[q.top][1]; }
  function capY(q) { return q.top === 0 || q.top === 7 ? topH(q) : CAPY[q.top]; }
  function finY(q) { return q.top === 0 || q.top === 7 ? topH(q) : FINY[q.top]; }
  function soft(q) { return q.base === 0 || q.base === 2 || q.base === 3; } // falazott alap: a magassága igazítható
  function baseH(q) { return q.base > 3 ? el(q, baseK(q)).h : BASE[q.base][1] + (soft(q) ? q.bj - 5 : 0); }
  function friH(q) { return q.belt > 3 ? el(q, 'fr').h : 0; }
  // gyártó- vagy formátumváltás után is ugyanakkora maradjon a kályha: a sorokat és a falazott alapot a legutóbb beállított mérethez számoljuk
  var AIM = null, hold = false;
  function match(q) {
    if (!AIM) return; var l, best = null, i, h, H, n, e; q.bj = 5; l = lim(q);
    if (q.up !== KER) { q.w = clamp(Math.round(AIM.W / HF), l.w[0], l.w[1]); q.d = clamp(Math.round(Math.min(AIM.D, AIM.k ? 66 : 200) / HF), l.d[0], l.d[1]); }
    for (h = l.h[0]; h <= l.h[1]; h++) { q.h = h; q.bj = 5; H = geo(q).H; n = soft(q) ? clamp(Math.round(AIM.H - H), -5, 8) : 0; if (H + n > 241) n = 0; e = Math.abs(AIM.H - H - n) + Math.abs(n) * .05; if (!best || e < best[0]) best = [e, h, n]; }
    q.h = best[1]; q.bj = 5 + best[2]; hold = true;
  }
  function resize(q, fn) { fn(); match(q); }
  // csak olyan minta maradjon a kályhán, amit a gyártó ebben a méretben készít
  function clean(q) {
    var a = allow(q); if (!ok(q, q.m)) q.m = a[0]; if (!ok(q, q.m2)) q.m2 = a.indexOf(0) >= 0 && q.m ? 0 : a[1] === undefined ? a[0] : a[1];
    Object.keys(q.o).forEach(function (k) { var o = q.o[k]; if (o[0] !== null && !ok(q, o[0])) o[0] = null; if (o[0] === null && o[1] === null) delete q.o[k]; });
  }
  function setMk(q, i) { resize(q, function () { if (q.up === KER && i !== 0 && i !== 11) { q.up = 0; q.w = 8; } q.mk = i; q.s = 0; }); clean(q); }
  function fitS(q) { if (ok(q, q.m) || q.up === KER) return; var F = MK[q.mk].f, free = !makers(q.m).length; for (var i = 0; i < F.length; i++) if (free || (F[i][2] || MK[q.mk].m).indexOf(q.m) >= 0) { if (i !== q.s) resize(q, function () { q.s = i; }); return; } }
  // s csempeformátum, w/d fél csempében, h sorban; up testforma, bl/br padka (2: hosszú), ni középső elem; m minta, c szín; pat elrendezés, m2/c2 kísérő; cor sarok, cap sarokdísz, fin tetődísz, belt öv, dc a díszek színe
  var V1 = ['s', 'w', 'd', 'h', 'up', 'bl', 'br', 'ni', 'm', 'c', 'base', 'door', 'top', 'pat', 'm2', 'c2'], KEY3 = V1.concat(['cor', 'cap', 'fin', 'belt', 'dc', 'ds']), KEY4 = KEY3.concat(['mk']), KEYS = KEY4.concat(['bj']), OLD = [16, 22, 30];
  function mk(a) { var o = { mk: 0, bj: 5, s: 0, w: 8, d: 6, h: 7, up: 0, bl: 0, br: 0, ni: 0, m: 0, c: 0, base: 0, door: 0, top: 0, pat: 0, m2: 0, c2: 0, cor: 0, cap: 0, fin: 0, belt: 0, dc: 0, ds: 2, o: {} }; for (var k in a) o[k] = a[k]; return o; }
  var STY = [
    ['Gótikus', mk({ mk: 3, w: 10, h: 8, up: 1, m: 3, top: 2, pat: 2, m2: 14, cap: 1, ni: 0 })],
    ['Habán', mk({ mk: 6, up: 1, m: 6, c: 3, c2: 3, m2: 5, base: 0, door: 1, ds: 1, top: 7, cap: 6, belt: 7, dc: 4 })],
    ['Kerek', mk({ up: 5, w: 8, h: 5, c: 3, c2: 3, dc: 9, base: 4, door: 2, ds: 1, top: 7, belt: 6 })],
    ['Vadász', mk({ mk: 7, w: 8, d: 6, h: 8, m: 18, c: 12, m2: 22, c2: 12, pat: 6, cor: 5, base: 4, door: 5, top: 7, dc: 12 })],
    ['Erdélyi', mk({ mk: 9, h: 7, up: 1, m: 17, c: 3, m2: 5, c2: 3, pat: 2, base: 0, door: 1, ds: 1, top: 7, cor: 1, cap: 4, dc: 16 })],
    ['Sarokpados', mk({ w: 9, h: 9, up: 3, bl: 2, m: 18, m2: 20, pat: 1, c: 0, c2: 0, base: 4, door: 5, top: 7, dc: 0 })],
    ['Magas csempés', mk({ mk: 4, s: 3, w: 8, d: 5, h: 3, c: 3, m2: 0, c2: 5, pat: 7, base: 2, door: 2, ds: 1, top: 0, dc: 5 })],
    ['Barokk', mk({ mk: 11, h: 8, up: 1, m: 8, m2: 8, c: 3, c2: 3, base: 4, top: 7, cor: 2, cap: 3, fin: 5, belt: 3, dc: 16 })],
    ['Lépcsős', mk({ mk: 1, w: 10, d: 6, h: 8, up: 4, m: 18, c: 9, m2: 23, c2: 9, pat: 2, base: 5, door: 5, top: 7, dc: 9 })],
    ['Szász', mk({ mk: 8, h: 8, up: 1, m: 5, c: 3, m2: 13, c2: 16, pat: 5, base: 4, door: 0, ds: 1, top: 6, dc: 16 })],
    ['Falusi', mk({ mk: 3, w: 8, h: 7, up: 1, bl: 2, br: 2, m: 2, c: 1, m2: 18, c2: 1, pat: 2, base: 0, door: 5, ds: 1, top: 7, belt: 9, dc: 1 })],
    ['Bordás', mk({ mk: 10, s: 2, w: 8, d: 5, h: 2, m: 16, m2: 16, c: 13, c2: 13, base: 4, door: 2, ds: 1, top: 0, dc: 13 })],
    ['Szecessziós', mk({ mk: 4, h: 8, up: 1, m: 24, c: 9, top: 7, pat: 2, m2: 6, c2: 9, base: 4, dc: 0 })],
    ['Színes sáv', mk({ w: 9, d: 6, h: 8, c: 3, m: 0, m2: 0, c2: 8, pat: 7, base: 4, door: 2, ds: 1, top: 0, dc: 3, cor: 5 })],
    ['Polgári', mk({ mk: 2, h: 8, ds: 0, m: 1, m2: 1, c: 3, c2: 3, base: 4, door: 1, top: 7, belt: 10, dc: 3 })],
    ['Népi', mk({ mk: 5, h: 6, ds: 0, bl: 1, m: 2, m2: 2, c: 1, c2: 1, dc: 0 })],
    ['Kuckós', mk({ mk: 2, h: 7, up: 2, br: 2, m: 18, c: 3, m2: 0, c2: 8, pat: 1, base: 3, door: 3, top: 0, belt: 10, dc: 8 })],
    ['Art deco', mk({ mk: 10, s: 1, h: 7, up: 4, m: 0, c: 17, m2: 0, c2: 23, pat: 4, base: 4, door: 2, ds: 3, top: 4, dc: 23 })]
  ];
  var BASE = [['Lábazat', 14], ['Lábakon', 20], ['Fatárolós', 34], ['Téglasor', 18], ['Mázas láb', 18.2], ['Áttört láb', 18.2]], DOOR = [['Íves ajtó'], ['Szögletes'], ['Üvegajtó'], ['Íves üveg'], ['Kétszárnyú'], ['Rácsos üveg']], TOP = [['Minimál', 7.5], ['Lépcsős', 14], ['Párta', 23.2], [null, 34], ['Barokk kupola', 36], [null, 34], ['Hullámos orom', 19], ['Hurkapárkány', 7.3]];
  // hol állnak a tetődíszek
  var CAPY = [7.5, 14, 7, 6, 6, 6, 6, 7.3], FINY = [7.5, 14, 21, 34, 34, 34, 17, 7.3];
  var PARTS = [['up', 'Test', ['Egyben', 'Felső test', 'Torony balra', 'Torony jobbra', 'Kétlépcsős', 'Kerek']], ['bench', 'Padka', ['Nincs', 'Balra', 'Jobbra', 'Kétoldalt', 'Hosszú balra', 'Hosszú jobbra', 'Hosszú kétoldalt']], ['top', 'Tető', TOP.map(nm)], ['door', 'Ajtó', DOOR.map(nm)], ['ds', 'Ajtóméret', ['26 × 26 cm', '35 × 35 cm', '36 × 47 cm', '35 × 55 cm', '50 × 50 cm']], ['base', 'Alap', BASE.map(nm)]];
  var DECO = [
    ['cor', 'Sarkok', ['Nincs', 'Csavart oszlop', 'Bordás lizéna', null, null, 'Íves sarok']],
    ['cap', 'Sarokcsúcs', ['Nincs', 'Csúcsdísz', null, 'Váza', 'Sarokorom', null, 'Gúla']],
    ['fin', 'Tetődísz', ['Nincs', null, null, null, 'Napos párta', 'Díszváza']],
    ['belt', 'Öv', ['Nincs', null, null, 'Füzér', 'Csigás fríz', 'Madaras fríz', 'Mákvirágos fríz', 'Folyondáros fríz', 'Gyöngysoros fríz', 'Rácsos fríz', 'Sima fríz']],
    ['ni', 'Középre', ['Nincs', 'Falfülke', null, null, 'Címer', 'Medalion']]
  ];
  /* ki gyártja a díszt (MK-sorszámok). Forrás: Költő egyéb idomok, párták és frízek lapja; Mediaș „Colțare stâlpi” és „Medalion ornament”; Amrita koronaelemek és címerek;
     Angermayer stíluskatalógus (Lysenen, Girlanden, Bekrönungsvase, Wappen); Sommerhuber árlista 2014 (Barockvase, Barockkuppel); Vilmos csempefotók; Szentesi árjegyzék (frízek). */
  var ORN = {
    cor: { 1: [9], 2: [11], 5: [0, 1, 2, 3, 7] }, cap: { 1: [3], 3: [11, 10], 4: [9], 6: [6] }, fin: { 4: [3], 5: [11, 10] },
    belt: { 3: [11], 4: [0], 5: [0], 6: [0], 7: [0, 6], 8: [3], 9: [3], 10: [2, 3] }, ni: { 1: [3], 4: [3, 8, 11], 5: [9, 8] }, top: { 1: [0, 3], 2: [3, 8], 4: [10], 6: [8] }, base: { 1: [3] }
  }, REP = { cor: { 3: 1, 4: 2 }, cap: { 2: 1, 5: 3 }, fin: { 1: 5, 2: 4, 3: 4 }, belt: { 1: 8, 2: 8 }, ni: { 2: 1, 3: 5 }, top: { 3: 2, 5: 2 } };
  function maker(q, k, v) { var a = ORN[k] && ORN[k][v]; if (!a) return null; if (a.indexOf(q.mk) >= 0) return q.mk; var w = (MK[q.mk].f[q.s] || MK[q.mk].f[0])[0]; return k !== 'belt' ? a[0] : a.slice().sort(function (x, y) { return Math.abs(MK[x].f[0][0] - w) - Math.abs(MK[y].f[0][0] - w); })[0]; }
  function opts(k) { return (k === 'top' ? TOP.map(nm) : DECO.filter(function (x) { return x[0] === k; })[0][2]).map(function (n, i) { return n ? i : -1; }).filter(function (i) { return i >= 0; }); }
  var BEN = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [2, 2]], PATN = ['Nincs', 'Sakktábla', 'Felső sor', 'Sorok', 'Oszlopok', 'Keret', 'Átlós', 'Középső sáv'];
  // kapható kályhaajtók külső mérete cm-ben (kandallotechnika.hu, kalyhahaz.hu, kalyhabolt.hu); a hamuajtó 26×11
  var DS = [[26, 26], [35, 35], [36, 46.5], [34.5, 55], [50, 50]];
  function nm(a) { return a[0]; }
  function benchOf(q) { for (var i = 0; i < 7; i++) if (BEN[i][0] === q.bl && BEN[i][1] === q.br) return i; return 3; }
  function alt(p, r, c, nr, nc) { return p === 1 ? (r + c) % 2 : p === 2 ? r === nr - 1 : p === 3 ? r % 2 : p === 4 ? c % 2 : p === 5 ? r === 0 || c === 0 || r === nr - 1 || c === nc - 1 : p === 6 ? (r + c) % 3 === 0 : p === 7 ? Math.abs(c - (nc - 1) / 2) < 1 : 0; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sv(q) { var F = sz(q); return q.up === KER ? KV : F[1]; }
  function low(q) { return Math.ceil((U + DS[q.ds][1] + 5) / sv(q)); } // ennyi sor kell az ajtónak
  function lim(q) {
    var v = sv(q), k = q.up === KER, x = baseH(q) + topH(q) + (q.up === 4 ? 2 : q.up && !k ? 1 : 0) * el(q, 'hu').h + (q.belt > 3 ? friH(q) * (q.up === 4 ? 3 : q.up && !k ? 2 : 1) : 0);
    return { w: k ? [7, 8] : [Math.ceil(Math.max(64, DS[q.ds][0] + 24) / HF), 16], d: k ? [q.d, q.d] : [4, 9], h: [Math.max(low(q), Math.ceil(84 / v)), Math.max(low(q), Math.floor((240 - x) / v))] };
  }
  function norm(q) { if (q.up === KER && q.belt && q.belt !== 6) q.belt = q.belt > 3 ? 6 : 0; if (!MK[q.mk].f[q.s]) q.s = 0; if (q.up !== KER && sv(q) > 50) { q.bl = q.br = 0; } if (q.up === KER) { q.bl = q.br = 0; if (q.ds === 4) q.ds = 3; } var l = lim(q); ['w', 'd', 'h'].forEach(function (k) { q[k] = clamp(q[k], l[k][0], l[k][1]); }); return q; }
  function copy(q) { return JSON.parse(JSON.stringify(q)); }
  // a kályha testének részei: egymásra állított tömbök (t)
  function geo(q) {
    var v = sv(q), k = q.up === KER, dia = q.w < 8 ? 76 : 86, fr = friH(q), lg = el(q, 'hu').h, g = { v: v, k: k, W: k ? dia : q.w * HF, D: k ? dia : q.d * HF, b: baseH(q), lg: lg };
    g.dw = DS[q.ds][0]; g.dh = DS[q.ds][1]; g.dy = g.b + U; var lr = low(q);
    var up = q.up && !k ? Math.min(Math.max(1, Math.round(q.h * (q.up === 4 ? .55 : .42))), q.h - lr) : 0; if (up < 1) up = 0;
    var tier = function (x, z, y, nw, nd, nr, ks) { return { x: x, z: z, y: y, nw: nw, nd: nd, nr: nr, k: ks, W: k ? dia : nw * HF, D: k ? dia : nd * HF, Ht: nr * v, fr: fr, top: y + nr * v + fr }; };
    g.lo = q.h - up; g.t = [tier(0, 0, g.b, q.w, q.d, g.lo, 'ab')];
    var side = q.up === 2 || q.up === 3, rows = q.up === 4 && up > 1 ? [Math.ceil(up / 2), Math.floor(up / 2)] : up ? [up] : [];
    rows.forEach(function (n, i) {
      var p = g.t[g.t.length - 1], nw = side ? Math.max(4, Math.ceil(q.w * .55)) : p.nw > 5 ? p.nw - 2 : p.nw, nd = p.nd > 5 ? p.nd - 2 : p.nd;
      g.t.push(tier(q.up === 2 ? 0 : q.up === 3 ? g.W - nw * HF : p.x + (p.nw - nw) * HF / 2, p.z + (p.nd - nd) * HF / 2, p.top + lg, nw, nd, n, i ? 'hi' : 'cd'));
    });
    var l = g.l = g.t[g.t.length - 1]; g.y2 = l.top; g.H = g.y2 + topH(q);
    g.br = Math.min(g.lo - 1, Math.max(1, Math.round((46 - g.b) / v))); g.bh = g.br * v; g.bl = 4 * q.bl; g.brc = 4 * q.br;
    g.xl = -g.bl * HF; g.xr = g.W + g.brc * HF; g.cx = Math.max(g.W + g.D * KX + 10, g.xr + 4);
    if (k) { g.R = dia / 2; g.xl = g.R + g.R * KX - g.R * Math.sqrt(1 + KX * KX); g.xr = 2 * g.R + 2 * g.R * KX - g.xl; g.cx = g.xr + 14; }
    var bz = (l.z + l.D) * KY; g.T = Math.max(g.H + bz, q.cap && !k ? g.y2 + capY(q) + 20 + bz : 0, q.fin ? g.y2 + finY(q) + 27 + l.z * KY + (k ? g.R * KY : 0) : 0);
    // középső elem: fülke, sütő vagy dombormű
    var f1 = g.t.length > 1, a = f1 ? l : g.t[0], nw = [0, 29.5, 0, 0, 17.7, 2 * U - 4][q.ni] || 0, nh = [0, 44.5, 0, 0, 20, 2 * U - 4][q.ni] || 0, from = f1 ? a.y : g.dy + g.dh + 3, room = a.y + a.Ht - from;
    if (q.ni === 5) nw = nh = Math.min(nw, a.W - 8, Math.max(room - 3, 0));
    g.nok = nw >= 17 && nh <= room - 1.5 && nw <= a.W - 4; g.n = { x: a.x + (a.W - nw) / 2, y: from + (room - nh) / 2, z: a.z, w: nw, h: nh };
    return g;
  }
  function count(q, g) {
    var a = 0; g.t.forEach(function (t) { a += (g.k ? 12 : t.nw / 2 + t.nd) * t.nr; }); a -= g.dw * g.dh / U / g.v;
    a += (g.bl + g.brc) / 2 * g.br; // a padka oldala a kályhatest takart oldalát váltja ki
    if (q.ni && g.nok) a -= g.n.w * g.n.h / U / g.v;
    return Math.round(a);
  }

  /* ---------- rajz ---------- */
  function f(n) { return Math.round(n * 100) / 100; }
  function pt(x, y, z) { return f(x + z * KX) + ' ' + f(-y - z * KY); }
  function poly(a, fill, extra) { return '<path d="M' + a.map(function (p) { return pt(p[0], p[1], p[2]); }).join('L') + 'Z" fill="' + fill + '" ' + (extra === undefined ? 'stroke="' + INK + '" stroke-width="1" stroke-linejoin="round"' : extra) + '/>'; }
  function slab(x, y, z, w, h, d, c) {
    return poly([[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], mix(c, '#ffffff', .22)) + poly([[x + w, y, z], [x + w, y + h, z], [x + w, y + h, z + d], [x + w, y, z + d]], mix(c, INK, .3)) + poly([[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]], c);
  }
  function tileAt(q, k, r, c, nr, nc) {
    var m = q.m, col = q.c, o = q.o[k + r + '.' + c];
    if (q.pat && alt(q.pat, r, c, nr, nc)) { m = q.m2; col = q.c2; }
    if (o) { if (o[0] !== null) m = o[0]; if (o[1] !== null) col = o[1]; }
    return [m, col];
  }
  var st = 'stroke="' + INK + '" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"';
  function tileM(a, h) { return h === 100 ? a : TALL[a] ? a + 'h' + h : '0h' + h; }
  function use(q, a, h, key, mt, X0, Y0, tone, dl) { return '<use href="#ke-m' + tileM(a[0], h) + '" width="100" height="' + h + '" data-p="tile" data-k="' + key + '" transform="matrix(' + mt.map(function (n) { return Math.round(n * 1e4) / 1e4; }).join(' ') + ' ' + f(X0) + ' ' + f(Y0) + ')" style="' + (a[1] !== q.c ? vars(a[1]) + ';' : '') + '--gv:' + pal[a[1]].v[tone % 3] + ';--dl:' + dl + '"/>'; }
  // n fél csempe széles fal; a páratlan végén feles csempe áll
  function tiles(q, k, nr, n, x, y, z, side, y00) {
    var o = '', v = sv(q), h = sh(q), nc = Math.ceil(n / 2);
    for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) {
      var a = tileAt(q, k, r, c, nr, nc), wd = c === nc - 1 && n % 2 ? HF : U, tx = wd / 100, ty = v / h, top = y + (r + 1) * v, p = c * U, X0, Y0, mt;
      if (side) { X0 = x + (z + p) * KX; Y0 = -top - (z + p) * KY; mt = [tx * KX, -tx * KY, 0, ty]; } else { X0 = x + p + z * KX; Y0 = -top - z * KY; mt = [tx, 0, 0, ty]; }
      if (FLIP[a[0]] && (r + c) % 2) { X0 += 100 * mt[0]; Y0 += 100 * mt[1]; mt[0] *= -1; mt[1] *= -1; }
      o += use(q, a, h, k + r + '.' + c, mt, X0, Y0, r * 7 + c * 5 + (side ? 2 : 0), r + (y00 || 0));
    }
    return o;
  }
  function box(q, kf, ks, x, y, z, nw, nr, nd, y00) {
    var W = nw * HF, H = nr * sv(q), D = nd * HF, mo = mix(pal[q.c].gd, INK, .35);
    return poly([[x, y + H, z], [x + W, y + H, z], [x + W, y + H, z + D], [x, y + H, z + D]], pal[q.c].gl) +
      (ks ? poly([[x + W, y, z], [x + W, y + H, z], [x + W, y + H, z + D], [x + W, y, z + D]], mo) + tiles(q, ks, nr, nd, x + W, y, z, true, y00) + poly([[x + W, y, z], [x + W, y + H, z], [x + W, y + H, z + D], [x + W, y, z + D]], INK, 'opacity=".24" pointer-events="none"') : '') +
      poly([[x, y, z], [x + W, y, z], [x + W, y + H, z], [x, y + H, z]], mo) + tiles(q, kf, nr, nw, x, y, z, false, y00);
  }
  /* kerek kályha: 12 íves csempe körben, ebből 6 látszik */
  var A0 = -Math.atan(1 / KX);
  function rim(g, r, a, y) { var z = g.R - r * Math.cos(a); return [g.R + r * Math.sin(a) + z * KX, -y - z * KY]; }
  function arc(g, r, y, a, b, n) { var o = []; for (var i = 0; i <= n; i++) { var p = rim(g, r, a + (b - a) * i / n, y); o.push(f(p[0]) + ' ' + f(p[1])); } return o; }
  function disc(g, y, h, r, c) {
    var b = arc(g, r, y, A0, A0 + Math.PI, 28), t = arc(g, r, y + h, A0, A0 + Math.PI, 28), d1 = 'M' + b.join('L') + 'L' + t.slice().reverse().join('L') + 'Z', sh = arc(g, r, y, A0 + 1.9, A0 + Math.PI, 14).concat(arc(g, r, y + h, A0 + 1.9, A0 + Math.PI, 14).reverse());
    return '<path d="M' + arc(g, r, y + h, 0, 2 * Math.PI, 48).join('L') + 'Z" fill="' + mix(c, '#ffffff', .22) + '" ' + st + '/><path d="' + d1 + '" fill="' + c + '" ' + st + '/><path d="M' + sh.join('L') + 'Z" fill="' + INK + '" opacity=".2" pointer-events="none"/>';
  }
  function drum(q, g, t) {
    var o = '', st6 = Math.PI / 6, shade = [.06, 0, 0, .08, .18, .3];
    for (var r = 0; r < t.nr; r++) for (var c = 0; c < 6; c++) {
      var a = tileAt(q, 'a', r, c, t.nr, 6), p = rim(g, g.R, A0 + c * st6, t.y + (r + 1) * g.v), n = rim(g, g.R, A0 + (c + 1) * st6, t.y + (r + 1) * g.v);
      o += use(q, a, 175, 'a' + r + '.' + c, [(n[0] - p[0]) / 100, (n[1] - p[1]) / 100, 0, g.v / 175], p[0], p[1], r * 7 + c * 5, r);
    }
    for (c = 0; c < 6; c++) if (shade[c]) { var e = [rim(g, g.R, A0 + c * st6, t.y), rim(g, g.R, A0 + (c + 1) * st6, t.y), rim(g, g.R, A0 + (c + 1) * st6, t.y + t.Ht), rim(g, g.R, A0 + c * st6, t.y + t.Ht)]; o += '<path d="M' + e.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + 'Z" fill="' + INK + '" opacity="' + shade[c] + '" pointer-events="none"/>'; }
    if (t.fr) { o += '<g data-p="belt">' + disc(g, t.y + t.Ht, t.fr, g.R + .6, pal[q.dc].g); for (c = 0; c < 6; c++) { var u = rim(g, g.R + .6, A0 + c * st6, t.top), w = rim(g, g.R + .6, A0 + (c + 1) * st6, t.top); o += '<g transform="matrix(' + [(w[0] - u[0]) / 22.7, (w[1] - u[1]) / 22.7, 0, t.fr / 11.35].map(f3).join(' ') + ' ' + f(u[0]) + ' ' + f(u[1]) + ')">' + friz(q.belt, pal[q.dc]) + '</g>'; } o += '</g>'; }
    return o;
  }
  function f3(n) { return Math.round(n * 1e4) / 1e4; }
  // egy frízelem, 22,7 × 11,35 cm
  function friz(t, p) {
    var w = 'fill="none" stroke="' + p.gi + '" stroke-width=".8" stroke-linecap="round"', o = '<path d="M.6 1.4H22.1M.6 10H22.1" ' + w + '/>', b = 'fill="' + p.gl + '" stroke="' + p.gi + '" stroke-width=".6" stroke-linejoin="round"';
    if (t === 8) return '<path d="M0 1.6H22.7M0 9.8H22.7" ' + w + '/>' + rep(4, function (i) { return '<circle cx="' + f(2.84 + i * 5.675) + '" cy="5.7" r="2.3" ' + b + '/>'; });
    if (t === 9) return '<path d="M.8 1H21.9V10.35H.8Z" fill="' + p.gi + '"/>' + rep(5, function (i) { return '<path d="M' + f(.8 + i * 4.22) + ' 10.35l4.22 -4.67l-4.22 -4.67M' + f(5.02 + i * 4.22) + ' 10.35l-4.22 -4.67l4.22 -4.67" fill="none" stroke="' + p.gl + '" stroke-width="1.5"/>'; }) + '<path d="M.8 1H21.9V10.35H.8Z" fill="none" stroke="' + p.gi + '" stroke-width=".7"/>';
    if (t === 10) return '<path d="M0 2.4H22.7M0 9H22.7" ' + w + '/><path d="M0 4.4H22.7" fill="none" stroke="' + p.gl + '" stroke-width="1.6"/>';
    if (t === 4) return o + '<path d="M0 8Q4 8 5.4 5Q7 1.8 9.6 3.6Q11 5.4 9 6.4Q7.6 6.6 7.8 5.2M11.3 8Q15.3 8 16.7 5Q18.3 1.8 20.9 3.6Q22.3 5.4 20.3 6.4Q18.9 6.6 19.1 5.2M5 5.4Q8 8.6 11.3 8M16.4 5.4Q19 8.6 22.7 8" ' + w + ' stroke-width="1.1"/>';
    if (t === 5) return o + '<path d="M3 6.4Q4 3 7 3.4Q8.6 3.8 8.4 5.4Q11 6 14 4Q13 8.4 9 8.8Q5 8.8 4.4 6Z" ' + b + '/><path d="M15 8.6Q18 8 18.4 5M18.4 5q-2 -.6 -2.2 -2.4q2.4 -.2 2.2 2.4q0 -2.4 2.4 -2.4q-.2 2 -2.4 2.4M17.6 7.4q2.6 .8 4 -1" ' + w + '/><circle cx="6.2" cy="4.8" r=".5" fill="' + p.gi + '"/>';
    if (t === 6) return o + [3.8, 11.35, 18.9].map(function (x) { return '<path d="M' + x + ' 9.6V5.4M' + x + ' 9.4q-1.9 -.2 -2 -2.2M' + x + ' 9.4q1.9 -.2 2 -2.2" ' + w + '/><path d="M' + (x - 2.4) + ' 3.6Q' + (x - 1.6) + ' 6 ' + x + ' 6Q' + (x + 1.6) + ' 6 ' + (x + 2.4) + ' 3.6Q' + (x + 1.2) + ' 1.8 ' + x + ' 3Q' + (x - 1.2) + ' 1.8 ' + (x - 2.4) + ' 3.6Z" ' + b + '/>'; }).join('');
    return o + '<path d="M0 5.7Q5.7 1.4 11.35 5.7T22.7 5.7" ' + w + ' stroke-width="1"/>' + [[4, 6.6, 20], [8.6, 3.6, -160], [15.4, 7.8, 20], [19.8, 4.6, -160]].map(function (a) { return '<path transform="translate(' + a[0] + ' ' + a[1] + ') rotate(' + a[2] + ')" d="M0 0Q1.6 -2.6 0 -4Q-1.6 -2.6 0 0Z" ' + b + '/>'; }).join('');
  }
  function flame(x, y, w, h) { return '<g class="ke-fl" transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(w / 40) + ' ' + f(h / 44) + ')"><path fill="#E5642A" d="M0 0C-22-2-20-20-12-28C-11-20-7-19-6-23C-8-34 2-42 6-46C5-36 12-32 15-24C20-10 16-1 0 0Z"/><path fill="#F7C25C" d="M0 0C-11-1-10-12-4-17C-2-12 2-14 3-22C10-14 11-1 0 0Z"/></g>'; }
  function logs(x, y, w) { var r = w / 7; return [[-1.1, 0], [1.1, 0], [0, -1.7]].map(function (p) { return '<circle cx="' + f(x + p[0] * r) + '" cy="' + f(y - r + p[1] * r) + '" r="' + f(r) + '" fill="#C98A4E" ' + st + '/><circle cx="' + f(x + p[0] * r) + '" cy="' + f(y - r + p[1] * r) + '" r="' + f(r * .45) + '" fill="none" stroke="' + INK + '" stroke-width=".7"/>'; }).join(''); }
  function ash(q) { return q.door < 2 || q.door === 4; }
  function door(q, g, lit) {
    var w = g.dw, h = g.dh, x = (g.W - w) / 2, y = -g.dy, t = y - h, o = '<g data-p="door">', ir = '#34302D', hi = '#57514C', e = 3.2, slit = lit ? '#F2A65A' : INK;
    o += '<rect x="' + f(x + .6) + '" y="' + f(t + .6) + '" width="' + f(w - 1.2) + '" height="' + f(h - 1.2) + '" rx="1.4" fill="' + ir + '" ' + st + '/>';
    var ix = x + e, iw = w - 2 * e, fy = t + e, fh = h - 2 * e;
    var arch = function (r) { return 'M' + f(ix) + ' ' + f(fy + fh) + 'V' + f(fy + r) + (r ? 'A' + f(iw / 2) + ' ' + f(r) + ' 0 0 1 ' + f(ix + iw) + ' ' + f(fy + r) : 'H' + f(ix + iw)) + 'V' + f(fy + fh) + 'Z'; };
    if (q.door === 2 || q.door === 3 || q.door === 5) {
      if (q.door === 5) { fh -= h * .26; o += '<rect x="' + f(ix) + '" y="' + f(fy + fh + 1.6) + '" width="' + f(iw) + '" height="' + f(h * .26 - 1.6) + '" rx="1" fill="' + hi + '" ' + st + '/><g transform="translate(' + f(x + w / 2) + ' ' + f(fy + fh + h * .13 + .8) + ')"><circle r="' + f(h * .085) + '" fill="' + ir + '" ' + st + '/>' + rep(4, function (i) { return '<path transform="rotate(' + i * 45 + ')" d="M' + f(-h * .085) + ' 0H' + f(h * .085) + '" stroke="#8A837B" stroke-width="1"/>'; }) + '</g>'; }
      o += '<path d="' + arch(q.door !== 2 ? Math.min(iw / 2, fh * .55) : 0) + '" fill="' + (lit ? '#6B2A12' : '#5D6B69') + '" ' + st + '/>' + (lit ? '<ellipse cx="' + f(x + w / 2) + '" cy="' + f(fy + fh) + '" rx="' + f(iw / 2) + '" ry="' + f(fh * .8) + '" fill="url(#ke-glow)"/>' : '') + logs(x + w / 2, fy + fh - .5, Math.min(iw * .72, fh * 1.1)) + (lit ? flame(x + w / 2, fy + fh - Math.min(iw, fh) * .16, Math.min(iw, fh) * .6, fh * .62) : '') + '<path d="M' + f(ix + iw * .12) + ' ' + f(fy + fh * .56) + 'L' + f(ix + iw * .32) + ' ' + f(fy + fh * .28) + '" stroke="#fff" stroke-width="1.2" opacity=".45"/>';
      if (q.door === 5) for (var gi = 1; gi < 5; gi++) o += '<path d="M' + f(ix + iw * gi / 5) + ' ' + f(fy + fh * (gi === 1 || gi === 4 ? .22 : .06)) + 'V' + f(fy + fh) + (gi < 4 ? 'M' + f(ix) + ' ' + f(fy + fh * (gi * .22 + .22)) + 'h' + f(iw) : '') + '" stroke="' + ir + '" stroke-width="1.3"/>';
    } else if (q.door === 4) {
      o += [0, 1].map(function (k) { var X0 = ix + k * iw / 2, cw = iw / 2; return '<rect x="' + f(X0) + '" y="' + f(fy) + '" width="' + f(cw) + '" height="' + f(fh) + '" fill="' + hi + '" ' + st + '/><rect x="' + f(X0 + 2.4) + '" y="' + f(fy + 2.4) + '" width="' + f(cw - 4.8) + '" height="' + f(fh * .5) + '" fill="' + ir + '" ' + st + '/>' + [.3, .5, .7].map(function (m) { return '<path d="M' + f(X0 + cw * m) + ' ' + f(fy + 5) + 'v' + f(fh * .5 - 5.4) + '" stroke="' + slit + '" stroke-width="1.2" stroke-linecap="round"/>'; }).join('') + '<path d="M' + f(X0 + 3) + ' ' + f(fy + fh * .78) + 'H' + f(X0 + cw - 3) + '" stroke="' + INK + '" stroke-width=".9"/>' + (k ? '' : '<circle cx="' + f(X0 + cw - 2.6) + '" cy="' + f(fy + fh * .64) + '" r="1.4" fill="#E5A53A" ' + st + '/>'); }).join('');
        } else {
      var rr = q.door === 0 ? Math.min(iw / 2, fh * .55) : 0;
      o += '<path d="' + arch(rr) + '" fill="' + hi + '" ' + st + '/>';
      var cx = x + w / 2, cy = fy + fh * .54, a = Math.min(iw, fh) * .2;
      o += q.door === 0 ? '<path d="M' + f(cx) + ' ' + f(cy + a) + 'C' + f(cx - a * 1.5) + ' ' + f(cy + a * .8) + ' ' + f(cx - a) + ' ' + f(cy - a * .4) + ' ' + f(cx + a * .1) + ' ' + f(cy - a * 1.5) + 'C' + f(cx) + ' ' + f(cy - a * .5) + ' ' + f(cx + a * 1.7) + ' ' + f(cy) + ' ' + f(cx) + ' ' + f(cy + a) + 'Z" fill="' + slit + '"/>' : '<path d="M' + f(cx) + ' ' + f(cy - a * 1.5) + 'L' + f(cx + a * 1.7) + ' ' + f(cy) + 'L' + f(cx) + ' ' + f(cy + a * 1.5) + 'L' + f(cx - a * 1.7) + ' ' + f(cy) + 'Z" fill="none" stroke="' + slit + '" stroke-width="1.4"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(a * .45) + '" fill="' + slit + '"/>';
    }
    if (ash(q)) { // külön hamuajtó a tűztérajtó alatt
      var ay = -(g.b + U / 2 + 5.5), ax = g.W / 2 - 13; o += '<rect x="' + f(ax) + '" y="' + f(ay) + '" width="26" height="11" rx="1" fill="' + ir + '" ' + st + '/><rect x="' + f(ax + 2.2) + '" y="' + f(ay + 2.2) + '" width="21.6" height="6.6" fill="' + hi + '" ' + st + '/><path d="M' + f(ax + 6) + ' ' + f(ay + 4.4) + 'h11M' + f(ax + 6) + ' ' + f(ay + 6.8) + 'h11" stroke="' + INK + '" stroke-width="1.1" stroke-linecap="round"/><circle cx="' + f(ax + 20.4) + '" cy="' + f(ay + 5.5) + '" r="1.2" fill="#E5A53A" ' + st + '/>';
    }
    return o + '<circle cx="' + f(x + w - e - 2.6) + '" cy="' + f(fy + fh * .55) + '" r="1.7" fill="#E5A53A" ' + st + '/></g>';
  }
  function base(q, g) {
    var c = '#8C7B6B', x = g.xl, w = g.xr - g.xl, o = '<g data-p="base">';
    if (g.k) {
      var R = g.R + 2, G = pal[q.dc]; if (q.base === 1) o += [A0 + .3, A0 + 1.6, A0 + 2.9].map(function (a) { var p = rim(g, g.R - 6, a, 0); return '<path transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ')" d="M-5 -17H5Q7 -9 3 -6Q5 -2 4 0H-4Q-5 -2 -3 -6Q-7 -9 -5 -17Z" fill="#6E5D50" ' + st + '/>'; }).join('') + disc(g, 15, 5, R, c);
      else if (q.base > 3) o += disc(g, 0, g.b * .27, R, G.gd) + disc(g, g.b * .27, g.b * .51, g.R, G.g) + disc(g, g.b * .78, g.b * .22, R, G.gl);
      else o += disc(g, 0, g.b, R, q.base === 3 ? '#B4583A' : c);
    } else if (q.base === 1) {
      var leg = function (lx, z) { var X0 = lx + z * KX, Y0 = -z * KY; return '<path transform="translate(' + f(X0) + ' ' + f(Y0) + ')" d="M-5 -15H5Q7 -9 3 -6Q5 -2 4 0H-4Q-5 -2 -3 -6Q-7 -9 -5 -15Z" fill="#6E5D50" ' + st + '/>'; };
      o += poly([[x, .4, 0], [x + w, .4, 0], [x + w, .4, g.D], [x, .4, g.D]], INK, 'opacity=".16"') + leg(x + w - 7, g.D - 6) + leg(x + 7, 4) + leg(x + w - 7, 4) + (w > 120 ? leg(x + w / 2, 4) : '') + slab(x - 2, 15, -2, w + 4, 5, g.D + 4, c);
    } else if (q.base === 3) {
      o += slab(x - 2, 0, -2, w + 4, g.b, g.D + 4, '#B4583A'); var fr = '', sd = '';
      var bn = Math.max(2, Math.round(g.b / 6)), bh = f(g.b / bn); for (var r = 0; r < bn; r++) { if (r) { fr += 'M0 ' + f(-r * bh) + 'H' + (w + 4); sd += 'M0 ' + f(-r * bh) + 'H' + (g.D + 4); } for (var bx = r % 2 ? 7 : 14; bx < Math.max(w, g.D); bx += 14) { if (bx < w + 2) fr += 'M' + bx + ' ' + f(-r * bh) + 'v-' + bh; if (bx < g.D + 2) sd += 'M' + bx + ' ' + f(-r * bh) + 'v-' + bh; } }
      o += '<path transform="translate(' + pt(x - 2, 0, -2) + ')" d="' + fr + '" fill="none" ' + st + '/><path transform="matrix(' + KX + ' ' + -KY + ' 0 1 ' + pt(x + w + 2, 0, -2) + ')" d="' + sd + '" fill="none" ' + st + '/>';
    } else if (q.base > 3) {
      o += slab(x - 2, 0, -2, w + 4, g.b * .27, g.D + 4, pal[q.dc].gd) + slab(x, g.b * .27, 0, w, g.b * .51, g.D, pal[q.dc].g) + (q.base === 5 ? rep(Math.floor(w / 6) - 1, function (i) { return '<path d="M' + pt(x + 6 + i * 6, g.b * .36, 0) + 'v' + f(-g.b * .33) + '" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>'; }) : '') + slab(x - 2, g.b * .78, -2, w + 4, g.b * .22, g.D + 4, pal[q.dc].gl);
    } else {
      o += slab(x - 2, 0, -2, w + 4, g.b, g.D + 4, c);
      if (q.base === 2) { var a = Math.min(g.W * .62, 80), X1 = g.W / 2 - a / 2 - 2 * KX, by = 2 * KY - 3; o += '<path d="M' + f(X1) + ' ' + f(by) + 'V-17Q' + f(X1 + a / 2) + ' -37 ' + f(X1 + a) + ' -17V' + f(by) + 'Z" fill="#2B211B" ' + st + '/>' + logs(X1 + a * .3, by, 34) + logs(X1 + a * .7, by, 34); }
    }
    return o + '</g>';
  }
  // sarokdíszek és tetődíszek, a talppontjuk a 0 0
  function capArt(t, p) {
    var a = p.g, l = p.gl, d = p.gd, b = '<path d="M-4.5 0H4.5V-2.5H-4.5Z" fill="' + d + '" ' + st + '/>';
    if (t === 1) return '<path d="M-3.4 0V-4H3.4V0Z" fill="' + d + '" ' + st + '/><path d="M-5 -4Q-6.6 -6.2 -5 -8.4H5Q6.6 -6.2 5 -4Z" fill="' + l + '" ' + st + '/><path d="M-3.6 -8.4Q-7 -14 -3.8 -18Q-2 -20.4 0 -21.6Q2 -20.4 3.8 -18Q7 -14 3.6 -8.4Z" fill="' + a + '" ' + st + '/><path d="M-3.2 -12Q-3.6 -15.4 -1.4 -18" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".6"/>';
    if (t === 6) return '<path d="M-6 0V-3.4H6V0Z" fill="' + d + '" ' + st + '/><path d="M-6 -3.4L-1.4 -12.4L6 -3.4Z" fill="' + a + '" ' + st + '/><path d="M-6 -3.4L-1.4 -12.4L2 -3.4Z" fill="' + l + '" ' + st + '/>';
    if (t === 3) return b + '<path d="M-1.5 -2.5L-2 -5Q-7 -8 -5.5 -13H5.5Q7 -8 2 -5L1.5 -2.5Z" fill="' + a + '" ' + st + '/><path d="M-6.5 -13H6.5V-15H-6.5Z" fill="' + l + '" ' + st + '/><path d="M-5.4 -11Q-9.5 -11 -8 -7Q-6.6 -5.6 -4 -6.6M5.4 -11Q9.5 -11 8 -7Q6.6 -5.6 4 -6.6" fill="none" ' + st + '/>';
    return '<path d="M-6 0V-7H6V0Z" fill="' + d + '" ' + st + '/><path d="M-6 -7Q-9.4 -9 -6.6 -12Q-7.6 -15.4 -4 -16.4Q-3.4 -19.6 0 -22Q3.4 -19.6 4 -16.4Q7.6 -15.4 6.6 -12Q9.4 -9 6 -7Z" fill="' + a + '" ' + st + '/><path d="M0 -7V-18M0 -9Q-4 -10 -4.6 -13M0 -9Q4 -10 4.6 -13M0 -13Q-2.4 -14 -2.6 -16.4M0 -13Q2.4 -14 2.6 -16.4" fill="none" stroke="' + l + '" stroke-width="1.2" stroke-linecap="round"/><path d="M0 -5.6L2 -3.5L0 -1.4L-2 -3.5Z" fill="' + l + '" ' + st + '/>';
  }
  function shield(p) { return '<path d="M-10 -24H10V-13Q9 -4 0 0Q-9 -4 -10 -13Z" fill="' + p.g + '" ' + st + '/><path d="M0 -24V0Q-9 -4 -10 -13H10M0 -13H10" fill="none" ' + st + '/><path d="M0 -24H-10V-13H0ZM0 0Q9 -4 10 -13H0Z" fill="' + p.gl + '" ' + st + '/><circle cx="5" cy="-18.5" r="2.4" fill="' + p.gl + '" ' + st + '/><path d="M-5 -5.6L-2.6 -9.6L-7.4 -9.6Z" fill="' + p.gl + '" ' + st + '/>'; }
  function finArt(t, p) {
    var a = p.g, l = p.gl, d = p.gd;
    if (t === 4) return '<path d="M-11.2 0V-13Q-10.6 -17 -7.4 -17.6Q-5 -26 0 -26Q5 -26 7.4 -17.6Q10.6 -17 11.2 -13V0Z" fill="' + a + '" ' + st + '/><path d="M-11.2 -3.4H11.2" ' + st + '/>' + rep(7, function (i) { return '<circle cx="' + (-9 + i * 3) + '" cy="-1.7" r=".9" fill="' + l + '" stroke="' + INK + '" stroke-width=".5"/>'; }) + '<g transform="translate(0 -15)">' + rep(14, function (i) { return '<path transform="rotate(' + i * 360 / 14 + ')" d="M-.9 -4.2L0 -7.2L.9 -4.2Z" fill="' + l + '" stroke="' + INK + '" stroke-width=".5"/>'; }) + '<circle r="4" fill="' + l + '" ' + st + '/><circle r="1.6" fill="' + d + '" ' + st + '/></g><path d="M-1.6 -3.4L-.8 -7M1.6 -3.4L.8 -7" ' + st + '/>';
    return '<path d="M-6 0H6V-2.6H-6Z" fill="' + d + '" ' + st + '/><path d="M-3 -2.6Q-1.4 -4.6 -2 -6.4H2Q1.4 -4.6 3 -2.6Z" fill="' + l + '" ' + st + '/><path d="M-2 -6.4Q-10.6 -10 -9 -17.4H9Q10.6 -10 2 -6.4Z" fill="' + a + '" ' + st + '/><path d="M-5.4 -8.6L-5.8 -17.2M0 -6.6V-17.2M5.4 -8.6L5.8 -17.2" fill="none" ' + st + '/><path d="M-10 -17.4H10V-19.6H-10Z" fill="' + l + '" ' + st + '/><path d="M-8 -19.6Q-6 -23.4 0 -23.8Q6 -23.4 8 -19.6Z" fill="' + a + '" ' + st + '/><path d="M0 -23.8Q-2.6 -25.4 0 -28Q2.6 -25.4 0 -23.8Z" fill="' + l + '" ' + st + '/>';
  }
  function at(x, y, z, s) { return '<g transform="translate(' + pt(x, y, z) + ')">' + s + '</g>'; }
  function skew(x, y, z) { return 'matrix(' + KX + ' ' + -KY + ' 0 1 ' + pt(x, y, z) + ')'; }
  function crown(q, g) {
    var t = g.l, x = t.x, z = t.z, w = t.W, d = t.D, y = g.y2, c = pal[q.c].g, dk = pal[q.c].gd, bk = mix(dk, INK, .2), dp = pal[q.dc], o = '<g data-p="top">', cy = y + capY(q), th = topH(q), i;
    if (g.k) {
      if (q.top === 1) o += disc(g, y, 4, g.R + 1.5, dk) + disc(g, y + 4, 6, g.R + 5, c) + disc(g, y + 10, 4, g.R + 1, dk);
      else if (q.top === 7) o += disc(g, y, th * .3, g.R + .5, dk) + disc(g, y + th * .3, th * .7, g.R + 3.5, c);
      else o += disc(g, y, capY(q), g.R + 3, c);
      if (q.top === 4) { var rk = g.R * .84; o += at(g.R, y + 6, g.R, '<path d="M' + f(-rk) + ' 0C' + f(-rk) + ' -20 ' + f(-rk * .5) + ' -28 0 -28C' + f(rk * .5) + ' -28 ' + f(rk) + ' -20 ' + f(rk) + ' 0Q0 ' + f(rk * .34) + ' ' + f(-rk) + ' 0Z" fill="' + c + '" ' + st + '/><path d="M0 ' + f(rk * .17) + 'V-28M' + f(rk * .5) + ' ' + f(rk * .12) + 'Q' + f(rk * .55) + ' -20 0 -28M' + f(-rk * .5) + ' ' + f(rk * .12) + 'Q' + f(-rk * .55) + ' -20 0 -28" fill="none" ' + st + '/>'); }
      o += '</g>'; if (q.fin) o += '<g data-p="fin">' + at(g.R, y + (q.top === 4 ? 34 : TOP[q.top][1] > 15 ? 6 : finY(q)), g.R, finArt(q.fin, dp)) + '</g>'; return o;
    }
    if (q.top === 7) o += slab(x - .5, y, z - .5, w + 1, th * .3, d + 1, dk) + slab(x - 3.5, y + th * .3, z - 3.5, w + 7, th * .7, d + 7, c) + '<path d="M' + pt(x - 2, y + th * .77, z - 3.5) + 'h' + f(w + 4) + '" stroke="' + pal[q.c].gl + '" stroke-width="1.4" stroke-linecap="round"/>';
    else if (q.top === 1) o += slab(x - 1.5, y, z - 1.5, w + 3, 4, d + 3, dk) + slab(x - 5, y + 4, z - 5, w + 10, 6, d + 10, c) + slab(x - 1, y + 10, z - 1, w + 2, 4, d + 2, dk);
    else o += slab(x - 3, y, z - 3, w + 6, capY(q), d + 6, c);
    o += '</g>'; var cap = function (X, Z) { return '<g data-p="cap">' + at(X, cy, Z, capArt(q.cap, dp)) + '</g>'; };
    if (q.cap) o += cap(x + 3, z + d - 3) + cap(x + w - 3, z + d - 3);
    o += '<g data-p="top">';
    if (q.top === 2) {
      var n = Math.max(1, Math.round(w / U)), mw = w / n, nd = Math.max(1, Math.round(d / U)), md = d / nd;
      var me = function (W) { return 'M.4 0V-8.4Q' + f(W * .13) + ' -12.4 ' + f(W * .27) + ' -9.6Q' + f(W * .3) + ' -16.2 ' + f(W / 2) + ' -16.2Q' + f(W * .7) + ' -16.2 ' + f(W * .73) + ' -9.6Q' + f(W * .87) + ' -12.4 ' + f(W - .4) + ' -8.4V0Z'; };
      for (i = nd - 1; i >= 0; i--) o += '<path transform="' + skew(x + w, y + 7, z + i * md) + '" d="' + me(md) + '" fill="' + bk + '" ' + st + '/>';
      for (i = 0; i < n; i++) o += '<g transform="translate(' + pt(x + i * mw, y + 7, z) + ')"><path d="' + me(mw) + '" fill="' + c + '" ' + st + '/>' + [[.5, -10, 4.2], [.16, -5.4, 2.8], [.84, -5.4, 2.8]].map(function (a) { return '<circle cx="' + f(mw * a[0]) + '" cy="' + a[1] + '" r="' + a[2] + '" fill="' + dk + '" stroke="' + INK + '" stroke-width=".7"/><circle cx="' + f(mw * a[0]) + '" cy="' + a[1] + '" r="' + f(a[2] * .5) + '" fill="' + pal[q.c].gl + '" stroke="' + INK + '" stroke-width=".6"/>'; }).join('') + '</g>';
    }
    if (q.top === 4) { var R = w * .42; o += at(x + w / 2, y + 6, z + d / 2, '<path d="M' + f(-R) + ' 0C' + f(-R) + ' -20 ' + f(-R * .5) + ' -28 0 -28C' + f(R * .5) + ' -28 ' + f(R) + ' -20 ' + f(R) + ' 0Q0 8 ' + f(-R) + ' 0Z" fill="' + c + '" ' + st + '/><path d="M' + f(R * .45) + ' 3Q' + f(R * .55) + ' -20 0 -28M' + f(-R * .45) + ' 3Q' + f(-R * .55) + ' -20 0 -28M0 4V-28" fill="none" ' + st + '/><path d="M' + f(R * .45) + ' 3Q' + f(R * .55) + ' -20 0 -28C' + f(R * .5) + ' -28 ' + f(R) + ' -20 ' + f(R) + ' 0Q' + f(R * .7) + ' 2.4 ' + f(R * .45) + ' 3Z" fill="' + INK + '" opacity=".2"/>'); }
    if (q.top === 6) { var lc = function (W) { var n = Math.max(2, Math.round(W / 14)), a = W / n; return 'M0 0V-4' + rep(n, function (i) { return 'Q' + f(i * a + a * .5) + ' -21 ' + f((i + 1) * a) + ' -4'; }) + 'V0Z'; }, ho = function (W) { var n = Math.max(2, Math.round(W / 14)), a = W / n; return rep(n, function (i) { return 'M' + f(i * a + a * .5 - 1.8) + ' -6.4a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0Z'; }); }; o += '<path transform="' + skew(x + w, y + 6, z) + '" d="' + lc(d) + '" fill="' + bk + '" ' + st + '/><path transform="translate(' + pt(x, y + 6, z) + ')" d="' + lc(w) + '" fill="' + c + '" ' + st + '/><path transform="translate(' + pt(x, y + 6, z) + ')" d="' + ho(w) + '" fill="' + dk + '" stroke="' + INK + '" stroke-width=".7"/>'; }
    o += '</g>';
    if (q.fin) o += '<g data-p="fin">' + at(x + w / 2, y + finY(q), q.top === 4 ? z + d / 2 : z, finArt(q.fin, dp)) + '</g>';
    if (q.cap) o += cap(x + 3, z + 2) + cap(x + w - 3, z + 2);
    return o;
  }
  // sarokoszlopok egy tömb három látható élén
  function corners(q, g, t) {
    if (!q.cor || g.k) return ''; var H = t.Ht + t.fr, p = pal[q.dc], w = 3.6, o = '', y;
    if (q.cor === 5) { p = pal[q.c]; o = '<rect x="-6.4" y="' + f(-H) + '" width="12.8" height="' + f(H) + '" fill="' + p.g + '" ' + st + '/><path d="M-3 -2V' + f(-H + 2) + '" stroke="' + p.gl + '" stroke-width="2.6"/><path d="M4.4 -.6V' + f(-H + .6) + '" stroke="' + p.gd + '" stroke-width="3" opacity=".7"/>' + rep(t.nr, function (i) { return i || t.fr ? '<path d="M-6.4 ' + f(-(i || t.nr) * g.v) + 'h12.8" ' + st + '/>' : ''; }); }
    else if (q.cor === 4) { for (y = 0; y < H - 2; y += 11) { var h = Math.min(11, H - y), k = (y / 11) % 2 ? 4.6 : 6.6; o += '<rect x="' + -k + '" y="' + f(-y - h) + '" width="' + 2 * k + '" height="' + f(h) + '" fill="' + ((y / 11) % 2 ? p.gl : p.g) + '" ' + st + '/>'; } }
    else {
      o = '<rect x="' + -w + '" y="' + -H + '" width="' + 2 * w + '" height="' + H + '" fill="' + p.g + '" ' + st + '/>';
      if (q.cor === 1) for (y = 5; y < H - 9; y += 7) o += '<path d="M' + -w + ' ' + -y + 'Q0 ' + (-y - 1) + ' ' + w + ' ' + (-y - 6) + 'V' + (-y - 3) + 'Q0 ' + (-y + 2) + ' ' + -w + ' ' + (-y + 3) + 'Z" fill="' + p.gl + '" stroke="' + INK + '" stroke-width=".6"/>';
      if (q.cor === 2) o += '<path d="M-1.3 -4V' + (-H + 4) + 'M1.3 -4V' + (-H + 4) + '" stroke="' + INK + '" stroke-width=".8"/><path d="M-2.5 -4V' + (-H + 4) + '" stroke="' + p.gl + '" stroke-width="1.2"/>';
      if (q.cor === 3) for (y = 7; y < H - 6; y += 6) o += '<path d="M0 ' + -y + 'Q-5 ' + (-y - 1) + ' -3.4 ' + (-y - 6) + 'Q1 ' + (-y - 6) + ' 0 ' + -y + 'ZM0 ' + -y + 'Q5 ' + (-y - 1) + ' 3.4 ' + (-y - 6) + 'Q-1 ' + (-y - 6) + ' 0 ' + -y + 'Z" fill="' + p.gl + '" stroke="' + INK + '" stroke-width=".6"/>';
      o += '<path d="M-5 0H5V-4H-5ZM-5 ' + -H + 'H5V' + (-H + 4) + 'H-5Z" fill="' + p.gd + '" ' + st + '/>';
    }
    var W = t.W, D = t.D; return '<g data-p="cor">' + at(t.x + W, t.y, t.z + D, o) + at(t.x, t.y, t.z, o) + at(t.x + W, t.y, t.z, o) + '</g>';
  }
  function belt(q, g, t) {
    if (!q.belt || g.k) return ''; var p = pal[q.dc], y = t.top, W = t.W, D = t.D;
    var art = function (L) {
      var o = '', n, a;
      if (q.belt > 3) {
        var fh = t.fr, m = Math.max(1, Math.round(HF / fh)), k = fh / 11.35; n = Math.max(1, Math.round(L / U)); a = L / n;
        return '<rect width="' + f(L) + '" height="' + f(fh) + '" fill="' + p.g + '" ' + st + '/>' + rep(n * m, function (i) { return '<g transform="translate(' + f(i * a / m) + ' 0) scale(' + f3(a / m / 22.7) + ' ' + f3(k) + ')">' + friz(q.belt, p) + '</g>'; }) + rep(n - 1, function (i) { return '<path d="M' + f((i + 1) * a) + ' 0v' + f(fh) + '" ' + st + '/>'; });
      }
      n = Math.max(1, Math.round(L / 22)); a = L / n; return rep(n, function (i) { var x = i * a; return '<path d="M' + f(x + 1) + ' 1Q' + f(x + a / 2) + ' 19 ' + f(x + a - 1) + ' 1Q' + f(x + a / 2) + ' 9 ' + f(x + 1) + ' 1Z" fill="' + p.g + '" ' + st + '/><circle cx="' + f(x + a / 2) + '" cy="8" r="2.4" fill="' + p.gl + '" ' + st + '/>'; }) + rep(n + 1, function (i) { return '<circle cx="' + f(i * a) + '" cy="2" r="2.2" fill="' + p.gl + '" ' + st + '/>'; });
    };
    return '<g data-p="belt"><g transform="' + skew(t.x + W, y, t.z) + '">' + art(D) + '</g><g transform="translate(' + pt(t.x, y, t.z) + ')">' + art(W) + '</g></g>';
  }
  function niche(q, g) {
    var n = g.n, w = n.w, h = n.h, p = pal[q.dc], o = '<g data-p="ni" transform="translate(' + pt(n.x, n.y, n.z) + ')">', ar = function (i) { return 'M' + i + ' ' + -i + 'V' + f(-h + w / 2) + 'A' + f(w / 2 - i) + ' ' + f(w / 2 - i) + ' 0 0 1 ' + f(w - i) + ' ' + f(-h + w / 2) + 'V' + -i + 'Z'; };
    if (q.ni === 1) o += '<path d="' + ar(0) + '" fill="' + p.g + '" ' + st + '/><path d="' + ar(1.5) + '" fill="' + p.gl + '" ' + st + '/><path d="' + ar(3.4) + '" fill="' + p.gd + '" ' + st + '/><path d="M3.4 -3.4V-7Q' + f(w / 2) + ' -13 ' + f(w - 3.4) + ' -7V-3.4Z" fill="' + mix(p.gd, INK, .4) + '" ' + st + '/><g transform="translate(' + f(w / 2) + ' -5)"><path d="M-7 0Q-9 -9 -5 -11H5Q9 -9 7 0Z" fill="#B0102A" ' + st + '/><path d="M-6 -11H6M0 -11V-13.5M8 -8Q13 -8 12 -3" fill="none" ' + st + ' /></g>';
    else if (q.ni === 4) o += '<g transform="translate(' + f(w / 2) + ' 0) scale(' + f3(w / 20) + ' ' + f3(h / 24) + ')">' + shield(p) + '</g>';
    else {
      var R = w / 2; o += '<g transform="translate(' + f(R) + ' ' + f(-R) + ')"><circle r="' + f(R) + '" fill="' + p.g + '" ' + st + '/><circle r="' + f(R * .86) + '" fill="' + p.gl + '" ' + st + '/>' + rep(10, function (i) { return '<g transform="rotate(' + i * 36 + ')"><path d="M0 ' + f(-R * .82) + 'Q' + f(R * .16) + ' ' + f(-R * .68) + ' 0 ' + f(-R * .52) + 'Q' + f(-R * .16) + ' ' + f(-R * .68) + ' 0 ' + f(-R * .82) + 'Z" fill="' + p.gd + '" stroke="' + INK + '" stroke-width=".7"/></g>'; }) + rep(6, function (i) { return '<path transform="rotate(' + i * 60 + ')" d="M0 0Q' + f(-R * .24) + ' ' + f(-R * .24) + ' 0 ' + f(-R * .42) + 'Q' + f(R * .24) + ' ' + f(-R * .24) + ' 0 0Z" fill="' + p.g + '" stroke="' + INK + '" stroke-width=".8"/>'; }) + '<circle r="' + f(R * .1) + '" fill="' + p.gd + '" ' + st + '/></g>';
    }
    return o + '</g>';
  }
  var CAT = '<g pointer-events="none" transform="translate(TX) scale(.52)"><path d="M10 0C2 -30 24 -52 48 -44C66 -52 82 -38 76 -18C74 -6 66 0 58 0Z" fill="#2F5D50"/><path d="M4 -2C-4 -36 22 -58 44 -48L45 -62L55 -53L67 -60L69 -44C76 -32 70 -18 56 -18C46 -18 40 -26 42 -34M4 -2C14 4 48 3 58 -4C64 -10 56 -16 46 -12C36 -9 24 -8 18 -14M50 -38C52 -36 55 -36 57 -38M61 -38C63 -36 65 -37 66 -39" fill="none" stroke="CK" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>';
  function draw(q, g, lit, mini) {
    sz(q); var o = '', ck = lit ? '#F3E8D6' : INK;
    if (!mini) {
      o += '<rect x="-900" y="' + f(-g.D * KY - 3) + '" width="1900" height="600" class="ke-floor"/><path d="M-900 ' + f(-g.D * KY - 3) + 'H1000" class="ke-line"/>';
      if (lit) o += '<ellipse cx="' + f(g.W / 2) + '" cy="-' + f(g.b + U * 1.5) + '" rx="' + f(g.W * .95) + '" ry="' + f(g.H * .62) + '" fill="url(#ke-glow)" opacity=".6"/>';
    }
    // kémény a falnál
    var cx = g.cx, bot = -g.D * KY; o += '<path d="M' + f(cx) + ' ' + f(bot) + 'V' + (mini ? f(-g.T - 6) : -700) + 'H' + f(cx + 26) + 'V' + f(bot) + 'Z" fill="' + (lit ? '#8E4A2E' : '#D9734A') + '" ' + st + '/>';
    for (var y = 24; y < (mini ? g.T : 640); y += 26) o += '<path d="M' + f(cx + (y % 52 < 26 ? 3 : 11)) + ' ' + f(bot - y) + 'h12" stroke="' + INK + '" stroke-width=".9" opacity=".6"/>';
    o += base(q, g);
    if (q.bl) o += '<g>' + box(q, 'e', '', g.xl, g.b, 0, g.bl, g.br, q.d, 0) + slabTop(g.xl, -g.xl, g) + '</g>';
    var rows = 0; g.t.forEach(function (t, i) {
      if (i) { var u = g.t[i - 1]; o += slab(u.x - 2.5, t.y - g.lg, u.z - 2.5, u.W + 5, g.lg, u.D + 5, pal[q.c].gd); }
      o += (g.k ? drum(q, g, t) : box(q, t.k[0], t.k[1], t.x, t.y, t.z, t.nw, t.nr, t.nd, rows)) + belt(q, g, t) + corners(q, g, t); rows += t.nr;
    });
    // füstcső a kéménybe
    var py = g.y2 - 14, a = g.k ? rim(g, g.R, A0 + 2.7, py).map(f) : pt(g.l.x + g.l.W, py, g.l.z + g.l.D / 2).split(' ');
    o += '<path d="M' + a[0] + ' ' + f(+a[1] - 6) + 'H' + f(cx + 2) + 'v12H' + a[0] + 'Z" fill="#57514C" ' + st + '/><ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="4" ry="9" fill="#34302D" ' + st + '/><path d="M' + f(cx) + ' ' + f(+a[1] - 9) + 'v18" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    o += crown(q, g) + door(q, g, lit); if (q.ni && g.nok) o += niche(q, g);
    if (q.br) o += '<g>' + box(q, 'f', 'g', g.W, g.b, 0, g.brc, g.br, q.d, 0) + slabTop(g.W, g.brc * HF, g) + '</g>';
    var by = g.b + g.bh + 4;
    if (!mini) o += CAT.replace('CK', ck).replace('TX', q.br ? pt((g.W + g.xr) / 2 - 19, by, g.D * .3) : q.bl ? pt(g.xl / 2 - 21, by, g.D * .3) : q.up === 2 && g.l !== g.t[0] && g.W - g.l.W > 36 ? pt((g.W + g.l.W) / 2 - 17, g.l.y, g.D * .3) : f((g.k ? g.xr - 24 : g.W + 9)) + ' 3');
    return o;
  }
  function slabTop(x, w, g) { return '<g data-p="bench">' + slab(x - (x < 0 ? 2 : 0), g.b + g.bh, -2, w + 2, 4, g.D + 2, '#C9955A') + '</g>'; }

  /* ---------- színpad: nézet, méretvonalak ---------- */
  var q, g, lit = false, vb = null, raf = 0, hist = [], tab = 'stilus', mode = 0, paint = false, grp = { reszek: 'up', disz: 'cor' }, brush = [5, 1], drag = null, Z = 1, C = null, pts = {}, pinch = null, tapT = 0;
  // telefonon a kályha tölti ki a képernyőt, a beállítások fiókja csak kérésre nyílik ki
  var small = matchMedia('(max-width:900px)'), opened = false, waitT = 0, size = null;
  function dimOn() { return !small.matches || opened && tab === 'meret'; }
  function drawer(on) { opened = on; if (!on && paint) setMode(0); K.classList.toggle('open', on); panel(); if (small.matches) resized(); }
  function resized() { // a rajz a helyéről indul, nem ugrik
    var r = stage.getBoundingClientRect(); if (vb && size && Math.abs(size[0] - r.width) < 2 && size[1] !== r.height) vb = [vb[0], vb[1], vb[2], vb[3] * r.height / size[1]]; else if (!size || size[1] !== r.height || Math.abs(size[0] - r.width) >= 2) vb = null;
    size = [r.width, r.height]; render();
  }
  function fit(out) {
    var r = stage.getBoundingClientRect(), pw = r.width, ph = r.height, big = !small.matches, dm = dimOn(), L = big ? 84 : out || dm ? 50 : 14, R = big ? 24 : out ? 0 : dm ? 4 : 14, T = big ? 28 : out ? 54 : 12, B = big ? 64 : out || dm ? 42 : paint ? 50 : 24, e = Math.max(g.cx + (big ? 26 : 13), g.k ? 0 : g.xr + (g.brc ? g.D * KX + 3 : 0));
    var w = e - g.xl, h = Math.max(130, g.T + 2), u = Math.max(w / (pw - L - R), h / (ph - T - B));
    var x0 = (g.xl + e) / 2 - (pw + L - R) / 2 * u;
    return { v: [x0, -(ph - B) * u, pw * u, ph * u], u: u };
  }
  // nagyítás: Z-szeres, C a nézet közepe centiméterben, mindig a teljes képen belül
  function view(v) {
    var w = v[2] / Z, h = v[3] / Z; if (Z <= 1.01 || !C) return v;
    C = [clamp(C[0], v[0] + w / 2, v[0] + v[2] - w / 2), clamp(C[1], v[1] + h / 2, v[1] + v[3] - h / 2)];
    return [C[0] - w / 2, C[1] - h / 2, w, h];
  }
  function setVB(v) { vb = v; S.setAttribute('viewBox', v.map(f).join(' ')); }
  function zoomUI() { K.classList.toggle('zoomed', Z > 1.01); $('[data-a="zo"]').disabled = Z <= 1.01; $('[data-a="zi"]').disabled = Z >= 5.99; }
  function zoomAt(z, px, py, soft) { // a (px, py) képpont alatti hely a helyén marad
    var r = stage.getBoundingClientRect(), v = fit().v; if (!vb) vb = v; var x = vb[0] + px / r.width * vb[2], y = vb[1] + py / r.height * vb[3];
    Z = clamp(z, 1, 6); if (Z < 1.02) Z = 1; var w = v[2] / Z, h = v[3] / Z; C = [x - px / r.width * w + w / 2, y - py / r.height * h + h / 2];
    zoomUI(); if (soft) glide(view(v)); else { cancelAnimationFrame(raf); setVB(view(v)); }
  }
  function glide(b) {
    cancelAnimationFrame(raf); var a = vb, t0 = performance.now(); if (!a || calm) return setVB(b);
    raf = requestAnimationFrame(function go(n) { var k = clamp((n - t0) / 320, 0, 1), e = 1 - Math.pow(1 - k, 3); setVB(a.map(function (v, i) { return v + (b[i] - v) * e; })); if (k < 1) raf = requestAnimationFrame(go); });
  }
  // a fogantyúk és a rétegek megmaradnak, hogy húzás közben ne tűnjön el az ujj alatti elem
  S.innerHTML = '<g class="ke-body"></g><g class="ke-dm"></g>' + [['w', 0, 'Húzd: szélesség'], ['h', 90, 'Húzd: magasság']].map(function (a) { return '<g class="ke-kn" data-d="' + a[0] + '"><title>' + a[2] + '</title><circle r="24" fill="transparent"/><circle r="13" class="ke-kc"/><path transform="rotate(' + a[1] + ')" d="M-3 -4L-7 0L-3 4M3 -4L7 0L3 4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>'; }).join('');
  function knob(d, x, y, u) { $('.ke-kn[data-d="' + d + '"]').setAttribute('transform', 'translate(' + f(x) + ' ' + f(y) + ') scale(' + Math.round(u * 1e4) / 1e4 + ')'); }
  function dims(u) {
    var x = g.xl - 26 * u, y = 26 * u, fs = 13 * u, W = g.W; knob('w', W, y, u); knob('h', x, -g.H, u);
    return '<g class="ke-dim" stroke-width="' + f(1.2 * u) + '"><path d="M0 ' + f(y) + 'H' + f(W) + 'M0 ' + f(y - 5 * u) + 'v' + f(10 * u) + 'M' + f(x) + ' 0V' + f(-g.H) + 'M' + f(x - 5 * u) + ' 0h' + f(10 * u) + '"/><text x="' + f(W / 2) + '" y="' + f(y + 4.5 * u) + '" class="ke-wl" stroke-width="' + f(8 * u) + '" font-size="' + f(fs) + '" text-anchor="middle">' + Math.round(W) + ' cm</text><text transform="translate(' + f(x - 8 * u) + ' ' + f(-g.H / 2) + ') rotate(-90)" font-size="' + f(fs) + '" text-anchor="middle">' + Math.round(g.H) + ' cm</text></g>';
  }
  function render(anim) {
    g = geo(q); if (hold) hold = false; else if (!AIM || AIM.w !== g.W || AIM.d !== g.D || AIM.h !== g.H) AIM = { W: g.W, D: g.D, H: g.H }; AIM.k = g.k; AIM.w = g.W; AIM.d = g.D; AIM.h = g.H; var t = fit();
    S.setAttribute('style', vars(q.c)); S.classList.toggle('grow', !!anim && !calm);
    $('.ke-body').innerHTML = draw(q, g, lit); $('.ke-dm').innerHTML = dims(t.u);
    S.setAttribute('aria-label', 'A te kályhád: ' + sum());
    K.classList.toggle('dimon', dimOn()); glide(view(t.v)); zoomUI(); K.classList.toggle('zl', (g.W - t.v[0]) / t.u > stage.clientWidth - 118);
    K.classList.toggle('paint', paint && (tab === 'csempe' || tab === 'szin'));
    $('.ke-dimt').textContent = (g.k ? 'ø ' + g.W : Math.round(g.W) + ' × ' + Math.round(g.D)) + ' × ' + Math.round(g.H) + ' cm' + (q.bl || q.br ? ' + padka' : ''); $('.ke-cnt').textContent = ' · kb. ' + count(q, g) + ' csempe';
    $('.ke-mk').textContent = 'Csempe: ' + MK[q.mk].n;
    $('[data-a="undo"]').disabled = !hist.length;
  }
  function sum() { return MOT[q.m][0].toLowerCase() + ' csempe, ' + COL[q.c][0].toLowerCase() + ', ' + Math.round(g.W) + ' cm széles, ' + Math.round(g.D) + ' cm mély, ' + Math.round(g.H) + ' cm magas'; }

  /* ---------- mentés a címbe és a böngészőbe ---------- */
  function enc() { return KEYS.map(function (k) { return q[k].toString(36); }).join('') + Object.keys(q.o).map(function (k) { var o = q.o[k], p = k.slice(1).split('.'); return k[0] + (+p[0]).toString(36) + (+p[1]).toString(36) + (o[0] === null ? '_' : o[0].toString(36)) + (o[1] === null ? '_' : o[1].toString(36)); }).join(''); }
  var MAX = { s: 3, up: 5, mk: 11, bj: 13, bl: 2, br: 2, ni: 5, m: 25, c: 23, base: 5, door: 5, top: 7, pat: 7, m2: 25, c2: 23, cor: 5, cap: 6, fin: 5, belt: 10, dc: 23, ds: 4 };
  function dec(t, ver) {
    var old = ver === 1, ks = old ? V1 : ver < 4 ? KEY3 : ver < 5 ? KEY4 : KEYS, L = ks.length; if (!t || !/^[0-9a-z_]+$/.test(t) || t.length < L) return null;
    var o = mk({}); for (var i = 0; i < L; i++) { o[ks[i]] = parseInt(t[i], 36); if (!(o[ks[i]] >= 0)) return null; } if (old) { o.dc = Math.min(23, o.c); o.ds = 1; }
    for (var k in MAX) if (o[k] > MAX[k]) return null;
    for (i = L; i + 5 <= t.length; i += 5) { if (!/[a-i]/.test(t[i])) return null; var m = t[i + 3] === '_' ? null : parseInt(t[i + 3], 36), c = t[i + 4] === '_' ? null : parseInt(t[i + 4], 36); if ((m === null || m <= 25) && (c === null || c <= 23)) o.o[t[i] + parseInt(t[i + 1], 36) + '.' + parseInt(t[i + 2], 36)] = [m, c]; }
    if (ver < 3) { var z = OLD[o.s]; if (o.s !== 1) o.o = {}; o.w = Math.round(o.w * z / 11.35); o.d = Math.round(o.d * z / 11.35); o.h = Math.round(o.h * z / 22.7); o.s = 0; } // korábbi linkek
    for (k in REP) if (REP[k][o[k]]) o[k] = REP[k][o[k]]; // kivezetett díszek helyett a legközelebbi, amit gyártanak
    if (o.mk === 0 && o.s === 0 && o.up !== KER) { // gyűrt csempe csak 34 és 45,4 cm magasban van az árlistán
      if (o.m === 19) { o.s = 1; o.h = Math.max(1, Math.round(o.h * 22.7 / 34.05)); } if (o.m2 === 19 && !o.s) o.m2 = 0;
      if (!o.s) for (k in o.o) if (o.o[k][0] === 19) o.o[k][0] = null; if (o.s) o.o = {};
    }
    return norm(o);
  }
  function fromHash() { var h = location.hash.match(/^#k([2345]?)=(.+)$/); return h && dec(h[2], +(h[1] || 1)); }
  function keep() { var t = enc(); try { localStorage.setItem('parazslo-kalyha5', t); } catch (e) { } try { history.replaceState(null, '', '#k5=' + t); } catch (e) { } }
  function push() { hist.push(JSON.stringify(q)); if (hist.length > 60) hist.shift(); }
  function change(fn, anim) { push(); fn(); norm(q); render(anim); panel(); keep(); }

  /* ---------- kezelőpanel ---------- */
  var P = $('.ke-panel');
  function mini(p, z) {
    p = norm(copy(p)); var h = geo(p), w = h.cx + 26 - h.xl, v = [h.xl - 8, -h.T - 6, w + 14, h.T + 14], m = h.W * .5, a = h.W + h.D * KX + 14;
    var cy = h.y2 + capY(p);
    if (z === 'cap') v = [h.W - 28, -cy - 28, 50, 50]; if (z === 'fin') v = [m - 28, -h.y2 - finY(p) - 32, 56, 56]; if (z === 'belt') v = [h.W - 52, -h.y2 - 16, 60, 60];
    if (z === 'top') v = [-8, -Math.max(h.T, h.y2 + 40) - 3, a, a];
    if (z === 'ds') v = [m - 38, -h.dy - 66, 76, 76];
    if (z === 'base') v = [-10, 6 - a + 8, a + 4, a + 4];
    if (z === 'cor') v = [h.W - 34, -h.b - 58, 60, 60];
    if (z === 'ni') { var ne = Math.max(h.n.w, h.n.h, 26) + 14; v = [h.n.x + h.n.w / 2 - ne / 2, -h.n.y - h.n.h / 2 - ne / 2, ne, ne]; }
    if (z === 'door') { var dw = h.dw, dh = h.dh, e = Math.max(dw, dh) + 14; v = [m - e / 2, -(h.dy + dh / 2) - e / 2, e, e]; }
    return '<svg viewBox="' + v.map(f).join(' ') + '" style="' + vars(p.c) + '" aria-hidden="true">' + draw(p, h, false, true).replace(/ data-[pk]="[^"]*"/g, '') + '</svg>';
  }
  function chip(attr, on, img, t, dis, mk) { return '<button type="button" class="ke-ch" ' + attr + ' aria-pressed="' + !!on + '"' + (dis ? ' disabled' : '') + '><span class="ke-im">' + img + '</span><span class="ke-t">' + t + '</span>' + (mk ? '<span class="ke-m">' + mk + '</span>' : '') + '</button>'; }
  // ki gyártja: telefonon az első név, nagy képernyőn mind
  function who(m) { var a = makers(m); if (!a.length) return 'Egyedi'; if (a.indexOf(q.mk) > 0) { a.splice(a.indexOf(q.mk), 1); a.unshift(q.mk); } var n = a.map(function (i) { return MK[i].s; }); return '<span class="lg">' + n.join(', ') + '</span><span class="sm">' + (n.length > 1 && (n[0] + n.length).length > 10 ? n.length + ' gyártó' : n[0] + (n.length > 1 ? ' +' + (n.length - 1) : '')) + '</span>'; }
  function seg(attr, items, val) { return '<div class="ke-seg" role="group">' + items.map(function (t, i) { return '<button type="button" ' + attr + '="' + i + '" aria-pressed="' + (i === val) + '">' + t + '</button>'; }).join('') + '</div>'; }
  var styHTML = '';
  function part(k, v) {
    var p = copy(q); p.bl = p.br = p.up = 0; if (k !== 'ni') p.ni = 0; p.o = {}; p.h = 0; p.d = 5; p.w = 8;
    if (k === 'top') p.cap = p.fin = 0; if (k === 'cap') p.fin = 0;
    p.bj = 5; if (k === 'up') { p.w = 9; p.h = Math.round(165 / (v === KER ? KV : sv(p))); p.belt = 0; } if (k === 'ni') p.h = Math.round(190 / sv(p));
    if (k === 'bench') { p.bl = BEN[v][0]; p.br = BEN[v][1]; } else p[k] = v; return mini(p, k);
  }
  // melyik gyártó idoma, milyen magas
  function whose(k, v) {
    var t = copy(q); t[k] = v; var e = k === 'top' && (v === 0 || v === 7) ? el(q, v ? 'hu' : 'mi') : k === 'base' && v > 3 ? el(q, v === 5 ? 'la' : 'lb') : k === 'belt' && v > 3 ? el(t, 'fr') : null, a = ORN[k] && ORN[k][v];
    if (e) return MK[e.i].s + (e.x ? '' : ', ' + cm(e.h));
    if (a) { var m = maker(q, k, v); return MK[m].s + (a.length > 1 ? ' +' + (a.length - 1) : ''); }
    return ORN[k] ? '&nbsp;' : '';
  }
  function cm(n) { return String(Math.round(n * 10) / 10).replace('.', ',') + ' cm'; }
  function panel() {
    var key = tab + mode + (grp[tab] || ''), fresh = P.dataset.key !== key, h = '', l = lim(q), sx = !fresh && P.firstChild ? P.querySelector('.ke-rail') && P.querySelector('.ke-rail').scrollLeft : 0, foc = document.activeElement && P.contains(document.activeElement) ? document.activeElement.getAttribute('data-f') : null;
    if (tab === 'stilus') { styHTML = styHTML || STY.map(function (s) { return mini(s[1]); }); h = '<div class="ke-rail">' + STY.map(function (s, i) { return chip('data-sty="' + i + '" data-f="s' + i + '"', false, styHTML[i], s[0], 0, MK[s[1].mk].s); }).join('') + '</div>'; }
    if (tab === 'meret') {
      h = '<div class="ke-size">' + (g.k ? [['w', 'Átmérő', g.W]] : [['w', 'Szélesség', Math.round(g.W)], ['d', 'Mélység', Math.round(g.D)]]).concat([['h', 'Magasság', Math.round(g.H)]]).map(function (a) {
        return '<div class="ke-st"><span>' + a[1] + '</span><button type="button" data-n="' + a[0] + '" data-v="-1" data-f="' + a[0] + '-" aria-label="' + a[1] + ' csökkentése"' + (q[a[0]] <= l[a[0]][0] ? ' disabled' : '') + '>−</button><output>' + a[2] + ' cm</output><button type="button" data-n="' + a[0] + '" data-v="1" data-f="' + a[0] + '+" aria-label="' + a[1] + ' növelése"' + (q[a[0]] >= l[a[0]][1] ? ' disabled' : '') + '>+</button></div>';
      }).join('') + (g.k ? '<p class="ke-nt">A kerek kályhához 34 cm magas, íves csempe jár, körben 12 darab.</p>' : (MK[q.mk].f.length > 1 ? '<div class="ke-st ke-fm"><span>Csempe, cm</span>' + seg('data-s', MK[q.mk].f.map(function (a) { return a.slice(0, 2).map(function (n) { return MK[q.mk].f.length > 2 ? 0 : String(n).replace('.', ','); }).join(' × '); }).map(function (t, i) { return t[0] === '0' ? String(Math.round(MK[q.mk].f[i][1] * 10) / 10).replace('.', ',') : t; }), q.s) + '</div>' : '<p class="ke-nt">' + MK[q.mk].n + ': ' + (MK[q.mk].x ? 'csempeméretet nem közöl, 22 cm-rel rajzoljuk.' : MK[q.mk].f[0].slice(0, 2).join(' × ').replace(/\./g, ',') + ' cm-es csempe.') + '</p>')) + '</div>';
    }
    if (tab === 'csempe' || tab === 'szin') {
      var cs = tab === 'csempe', ms = cs ? [4, 0, 1, 3] : [0, 1, 2, 3]; h = seg('data-mode', ms.map(function (i) { return [cs ? 'Minta' : 'Alap', 'Kísérő', 'Díszek', 'Egyenként', 'Gyártó'][i]; }), ms.indexOf(mode)) + '<div class="ke-rail' + (mode === 4 ? ' mk' : '') + '">';
      if (cs && mode === 1) h += PATN.map(function (n, i) { return chip('data-pat="' + i + '" data-f="p' + i + '"', q.pat === i, '<svg viewBox="0 0 60 60" aria-hidden="true">' + rep(5, function (r) { return rep(5, function (c) { return '<rect x="' + c * 12 + '" y="' + (48 - r * 12) + '" width="11" height="11" fill="' + (alt(i, r, c, 5, 5) ? '#B0102A' : '#D8CFC0') + '"/>'; }); }) + '</svg>', n); }).join('') + '<i class="ke-sep"></i>';
      if (cs && mode === 4) h += MK.map(function (k, i) { var F = k.f[k.f.length - 1], H = F[1] / F[0] * 100, r = H < 140 ? 100 : H < 250 ? 200 : H < 350 ? 300 : 400, m = r === 100 ? k.m[0] : F[2][0]; return chip('data-k="' + i + '" data-f="k' + i + '"', q.mk === i, '<svg viewBox="-3 -3 106 ' + Math.round(H + 6) + '" style="' + vars(q.c) + '" aria-hidden="true"><use href="#ke-m' + tileM(m, r) + '" width="100" height="' + r + '" transform="scale(1 ' + f3(H / r) + ')"/></svg>', k.s, 0, k.p === 1 ? 'Árlista' : k.p ? 'Lejes ár' : 'Ajánlatra'); }).join('');
      else if (cs) {
        var mine = allow(q), all = MOT.map(function (m, i) { return i; }), set = mode === 0 ? (g.k ? mine : mine.concat(all.filter(function (i) { return mine.indexOf(i) < 0 && MK[q.mk].m.indexOf(i) >= 0; }))) : mine, rest = g.k ? [] : all.filter(function (i) { return set.indexOf(i) < 0 && (mode === 0 || (sh(q) === 100 && !makers(i).length)); }).sort(function (a, b) { return (makers(a).length ? 0 : 1) - (makers(b).length ? 0 : 1) || a - b; });
        var one = function (i) { return chip('data-m="' + i + '" data-f="m' + i + '"', paint ? brush[0] === i : mode === 1 ? q.pat && q.m2 === i : q.m === i, '<svg viewBox="-2 -2 104 104" style="' + vars(mode === 1 ? q.c2 : q.c) + '" aria-hidden="true"><use href="#ke-m' + i + '" width="100" height="100"/></svg>', MOT[i][0], 0, who(i)); };
        h += set.map(one).join('') + (rest.length ? '<i class="ke-sep"></i>' + rest.map(one).join('') : '');
      }
      else h += COL.map(function (c, i) { return '<button type="button" class="ke-ch ke-sw" title="' + c[0] + '" aria-label="' + c[0] + '" data-c="' + i + '" data-f="c' + i + '" aria-pressed="' + (paint ? brush[1] === i : mode === 1 ? !!q.pat && q.c2 === i : mode === 2 ? q.dc === i : q.c === i) + '"><span class="ke-im"><svg viewBox="-2 -2 104 104" style="' + vars(i) + '" aria-hidden="true"><use href="#ke-m0" width="100" height="100"/></svg></span></button>'; }).join('');
      h += '</div>';
    }
    if (tab === 'reszek' || tab === 'disz') {
      var list = tab === 'reszek' ? PARTS : DECO, G = list.filter(function (x) { return x[0] === grp[tab]; })[0], cur = G[0] === 'bench' ? benchOf(q) : q[G[0]];
      h = '<div class="ke-sub">' + list.map(function (x) { return '<button type="button" data-g="' + x[0] + '" data-f="g' + x[0] + '" aria-pressed="' + (x === G) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="ke-rail">' + G[2].map(function (n, i) { return !n ? '' : chip('data-r="' + G[0] + '" data-v="' + i + '" data-f="' + G[0] + i + '"', cur === i, part(G[0], i), n, 0, whose(G[0], i)); }).join('') + '</div>';
    }
    P.innerHTML = h; P.dataset.tab = tab; P.dataset.key = key; var ra = $('.ke-rail', P); if (ra) { ra.scrollLeft = sx || 0; var on = fresh && !(tab === 'csempe' && mode === 1) && $('[aria-pressed="true"]', ra); if (on) ra.scrollLeft = on.offsetLeft - ra.clientWidth / 2 + on.offsetWidth / 2; }
    if (foc) { var e = P.querySelector('[data-f="' + foc + '"]'); if (e) e.focus({ preventScroll: true }); }
    $$('.ke-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab && (opened || !small.matches)); });
    hint();
  }
  function hint() { $('.ke-hint').textContent = !paint ? '' : tab === 'csempe' ? 'Válassz mintát, aztán húzd az ujjad a csempéken.' : tab === 'szin' ? 'Válassz színt, aztán húzd az ujjad a csempéken.' : ''; }
  function setMode(m) { mode = m; paint = m === 3 && (tab === 'csempe' || tab === 'szin'); K.classList.toggle('paint', paint); }
  function open(t, g1) { tab = t; if (g1) grp[t] = g1; setMode(t !== 'csempe' && mode === 4 || t === 'csempe' && mode === 2 || t !== 'csempe' && t !== 'szin' ? 0 : mode); if (small.matches) drawer(true); else panel(); }
  var toastT = 0; function toast(t) { var e = $('.ke-toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove('on'); }, 2600); }

  P.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.sty) return change(function () { q = copy(STY[+d.sty][1]); Z = 1; C = null; }, true);
    if (d.n) return change(function () { q[d.n] += +d.v; });
    if (d.s) { if (+d.s === q.s) return; return change(function () { resize(q, function () { q.s = +d.s; }); clean(q); if (sv(q) > 50 && (g.bl || g.brc)) toast('Ilyen magas csempéből padkát nem rajzolunk.'); }, true); }
    if (d.mode) { setMode((tab === 'csempe' ? [4, 0, 1, 3] : [0, 1, 2, 3])[+d.mode]); if (small.matches) render(); return panel(); }
    if (d.g) { grp[tab] = d.g; return panel(); }
    if (d.k) { if (+d.k === q.mk) return; return change(function () { var r = g.k; setMk(q, +d.k); toast(MK[q.mk].n + ', ' + MK[q.mk].t + (r && !q.up ? '. Kerek kályhához nem találtunk náluk csempét.' : '')); }, true); }
    if (d.pat) return change(function () { q.pat = +d.pat; if (q.pat && q.m2 === q.m && q.c2 === q.c) { var a = allow(q).filter(function (m) { return m !== q.m; }); if (a.length) q.m2 = a.indexOf(0) >= 0 ? 0 : a[0]; else q.c2 = q.c === 3 ? 0 : 3; } });
    if (d.m) { if (paint) { brush[0] = +d.m; return panel(); } return change(function () { if (mode === 1) { q.m2 = +d.m; if (!q.pat) q.pat = 1; } else { q.m = +d.m; var a = makers(q.m); if (a.length && a.indexOf(q.mk) < 0) { var k = q.m; setMk(q, a[0]); q.m = k; toast('Gyártja: ' + MK[q.mk].n + '. Átváltottunk rájuk.'); } fitS(q); clean(q); } wipe(0); }); }
    if (d.c) { if (paint) { brush[1] = +d.c; return panel(); } return change(function () { var n = +d.c; if (mode === 2) { q.dc = n; if (!(q.cor || q.cap || q.fin || q.belt || q.ni || q.base > 3)) toast('Díszt a Díszek fülön tehetsz rá.'); return; } if (mode === 1) { q.c2 = n; if (!q.pat) q.pat = 1; } else { if (q.c2 === q.c) q.c2 = n; if (q.dc === q.c) q.dc = n; q.c = n; } wipe(1); }); }
    if (d.r === 'belt' && g.k && +d.v && +d.v !== 6) toast('Kerek kályhához csak íves mákvirágos frízt találtunk.');
    if (d.r) return change(function () {
      var v = +d.v; if (d.r === 'bench') { q.bl = BEN[v][0]; q.br = BEN[v][1]; } else q[d.r] = v;
      if (d.r === 'up') {
        var was = g.k; q.up = was ? KER : 0; var H = q.h * sv(q); q.up = v;
        if (v === KER && !was) { q.o = {}; if (q.mk !== 0 && q.mk !== 11) { q.mk = 0; q.s = 0; toast('Íves csempét a Szentesi árlistáján találtunk, átváltottunk rájuk.'); } }
        if (was && v !== KER) q.w = Math.max(q.w, 9);
        q.h = Math.round(H / sv(q)); if (v && v !== KER) q.h = Math.max(q.h, Math.round((v === 4 ? 180 : 140) / sv(q))); clean(q);
      }

      if (g.k && (d.r === 'cap' || d.r === 'cor' || d.r === 'bench') && v) toast('Kerek kályhára ez nem tehető.');
      if (d.r === 'ni' && v) { norm(q); while (!geo(q).nok && q.h < lim(q).h[1]) q.h++; if (!geo(q).nok) { q.ni = 0; toast('Ide most nem fér. Válassz magasabb kályhát.'); } }
      if (d.r === 'cap' && v && q.dc === q.c) q.dc = q.c === 1 ? 0 : 1;
    });
  });
  function wipe(i) { Object.keys(q.o).forEach(function (k) { q.o[k][i] = null; if (q.o[k][0] === null && q.o[k][1] === null) delete q.o[k]; }); }
  $('.ke-mk').addEventListener('click', function () { tab = 'csempe'; setMode(4); if (small.matches) drawer(true); else panel(); });
  $('.ke-cl').addEventListener('click', function () { drawer(false); });
  $('.ke-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (small.matches && opened && b.dataset.tab === tab) drawer(false); else open(b.dataset.tab); });
  $('.ke-tabs').addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; var a = $$('.ke-tabs button'), i = (a.indexOf(document.activeElement) + d + a.length) % a.length; a[i].focus(); open(a[i].dataset.tab); });

  /* ---------- kéz a rajzon ---------- */
  function dab(el) {
    var k = el && el.getAttribute && el.getAttribute('data-k'); if (!k || k === drag.last) return; drag.last = k;
    var i = tab === 'csempe' ? 0 : 1, o = q.o[k] || [null, null]; if (o[i] === brush[i]) return;
    o[i] = brush[i]; q.o[k] = o; drag.did = true;
    var c = o[1] === null ? q.c : o[1]; if (o[0] !== null) el.setAttribute('href', '#ke-m' + tileM(o[0], sh(q))); if (i) el.setAttribute('style', vars(c) + ';--gv:' + pal[c].g);
  }
  // két ujj: nagyítás; egy ujj nagyított képen: mozgatás. A böngésző saját görgetését csak ilyenkor tiltjuk.
  S.addEventListener('touchmove', function (e) { if (e.cancelable && (e.touches.length > 1 || Z > 1.01 || paint || (drag && (drag.t === 'w' || drag.t === 'h')))) e.preventDefault(); }, { passive: false });
  function two() { var k = Object.keys(pts), r = stage.getBoundingClientRect(), a = pts[k[0]], b = pts[k[1]]; return { d: Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2 - r.left, y: (a[1] + b[1]) / 2 - r.top }; }
  S.addEventListener('pointerdown', function (e) {
    pts[e.pointerId] = [e.clientX, e.clientY]; var n = Object.keys(pts).length;
    if (n === 2) { if (drag && drag.did) { hist.push(drag.b); keep(); } drag = null; K.classList.remove('drag'); var t = two(); pinch = { d: t.d, z: Z, x: t.x, y: t.y }; try { S.setPointerCapture(e.pointerId); } catch (x) { } return; }
    if (n > 2) return; var kn = e.target.closest('.ke-kn');
    if (kn) { e.preventDefault(); S.setPointerCapture(e.pointerId); drag = { t: kn.dataset.d, x: e.clientX, y: e.clientY, v: q[kn.dataset.d], u: vb[2] / stage.clientWidth, b: JSON.stringify(q) }; K.classList.add('drag'); return; }
    drag = { t: 'tap', x: e.clientX, y: e.clientY, el: e.target, b: JSON.stringify(q), c: C && C.slice() };
    if (paint && e.target.closest('[data-k]')) { e.preventDefault(); drag.t = 'dab'; try { S.setPointerCapture(e.pointerId); } catch (x) { } drag.wait = e.pointerType === 'touch' ? e.target : null; if (!drag.wait) dab(e.target); }
  });
  stage.addEventListener('wheel', function (e) { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); var r = stage.getBoundingClientRect(); zoomAt(Z * Math.exp(-e.deltaY * .01), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  S.addEventListener('pointermove', function (e) {
    if (pts[e.pointerId]) pts[e.pointerId] = [e.clientX, e.clientY];
    if (pinch) { if (Object.keys(pts).length < 2) return; var t = two(), r = stage.getBoundingClientRect(); vb = [vb[0] - (t.x - pinch.x) / r.width * vb[2], vb[1] - (t.y - pinch.y) / r.height * vb[3], vb[2], vb[3]]; pinch.x = t.x; pinch.y = t.y; return zoomAt(pinch.z * t.d / pinch.d, t.x, t.y); }
    if (!drag) return;
    if (drag.t === 'dab') { if (drag.wait) { if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 6) return; var w0 = drag.wait; drag.wait = null; dab(w0); } return dab(document.elementFromPoint(e.clientX, e.clientY)); }
    if (drag.t === 'tap' && Z > 1.01 && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 8) { drag.t = 'pan'; drag.c = [vb[0] + vb[2] / 2, vb[1] + vb[3] / 2]; drag.x = e.clientX; drag.y = e.clientY; cancelAnimationFrame(raf); try { S.setPointerCapture(e.pointerId); } catch (x) { } }
    if (drag.t === 'pan') { var u = vb[2] / stage.clientWidth; C = [drag.c[0] - (e.clientX - drag.x) * u, drag.c[1] - (e.clientY - drag.y) * u]; return setVB(view(fit().v)); }
    if (drag.t === 'tap') return;
    var px = drag.t === 'w' ? e.clientX - drag.x : drag.y - e.clientY, l = lim(q)[drag.t], n = clamp(drag.v + Math.round(px * drag.u / (drag.t === 'w' ? HF : sv(q))), l[0], l[1]);
    if (n !== q[drag.t]) { q[drag.t] = n; drag.did = true; render(); if (tab === 'meret') panel(); }
  });
  function up(e) {
    delete pts[e.pointerId]; if (pinch) { if (!Object.keys(pts).length) pinch = null; return; }
    if (drag && drag.t === 'dab' && drag.wait && e.type === 'pointerup') dab(drag.wait);
    if (!drag) return; var d = drag; drag = null; K.classList.remove('drag');
    if (d.did) { hist.push(d.b); keep(); render(); return; }
    if (e.type !== 'pointerup' || d.t !== 'tap' || Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 10) return;
    var r = stage.getBoundingClientRect(), now = performance.now(); // dupla koppintás: közelebb, majd vissza
    clearTimeout(waitT); if (now - tapT < 320) { tapT = 0; return zoomAt(Z > 1.01 ? 1 : 2.6, e.clientX - r.left, e.clientY - r.top, true); } tapT = now;
    var p = d.el.closest('[data-p]'); if (!p) { if (small.matches && opened && !paint && Z <= 1.01) drawer(false); return; } p = p.getAttribute('data-p');
    var go = function () { if (p === 'tile') { if (tab !== 'csempe' && tab !== 'szin' || small.matches && !opened) open(tab === 'szin' ? 'szin' : 'csempe'); } else open(/^(cor|cap|fin|belt|ni)$/.test(p) ? 'disz' : 'reszek', p); };
    if (small.matches && !opened) waitT = setTimeout(go, 330); else go(); // a dupla koppintás nagyít, ne nyissa ki a fiókot
  }
  S.addEventListener('pointerup', up); S.addEventListener('pointercancel', up);

  /* ---------- anyagár: csak gombnyomásra számol ----------
     Csempe: Szentesi Cserépkályha árjegyzék, 2026. február 1-től, bruttó; 1 csempeegység = 5 500 Ft.
     Belső anyag: ugyanott, segédanyag-lista, 2022. ősz. Mennyiség: egy 4 × 2,5 × 7 csempés kályha anyaglistája (tuzvarazslo.ewk.hu) arányosítva. */
  var CU = 5500, RED = { 6: 1, 8: 1, 18: 1, 21: 1 }, PLAIN = { 0: 1, 1: 1, 2: 1, 18: 1 }, PAINT = { 6: 1, 11: 1, 17: 1 };
  function cost(q, g) {
    sz(q); var L = {}, own = [], round = g.k, M = MK[q.mk], tall = sh(q) !== 100, ref = 0, refOK = round || g.v < 50, lei = 0;
    // Szentesi árlista egységekben, a gyártó méretéhez legközelebbi csempével; ez a támpont a többieknél is
    var v3 = round ? 0 : g.v < 31 ? 0 : g.v < 40 ? 1 : 2;
    function unit(k, m) {
      if (k === 'm') { if (round) return g.W < 80 ? (m === 19 || m === 16 ? 2.5 : 1.7) : (m === 19 || m === 16 ? 2.6 : 1.8); if (v3) return [0, 1.5, 2][v3] + (m === 16 || m === 19 ? .8 : 0); return PLAIN[m] ? 1 : PAINT[m] ? 2.7 : 1.8; }
      return { fel: [.8, 1.2, 1.6][v3], sa: [1.5, 2.5, 3.5][v3], fr: 1.5, fs: 1.8, pk: round ? 2 : q.top === 0 ? 2 : 2.5, ps: q.top === 0 ? 2.5 : 3, fd: round ? 2 : .8, lb: round ? 2.5 : q.base === 5 ? 2 : 1.5, ls: 2, tc: 1.2, td: .5 }[k];
    }
    var KIND = { fr: 'fr', fs: 'fr', pk: topK(q), ps: topK(q), lb: baseK(q), ls: baseK(q) }, used = {}, felar = {};
    function from(k) { return KIND[k] ? el(q, KIND[k]) : { i: q.mk, own: 1 }; }
    function cash(k, m, i) {
      if (k === 'm' && !makers(m).length) return null; // egyedi minta: egyedi ár
      if (i === 0) return unit(k, m) * CU;
      if (i === 1) return k === 'm' ? (m === 0 || m === 18 ? 4465 : 8848) : k === 'tc' ? 6663 : k === 'td' ? 2268 : null;
      if (i === 2) { var hi = q.mk === 2 ? q.s : 0; if (k === 'm') return m === 0 || m === 1 || m === 18 ? [3366, 3556][hi] : null; return { fel: [3366, 3556][hi], sa: [6731, 7112][hi], fr: 3556, fs: 6223, pk: q.top === 0 ? 7112 : 8890, ps: 10668, lb: q.base === 5 ? null : 5334, ls: 7112, tc: 5334, td: 2845 }[k] || null; }
      return null;
    }
    function shade(c, i) { return i === 0 ? (RED[c] ? 1.1 : 1) : i === 2 ? 1 + ({ 3: 0, 9: 0, 10: 0, 1: 10, 2: 12, 5: 12, 6: 5, 0: 15, 7: 15, 11: 15, 12: 15, 13: 15, 14: 15 }[c] === undefined ? 20 : { 3: 0, 9: 0, 10: 0, 1: 10, 2: 12, 5: 12, 6: 5, 0: 15, 7: 15, 11: 15, 12: 15, 13: 15, 14: 15 }[c]) / 100 : 1; }
    function add(k, name, n, col, m) { var key = k === 'm' ? 'm' + m : k, e = L[key] = L[key] || { t: name, n: 0, s: 0, x: 0, r: 0 }, w = from(k), p = cash(k, m, w.i), f0 = shade(col, w.i); if (f0 > 1 && p !== null) felar[w.i] = 1; if (KIND[k]) used[KIND[k]] = w; if (!w.own) e.t = name + ' (' + MK[w.i].s + ')'; e.n += n; if (p === null) e.q = 1; else e.s += n * p * f0; e.r += n * unit(k, m) * CU; if (f0 > 1) e.x = 1; }
    var back = M.m.indexOf(0) >= 0 ? 0 : q.m, dim = round ? ', 34 cm' : tall ? ', ' + String(Math.round(g.v * 10) / 10).replace('.', ',') + ' cm' : '';
    function whole(a, n) { var m = tall || round ? (TALL[a[0]] ? a[0] : 0) : a[0]; add('m', MOT[m][0] + (round ? ' íves' : '') + ' csempe' + dim, n, a[1], m); }
    // egy fal n fél csempe széles; a két szélét a sarokcsempe adja
    function wall(key, nr, n, i0, i1, mul) {
      var nc = Math.ceil(n / 2); for (var r = 0; r < nr; r++) { var i = i0; for (; i + 1 < i1; i += 2) whole(key ? tileAt(q, key, r, Math.min(nc - 1, i >> 1), nr, nc) : [back, q.c], mul); if (i < i1) add('fel', 'Feles csempe', mul, q.c); }
    }
    var ring = function (t) { return 2 * (t.nw + t.nd); }, side = function (n) { return Math.ceil((n - 2) / 2); }, around = function (a, b) { return 2 * side(a) + 2 * side(b); };
    var area = 0, vol = 0, lid = 0;
    g.t.forEach(function (t, i) {
      var next = g.t[i + 1];
      if (round) {
        for (var r = 0; r < t.nr; r++) for (var c = 0; c < 12; c++) whole(c < 6 ? tileAt(q, 'a', r, c, t.nr, 6) : [back, q.c], 1);
        if (t.fr) add('fr', 'Íves frízelem', 12, q.dc); add('pk', 'Íves párkányelem', 12, q.c); add('fd', 'Íves fedőcsempe', 12, q.c);
        area += Math.PI * g.W * t.Ht / 1e4; vol += Math.PI * g.R * g.R * t.Ht / 1e6; return;
      }
      wall(t.k[0], t.nr, t.nw, 1, t.nw - 1, 1); wall(t.k[1], t.nr, t.nd, 1, t.nd - 1, 2); wall('', t.nr, t.nw, 1, t.nw - 1, 1); // elöl, kétoldalt, hátul
      add('sa', q.cor === 5 ? 'Íves sarokcsempe' : 'Sarokcsempe', 4 * t.nr, q.c);
      if (t.fr) { add('fr', 'Frízcsempe', around(t.nw, t.nd), q.dc); add('fs', 'Fríz sarokelem', 4, q.dc); }
      add('pk', 'Párkányelem', around(t.nw, t.nd), q.c); add('ps', 'Párkány sarokelem', 4, q.c);
      lid += (t.W * t.D - (next ? next.W * next.D : 0)) / U / U; area += ring(t) * HF * t.Ht / 1e4; vol += t.W * t.D * t.Ht / 1e6;
    });
    if (!round) add('fd', 'Fedőcsempe', Math.ceil(lid), q.c);
    [['e', g.bl], ['f', g.brc]].forEach(function (b) {
      if (!b[1]) return; wall(b[0], g.br, b[1], 0, b[1] - 1, 1); wall('', g.br, b[1], 0, b[1] - 1, 1); wall(b[0] === 'f' ? 'g' : '', g.br, q.d, 1, q.d - 1, 1); wall('', g.br, q.d, 1, q.d - 1, -1);
      add('sa', 'Sarokcsempe', 2 * g.br, q.c); area += 2 * b[1] * HF * g.bh / 1e4; vol += b[1] * HF * g.D * g.bh / 1e6;
    });
    // az ajtó és a középső elem helyére nem kell egész csempe
    var tw = round ? 19.4 : U, gap = Math.floor(g.dw / tw) * Math.floor(g.dh / g.v) + (q.ni && g.nok && !round ? Math.floor(g.n.w / U) * Math.floor(g.n.h / g.v) : 0); if (gap) whole([q.m, q.c], -gap);
    if (q.base > 3) {
      var per = round ? Math.ceil(Math.PI * g.W / 34.35) : 0, fw = q.w + g.bl + g.brc;
      if (round) add('lb', 'Íves lábazati elem', per, q.dc); else { add('lb', q.base === 5 ? 'Áttört lábazati csempe' : 'Lábazati csempe', around(fw, q.d), q.dc); add('ls', 'Lábazati sarokelem', 4, q.dc); }
    }
    add('tc', 'Tisztítócsempe', 2, q.c); add('td', 'Tisztítódugó', 2, q.c); if (!round) whole([back, q.c], -2);
    var ms = Object.keys(L).filter(function (k) { return /^m\d/.test(k); }).sort(function (a, b) { return L[b].n - L[a].n; });
    // levonás után mínuszba futó tétel a legnagyobbat csökkenti
    ms.forEach(function (k) { if (L[k].n < 0 && ms[0] !== k) { var b = L[ms[0]], f1 = (b.n + L[k].n) / b.n; b.n += L[k].n; b.s *= f1; b.r *= f1; L[k].n = 0; } });
    ms.concat('fel').forEach(function (k) { var e = L[k]; if (!e) return; if (e.n <= 0) { delete L[k]; return; } var n = Math.ceil(e.n * 1.05); e.s *= n / e.n; e.r *= n / e.n; e.n = n; }); // 5% tartalék
    var order = ms.concat(['fel', 'sa', 'fr', 'fs', 'pk', 'ps', 'fd', 'lb', 'ls', 'tc', 'td']).filter(function (k) { return L[k]; }), miss = 0, tiles1 = order.map(function (k) {
      var e = L[k], t = null; ref += e.r; if (e.q) { miss++; if (q.mk === 9 && /^m/.test(k) && makers(+k.slice(1)).length) t = String(e.n * 82).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0lei-től'; }
      return [e.t, e.n + ' db', e.q ? null : e.s, t];
    });
    // belső anyagok: a mintakályha fala 4,69 m², térfogata 0,82 m³
    var a = area / 4.69, b = vol / .82, up = Math.ceil, bricks = up(64 * b), foot = round ? Math.PI * g.W : 2 * (g.xr - g.xl + g.D);
    if (q.base === 0 || q.base === 2 || q.base === 3) bricks += up(foot * 12 * g.b / 1e6 * 400);
    var clay = Math.ceil(400 * a / 25) * 25, sand = Math.ceil(.25 * a * 20) / 20, inner = [
      ['Samott-tégla, 6,4 cm vastag', up(20 * b), 'db', 1390], ['Samott-tégla, 4 cm vastag', up(10 * b), 'db', 1100], ['Samottlap, 50 × 37,5 cm', Math.max(2, up(2 * b)), 'db', 7400], ['Kisméretű tégla', bricks, 'db', 280], ['Hódfarkú cserép', up(70 * a), 'db', 300],
      ['Kályhásagyag', clay, 'kg', 100], ['Homok', sand, 'm³', 13000], ['Kályhásdrót', up(2.5 * a) / 2, 'kg', 900], ['Samotthabarcs, 20 kg', up(b), 'zsák', 5300], ['Fugázópor, 2 kg', up(a / 2), 'doboz', 13000]
    ].map(function (x) { return [x[0], String(x[1]).replace('.', ',') + ' ' + x[2], x[1] * x[3]]; });
    var glass = !ash(q), dp = [[26670, 36830], [33020, 43180], [57150, 59690], [38000, 38000], [99990, 99990]][q.ds][+glass], px = round ? 20 : g.cx - g.l.x - g.l.W, pipe = Math.max(1, up(px / 50));
    var iron = [['Tűztérajtó, ' + String(g.dw).replace('.', ',') + ' × ' + String(g.dh).replace('.', ',') + ' cm', '1 db', dp]]; if (!glass) iron.push(['Hamuajtó, 26 × 11 cm', '1 db', 12700]);
    iron.push(['Rostély', '1 db', q.ds ? 13000 : 6500], ['Füstcső, 50 cm', pipe + ' db', pipe * 10390], ['Falhüvely és rozetta', '1 készlet', 6370], ['Tömítőzsinór', '1 db', 1200]);
    [['top', !(q.top === 0 || q.top === 7)], ['cor', !round && q.cor !== 5], ['cap', !round], ['fin', 1], ['belt', q.belt < 4 && !round], ['ni', g.nok && !round]].forEach(function (a) {
      var k = a[0], v = q[k], m = maker(q, k, v); if (!v || !a[1] || m === null) return; var n = k === 'top' ? TOP[v][0] : DECO.filter(function (x) { return x[0] === k; })[0][2][v]; own.push((k === 'cap' ? '4 ' : '') + n.toLowerCase() + ' (' + MK[m].s + ')');
    });
    if (q.bl || q.br) own.push('a padka fedlapja'); if (q.base === 1) own.push('kályhalábak (Költő) és vaskeret');
    var G = [['Kályhacsempe', tiles1], ['Belső anyagok', inner], ['Ajtó és szerelvények', iron]].map(function (x) { return { t: x[0], r: x[1], s: x[1].reduce(function (m, y) { return m + y[2]; }, 0) }; });
    return { felar: felar, used: used, g: G, own: own, miss: miss, all: miss === order.length, ref: refOK && miss > 2 ? ref : 0, red: order.some(function (k) { return L[k].x && !L[k].q; }), s: G.reduce(function (m, x) { return m + x.s; }, 0) };
  }
  function ft(n, to) { to = to || 100; return String(Math.round(n / to) * to).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0Ft'; }
  var D = document.querySelector('.ke-calc'), last = null;
  // hogyan illenek össze a méretek
  function fits(r) {
    var F = sz(q), o = ['Csempe: ' + (g.k ? 'íves, 34 cm magas' : MK[q.mk].x ? 'a gyártó méretet nem közöl, 22 × 22 cm-rel számoltunk' : cm(F[0]).slice(0, -3) + ' × ' + cm(F[1])) + '.'];
    Object.keys(r.used).forEach(function (k) {
      var e = r.used[k], n = NEV[k].charAt(0).toUpperCase() + NEV[k].slice(1) + ': ';
      if (e.own) o.push(n + (e.x ? 'náluk van, a méretet nem közlik, ' + cm(e.h) + '-rel rajzoltuk.' : cm(e.h) + ' magas, a csempéhez való.'));
      else o.push(n + MK[e.i].n + ', ' + cm(e.h) + ' magas, ' + (e.d === 0 ? 'szélességre pontosan illik.' : e.d > 0 ? 'darabonként ' + e.d + ' mm-t kell vágni rajta.' : 'a fugája ' + -e.d + ' mm-rel szélesebb lesz.'));
    });
    if (Object.keys(r.used).some(function (k) { return !r.used[k].own; })) o.push('Két gyártó máza ritkán egyforma. Kérj mindkettőtől színmintát.');
    return '<div class="ke-fit"><h3>Méretek összehangolva</h3><ul>' + o.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
  }
  function cell(y) { return y[2] === null ? y[3] || 'ajánlatra' : ft(y[2]); }
  var SRC = { 0: 'Csempe: <a href="https://www.szentesicserepkalyha.hu/termekek/KALYHACSEMPE/ARLISTA" rel="noopener">Szentesi árlista</a>, 2026. február.', 1: 'Csempe: <a href="https://orbankalyha.hu/termekkategoria/kalyhacsempek-kandallocsempek/nadasd-keramia-kalyhacsempek/" rel="noopener">Orbán Cserépkályhabolt</a> bolti árai, 2026. december.', 2: 'Csempe: <a href="https://www.kalyhahaz.hu/kalyhacsempe/" rel="noopener">Kályhaház árlista</a>, 2025. január, ma több lehet.', 9: 'Csempe: a <a href="https://teracota.ro/categorie-produs/alte-articole/placi-de-teracota/" rel="noopener">gyártó webáruházában</a> 82–88 lej darabja, forintra nem váltottuk át.' };
  function price() {
    var r = last = cost(q, g), M = MK[q.mk]; $('.ke-cb', D).innerHTML = '<p class="ke-tot"><span>' + (r.all ? 'Anyagár csempe nélkül, bruttó' : r.miss ? 'Anyagár az ajánlatra váró tételek nélkül, bruttó' : 'Anyagár összesen, bruttó') + '</span><strong>kb. ' + ft(r.s, 10000) + '</strong></p><p class="ke-csum">Csempe: <a href="' + M.u + '" rel="noopener">' + M.n + '</a>, ' + M.t + '<br>' + $('.ke-dimt').textContent + ' · ' + MOT[q.m][0].toLowerCase() + ', ' + COL[q.c][0].toLowerCase() + '</p>' +
      (r.ref ? '<p class="ke-own">' + (M.p === 2 ? '<b>A gyártó lejben árulja a csempét,</b> a sarkot és a párkányt ajánlatra. ' : r.all ? '<b>' + M.n + ' ajánlatra ad árat.</b> ' : '<b>Néhány elemnek nincs nyilvános ára.</b> ') + 'Támpont: ennyi csempe a Szentesi árlistáján kb. ' + ft(r.ref, 10000) + ' lenne.</p>' : r.all ? '<p class="ke-own"><b>' + M.n + ' ajánlatra ad árat.</b> Ezzel a darabszámmal már tudsz kérni.</p>' : '') +
      r.g.map(function (x) { return '<table><caption><span>' + x.t + '</span><b>' + (x.s ? ft(x.s, 1000) : 'ajánlatra') + '</b></caption><tbody>' + x.r.map(function (y) { return '<tr><th scope="row">' + y[0] + '</th><td>' + y[1] + '</td><td>' + cell(y) + '</td></tr>'; }).join('') + '</tbody></table>'; }).join('') +
      (r.own.length ? '<p class="ke-own"><b>Nincs az összegben, erre kérj ajánlatot:</b> ' + r.own.join(', ') + '.</p>' : '');
    $('.ke-cb', D).insertAdjacentHTML('beforeend', fits(r)); var don = Object.keys(r.used).map(function (k) { return r.used[k]; }).filter(function (e) { return !e.own && SRC[e.i]; }).map(function (e) { return e.i; }).filter(function (i, n, a) { return a.indexOf(i) === n; }).map(function (i) { return ' ' + SRC[i].replace('Csempe:', MK[i].s + ' idomok:'); }).join('');
    $('.ke-src', D).innerHTML = SRC[q.mk] || M.n + ' honlapján nem találtunk árat.'; $('.ke-src', D).innerHTML += don;
    $('.ke-red', D).textContent = [r.felar[0] ? 'A Szentesi vörös, terrakotta és mályva mázát 10%-os felárral számoltuk.' : '', r.felar[2] ? 'A Kályhaház színfelárát beleszámoltuk. Ahol a szín nincs a listájukon, a legmagasabb, 20%-os felárral számoltunk.' : ''].filter(Boolean).join(' ');
    $('.ke-red', D).hidden = !r.red; if (D.showModal) D.showModal(); else D.setAttribute('open', ''); D.scrollTop = 0; $('.ke-cs', D).scrollTop = 0;
  }
  function plain() { return 'Kályhám anyagára: kb. ' + ft(last.s, 10000) + (last.all ? ' csempe nélkül' : last.miss ? ' az ajánlatra váró tételek nélkül' : '') + '\nCsempe: ' + MK[q.mk].n + ', ' + MK[q.mk].t + '\n' + $('.ke-dimt').textContent + '\n' + last.g.map(function (x) { return '\n' + x.t + ': ' + (x.s ? ft(x.s, 1000) : 'ajánlatra') + '\n' + x.r.map(function (y) { return '- ' + y[0] + ': ' + y[1] + ', ' + cell(y); }).join('\n'); }).join('\n') + (last.own.length ? '\n\nNincs benne: ' + last.own.join(', ') : '') + '\n\nBecslés, nem ajánlat. Munkadíj, szállítás és kémény nélkül.\n' + link(); }
  function shut() { if (D.close) D.close(); else D.removeAttribute('open'); }
  $('.ke-price').addEventListener('click', price);
  D.addEventListener('click', function (e) {
    if (e.target === D || e.target.closest('[data-x]')) return shut(); var b = e.target.closest('[data-copy]'); if (!b) return;
    copyText(plain()).then(function () { b.textContent = 'Másolva'; }, function () { b.textContent = 'Nem sikerült a másolás'; }).then(function () { setTimeout(function () { b.textContent = 'Lista másolása'; }, 2200); });
  });

  /* ---------- gombok ---------- */
  function link() { return location.href.split('#')[0] + '#k5=' + enc(); }
  function copyText(t) { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t); return Promise.reject(); }
  K.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
    if (a === 'undo' && hist.length) { q = JSON.parse(hist.pop()); render(); panel(); keep(); }
    if (a === 'zi' || a === 'zo') zoomAt(a === 'zi' ? Z * 1.7 : Z / 1.7, stage.clientWidth / 2, stage.clientHeight * (Z > 1.01 ? .5 : .55), true);
    if (a === 'zt') zoomAt(Z > 1.01 ? 1 : 2.2, stage.clientWidth / 2, stage.clientHeight * .5, true);
    if (a === 'dice') change(function () {
      var R = function (n) { return Math.floor(Math.random() * n); }, some = function (n, p) { return Math.random() < p ? 1 + R(n) : 0; }, n = mk({}), k; n.mk = R(12); n.s = R(MK[n.mk].f.length); k = 22.7 / sv(n); var pk = function () { var a = allow(n); return a[R(a.length)]; };
      n.w = 6 + R(8); n.d = 4 + R(4); n.h = Math.round((6 + R(4)) * k); n.up = some(5, .6); if (n.up === KER) { if (n.mk !== 0 && n.mk !== 11) n.up = 1; else n.h = 4 + R(2); } n.c = R(24); n.m = pk(); n.m2 = pk(); n.c2 = R(2) ? n.c : R(24); n.dc = R(2) ? n.c2 : R(24); n.pat = some(7, .5);
      var O = function (k, p) { var a = opts(k); return Math.random() < p ? a[1 + R(a.length - 1)] : 0; }, to = opts('top'); n.top = to[R(to.length)]; n.base = R(6); n.door = R(6); n.ds = R(5); var b = BEN[some(5, .35)]; n.bl = b[0]; n.br = b[1]; n.cor = O('cor', .4); n.cap = O('cap', .4); n.fin = O('fin', .3); n.belt = O('belt', .4); n.ni = O('ni', .35); q = n; Z = 1; C = null;
    }, true);
    if (a === 'link') {
      var u = link(); if (navigator.share) navigator.share({ title: 'A kályhám', text: 'Ezt a kályhát raktam össze:', url: u }).catch(function () { });
      else copyText(u).then(function () { toast('A linket kimásoltam. Illeszd be bárhová.'); }, function () { toast('A link a böngésző címsorában van.'); });
    }
    if (a === 'img') save();
  });
  function save() {
    var r = stage.getBoundingClientRect(), k = 1600 / Math.max(r.width, r.height), W = Math.round(r.width * k), H = Math.round(r.height * k), t = fit(true), c = S.cloneNode(true);
    $$('.ke-dim,.ke-kn', c).forEach(function (n) { n.remove(); }); c.classList.remove('grow');
    var fc = lit ? '#241B16' : '#EFE8DC', lc = lit ? 'rgba(243,232,214,.3)' : 'rgba(22,20,18,.35)';
    $$('.ke-floor', c).forEach(function (n) { n.setAttribute('fill', fc); }); $$('.ke-line', c).forEach(function (n) { n.setAttribute('stroke', lc); });
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('viewBox', t.v.join(' ')); c.setAttribute('width', W); c.setAttribute('height', H);
    c.insertAdjacentHTML('afterbegin', defs.innerHTML);
    var im = new Image(), src = new XMLSerializer().serializeToString(c);
    im.onload = function () {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d'); x.fillStyle = lit ? '#17120F' : '#FAF8F5'; x.fillRect(0, 0, W, H); x.drawImage(im, 0, 0, W, H);
      x.fillStyle = lit ? '#F3E8D6' : INK; x.textBaseline = 'top'; x.font = '300 ' + Math.round(W * .045) + 'px "Noto Serif Display", Georgia, serif'; x.fillText('Parázsló', W * .04, W * .035);
      x.font = '400 ' + Math.round(W * .02) + 'px "Inter Tight", Arial, sans-serif'; x.fillText('parazslo.hu · ' + $('.ke-dimt').textContent + ' · Csempe: ' + MK[q.mk].n, W * .04, W * .1);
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
  var saved = null; try { ['5', '4', '3', '2', ''].some(function (n) { saved = dec(localStorage.getItem('parazslo-kalyha' + n), +(n || 1)); return saved; }); } catch (e) { }
  q = fromHash() || saved || copy(STY[0][1]); norm(q);
  render(true); panel();
  addEventListener('hashchange', function () { var n = fromHash(); if (n) { q = n; render(true); panel(); } });
  if ('ResizeObserver' in window) new ResizeObserver(function () { var r = stage.getBoundingClientRect(); if (!size || size[0] !== r.width || size[1] !== r.height) resized(); }).observe(stage); else addEventListener('resize', resized);
  small.addEventListener && small.addEventListener('change', function () { vb = null; drawer(false); render(); });
})();
