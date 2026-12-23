import json, hashlib, urllib.parse, html

def wm(name, w=500):
    n = name.replace(' ', '_'); h = hashlib.md5(n.encode('utf-8')).hexdigest()
    q = urllib.parse.quote(n)
    return f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}'

def page_url(name):
    return 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(name.replace(' ', '_'))

# (fájl, cím, hely és idő, megjegyzések, forrás, évszázad a játékhoz vagy None)
ERAS = [
  ('gotika', 'Gótika', '14–15. század', 'Mérművek, sárkányok, címerek. A csempe még kis szobor: mély dombormű, zöld vagy sárga máz.', [
    ('OHM - Kachel Maßwerk.jpg', 'Mérműves csempe', 'Gótika', ['Áttört kőcsipke, mint egy katedrális ablakában.', 'A mélyedésekben sötétebb a máz.', 'Az áttörések mögött a kályha teste melegszik.'], 'Wolfgang Sauber · CC BY-SA 3.0', None),
    ('OHM - Kachel Drachen 1.jpg', 'Sárkányos csempe', 'Gótika', ['Zöld mázas, áttört sárkány.', 'A test hullámai kitöltik a négyzetet.', 'A háttér kivágott: a fény átsüt rajta.'], 'Wolfgang Sauber · CC BY-SA 3.0', None),
    ('OHM - Kachel Löwe mit Stern.jpg', 'Oroszlán csillaggal', 'Gótika', ['Lépő oroszlán, fölötte csillag.', 'Címerállat: a megrendelő rangját mutatja.', 'A máz a domborulatokon kikopott.'], 'Wolfgang Sauber · CC BY-SA 3.0', None),
    ('KMO - Ofenkachel Mittelalter Hirsch.jpg', 'Szarvas', 'Középkor', ['Ugró szarvas élénkzöld mázzal.', 'Egyszerű, erős vonalak.', 'Vadászjelenetek kedvelt állata.'], 'Wolfgang Sauber · CC BY 3.0', None),
    ('Glazed tile with the coat of arms of Buda.jpg', 'Buda címere angyallal', 'Budai királyi palota', ['Angyal tartja a város címerét.', 'Fölötte gótikus baldachin.', 'Aranyló, sárga máz.'], 'Budapesti Történeti Múzeum · fotó: Szilas · CC0', None),
    ('This stove tile depicts King Matthias from Buda castle 1480.jpg', 'Mátyás király', 'Budai vár, 1480', ['A király jogarral és országalmával.', 'Fölötte függöny, mint egy színpadon.', 'Zöld és barna máz, mély dombormű.'], 'Wikimedia Commons · CC BY-SA 4.0', 15),
  ]),
  ('reneszansz', 'Reneszánsz', '16. század', 'Alakok, történetek, antik hősök. A csempe képeskönyv lesz, és megjelenik rajta a szín.', [
    ('Kölner Kartause, Ofenkachel um 1500 - Motiv Maria Verkündigumg.jpg', 'Angyali üdvözlet', 'Köln, 1500 körül', ['Mária és az angyal egy fülkében.', 'Késő gótikus keret, reneszánsz alakok.', 'Zöld máz a domborművön.'], 'HOWI (Willy Horsch) · CC BY 3.0', None),
    ('Ofenkachel Ludwig Pfau I.jpg', 'Festett csempe Winterthurból', 'Ludwig Pfau I., 1568–1597', ['Fehér alapra festett, színes jelenet.', 'Winterthur a svájci kályhafestés központja.', 'A kép körül festett keret.'], 'közkincs', 16),
    ('Schloss Weinberg OÖ, Kachelofen 1591 - Alexander der Große.jpg', 'Nagy Sándor', 'Weinberg kastély, 1591', ['Az antik hadvezér lovagi páncélban.', 'A kilenc hős sorozat egyik alakja.', 'Egy egész kályha mesél történetet.'], 'Dieringer63 · CC BY-SA 4.0', 16),
    ('Stadtmuseum Rapperswil - Wydenchlösterli - Ofenkacheln 2012-12-01 16-43-10 (P7700).JPG', 'Zöld mázas alakok', 'Rapperswil, kolostorkályha', ['Mély dombormű, csillogó zöld máz.', 'A máz a mélyedésekben összegyűlik.', 'Ettől olyan élő a felület.'], 'Roland zh · CC BY-SA 3.0', None),
    ('著競技盔甲騎士爐磚.jpg', 'Tornalovag', 'Közép-Európa', ['Lovag tornapáncélban, lándzsával.', 'Mázatlan, finom dombormű.', 'A csempe mintáját fa- vagy gipszdúcba vésték.'], 'Wikimedia Commons · CC0', None),
  ]),
  ('barokk', 'Barokk és fajansz', '17–18. század', 'Fehér ónmáz, kobaltkék festés, feliratok és tájképek. A kályha a szoba ékszere.', [
    ('Ofenkachel Tell.jpg', 'Tell Vilmos', 'Heinrich Pfau, Winterthur, 1686–1700 körül', ['A svájci hős története egy csempén.', 'Sok színű festés: kék, sárga, zöld, mangánbarna.', 'Fölötte festett keretdísz.'], 'közkincs', 17),
    ('KMO - Ofenkachel Wintherthur 3.jpg', 'Sárga ruhás alak', 'Winterthur', ['Festett figura, élénk sárga ruhában.', 'A fehér ónmáz adja a világos alapot.', 'Minden csempe egy kis kép.'], 'Wolfgang Sauber · CC BY-SA 4.0', None),
    ('Uster - Schloss - Innenansicht - Rittersaal 2015-09-20 15-46-57.JPG', 'Festett kályha a lovagteremben', 'Uster kastély', ['Fülkében álló festett alak.', 'Kék, sárga és zöld díszítés.', 'Egy egész kályha egyetlen mű.'], 'Roland zh · CC BY-SA 3.0', None),
    ('Homoródszentmártoni Bíró Imre (Kályhacsempe 1).jpg', 'Bíró Imre lovas csempéje', 'Székelyföld, 1637', ['Lovas, zászlós kopja, névbetűk.', 'Fazakas Mihály fazekas készítette.', 'Ásatáson került elő, rajz rögzíti.'], 'közkincs · rajz: Benkő–Ughy', 17),
    ('Ortsmueum Dietikon 06.jpg', 'Feliratos csempe', '1770', ['A gazda és felesége neve, évszámmal.', 'Kék festés fehér alapon.', 'A kályha családi emlék is volt.'], 'Paebi · CC BY-SA 4.0', 18),
    ('Ofenkacheln Bludenz 1771 VLM 02.jpg', 'Kék jelenet felirattal', 'Bludenz, 1771', ['Bibliai jelenet, alatta tanulság.', 'Csak kobaltkék, fehér ónmázon.', 'Az egész kályha egy képsorozat.'], 'fotó: Andreas Praefcke · közkincs', 18),
    ('Schloss Oberhofen. Erlach-Zimmer. Kachelofen. 2018-10-07 13-21-37.jpg', 'Kék tájkép', 'Oberhofen kastély', ['Romantikus táj, fák, kis alak.', 'Lendületes, kagylós keret.', 'Rokokó könnyedség.'], 'Shesmax · CC BY-SA 4.0', None),
  ]),
  ('szazadfordulo', '19. század és századforduló', '1800–1930', 'Gyárak, mintakönyvek, majolika. A kályha mindenkié lesz, és bármilyen stílusban rendelhető.', [
    ('Kachlová kamna 1 Merkur.jpg', 'Merkúr', 'Klasszicizmus', ['Antik isten fehér domborművön.', 'Sötétbarna máz a háttérben.', 'A görög vázák stílusát idézi.'], 'Dobroš · CC BY-SA 4.0', None),
    ('Ceramic stove - East Slovak Museum, 2018-05-24-2.jpg', 'Majolika díszkályha', 'Kassa, Kelet-szlovákiai Múzeum', ['Tornyos, kupolás kályhatest.', 'Csillag- és rozettaminta.', 'Lábakon áll, mint egy bútor.'], 'közkincs', None),
    ('Vzorník dlaždic firmy Kasalovský a Sommerschuch.jpg', 'Mintalap', 'Kasalovský & Sommerschuch', ['Gyári mintakönyv lapja.', 'A vevő számozott mintákból választ.', 'A mintakönyv a kályhás katalógusa.'], 'CC BY-SA 4.0', None),
    ('Tile stove Fortepan 73159.jpg', 'Kályha egy pesti lakásban', '1936', ['Sötét mázas, domborműves csempék.', 'Sarokba épített, magas kályha.', 'A fotó a Fortepan archívumából.'], 'Fortepan 73159 · CC BY-SA 3.0', None),
  ]),
]

