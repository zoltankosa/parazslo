MARKERS = [
    (300, 566, 'Tűztér', 'Samottal bélelt kamra, itt ég a fa, egyszerre és nagy lánggal. A tiszta, alacsony kibocsátású égéshez magas, nagyjából 900 °C-os tűztérhőmérséklet kell.'),
    (300, 300, 'Füstjáratok', 'A forró füst nem megy egyenesen a kéménybe, hanem kanyargó járatokon halad át, és közben átadja hőjét a kályha testének.'),
    (196, 170, 'Hőtároló test', 'A samott mag és a csempék tömege, egy nagy kályhánál akár több mint két tonna. Ez tárolja el a tűz melegét.'),
    (452, 420, 'Csempefelület', 'A mázas csempék egyenletesen, kellemes hőmérsékleten sugározzák a meleget a szobába.'),
    (506, 46, 'Kéménybekötés és égési levegő', 'A lehűlt füst a kéményen távozik. A tűznek friss levegő kell, különben szén-monoxid keletkezik.'),
]

SVG_TILES = ''.join(f'<path d="M150 {y}H450" />' for y in range(140, 640, 60)) + ''.join(f'<path d="M{x} 80V640" />' for x in range(210, 450, 60))


def build(g):
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('follow_svg', _pl.Path(__file__).parent.parent / 'follow_svg.py'); _f = _iu.module_from_spec(_sp); _sp.loader.exec_module(_f)
    follow = _f.svg()
    marks = ''.join(
        f'<g class="marker" role="button" tabindex="0" aria-pressed="false" aria-label="{i+1}. {t}" data-title="{t}" data-text="{x_}"><circle cx="{cx}" cy="{cy}" r="16"/><text x="{cx}" y="{cy+4.5}" text-anchor="middle">{i+1}</text></g>'
        for i, (cx, cy, t, x_) in enumerate(MARKERS))
    listb = ''.join(f'<button type="button" aria-pressed="false"><span>{i+1}</span><span>{t}</span></button>' for i, (_, _, t, _) in enumerate(MARKERS))
    svg = f'''<svg viewBox="0 0 600 700" role="group" aria-label="A cserépkályha metszete öt kattintható ponttal">
  <g fill="none" stroke="#161412" stroke-width="1.4">
    <rect class="part" data-part="4" x="150" y="80" width="300" height="560" stroke-width="10" stroke="#2F5246"/>
    <g class="part" data-part="4" stroke="#C9D3CD" stroke-width=".8" opacity=".9">{SVG_TILES}</g>
    <rect class="part" data-part="3" x="170" y="100" width="260" height="520" fill="#EFE3C8" stroke="#8A7A62"/>
    <path class="part" data-part="2" d="M190 250H380M220 200H410M190 150H380" stroke="#B9825A" stroke-width="10" stroke-linecap="round"/>
    <path class="part" data-part="2" d="M190 470H380M220 420H410M190 370H380M220 320H410" stroke="#B9825A" stroke-width="10" stroke-linecap="round"/>
    <rect class="part" data-part="1" x="210" y="510" width="180" height="110" fill="#2A1F18" stroke="#161412"/>
    <path d="M262 616C258 588 278 580 274 556C292 568 296 588 292 604C300 594 302 584 300 574C316 590 320 606 312 616Z" fill="#E8924A" stroke="none"/>
    <path d="M296 616C294 600 304 594 302 582C312 592 314 604 310 616Z" fill="#F2B270" stroke="none"/>
    <rect x="120" y="640" width="360" height="44" fill="#2B2622" stroke="#2B2622"/>
    <path class="part" data-part="5" d="M410 100V30H560" stroke-width="22" stroke="#6B655D"/>
    <path d="M560 6V60" stroke="#161412" stroke-width="2"/>
    <path class="part" data-part="5" d="M96 600H196M184 592l12 8-12 8" stroke="#6B655D" stroke-width="2"/>
    <text x="96" y="590" font-family="Inter Tight, Arial" font-size="12" fill="#6B655D" stroke="none">levegő</text>
  </g>
  <path class="smoke" d="M300 510V490C300 480 220 482 210 470V444C210 432 400 436 400 420V394C400 382 210 386 210 370V344C210 332 400 336 400 320V284C400 270 210 274 210 250V224C210 212 400 216 400 200V174C400 162 210 166 210 150V128C210 112 410 120 410 100V30H560"/>
  {marks}
</svg>'''
    lines = ''
    k_pts = '0,170 4,60 20,48 60,140 100,168 640,170'
    t_pts = '0,170 40,160 60,90 120,52 200,58 320,80 440,104 560,128 640,140'
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Működés</p>
    <h1 class="h1">Hogyan működik<br><em>a cserépkályha?</em></h1>
    <p class="lead">A cserépkályha rövid, forró tűzzel tölti fel a tömegét, aztán órákon át lassan adja vissza a meleget. Kattints a számokra a metszeten, aztán kövesd végig a füstöt a járatokban.</p>
  </header>
  <section class="cut grid" aria-label="Metszet">
    <div class="cut-draw">{svg}</div>
    <div class="cut-panel" aria-live="polite">
      <p class="num">01</p>
      <h2>Tűztér</h2>
      <p class="desc"></p>
      <a class="btn ghost" href="#follow-title">Kövesd a füst útját <span aria-hidden="true">↓</span></a>
      <div class="cut-list">{listb}</div>
    </div>
  </section>

  <section class="follow" aria-labelledby="follow-title">
    <div class="follow-grid">
      <div class="follow-stage">{follow}</div>
      <div class="follow-panel">
        <p class="label">Játék</p>
        <h2 class="h2" id="follow-title">Kövesd<br><em>a füstöt.</em></h2>
        <p class="follow-sub">Húzd a lángot a járatban, vagy a csúszkát. Figyeld, mennyi hő marad a kályhában.</p>
        <div class="follow-figs"><div><span>A füst</span><b data-ft>900 °C</b></div><div><span>A kályhában maradt</span><b data-fk>0%</b></div></div>
        <div class="follow-bar" aria-hidden="true"><i data-fbar></i></div>
        <p class="follow-fact" data-ffact aria-live="polite"></p>
        <label class="sr-only" for="follow-range">A füst útja</label>
        <input class="big-range" id="follow-range" type="range" min="0" max="1000" step="1" value="0">
        <button class="btn" type="button" data-fplay>Indítsd el <span aria-hidden="true">▶</span></button>
      </div>
    </div>
  </section>
  <section class="compare" aria-labelledby="cmp-title">
    <p class="label ink">Összevetés</p>
    <h2 class="h2" id="cmp-title" style="margin-top:24px">Kandalló<br><em>vagy cserépkályha</em></h2>
    <div class="seg" role="group" aria-label="Válassz"><button type="button" data-k="k" aria-pressed="false">Kandalló</button><button type="button" data-k="c" aria-pressed="true">Cserépkályha</button></div>
    <svg class="cmp-chart" viewBox="0 0 680 210" role="img" aria-label="Meleg 24 órán át: a kandalló gyorsan melegít és gyorsan hűl, a cserépkályha egy óra után kezd melegíteni és 12–24 órán át tartja a meleget. Szemléltető ábra.">
      <path d="M20 180H660" stroke="#E2DED7"/>
      <g font-family="Inter Tight, Arial" font-size="11" fill="#8A847B"><text x="20" y="200">0</text><text x="180" y="200">6</text><text x="340" y="200">12</text><text x="500" y="200">18</text><text x="646" y="200">24 óra</text></g>
      <g transform="translate(20,10)">
        <polyline class="ln" data-k="k" points="{k_pts}" stroke="#B0102A"/>
        <polyline class="ln" data-k="c" points="{t_pts}" stroke="#161412"/>
      </g>
      <g font-family="Inter Tight, Arial" font-size="12"><text x="96" y="60" fill="#B0102A">kandalló</text><text x="300" y="56" fill="#161412">cserépkályha</text></g>
    </svg>
    <p class="cap" style="margin-top:8px">Szemléltető ábra, nem mérés.</p>
    <table class="cmp">
      <thead><tr><th scope="col"></th><th scope="col">Kandalló</th><th scope="col">Cserépkályha</th></tr></thead>
      <tbody>
        <tr><th scope="row">Mikor kezd melegíteni</th><td>kb. 5 perc után</td><td>kb. 1 óra után</td></tr>
        <tr><th scope="row">Meddig tartja a meleget</th><td>amíg ég benne a tűz</td><td>12–24 órán át</td></tr>
        <tr><th scope="row">Hőtárolás</th><td>alig van</td><td>nagy tömeg tárolja</td></tr>
      </tbody>
    </table>
    <div class="sources"><h2>Forrás</h2><ul><li><a href="https://www.penzcentrum.hu/hellovidek/20220113/a-videki-elittol-a-legszegenyebbekig-orult-sokan-futenek-vele-nem-mindegy-mire-adsz-ki-milliokat-1163857" rel="noopener">Pénzcentrum, 2022 (a MACSOI titkárának nyilatkozata)</a></li></ul></div>
  </section>
</div>
{g['issue_foot']('{P}', 'tudastar/hogyan-mukodik/')}
'''
    g['page']('tudastar/hogyan-mukodik', 'Hogyan működik a cserépkályha? – Parázsló',
              'Kattintható metszet a cserépkályháról: tűztér, füstjáratok, hőtároló test, csempék és kémény. Kandalló vagy cserépkályha?',
              body, css=('pages.css',), js=('pages.js',), current='tudastar/')
