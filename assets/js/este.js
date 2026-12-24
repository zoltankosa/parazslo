// Öt szabály: egy este, öt döntés
(function () {
  var K = document.querySelector('.ev'); if (!K) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return K.querySelector(s); }, $$ = function (s) { return [].slice.call(K.querySelectorAll(s)); };
  var h2 = $('.kl-tx h2'), p = $('.kl-tx p'), opts = $('[data-opts]'), nx = $('[data-nx]'), nb = $('[data-nx] button'), en = $('[data-en]'), dots = $$('.ev-d i');
  function mix(a, b, k) { k = Math.max(0, Math.min(1, k)); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function cls(o) { Object.keys(o).forEach(function (k) { K.classList.toggle(k, o[k]); }); }
  function heat(fire, warm) {
    var s = K.style; s.setProperty('--fire', fire); s.setProperty('--heat', warm); s.setProperty('--core', Math.min(1, warm * 1.4));
    s.setProperty('--tile', warm < .5 ? mix([76, 127, 108], [206, 152, 62], warm * 2) : mix([206, 152, 62], [226, 122, 44], warm * 2 - 1)); s.setProperty('--dish', warm < .5 ? mix([111, 166, 144], [236, 190, 104], warm * 2) : mix([236, 190, 104], [250, 180, 84], warm * 2 - 1));
    s.setProperty('--brk', mix([160, 84, 54], [240, 116, 46], warm * 1.3)); s.setProperty('--back', mix([43, 29, 20], [130, 58, 20], warm * 1.2));
  }
  var few = 0, fire = 0, warm = 0, bad = [], i = 0;
  // o: [felirat, jó-e, cím, magyarázat, hiba neve, hatás]
  var Q = [
    { h: 'Melyik fát hozod be?', p: 'Este hat, odakint fagy.', o: [
      ['Két éve szárad', 1, 'Jó választás.', 'Egy-két év alatt húsz százalék alá megy a nedvessége. Ez már fűt, nem sistereg.', '', function () { cls({ loaded: true, wet: false }); }],
      ['Ősszel vágták', 0, 'Félig vizet hoztál be.', 'A frissen vágott fa fele víz. A fűtőértéke kevesebb, mint fele a száraz fáénak.', 'nedves fa', function () { cls({ loaded: true, wet: true }); }],
      ['Régi ablakkeret', -1, 'Ezt tilos elégetni.', 'A festék és a lakk füstje mérgező, rákkeltő. Válassz másikat.']] },
    { h: 'Mennyit raksz a tűzre?', p: 'Hosszú az este, és sokáig kell a meleg.', o: [
      ['Egy adagot, egyszerre', 1, 'Egy nagy tűz, és kész.', 'A kályha a tömegében tárolja a hőt. Nem kell egész este etetni.', '', function () { few = 0; cls({ few: false }); }],
      ['Keveset, de folyton', 0, 'Egész este pislákol.', 'Kis lángnál a gázok nem égnek el rendesen, és a samott sem melegszik át.', 'pislákoló tűz', function () { few = 1; cls({ few: true }); }]] },
    { h: 'Hová kerül a gyújtós?', p: 'A hasábok már bent vannak. Jöhet a láng.', o: [
      ['Legfelülre', 1, 'Felülről lefelé ég.', 'A felszálló gáz átmegy a lángon, és elég. Kis tűztérnél elölről hátrafelé is jó.', '', function () { fire = few ? .4 : .85; cls({ lit: true, smoky: false }); }],
      ['A hasábok alá', 0, 'Egyszerre kap lángra.', 'A forró hasábok több gázt adnak, mint amennyi el tud égni. A többi füst lesz.', 'alulról gyújtás', function () { fire = few ? .35 : .6; cls({ lit: true, smoky: true }); }]] },
    { h: 'Szépen ég. És a levegő?', p: 'Becsuktad az ajtót. Alul nyitva a légbeömlő.', pre: function () { cls({ open: false }); warm = .3; heat(fire, warm); }, o: [
      ['Nyitva hagyom', 1, 'Lélegzik a tűz.', 'Amíg láng vagy parázs van, ne zárd el a levegőt.', '', function () { warm = .6; }],
      ['Elzárom, tovább tart', 0, 'Életveszélyes.', 'Levegő nélkül szén-monoxid keletkezik, és a felgyűlt gáz be is robbanhat.', 'elzárt levegő', function () { fire = .15; warm = .35; cls({ alarm: true, smoky: true, dim: true }); }]] },
    { h: 'Mikor jön a szakember?', p: 'A járatokban lassan gyűlik a korom.', pre: function () { fire = Math.min(fire, .3); cls({ alarm: false, dim: false }); heat(fire, warm); }, o: [
      ['Minden évben', 1, 'Tiszta járat, jó huzat.', 'Évente nézesd át a kályhát és a kéményt. Érzékelő is legyen a lakásban.', '', function () { cls({ sweep: true }); }],
      ['Ha már füstöl', 0, 'Az már vészjelzés.', 'Ha az ajtón jön ki a füst, ne tüzelj tovább. Hívj szakembert.', 'elmaradt tisztítás', function () { cls({ backs: true }); }]] }
  ];
  function say(a, b) { h2.textContent = a; p.textContent = b; var t = $('.kl-tx'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in'); }
  function next(t, f) { nb.innerHTML = t; nb.onclick = f; opts.hidden = true; nx.hidden = false; }
  function align() { var r = K.getBoundingClientRect(); if (innerWidth < 900 && Math.abs(r.top) > 12) K.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
  function ask(n) {
    i = n; var q = Q[n]; if (q.pre) q.pre(); en.textContent = (n + 1) + '. döntés az ötből'; say(q.h, q.p); nx.hidden = true; opts.hidden = false; opts.textContent = '';
    dots.forEach(function (d, k) { if (k >= n) d.className = k === n ? 'on' : ''; });
    q.o.forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = o[0]; opts.appendChild(b);
      b.addEventListener('click', function () {
        align(); say(o[2], o[3]); if (o[1] < 0) { b.disabled = true; return; }
        dots[n].className = o[1] ? 'ok' : 'no'; if (!o[1]) bad.push([n, o[4]]); o[5](); heat(fire, warm);
        next((n < 4 ? 'Tovább' : 'Legyen reggel') + ' <span aria-hidden="true">→</span>', function () { n < 4 ? ask(n + 1) : morning(); nb.blur(); });
      });
    });
  }
  function morning() {
    var lost = bad.filter(function (b) { return b[0] < 4; }), names = bad.map(function (b) { return b[1]; }).join(', ');
    K.dataset.mood = 'reggel'; cls({ lit: false, dead: true, loaded: false, cat: !lost.length, smoky: false, sweep: false, backs: false, alarm: false }); fire = 0; heat(0, lost.length ? Math.max(.06, .3 - lost.length * .07) : .55);
    en.textContent = 'Másnap reggel';
    if (!bad.length) say('Reggel hét. Meleg a csempe.', 'Jól fűtöttél. Így a hőnek nagyjából csak 15–18 százaléka megy ki a kéményen.');
    else if (!lost.length) say('Reggel hét. Meleg a csempe.', 'Jól fűtöttél, de a tisztítás nem várhat a füstig.');
    else say('Reggel hét. Alig langyos.', 'Így a hő 35–40 százaléka is elszállhat. Ezen múlt: ' + names + '.');
    next((bad.length ? 'Próbáld újra' : 'Még egy este') + ' <span aria-hidden="true">↺</span>', start);
  }
  function start() { bad = []; few = 0; fire = 0; warm = 0; K.dataset.mood = 'este'; cls({ open: true, loaded: false, wet: false, few: false, lit: false, smoky: false, alarm: false, dim: false, sweep: false, backs: false, dead: false, cat: false }); heat(0, 0); ask(0); }
  start();
})();