PLATES = [('01-cimlap', 'Címlap', ['A gyár neve díszes keretben.', 'A keret maga is egy kályhahomlokzatot utánoz.', 'A mintakönyv 1879-ben, Frankfurtban jelent meg.']),
 ('02-korai-gotikus-kalyhak', 'Korai gótikus kályha', ['Domborműves csempesorok.', 'Csipkés, várfalszerű párkány.', 'A kályha falba épült fülkében áll.']),
 ('03-gotikus-kalyhak', 'Gótikus kályhák', ['Két kályha egymás mellett.', 'Mélyen tagolt, párnás csempék.', 'Alul az alaprajz és a méretléc.']),
 ('04-nemet-reneszansz-kalyhak', 'Német reneszánsz kályhák', ['Rácsos, sűrű mintájú csempeburkolat.', 'Boltozott nyílások a lábazatban.', 'A díszítés felülről lefelé ritkul.']),
 ('05-onemet-kalyhak', 'Ónémet kályhák', ['Két emeletes, tornyos kályhatest.', 'A felső rész keskenyebb az alsónál.', 'Mintás falburkolat a háttérben.']),
 ('06-mor-kandallo', 'Mór kandalló', ['Nyílt tűzhely csempézett falon.', 'Mellette ülőkék.', 'A mennyezet is csempemintás.']),
 ('07-falburkolo-csempek', 'Falburkoló csempék', ['Egyedi csempék mintalapja.', 'Rozetták, csillagok, fonások.', 'Számozva, mint egy katalógusban.'])]


