ROSETTE = '<svg aria-hidden="true" viewBox="0 0 74 74" fill="none" stroke="rgba(236,226,196,.34)" stroke-width="1.2"><circle cx="37" cy="37" r="20"/><path d="M37 17C44 27 44 47 37 57C30 47 30 27 37 17ZM17 37C27 30 47 30 57 37C47 44 27 44 17 37Z"/><circle cx="37" cy="37" r="3"/></svg>'

STOPS = [
    ('1340', 'Visegrád', 'A királyi udvar környékén már mázas csempékből rakott kályhák fűtenek.', 'mintakonyv-1879-02-korai-gotikus-kalyhak.jpg', 'Korai gótikus kályha metszete', 'Korai gótikus kályha · Hausleiter & Eisenbeis mintakönyve, Frankfurt, 1879', False),
    ('1458', 'Mátyás kora', 'Zöld mázas, gazdagon díszített palotakályhák. Egy ilyen kályha roncsai 1991-ben kerültek elő Visegrádon.', 'mintakonyv-1879-03-gotikus-kalyhak.jpg', 'Két gótikus cserépkályha metszete', 'Gótikus kályhák · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('1500', 'A parasztházban', 'A kályha kiköltözik a palotából: előbb a polgárházakba, aztán a falusi szobákba.', 'mintakonyv-1879-04-nemet-reneszansz-kalyhak.jpg', 'Reneszánsz cserépkályhák metszete', 'Német reneszánsz kályhák · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('1650', 'Erdély · habánok', 'A habán műhelyek ónmázas, festett csempéi. A minta a kályha nyelve lesz.', 'mintakonyv-1879-07-falburkolo-csempek.jpg', 'Díszes csempék mintalapja', 'Csempeminták · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('1800', 'Kalotaszeg', 'Fába faragott dúccal préselt, tulipános csempék. A dúcba a minta tükörképét faragták.', 'mintakonyv-1879-05-onemet-kalyhak.jpg', 'Ónémet cserépkályhák metszete', 'Ónémet kályhák · Hausleiter & Eisenbeis mintakönyve, 1879', False),
    ('Ma', 'Újra az otthonban', 'Kevés a mester. A tudást újra kézről kézre kell adni, és ezért készül ez a füzet.', 'kezdokep-1200.jpg', 'Zöld cserépkályha egy mai nappaliban', 'A parazslo.hu kezdőképe', True),
]

W = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/'
ERAS = [
    ('1400', 'körül', 'Gótika · Buda', 'A királyi palotában mázas, domborműves csempékből rakott kályhák fűtenek. Ezen angyal tartja a város címerét.', W + '1/11/Glazed_tile_with_the_coat_of_arms_of_Buda.jpg/500px-Glazed_tile_with_the_coat_of_arms_of_Buda.jpg', 'Címeres kályhacsempe a budai palotából', 'Budapesti Történeti Múzeum · fotó: Szilas, CC0', 'https://commons.wikimedia.org/wiki/File:Glazed_tile_with_the_coat_of_arms_of_Buda.jpg'),
    ('1480', '', 'Mátyás udvara', 'A király maga ül a csempén, jogarral és országalmával. Zöld és barna máz, mély dombormű.', W + '9/93/This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg/500px-This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg', 'Mátyás királyt ábrázoló kályhacsempe, budai vár', 'Wikimedia Commons, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg'),
    ('1637', '', 'Erdély · Székelyföld', 'Lovas alak, zászlós kopja, a névbetűi a feje mellett. A fazekas a megrendelőt is ráfaragta a csempére.', W + '6/64/Homor%C3%B3dszentm%C3%A1rtoni_B%C3%ADr%C3%B3_Imre_%28K%C3%A1lyhacsempe_1%29.jpg/500px-Homor%C3%B3dszentm%C3%A1rtoni_B%C3%ADr%C3%B3_Imre_%28K%C3%A1lyhacsempe_1%29.jpg', 'Homoródszentmártoni Bíró Imre lovas kályhacsempéje, rajz', 'Fazakas Mihály csempéje, rajz: Benkő–Ughy · közkincs', 'https://commons.wikimedia.org/wiki/File:Homor%C3%B3dszentm%C3%A1rtoni_B%C3%ADr%C3%B3_Imre_(K%C3%A1lyhacsempe_1).jpg'),
    ('1699', '', 'A habánok', 'Fehér ónmáz, kék, sárga és zöld festés. A habán fazekasok stílusa a magyar népi kerámiát is formálta.', W + 'a/a9/Budapest%2C_Hungarian_National_Museum%2C_haban_pitcher.jpg/500px-Budapest%2C_Hungarian_National_Museum%2C_haban_pitcher.jpg', 'Habán korsó 1699-ből', 'Magyar Nemzeti Múzeum · fotó: Dguendel, CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Budapest,_Hungarian_National_Museum,_haban_pitcher.jpg'),
    ('1890', 'körül', 'A polgári szalon', 'Tornyos, majolikacsempés díszkályha. A kályha már nemcsak fűt: a szoba ékszere lesz.', W + '6/6a/Ceramic_stove_-_East_Slovak_Museum%2C_2018-05-24-2.jpg/500px-Ceramic_stove_-_East_Slovak_Museum%2C_2018-05-24-2.jpg', 'Majolikacsempés díszkályha', 'Kelet-szlovákiai Múzeum, Kassa · közkincs', 'https://commons.wikimedia.org/wiki/File:Ceramic_stove_-_East_Slovak_Museum,_2018-05-24-2.jpg'),
    ('1936', '', 'Otthon', 'Egy budapesti lakás sarkában. Aki ilyen mellett nőtt fel, emlékszik a melegére.', W + '2/23/Tile_stove_Fortepan_73159.jpg/500px-Tile_stove_Fortepan_73159.jpg', 'Nő a cserépkályha mellett, 1936', 'Fortepan 73159 · CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Tile_stove_Fortepan_73159.jpg'),
    ('Ma', '', 'Újra a nappaliban', 'Kevés a mester. A tudást újra kézről kézre kell adni, és ezért készül ez a füzet.', '{P}assets/img/kezdokep-1200.jpg', 'Zöld cserépkályha egy mai nappaliban', 'A parazslo.hu kezdőképe', ''),
]

GAL = [('zold-nappali', 'Zöld csempés kályha egy nagy ablakos nappaliban', 1.5), ('domboru-csempe', 'Domború mintás fehér csempe az égő tűztér mellett', .667),
       ('kekeszold-lepcso', 'Kékeszöld kályha lépcső alatt, égő tűzzel', 1.333), ('zold-mazas', 'Zöld mázas, régi formájú kályha egy világos szobában', .75),
       ('feher-domboru', 'Fehér, domború csempés kályha egy nappaliban', 1.5), ('bezs-magas', 'Bézs kályha egy magas belterű szobában', .75),
       ('feher-sarkos', 'Fehér, sarkos kályha nagy ablakok előtt', 1.5), ('lepcsozetes', 'Lépcsőzetes, világos kályha egy nappaliban', 1.5)]


def build(g):
    ISSUE, ARROW, header = g['ISSUE'], g['ARROW'], g['header']
    _items = [x for x in ISSUE if not x[2].startswith('tudastar/a-palotatol')]
    contents = ''.join(
        f'<li><a href="{{P}}{h}"><span class="n">·</span><span><span class="t">{t}</span><span class="tease">{tz}</span></span>{ARROW}</a></li>'
        for k, (n, t, h, tz) in enumerate(_items))
    quote = '<p class="hero-quote">„Kályhás tanonc vagyok. Ezt a füzetet azért írom, hogy amit a mesterségről tanulok, ne csak az enyém legyen.” <span>— Zoltán</span></p>'

    eras = ''.join(
        f'<article class="era{" on" if i == 0 else ""}" data-i="{i}"><figure class="era-pic"><img src="{img}" alt="{alt}" loading="{"eager" if i < 2 else "lazy"}" decoding="async"><span class="era-year">{y}<small>{sm}</small></span></figure>'
        f'<div class="era-body"><p class="era-place">{place}</p><p class="era-txt">{t}</p><p class="era-cred">' + (f'<a href="{src}" rel="noopener">{cred}</a>' if src else cred) + '</p></div></article>'
        for i, (y, sm, place, t, img, alt, cred, src) in enumerate(ERAS))
    dots = ''.join(f'<button type="button" class="era-dot" data-i="{i}" style="left:{i/(len(ERAS)-1)*100:.3f}%" aria-label="{y} · {place}"><span>{y}</span></button>' for i, (y, sm, place, *_r) in enumerate(ERAS))
    import json as _j
    stops_json = _j.dumps([{'y': y, 'meta': f'0{i+1} / 06 · {place}', 'txt': t} for i, (y, place, t, *_r) in enumerate(STOPS)], ensure_ascii=False)
    notches = ''.join(f'<span class="notch" style="left:{i*20}%"></span>' for i in range(6))
    ticks = ''.join(f'<button type="button" style="left:{i*20}%" data-i="{i}"><b>{y}</b><span>{place}</span></button>' for i, (y, place, *_r) in enumerate(STOPS))
    QUEST = ['Lábazat', 'Samott mag', 'Csempék', 'Ajtó', 'Párkány', 'Fa', 'Gyújtás', 'Egy nap']
    quest = ''.join(f'<li data-q="{i}"><span class="q-n">{i+1}</span><span class="q-t">{t}</span><span class="q-c" aria-hidden="true">✓</span></li>' for i, t in enumerate(QUEST))
    GL = [('Zöld', '#2F5246'), ('Fehér', '#E4DCCB'), ('Kobalt', '#26406E'), ('Okker', '#B8873A'), ('Bordó', '#6B2430')]
    swatches = ''.join(f'<button type="button" class="sw" data-c="{c}" data-n="{n}" aria-pressed="{"true" if i == 0 else "false"}" aria-label="{n} máz" style="--c:{c}"><span></span></button>' for i, (n, c) in enumerate(GL))
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('stove_svg', _pl.Path(__file__).parent.parent / 'stove_svg.py'); _m = _iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
    stoveA = _m.svg('a', 'Cserépkályha, amelyet te raksz össze'); stoveB = _m.svg('b', 'A felépített cserépkályha')
    WOODS = [('szaraz', 'Száraz bükk', 'két nyáron át száradt'), ('friss', 'Friss fa', 'ősszel vágták'), ('festett', 'Festett deszka', 'régi ablakkeret')]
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
        <p class="label amber">Egy kályhás tanonc füzete · 2026 tél</p>
        <h1 class="h1" id="hero-title">Miért fűt<br><em>még másnap is?</em></h1>
        <p class="lead">A cserépkályha egyszer, rövid tűzzel kap meleget, aztán egy egész napon át adja vissza. Négy fejezetben járunk utána: honnan jön, miből áll, hogyan működik, és milyen szép lehet.</p>
        <a class="hero-go" href="#hatszaz-ev">Járjunk utána <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>
</section>

<section class="act1" id="hatszaz-ev" aria-labelledby="act1-title">
  <div class="wrap">
    <div class="act-head grid">
      <p class="label ink">I. fejezet · Honnan jön</p>
      <div class="act1-title"><h2 class="h2" id="act1-title">Hatszáz év,<br><em>hét kép.</em></h2><p class="sub">Lapozz végig a kályha történetén. Minden kép a saját korából való.</p></div>
    </div>
  </div>
  <div class="eras" data-eras>
    <div class="era-track" tabindex="0" aria-label="Korszakok, vízszintesen lapozható">{eras}</div>
  </div>
  <div class="wrap">
    <div class="era-nav">
      <button class="era-arrow" type="button" data-prev aria-label="Előző korszak">←</button>
      <div class="era-line" role="group" aria-label="Évszámok"><span class="era-fill"></span>{dots}</div>
      <button class="era-arrow" type="button" data-next aria-label="Következő korszak">→</button>
    </div>
    <div class="handoff"><p>Hatszáz év alatt sok minden változott a kályhán. Ami nem: belül ugyanaz a gondolat. Nézzük meg, mi van a csempék mögött.</p><a class="hand-btn" href="#kalyha">II. Miből áll <span aria-hidden="true">↓</span></a><a class="link" href="{{P}}tudastar/a-palotatol-a-paraszthazig/">A teljes történet {ARROW}</a></div>
  </div>
</section>

<section class="act2 on-dark" id="kalyha" aria-labelledby="act2-title">
  <div class="wrap act2-in">
    <div class="act-head grid">
      <p class="label amber">II. fejezet · Miből áll</p>
      <div class="act2-title">
        <h2 class="h2" id="act2-title">Koppints,<br><em>és felépül.</em></h2>
        <p class="sub">Minden koppintás egy új rész. Közben megtudod, miből áll a cserépkályha, és miért fűt még másnap is.</p>
      </div>
    </div>
    <div class="ws grid">
      <div class="ws-stage"><button class="stove tap" type="button" data-stove="a" aria-label="Következő rész felépítése" style="color:#2F5246">{stoveA}<span class="tap-ring" aria-hidden="true"></span></button></div>
      <div class="ws-panel">
        <div class="prog-bar" aria-hidden="true"><i data-pfill></i></div>
        <p class="ws-count" aria-hidden="true"><b data-pn>0</b> / 7 · <span data-pname>Tervrajz</span></p>
        <div class="fact" data-fact aria-live="polite"></div>
        <button class="act-btn big" type="button" data-go>Koppints a kályhára</button>
        <div class="result" data-buildresult hidden></div>
      </div>
    </div>
  </div>
</section>

<section class="act3 on-dark" id="tuz" aria-labelledby="act3-title">
  <div class="act3-glow" aria-hidden="true"></div><div class="flash" aria-hidden="true"></div>
  <div class="wrap act2-in">
    <div class="act-head grid">
      <p class="label amber">III. fejezet · Hogyan működik</p>
      <div class="act2-title">
        <h2 class="h2" id="act3-title">Gyújts be,<br><em>és figyeld a hőt.</em></h2>
        <p class="sub">Itt a válasz a kérdésre. Válassz fát, gyújtsd meg, aztán lépkedj végig a napon óráról órára, és nézd, hogyan vándorol a hő a tűztől a magon át a csempékig.</p>
      </div>
    </div>
    <div class="ws grid">
      <div class="ws-stage"><div class="stove" data-stove="b" style="color:#2F5246">{stoveB}</div></div>
      <div class="ws-panel">
        <ol class="stepper" aria-label="Lépések"><li data-s="wood" class="now">1 · Fa</li><li data-s="fire">2 · Gyújtás</li><li data-s="time">3 · Egy nap</li></ol>
        <p class="ws-say" data-fsay aria-live="polite">Mivel fűtesz?<small>Válassz fát. Az egyik nem kerülhet a tűzre.</small></p>
        <div class="ctl" data-ctl="wood"><div class="woods" role="group" aria-label="Tűzifa">{woods}</div></div>
        <div class="ctl" data-ctl="fire" hidden>
          <button class="hold" type="button" data-hold><svg class="ring" aria-hidden="true" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25"/><circle class="prog" cx="28" cy="28" r="25"/></svg><span>Tartsd lenyomva a gyufát</span></button>
        </div>
        <div class="ctl" data-ctl="time" hidden>
          <dl class="figs"><div><dt>Eltelt idő</dt><dd data-hours>0 óra</dd></div><div><dt>Csempe felszíne</dt><dd data-temp>20 °C</dd></div></dl>
          <svg class="chart" role="img" aria-label="A csempe hőmérséklete 24 órán át" viewBox="0 0 320 170">
            <path d="M0 150H320M0 90H320M0 30H320" stroke="rgba(239,230,216,.12)"/>
            <g fill="#8F8372" font-size="10" font-family="Inter Tight, Arial"><text x="0" y="166">0 óra</text><text x="150" y="166">12</text><text x="304" y="166">24</text><text x="0" y="24">70 °C</text><text x="0" y="84">45 °C</text></g>
            <polyline data-curve-ref fill="none" stroke="rgba(239,230,216,.3)" stroke-width="1" stroke-dasharray="3 4" points="0,150"/>
            <polyline data-curve-all fill="none" stroke="rgba(242,166,90,.3)" stroke-width="1.2" points="0,150"/>
            <polyline data-curve fill="none" stroke="#F2A65A" stroke-width="2.4" stroke-linejoin="round" points="0,150"/>
            <line data-vline x1="0" x2="0" y1="20" y2="150" stroke="rgba(239,230,216,.25)"/>
            <circle data-dot r="5" cx="0" cy="150" fill="#F7EFE3"/>
          </svg>
          <label class="big-lbl" for="time-range">Lépj óráról órára</label>
          <input class="big-range" id="time-range" type="range" min="0" max="24" step="1" value="0">
          <button class="linkbtn" type="button" data-fxray aria-pressed="false">Nézz bele: hol van most a hő?</button>
          <div class="result" data-result hidden></div>
        </div>
      </div>
    </div>
    <div class="handoff on-dark"><p>Ezért fűt még másnap is: a rövid, forró tűz a tömegbe kerül, és a csempék órákon át lassan adják vissza. Ennyit tud. De milyen szép lehet?</p><a class="hand-btn" href="#csempe">IV. Milyen szép lehet <span aria-hidden="true">↓</span></a><a class="link" href="{{P}}tudastar/ot-szabaly/">Öt szabály a helyes fűtéshez {ARROW}</a></div>
  </div>
</section>

<section class="ch4" id="csempe" aria-labelledby="ch4-title">
  <div class="wrap">
    <div class="act-head grid">
      <p class="label ink">IV. fejezet · Milyen szép lehet</p>
      <div class="act1-title"><h2 class="h2" id="ch4-title">Hatszáz év<br><em>csempéi.</em></h2><p class="sub">A kályha a szoba ékszere is. Gótikus mérművek, lovagok, festett tájak. Tegyél egy próbát: melyik századból való ez a csempe?</p></div>
    </div>
    <div class="teaser grid">
      <div class="t-img"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg/500px-This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg" alt="Királyt ábrázoló, zöld és barna mázas kályhacsempe" loading="lazy"><span class="cap">Budai vár · Wikimedia Commons, CC BY-SA 4.0</span></div>
      <div class="t-side">
        <p class="t-q">Melyik századból való?</p>
        <div class="t-opts">{''.join(f'<button type="button" data-c="{c}">{c}. század</button>' for c in (15, 16, 17, 18))}</div>
        <p class="t-fb" aria-live="polite"></p>
        <a class="hand-btn dark" href="{{P}}csempetar/">Még nyolc csempe a Csempetárban {ARROW}</a>
        <a class="link" href="{{P}}galeria/">Mai kályhák a Galériában {ARROW}</a>
      </div>
    </div>
  </div>
</section>

<section class="tanonc on-dark" id="tanonc" aria-labelledby="tan-title">
  <div class="wrap grid">
    <p class="label amber">A tanonc</p>
    <div class="tan-main">
      <h2 class="h2" id="tan-title">Ki írja <em>ezt a füzetet?</em></h2>
      <p class="tan-quote">„Kályhás tanonc vagyok. Ezt a füzetet azért írom, hogy amit a mesterségről tanulok, ne csak az enyém legyen.”</p>
      <p class="tan-by">Zoltán</p>
      <div class="tan-prog" data-start="2026-09-01" data-end="2028-04-30"><span class="tp-bar"><i></i></span><span class="tp-txt"></span></div>
      <a class="hand-btn" href="{{P}}tanoncnaplo/">A tanoncnapló {ARROW}</a>
    </div>
  </div>
</section>

<section class="more" aria-labelledby="more-title">
  <div class="wrap grid">
    <p class="label" id="more-title">Tovább a füzetben</p>
    <p data-fuzet aria-live="polite"></p>
    <ul class="contents light">{contents}</ul>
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
    import hashlib as _h
    _v = _h.md5((_pl.Path(__file__).parent.parent / 'assets/js/stove3d.js').read_bytes()).hexdigest()[:8]
    body += f'<script type="module" src="{{P}}assets/js/stove3d.js?v={_v}"></script>'
    g['page']('', 'Parázsló – füzetek a cserépkályháról',
              'Egy kályhás tanonc füzete a cserépkályháról: történet, működés, fűtési tanácsok, egy 1879-es mintakönyv és műhelynapló.',
              body, css=('home.css',), js=('home.js',), header_inside=True)
