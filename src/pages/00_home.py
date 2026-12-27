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
    ('1480', '', 'Mátyás udvara', 'A király maga ül a csempén, jogarral és országalmával. Zöld és barna máz, mély dombormű.', W + '9/93/This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg/500px-This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg', 'Mátyás királyt ábrázoló kályhacsempe, budai vár', 'OrionNimrod, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg'),
    ('1637', '', 'Erdély · Székelyföld', 'Lovas alak, zászlós kopja, a névbetűi a feje mellett. A fazekas a megrendelőt is ráfaragta a csempére.', W + '6/64/Homor%C3%B3dszentm%C3%A1rtoni_B%C3%ADr%C3%B3_Imre_%28K%C3%A1lyhacsempe_1%29.jpg/500px-Homor%C3%B3dszentm%C3%A1rtoni_B%C3%ADr%C3%B3_Imre_%28K%C3%A1lyhacsempe_1%29.jpg', 'Homoródszentmártoni Bíró Imre lovas kályhacsempéje, rajz', 'Fazakas Mihály csempéje, rajz: Benkő–Ughy · közkincs', 'https://commons.wikimedia.org/wiki/File:Homor%C3%B3dszentm%C3%A1rtoni_B%C3%ADr%C3%B3_Imre_(K%C3%A1lyhacsempe_1).jpg'),
    ('1699', '', 'A habánok', 'Fehér ónmáz, kék, sárga és zöld festés. A habán fazekasok stílusa a magyar népi kerámiát is formálta.', W + 'a/a9/Budapest%2C_Hungarian_National_Museum%2C_haban_pitcher.jpg/500px-Budapest%2C_Hungarian_National_Museum%2C_haban_pitcher.jpg', 'Habán korsó 1699-ből', 'Magyar Nemzeti Múzeum · fotó: Dguendel, CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Budapest,_Hungarian_National_Museum,_haban_pitcher.jpg'),
    ('1890', 'körül', 'A polgári szalon', 'Tornyos, majolikacsempés díszkályha. A kályha már nemcsak fűt: a szoba ékszere lesz.', W + '6/6a/Ceramic_stove_-_East_Slovak_Museum%2C_2018-05-24-2.jpg/500px-Ceramic_stove_-_East_Slovak_Museum%2C_2018-05-24-2.jpg', 'Majolikacsempés díszkályha', 'Kelet-szlovákiai Múzeum, Kassa · közkincs', 'https://commons.wikimedia.org/wiki/File:Ceramic_stove_-_East_Slovak_Museum,_2018-05-24-2.jpg'),
    ('1936', '', 'Otthon', 'Egy budapesti lakás sarkában. Aki ilyen mellett nőtt fel, emlékszik a melegére.', W + '2/23/Tile_stove_Fortepan_73159.jpg/500px-Tile_stove_Fortepan_73159.jpg', 'Nő a cserépkályha mellett, 1936', 'Fortepan 73159, Lissák Tivadar · CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Tile_stove_Fortepan_73159.jpg'),
    ('Ma', '', 'Újra a nappaliban', 'Kevés a mester. A tudást újra kézről kézre kell adni, és ezért készül ez a füzet.', '{P}assets/img/kezdokep-1200.jpg', 'Zöld cserépkályha egy mai nappaliban', 'A parazslo.hu kezdőképe', ''),
]

GAL = [('zold-nappali', 'Zöld csempés kályha egy nagy ablakos nappaliban', 1.5), ('domboru-csempe', 'Domború mintás fehér csempe az égő tűztér mellett', .667),
       ('kekeszold-lepcso', 'Kékeszöld kályha lépcső alatt, égő tűzzel', 1.333), ('zold-mazas', 'Zöld mázas, régi formájú kályha egy világos szobában', .75),
       ('feher-domboru', 'Fehér, domború csempés kályha egy nappaliban', 1.5), ('bezs-magas', 'Bézs kályha egy magas belterű szobában', .75),
       ('feher-sarkos', 'Fehér, sarkos kályha nagy ablakok előtt', 1.5), ('lepcsozetes', 'Lépcsőzetes, világos kályha egy nappaliban', 1.5)]


def build(g):
    ISSUE, ARROW, header = g['ISSUE'], g['ARROW'], g['header']
    _items = list(ISSUE)
    contents = ''.join(
        f'<li><a href="{{P}}{h}"><span><span class="t">{t}</span><span class="tease">{tz}</span></span>{ARROW}</a></li>'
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
    _sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); _m = _iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
    kalyha = _m.html(ARROW)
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
        <h1 class="h1" id="hero-title">Miért fűt a cserépkályha <em>még másnap is?</em></h1>
        <p class="lead">Egyszer, rövid tűzzel kap meleget, aztán egy egész napon át adja vissza. Görgess: felépítjük, befűtjük, aztán megnézzük, honnan jön.</p>
        <a class="hero-go" href="#epites">Építsük fel a kályhát <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>