def build(g):
    items, chapters, game = [], '', []
    for key, name, years, intro, tiles in ERAS:
        cards = ''
        for f, t, where, notes, cred, cent in tiles:
            i = len(items)
            items.append({'src': wm(f, 960), 'title': t, 'sub': where, 'notes': notes, 'cred': cred, 'url': page_url(f)})
            cards += (f'<button class="tcard plate" type="button" data-i="{i}" aria-label="{html.escape(t)} megnyitása nagyban">'
                      f'<span class="tc-img"><img src="{wm(f)}" alt="{html.escape(t)}" loading="lazy" decoding="async"></span>'
                      f'<span class="tc-t">{t}</span><span class="tc-s">{where}</span></button>')
            if cent:
                game.append({'src': wm(f), 'title': t, 'sub': where, 'c': cent})
        chapters += f'''<section class="era-ch" id="{key}" aria-labelledby="{key}-t">
  <div class="wrap"><div class="ch-head"><p class="ch-years">{years}</p><h2 class="h2" id="{key}-t">{name}</h2><p class="ch-intro">{intro}</p></div></div>
  <div class="rail" tabindex="0" aria-label="{name}: csempék, vízszintesen lapozható">{cards}</div>
</section>'''
    pcards = ''
    for f, t, notes in PLATES:
        i = len(items)
        items.append({'src': '{P}assets/img/mintakonyv-1879-' + f + '.jpg', 'title': t, 'sub': 'Hausleiter & Eisenbeis, Frankfurt, 1879', 'notes': notes, 'cred': 'közkincs', 'url': ''})
        pcards += f'<button class="plate pl" type="button" data-i="{i}" aria-label="{t} megnyitása nagyban"><span class="frame"><img src="{{P}}assets/img/tabla-kicsi/mintakonyv-1879-{f}.jpg" alt="{t}" loading="lazy" width="700" height="1000"></span><p><span>{f[:2]}</span>{t}</p></button>'
    game.append({'src': '{P}assets/img/tabla-kicsi/mintakonyv-1879-01-cimlap.jpg', 'title': 'Mintakönyv címlapja', 'sub': 'Hausleiter & Eisenbeis, Frankfurt, 1879', 'c': 19})
    chips = ''.join(f'<a href="#{k}">{n}</a>' for k, n, *_ in ERAS) + '<a href="#mintakonyv">Mintakönyv, 1879</a><a href="#jatek">Játék</a>'
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Csempetár</p>
    <h1 class="h1">Hatszáz év<br><em>csempéi</em></h1>
    <p class="lead">Mérművek, lovagok, festett tájak, gyári minták. Lapozz végig a korokon, koppints egy csempére, és nézd meg közelről. A végén kiderül, mennyit láttál meg.</p>
  </header>
