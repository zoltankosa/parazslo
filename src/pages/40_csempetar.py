import json, hashlib, urllib.parse, html

def wm(name, w=500):
    n = name.replace(' ', '_'); h = hashlib.md5(n.encode('utf-8')).hexdigest()
    q = urllib.parse.quote(n)
    return f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}'

def page_url(name):
    return 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(name.replace(' ', '_'))

# (fájl, cím, hely és idő, megjegyzések a kép alapján, forrás, nem használt)
ERAS = [
  ('gotika', 'Gótika', '14–15. század', 'Mérművek, sárkányok, címerek. A csempe még kis szobor: mély dombormű, zöld vagy sárga máz.', [
    ('OHM - Kachel Maßwerk.jpg', 'Mérműves csempe', '15. század · Passau', ['Fent rózsaablak, mint egy katedrálison.', 'Alatta három csúcsíves nyílás.', 'A mélyedésekben sötétebb a máz.'], 'Wolfgang Sauber · CC BY-SA 3.0', None),
    ('OHM - Kachel Drachen 1.jpg', 'Sárkányos csempe', '15. század · Passau', ['Zöld mázas, áttört sárkány.', 'Szárnya és farka kitölti a keretet.', 'Mögötte üreg van, ezért ilyen mély az árnyék.'], 'Wolfgang Sauber · CC BY-SA 3.0', None),
    ('OHM - Kachel Löwe mit Stern.jpg', 'Oroszlán csillaggal', '15. század · Passau', ['Lépő oroszlán, fölötte hatágú csillag.', 'Fürtös sörény, nagy karmok.', 'Sötét, fénytelen felület.'], 'Wolfgang Sauber · CC BY-SA 3.0', None),
    ('KMO - Ofenkachel Mittelalter Hirsch.jpg', 'Szarvas', 'Középkor · Obernzell', ['Ugró szarvas élénkzöld mázzal.', 'Szájában virágos ág.', 'Körben gyöngysor fut a kereten.'], 'Wolfgang Sauber · CC BY 3.0', None),
    ('Glazed tile with the coat of arms of Buda.jpg', 'Buda címere angyallal', 'Budai királyi palota', ['Angyal tartja a város címerét.', 'Fölötte gótikus baldachin.', 'Aranyló, sárga máz.'], 'Budapesti Történeti Múzeum · fotó: Szilas · CC0', None),
    ('This stove tile depicts King Matthias from Buda castle 1480.jpg', 'Mátyás király', 'Budai vár, 1480', ['A király jogarral és országalmával.', 'Fölötte függöny, mint egy színpadon.', 'Zöld és barna máz, mély dombormű.'], 'OrionNimrod · CC BY-SA 4.0', 15),
    ('Kölner Kartause, Ofenkachel um 1500 - Motiv Maria Verkündigumg.jpg', 'Angyali üdvözlet', 'Köln, 1500 körül', ['Az angyali üdvözlet töredékes jelenete, egy fülkében.', 'Fölötte késő gótikus baldachin.', 'Zöld máz a domborművön.'], 'HOWI (Willy Horsch) · CC BY 3.0', None),
    ('著競技盔甲騎士爐磚.jpg', 'Tornalovag', 'Csehország, 15. század második fele', ['Lovag tornapáncélban, lándzsával.', 'Előtte udvari bolond, felemelt kézzel.', 'Mázatlan, finom dombormű.'], '氏子 · CC0', None),
  ]),
  ('reneszansz', 'Reneszánsz', '16. század', 'Alakok, történetek, antik hősök. A csempe képeskönyv lesz, és megjelenik rajta a szín.', [
    ('Ofenkachel Ludwig Pfau I.jpg', 'Kályhafestő munka közben', 'Ludwig Pfau, Winterthur, 1568–1597 között', ['A csempén egy kályhafestő dolgozik.', 'A falon a műhely neve: Pfau.', 'Kék, sárga és barna festés fehér alapon.'], 'közkincs', 16),
    ('Schloss Weinberg OÖ, Kachelofen 1591 - Alexander der Große.jpg', 'Nagy Sándor', 'Weinberg kastély, 1591', ['Az antik hadvezér lovagi páncélban.', 'Alatta a neve: Der gros Alexander.', 'Körben oszlopok, szőlőfürtök, puttók.'], 'Dieringer63 · CC BY-SA 4.0', 16),
    ('Stadtmuseum Rapperswil - Wydenchlösterli - Ofenkacheln 2012-12-01 16-43-10 (P7700).JPG', 'Hosszú hajú nő', 'Rapperswil, városi múzeum', ['Mély dombormű, csillogó zöld máz.', 'A máz a mélyedésekben összegyűlik.', 'Pontos korát a forrás nem közli.'], 'Roland zh · CC BY-SA 3.0', None),
  ]),
  ('barokk', 'Barokk és fajansz', '17–18. század', 'Fehér ónmáz, kobaltkék festés, feliratok és tájképek. A kályha a szoba ékszere.', [
    ('Ofenkachel Tell.jpg', 'Tell Vilmos', 'Heinrich Pfau, Winterthur, 1686–1700 körül', ['A svájci hős számszeríjjal céloz.', 'Jobbra a fia áll, a fa tövében.', 'A háttérben hegyek, várak, tó.'], 'közkincs', 17),
    ('KMO - Ofenkachel Wintherthur 3.jpg', 'Június hónap', 'Winterthur, 1767', ['A felirat, Brachmonat, júniust jelent.', 'Pásztor viszi a bárányt a vállán.', 'Karján nyíróolló lóg.'], 'Wolfgang Sauber · CC BY-SA 4.0', None),
    ('Uster - Schloss - Innenansicht - Rittersaal 2015-09-20 15-46-57.JPG', 'A Remény és az Igazság', 'Uster kastély, lovagterem', ['Balra a Remény, horgonnyal.', 'Jobbra az Igazság, karddal és mérleggel.', 'Alattuk vers magyarázza a képet.'], 'Roland zh · CC BY-SA 3.0', None),
    ('Homoródszentmártoni Bíró Imre (Kályhacsempe 1).jpg', 'Bíró Imre lovas csempéje', 'Székelyföld, 1637', ['Lovas, zászlós kopja, névbetűk.', 'Fazakas Mihály fazekas készítette.', 'Ásatáson került elő, rajz rögzíti.'], 'közkincs · rajz: Benkő–Ughy', 17),
    ('Ortsmueum Dietikon 06.jpg', 'Feliratos csempe', 'Dietikon, 1770', ['Jacob Biber és felesége, Elsbeth neve.', 'Kék festés fehér alapon.', 'A kályha családi emlék is volt.'], 'Paebi · CC BY-SA 4.0', 18),
    ('Ofenkacheln Bludenz 1771 VLM 02.jpg', 'Fortuna', 'Bludenz, 1770-es évek', ['Középen a szerencse istennője.', 'A felirat szerint Fortuna hűtlen, mégis bíznak benne.', 'Csak kobaltkék, fehér ónmázon.'], 'fotó: Andreas Praefcke · közkincs', 18),
    ('Schloss Oberhofen. Erlach-Zimmer. Kachelofen. 2018-10-07 13-21-37.jpg', 'Kék tájkép', 'Oberhofen kastély', ['Falusi táj, elöl puskás alak.', 'Kagylós, leveles keret.', 'Csak kék festés, fehér alapon.'], 'Shesmax · CC BY-SA 4.0', None),
  ]),
  ('szazadfordulo', '19. század és századforduló', '1800–1930', 'Gyárak, mintakönyvek, majolika. A kályha mindenkié lesz, és bármilyen stílusban rendelhető.', [
    ('Kachlová kamna 1 Merkur.jpg', 'Merkúr', 'Prága, Vávra-malom', ['Fehér dombormű barna, márványos mázon.', 'Szárnyas sapka, szárnyas saru.', 'Kezében kígyós bot.'], 'Dobroš · CC BY-SA 4.0', None),
    ('Ceramic stove - East Slovak Museum, 2018-05-24-2.jpg', 'Majolika díszkályha', 'Kassa, Kelet-szlovákiai Múzeum', ['Tornyos, kupolás kályhatest.', 'Csillag- és rozettaminta.', 'Karmos lábakon áll.'], 'fotó: Szilas · közkincs', None),
    ('Tile stove Fortepan 73159.jpg', 'Kályha egy pesti lakásban', '1936', ['Sötét mázas, domborműves csempék.', 'Sarokba épített, magas kályha.', 'A fotó a Fortepan archívumából.'], 'Fortepan 73159, Lissák Tivadar · CC BY-SA 3.0', None),
  ]),
]