</section>

{kalyha}

<section class="act1" id="hatszaz-ev" aria-labelledby="act1-title">
  <div class="act1-fit">
  <div class="wrap">
    <div class="act-head grid">
      <p class="label ink">Honnan jön</p>
      <div class="act1-title"><h2 class="h2" id="act1-title">Hatszáz év, <br><em>hét kép.</em></h2><p class="sub">Lapozz végig a kályha történetén. Minden kép a saját korából való.</p></div>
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
  </div>
  </div>
  <div class="wrap">
    <p class="era-more"><a class="link" href="{{P}}tudastar/a-palotatol-a-paraszthazig/">A teljes történet a füzetben {ARROW}</a></p>
    <a class="next-line" href="#csempe"><span>Következik</span>Milyen szép lehet <i aria-hidden="true">↓</i></a>
  </div>
</section>

<section class="ch4" id="csempe" aria-labelledby="ch4-title">
  <div class="wrap">
    <div class="act-head grid">
      <p class="label ink">Milyen szép lehet</p>
      <div class="act1-title"><h2 class="h2" id="ch4-title">Csempék<br><em>közelről.</em></h2><p class="sub">A kályha a szoba ékszere is. Gótikus mérművek, lovagok, festett tájak. Ez itt Mátyás király, egy kályha oldalán.</p></div>
    </div>
    <div class="teaser grid">
      <div class="t-img"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg/500px-This_stove_tile_depicts_King_Matthias_from_Buda_castle_1480.jpg" alt="Királyt ábrázoló, zöld és barna mázas kályhacsempe" loading="lazy"><span class="cap">Budai vár · OrionNimrod, CC BY-SA 4.0</span></div>
      <div class="t-side">
        <a class="link" href="{{P}}csempetar/">Még több csempe a Csempetárban {ARROW}</a>
        <a class="link" href="{{P}}kalyhaepito/">Rakd össze a sajátod {ARROW}</a>
        <a class="link" href="{{P}}galeria/">Mai kályhák a Galériában {ARROW}</a>
      </div>
    </div>
    <a class="next-line" href="#tanonc"><span>Végül</span>Aki a füzetet írja <i aria-hidden="true">↓</i></a>
  </div>
</section>

<section class="tanonc on-dark" id="tanonc" aria-labelledby="tan-title">
  <div class="wrap grid">
    <p class="label amber">A szerző</p>
    <div class="tan-main">
      <div class="author">
        <img src="{{P}}assets/img/zoltan.jpg" alt="Kósa-Szánthó Zoltán" width="480" height="600" loading="lazy" decoding="async">
        <div>
          <h2 class="h2" id="tan-title">Kósa-Szánthó<br><em>Zoltán</em></h2>
          <p class="au-role">Kreatív igazgató és tervező · kályhásképzésben</p>
          <p class="au-lead">Huszonöt éve tervezek márkákat, arculatot és digitális felületeket, szabadúszóként. Most ugyanezt a figyelmet kapja a kályha: a szerkezetét tanulom, és azt, hogyan lehet a szoba legszebb darabja.</p>
        </div>
      </div>
      <dl class="au-facts">
        <div><dt>25 év</dt><dd>tervezés, márkaépítés, stratégia</dd></div>
        <div><dt>2026–2028</dt><dd>akkreditált kályhásképzés, Békés Megyei Népművészeti Egyesület</dd></div>
        <div><dt>A cél</dt><dd>művészi igénnyel tervezett és megépített kályhák</dd></div>
      </dl>
      <p class="au-go"><a href="{{P}}kapcsolat/">Írj nekem</a><a href="{{P}}tanoncnaplo/">A műhelymunkám</a></p>
      <h3 class="tan-h" id="more-title">Olvass tovább a füzetben</h3>
      <ul class="contents">{contents}</ul>
      <p class="tan-contact" id="kapcsolat">Van egy régi kályhád története, vagy tudsz egy mesterről? <a href="{{P}}kapcsolat/">Meséld el</a></p>
    </div>
  </div>
</section>
'''
    g['page']('', 'Parázsló – füzetek a cserépkályháról',
              'Egy kályhás tanonc füzete a cserépkályháról: történet, működés, fűtési tanácsok, egy 1879-es mintakönyv és műhelynapló.',
              body, css=('home.css', 'kalyha.css'), js=('scrolly.js', 'home.js', 'kalyha.js'), header_inside=True)