</div>
<nav class="chips" aria-label="Fejezetek"><div class="chips-in">{chips}</div></nav>
{chapters}
<section class="era-ch" id="mintakonyv" aria-labelledby="mk-t">
  <div class="wrap"><div class="ch-head"><p class="ch-years">1879</p><h2 class="h2" id="mk-t">Mintakönyv, <em>1879</em></h2><p class="ch-intro">A frankfurti Hausleiter & Eisenbeis kályhagyár mintakönyvének hét táblája. Ebből választott a vevő, ahogy ma egy katalógusból. Közkincs.</p></div>
  <div class="plates">{pcards}</div></div>
</section>
<section class="game" id="jatek" aria-labelledby="game-t">
  <div class="wrap">
    <div class="ch-head"><p class="ch-years">Játék</p><h2 class="h2" id="game-t">Melyik <em>századból?</em></h2><p class="ch-intro">Nyolc csempe, öt század. Nézd meg a mázat, a rajzot, a keretet, és tippelj.</p></div>
    <div class="g-box">
      <div class="g-img"><img alt="" data-gimg><span class="g-n" data-gn></span></div>
      <div class="g-side">
        <p class="g-q" data-gq aria-live="polite"></p>
        <div class="g-opts" role="group" aria-label="Századok">{''.join(f'<button type="button" data-c="{c}">{c}. század</button>' for c in (15, 16, 17, 18, 19))}</div>
        <p class="g-fb" data-gfb aria-live="polite"></p>
        <button class="btn" type="button" data-gnext hidden>Következő</button>
      </div>
    </div>
  </div>
  <script type="application/json" id="game-data">{json.dumps(game, ensure_ascii=False)}</script>
</section>
<div class="wrap"><div class="sources"><h2>Képek</h2><p class="cap">A csempefotók a Wikimedia Commonsból valók, a fotósok nevével és licencével (a nagy nézetben a forrásra is kattinthatsz). A mintakönyv táblái közkincsek.</p></div>
<p style="margin-top:40px"><a class="next-ch big" href="{{P}}galeria/"><span>Következő fejezet</span><b>Galéria: mai kályhák</b>{g['ARROW']}</a></p></div>
<div class="viewer" role="dialog" aria-modal="true" aria-label="Csempe nagyban">
  <div class="v-stage"><img src="" alt=""></div>
  <div class="v-side">
    <p class="count"></p><h2></h2><p class="v-sub"></p><h3>Mit látsz?</h3><ul></ul><p class="v-cred"></p>
    <div class="v-tools">
      <button type="button" data-prev aria-label="Előző">←</button><button type="button" data-next aria-label="Következő">→</button>
      <button type="button" data-zout aria-label="Kicsinyítés">−</button><button type="button" data-zin aria-label="Nagyítás">+</button>
    </div>
  </div>
  <button class="v-close" type="button" aria-label="Bezárás">✕</button>
</div>
<script type="application/json" id="plates-data">{json.dumps(items, ensure_ascii=False)}</script>
{g['issue_foot']('{P}', 'csempetar/')}
'''
    g['page']('csempetar', 'Csempetár: hatszáz év csempéi – Parázsló',
              'Gótikus, reneszánsz, barokk és századfordulós kályhacsempék, egy 1879-es mintakönyv, és egy játék: melyik századból való?',
              body, css=('pages.css',), js=('pages.js',), current='csempetar/')
    g['redirect']('mintakonyv-1879', 'csempetar/#mintakonyv')