PLATES = [('01-cimlap', 'Címlap', ['A gyár neve díszes keretben.', 'A keret maga is egy kályhahomlokzatot utánoz.', 'A mintakönyv 1879-ben, Frankfurtban jelent meg.']),
 ('02-korai-gotikus-kalyhak', 'Korai gótikus kályha', ['Domborműves csempesorok.', 'Csipkés, várfalszerű párkány.', 'A kályha falba épült fülkében áll.']),
 ('03-gotikus-kalyhak', 'Gótikus kályhák', ['Két kályha egymás mellett.', 'Mélyen tagolt, párnás csempék.', 'Alul a rajz méretléce.']),
 ('04-nemet-reneszansz-kalyhak', 'Német reneszánsz kályhák', ['Rácsos, sűrű mintájú csempeburkolat.', 'Boltozott nyílások a lábazatban.', 'A díszítés felülről lefelé ritkul.']),
 ('05-onemet-kalyhak', 'Ónémet kályhák', ['Két emeletes, tornyos kályhatest.', 'A bal oldali felső része keskenyebb.', 'Mintás falburkolat a háttérben.']),
 ('06-mor-kandallo', 'Mór kandalló', ['Nyílt tűzhely csempézett falon.', 'Mellette ülőkék.', 'A mennyezet is dúsan díszített.']),
 ('07-falburkolo-csempek', 'Falburkoló csempék', ['Egyedi csempék mintalapja.', 'Rozetták, csillagok, fonások.', 'Számozva, mint egy katalógusban.'])]


