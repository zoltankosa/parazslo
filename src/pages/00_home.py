ROSETTE = '<svg aria-hidden="true" viewBox="0 0 74 74" fill="none" stroke="rgba(236,226,196,.34)" stroke-width="1.2"><circle cx="37" cy="37" r="20"/><path d="M37 17C44 27 44 47 37 57C30 47 30 27 37 17ZM17 37C27 30 47 30 57 37C47 44 27 44 17 37Z"/><circle cx="37" cy="37" r="3"/></svg>'

STOPS = [
    ('1340', 'Visegrád', 'A királyi udvar környékén már mázas csempékből rakott kályhák fűtenek.', 'mintakonyv-1879-02-korai-gotikus-kalyhak.jpg', 'Korai gótikus kályha metszete', 'Korai gótikus kályha · Hausleiter & Eisenbeis mintakönyve, Frankfurt, 1879', False),
    ('1458', 'Mátyás kora', 'Zöld mázas, gazdagon díszített palotakályhák. Egy ilyen kályha roncsai 1991-ben kerültek elő Visegrádon.', 'mintakonyv-1879-03-gotikus-kalyhak.jpg', 'Két gótikus cserépkályha metszete', 'Gótikus kályhák · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('1500', 'A parasztházban', 'A kályha kiköltözik a palotából: előbb a polgárházakba, aztán a falusi szobákba.', 'mintakonyv-1879-04-nemet-reneszansz-kalyhak.jpg', 'Reneszánsz cserépkályhák metszete', 'Német reneszánsz kályhák · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('1650', 'Erdély · habánok', 'A habán műhelyek ónmázas, festett csempéi. A minta a kályha nyelve lesz.', 'mintakonyv-1879-07-falburkolo-csempek.jpg', 'Díszes csempék mintalapja', 'Csempeminták · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('1800', 'Kalotaszeg', 'Fába faragott dúccal préselt, tulipános csempék. A dúcba a minta tükörképét faragták.', 'mintakonyv-1879-05-onemet-kalyhak.jpg', 'Ónémet cserépkályhák metszete', 'Ónémet kályhák · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('Ma', 'Újra az otthonban', 'Kevés a mester. A tudást újra kézről kézre kell adni, és ezért készül ez a füzet.', 'kezdokep-1200.jpg', 'Zöld cserépkályha egy mai nappaliban', 'A parazslo.hu kezdőképe', True),
]

GAL = [('zold-nappali', 'Zöld csempés kályha egy nagy ablakos nappaliban', 1.5), ('domboru-csempe', 'Domború mintás fehér csempe az égő tűztér mellett', .667),
       ('kekeszold-lepcso', 'Kékeszöld kályha lépcső alatt, égő tűzzel', 1.333), ('zold-mazas', 'Zöld mázas, régi formájú kályha egy világos szobában', .75),
       ('feher-domboru', 'Fehér, domború csempés kályha egy nappaliban', 1.5), ('bezs-magas', 'Bézs kályha egy magas belterű szobában', .75),
       ('feher-sarkos', 'Fehér, sarkos kályha nagy ablakok előtt', 1.5), ('lepcsozetes', 'Lépcsőzetes, világos kályha egy nappaliban', 1.5)]


def build(g):
    ISSUE, ARROW, header = g['ISSUE'], g['ARROW'], g['header']
    contents = ''.join(
        f'<li><a href="{{P}}{h}"><span class="n">{n}</span><span><span class="t">{t}</span><span class="tease">{tz}</span></span>{ARROW}</a></li>'
        for n, t, h, tz in ISSUE)
    quote = '<p class="hero-quote">„Kályhás tanonc vagyok. Ezt a füzetet azért írom, hogy amit a mesterségről tanulok, ne csak az enyém legyen.” <span>— Zoltán</span></p>'

    import json as _j
    stops_json = _j.dumps([{'y': y, 'meta': f'0{i+1} / 06 · {place}', 'txt': t} for i, (y, place, t, *_r) in enumerate(STOPS)], ensure_ascii=False)
    notches = ''.join(f'<span class="notch" style="left:{i*20}%"></span>' for i in range(6))
    ticks = ''.join(f'<button type="button" style="left:{i*20}%" data-i="{i}"><b>{y}</b><span>{place}</span></button>' for i, (y, place, *_r) in enumerate(STOPS))
    QUEST = ['Lábazat', 'Samott mag', 'Csempék', 'Ajtó', 'Párkány', 'Fa', 'Gyújtás', 'Egy nap']
    quest = ''.join(f'<li data-q="{i}"><span class="q-n">{i+1}</span><span class="q-t">{t}</span><span class="q-c" aria-hidden="true">✓</span></li>' for i, t in enumerate(QUEST))
    GL = [('zold', 'Zöld', '#2F5246'), ('feher', 'Fehér', '#E6DFD2'), ('kobalt', 'Kobalt', '#243D6B'), ('okker', 'Okker', '#B98A3E')]
    swatches = ''.join(f'<button type="button" class="sw" data-glaze="{k}" aria-pressed="{"true" if k == "zold" else "false"}" style="--c:{c}"><span></span>{n}</button>' for k, n, c in GL)
    WOODS = [('szaraz', 'Száraz bükk', '2 nyár száradt'), ('friss', 'Frissen vágott fa', 'tavaly ősszel vágták'), ('festett', 'Régi festett deszka', 'egy kidobott ablakkeret')]
    woods = ''.join(f'<button type="button" class="wood" data-wood="{k}"><span class="wn">{n}</span><span class="wd">{d}</span></button>' for k, n, d in WOODS)
    stops = ''.join(
        f'<div class="stop{" on" if i == 1 else ""}" aria-hidden="{"false" if i == 1 else "true"}"><p class="meta">0{i+1} / 06 · {place}</p><p class="year">{y}</p><p class="txt">{t}</p></div>'
        for i, (y, place, t, img, alt, cap, photo) in enumerate(STOPS))
    pics = ''.join(
        f'<figure class="pic{" photo" if photo else ""}{" on" if i == 0 else ""}"><div class="frame"><img src="{{P}}assets/img/{"" if photo else "tabla-kicsi/"}{img}" alt="{alt}" loading="lazy"></div><figcaption class="cap">{cap}</figcaption></figure>'
        for i, (y, place, t, img, alt, cap, photo) in enumerate(STOPS))
    years = ''.join(
        f'<button type="button" aria-current="{"true" if i == 1 else "false"}"><b>{y}</b><span>{place}</span></button>'
        for i, (y, place, *_r) in enumerate(STOPS))

    rows = ''
    for r in range(7):
        tiles = ''.join(f'<div class="tile" style="left:{c*76}px">{ROSETTE}</div>' for c in range(4) if not (r <= 1 and c in (1, 2)))
        rows += f'<div class="s-row" style="bottom:{r*76}px;--d:{r*90}ms">{tiles}</div>'

    gal_imgs = ''.join(f'<img src="{{P}}assets/img/galeria/{f}.jpg" alt="{a}" width="{round(360*ar)}" height="360" loading="lazy">' for f, a, ar in GAL)
    gal_dup = ''.join(f'<img src="{{P}}assets/img/galeria/{f}.jpg" alt="" aria-hidden="true" width="{round(360*ar)}" height="360" loading="lazy">' for f, a, ar in GAL)

    body = f'''
<section class="hero on-dark" aria-labelledby="hero-title">
  <div class="hero-media" aria-hidden="true">
    <video src="{{P}}assets/video/tuz-hatter.mp4" poster="{{P}}assets/img/tuz-hatter-allokep.jpg" autoplay muted loop playsinline preload="auto"></video>
  </div>
  <div class="hero-screen wrap">
    {header('{P}', True)}
    <div class="hero-body grid">
      <div class="hero-main">
        <p class="label amber">Füzetek a cserépkályháról · I. szám · 2026 tél</p>
        <h1 class="h1" id="hero-title">Hatszáz év<br><em>melegség.</em></h1>
        <p class="lead">Királyi paloták dísze volt, aztán a parasztházak szíve lett. Kalauz egy tárgyhoz, amely lassan ad, és sokáig emlékezik.</p>
        <a class="link" href="{{P}}tudastar/a-palotatol-a-paraszthazig/">Vezércikk olvasása {ARROW}</a>
      </div>
      <div class="hero-side">
        <p class="contents-label">Ebben a számban</p>
        <ul class="contents">{contents}</ul>
        {quote}
      </div>
    </div>
  </div>
</section>
<section class="hero-below on-dark" aria-label="Ebben a számban">
  <div class="wrap">
    <p class="contents-label">Ebben a számban</p>
    <ul class="contents">{contents}</ul>
    {quote}
  </div>
</section>

<section class="act1" id="hatszaz-ev" aria-labelledby="act1-title">
  <div class="wrap">
    <div class="act-head grid">
      <p class="label ink">I. felvonás · Hatszáz év</p>
      <h2 class="h2" id="act1-title">Hatszáz év,<br><em>egy húzással.</em></h2>
    </div>
    <div class="act1-row grid">
      <div class="act1-text" aria-live="polite">
        <p class="meta" data-meta></p>
        <p class="year" data-year aria-hidden="true"></p>
        <p class="txt" data-txt></p>
        <a class="link act1-more" href="{{P}}tudastar/a-palotatol-a-paraszthazig/">A teljes történet {ARROW}</a>
      </div>
      <div class="act1-pics" data-swipe>{pics}<p class="swipe-hint" aria-hidden="true">← lapozz →</p></div>
    </div>
    <div class="scrub">
      <div class="rail" role="slider" tabindex="0" aria-label="Időgép: válassz korszakot" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0">
        <span class="line"></span><span class="fill"></span>{notches}<span class="knob"><i></i></span>
      </div>
      <div class="ticks">{ticks}</div>
      <p class="hint" aria-hidden="true"><span>Húzd a parazsat</span> végig a hatszáz éven</p>
    </div>
    <script type="application/json" id="stops-data">{stops_json}</script>
  </div>
</section>

<section class="act2 on-dark" id="kalyha" aria-labelledby="act2-title">
  <div class="act2-glow" aria-hidden="true"></div>
  <div class="wrap act2-in">
    <div class="act-head grid">
      <p class="label amber">II. felvonás · Műhely</p>
      <div class="act2-title">
        <h2 class="h2" id="act2-title">Rakd össze,<br><em>aztán gyújts be.</em></h2>
        <p class="sub">Nyolc lépés egy saját kályháig. Nem kell sietni, a kályha sem siet.</p>
      </div>
    </div>
    <div class="act2-row grid">
      <ol class="quest" aria-label="Lépések">{quest}</ol>
      <div class="act2-stove">
        <p class="mini-step" aria-hidden="true"><span data-mini>1 / 8</span></p>
        <div class="stove-fit">
          <div class="stove" data-glaze="zold">
            <div class="s-halo" aria-hidden="true"></div>
            <div class="s-smoke" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
            <div class="part s-core" data-part="1"><svg aria-hidden="true" width="280" height="524" viewBox="0 0 280 524" fill="none"><rect x="70" y="384" width="140" height="120" fill="#2A1F18"/><path d="M40 360H240M40 270H240M40 180H240M40 90H240" stroke="#3B2D22" stroke-width="10"/><path d="M140 384V368C140 340 220 340 220 316V300C220 280 60 280 60 250V226C60 206 220 206 220 176V150C220 128 60 128 60 100V60C60 40 140 36 140 0" stroke="#F2A65A" stroke-width="2" stroke-dasharray="6 8" opacity=".8"/></svg><p>Samott mag · füstjáratok</p></div>
            <div class="part s-base" data-part="0"></div>
            <div class="part s-tiles" data-part="2">{rows}</div>
            <div class="s-warm" aria-hidden="true"></div>
            <div class="part s-door" data-part="3"><div class="win"><video src="{{P}}assets/video/tuz-hatter.mp4" muted loop playsinline preload="none" aria-hidden="true"></video><span class="logs" aria-hidden="true"></span></div></div>
            <div class="part s-crown" data-part="4"><i></i><b></b></div>
            <button class="ghost" type="button" aria-label="Következő elem lerakása"><span></span></button>
          </div>
        </div>
      </div>
      <div class="console" aria-live="polite">
        <div class="panel" data-panel="build">
          <p class="step-no" data-stepno>1 / 8</p>
          <h3 class="step-title" data-steptitle>Lábazat</h3>
          <p class="step-txt" data-steptxt></p>
          <button class="act-btn" type="button" data-build><span data-buildlabel>Rakd le</span> <span class="arr" aria-hidden="true">↓</span></button>
          <button class="quiet" type="button" data-buildall>Építsd fel egyszerre</button>
          <div class="glaze" role="group" aria-label="Máz színe">
            <p class="mini-label">Máz</p>
            {swatches}
          </div>
        </div>
        <div class="panel" data-panel="wood" hidden>
          <p class="step-no">6 / 8</p>
          <h3 class="step-title">Mivel fűtesz?</h3>
          <p class="step-txt">Válassz fát. Az egyik nem fér be a kályhába.</p>
          <div class="woods">{woods}</div>
          <p class="say" data-woodsay></p>
        </div>
        <div class="panel" data-panel="light" hidden>
          <p class="step-no">7 / 8</p>
          <h3 class="step-title">Gyújtsd be</h3>
          <p class="step-txt">Felülről gyújts, nyitott levegővel. Tartsd lenyomva a gombot, amíg a gyufa lángra kap.</p>
          <button class="hold" type="button" data-hold><svg class="ring" aria-hidden="true" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25"/><circle class="prog" cx="28" cy="28" r="25"/></svg><svg class="match" aria-hidden="true" width="16" height="20" viewBox="0 0 14 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 1C9 5 13 7 13 11.5C13 15 10.3 17 7 17C3.7 17 1 15 1 11.5C1 9 2.5 7.5 3.5 6.5C3.8 8.5 5 9.5 6 9.5C5 6.5 5.5 3.5 7 1Z"/></svg><span>Tartsd lenyomva</span></button>
          <p class="say" data-holdsay></p>
        </div>
        <div class="panel" data-panel="time" hidden>
          <p class="step-no">8 / 8</p>
          <h3 class="step-title">Egy nap a kályhával</h3>
          <dl class="figs">
            <div><dt>Eltelt idő</dt><dd data-hours>0 óra</dd></div>
            <div><dt>Csempe felszíne</dt><dd data-temp>20 °C</dd></div>
          </dl>
          <svg class="chart" role="img" aria-label="A csempe hőmérséklete 24 órán át, szemléltető görbe" viewBox="0 0 320 180">
            <path d="M0 160H320M0 100H320M0 40H320" stroke="rgba(239,230,216,.12)"/>
            <g fill="#8F8372" font-size="10" font-family="Inter Tight, Arial"><text x="0" y="176">0 óra</text><text x="152" y="176">12</text><text x="302" y="176">24</text><text x="0" y="34">70 °C</text></g>
            <polyline data-curve-ref points="0,160" fill="none" stroke="rgba(239,230,216,.28)" stroke-width="1" stroke-dasharray="3 4"/>
            <polyline data-curve-all points="0,160" fill="none" stroke="rgba(242,166,90,.35)" stroke-width="1"/>
            <polyline data-curve points="0,160" fill="none" stroke="#F2A65A" stroke-width="2.2"/>
            <circle data-dot cx="0" cy="160" r="4.5" fill="#F7EFE3"/>
          </svg>
          <label class="time-lbl" for="time-range">Húzd az órát</label>
          <input id="time-range" class="time" type="range" min="0" max="24" step="0.25" value="0">
          <p class="say" data-status></p>
          <div class="result" data-result hidden></div>
          <p class="note">Szemléltető görbe, nem mérés.</p>
        </div>
      </div>
    </div>
    <div class="act2-foot">
      <a class="link" href="{{P}}tudastar/hogyan-mukodik/">Hogyan működik valójában? {ARROW}</a>
      <a class="link" href="{{P}}tudastar/ot-szabaly/">Öt szabály a helyes fűtéshez {ARROW}</a>
    </div>
  </div>
</section>

<section class="gal" id="galeria" aria-labelledby="gal-title">
  <div class="wrap grid">
    <p class="label" style="grid-column:1 / 5">03 · Galéria</p>
    <h2 class="h2" id="gal-title" style="grid-column:5 / 10">Kályhák, közelről<br><em>képekben.</em></h2>
    <div style="grid-column:10 / 13">
      <p class="txt">Mázak, csempék, tűzterek. Válogatás azokból a kályhákból, amelyeket érdemes közelről megnézni.</p>
      <a class="gal-btn" href="{{P}}galeria/">Galéria megnyitása <span class="arr" aria-hidden="true">→</span></a>
    </div>
  </div>
  <a class="strip" href="{{P}}galeria/" tabindex="-1" aria-hidden="true"><div class="strip-track">{gal_imgs}{gal_dup}</div></a>
  <p class="cap wrap">Gyártói referenciafotók (Sommerhuber, Cerampiù) a galériából</p>
</section>

<section class="epi" aria-label="Utószó">
  <div class="wrap grid">
    <p class="label">Utószó</p>
    <blockquote class="reveal">
      <p>„Egy cserépkályha nem csak a meleget őrzi. Benne van a szoba hangulata, a készítőjének keze nyoma.”</p>
      <a class="link" href="{{P}}tudastar/a-palotatol-a-paraszthazig/">Tovább a vezércikkhez {ARROW}</a>
    </blockquote>
  </div>
</section>

<section class="contact" id="kapcsolat" aria-labelledby="contact-title">
  <div class="wrap grid">
    <p class="label">Kapcsolat</p>
    <h2 class="h2" id="contact-title">Van egy régi kályhád<br><em>története?</em></h2>
    <div class="side">
      <p class="body">Ha tudsz egy kályháról, csempéről vagy mesterről, akiről érdemes írni, írj nekem. Kályhás tanonc vagyok, kályhát még nem vállalok.</p>
      <a class="link" href="mailto:zoltan@clarityrepublic.com">zoltan@clarityrepublic.com {ARROW}</a>
    </div>
  </div>
</section>
'''
    g['page']('', 'Parázsló – füzetek a cserépkályháról',
              'Egy kályhás tanonc füzete a cserépkályháról: történet, működés, fűtési tanácsok, egy 1879-es mintakönyv és műhelynapló.',
              body, css=('home.css',), js=('home.js',), header_inside=True)
