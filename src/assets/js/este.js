// Öt szabály: egy este a kályha mellett, görgetésre
(function () {
  var K = document.querySelector('.ev'); if (!K) return;
  var $ = function (s) { return K.querySelector(s); };
  var h2 = $('.kl-tx h2'), p = $('.kl-tx p'), en = $('[data-en]'), hint = $('[data-hint]'), dots = [].slice.call(K.querySelectorAll('.ev-d i'));
  function mix(a, b, k) { k = Math.max(0, Math.min(1, k)); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  function heat(fire, warm) {
    var s = K.style; s.setProperty('--fire', fire); s.setProperty('--heat', warm); s.setProperty('--core', Math.min(1, warm * 1.4));
    s.setProperty('--tile', warm < .5 ? mix([76, 127, 108], [206, 152, 62], warm * 2) : mix([206, 152, 62], [226, 122, 44], warm * 2 - 1)); s.setProperty('--dish', warm < .5 ? mix([111, 166, 144], [236, 190, 104], warm * 2) : mix([236, 190, 104], [250, 180, 84], warm * 2 - 1));
    s.setProperty('--brk', mix([160, 84, 54], [240, 116, 46], warm * 1.3)); s.setProperty('--back', mix([43, 29, 20], [130, 58, 20], warm * 1.2));
  }
  // [cím, szöveg, állapotok, tűz, meleg]
  var S = [
    ['Száraz fát hozz be.', 'Egy-két évig szárított, kezeletlen fát. Festett deszka és régi ablakkeret soha.', 'open loaded', 0, 0],
    ['Egy adagot, egyszerre.', 'Egy nagy tűz többet ér, mint egész esti pislákolás.', 'open loaded', 0, 0],
    ['Felülről gyújts.', 'Alul a hasábok, rajtuk a gyújtós. Kis tűztérnél elölről hátrafelé is jó.', 'open loaded lit', .85, .15],
    ['Hagyd levegőhöz jutni.', 'Amíg láng vagy parázs van, ne zárd el. Különben szén-monoxid keletkezik.', 'loaded lit', .85, .6],
    ['Évente nézesd át.', 'Szakember ellenőrizze a kályhát és a kéményt, ne várd meg, hogy füstöljön.', 'loaded lit sweep', .25, .75],
    ['Reggel hét: meleg.', 'Jó tüzelésnél a hőnek csak 15–18 százaléka megy ki a kéményen.', 'dead cat', 0, .55]
  ];
  var cur = -1;
  function show(i) {
    if (i === cur) return; cur = i; var s = S[i], on = s[2].split(' ');
    K.dataset.mood = i === 5 ? 'reggel' : 'este';
    ['open', 'loaded', 'lit', 'sweep', 'dead', 'cat'].forEach(function (c) { K.classList.toggle(c, on.indexOf(c) >= 0); });
    heat(s[3], s[4]); h2.textContent = s[0]; p.textContent = s[1]; var t = $('.kl-tx'); t.classList.remove('in'); void t.offsetWidth; t.classList.add('in');
    en.textContent = i < 5 ? (i + 1) + '. szabály az ötből' : 'Másnap reggel'; hint.textContent = i < 5 ? 'Görgess tovább ↓' : '';
    dots.forEach(function (d, k) { d.className = k === i ? 'on' : k < i ? 'ok' : ''; });
  }
  window.scrolly(K, $('.kl-in'), S.length, function (v) { show(Math.round(v)); });
})();