def build(g):
    items, chapters = [], ''
    for key, name, years, intro, tiles in ERAS:
        cards = ''
        for f, t, where, notes, cred, cent in tiles:
            i = len(items)
            items.append({'src': wm(f, 960), 'title': t, 'sub': where, 'notes': notes, 'cred': cred, 'url': page_url(f)})
            cards += (f'<button class="tcard plate" type="button" data-i="{i}" aria-label="{html.escape(t)} megnyitása nagyban">'
                      f'<span class="tc-img"><img src="{wm(f)}" alt="{html.escape(t)}" loading="lazy" decoding="async"></span>'
                      f'<span class="tc-t">{t}</span><span class="tc-s">{where}</span></button>')
        chapters += f'''<section class="era-ch" id="{key}" aria-labelledby="{key}-t">
  <div class="wrap"><div class="ch-head"><p class="ch-years">{years}</p><h2 class="h2" id="{key}-t">{name}</h2><p class="ch-intro">{intro}</p></div></div>
  <div class="rail" tabindex="0" aria-label="{name}: csempék, vízszintesen lapozható">{cards}</div>
</section>'''
    pcards = ''
    for f, t, notes in PLATES:
        i = len(items)
        items.append({'src': '{P}assets/img/mintakonyv-1879-' + f + '.jpg', 'title': t, 'sub': 'Hausleiter & Eisenbeis, Frankfurt, 1879', 'notes': notes, 'cred': 'közkincs', 'url': ''})
        pcards += f'<button class="plate pl" type="button" data-i="{i}" aria-label="{t} megnyitása nagyban"><span class="frame"><img src="{{P}}assets/img/tabla-kicsi/mintakonyv-1879-{f}.jpg" alt="{t}" loading="lazy" width="700" height="1000"></span><p><span>{f[:2]}</span>{t}</p></button>'
    chips = ''.join(f'<a href="#{k}">{n}</a>' for k, n, *_ in ERAS) + '<a href="#mintakonyv">Mintakönyv, 1879</a>'
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Csempetár</p>
    <h1 class="h1">Hatszáz év<br><em>csempéi</em></h1>
    <p class="lead">Mérművek, lovagok, festett tájak, majolika. Lapozz végig a korokon, koppints egy csempére, és nézd meg közelről.</p>
  </header>
</div>
<nav class="chips" aria-label="Korszakok"><div class="chips-in">{chips}</div></nav>
{chapters}
<section class="era-ch" id="mintakonyv" aria-labelledby="mk-t">
  <div class="wrap"><div class="ch-head"><p class="ch-years">1879</p><h2 class="h2" id="mk-t">Mintakönyv, <em>1879</em></h2><p class="ch-intro">A frankfurti Hausleiter & Eisenbeis kályhagyár mintakönyvének hét táblája. Ebből választott a vevő, ahogy ma egy katalógusból. Közkincs.</p></div>
  <div class="plates">{pcards}</div></div>
</section>
<div class="wrap"><div class="sources"><h2>Képek</h2><p class="cap">A csempefotók a Wikimedia Commonsból valók, a fotósok nevével és licencével (a nagy nézetben a forrásra is kattinthatsz). A mintakönyv táblái közkincsek.</p></div>
<p style="margin-top:40px"><a class="next-ch big" href="{{P}}galeria/"><span>Következő</span><b>Galéria: kályhák képekben</b>{g['ARROW']}</a></p></div>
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
              'Gótikus, reneszánsz, barokk és századfordulós kályhacsempék, egy 1879-es mintakönyv.',
              body, css=('pages.css',), js=('pages.js',), current='csempetar/')
    g['redirect']('mintakonyv-1879', 'csempetar/#mintakonyv')
