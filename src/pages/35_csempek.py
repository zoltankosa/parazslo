# Csempék és kályhák: közös bejárat a Csempetárhoz és a Galériához.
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


def build(g):
    eras = ''.join(
        f'<article class="era{" on" if i == 0 else ""}" data-i="{i}"><figure class="era-pic"><img src="{img}" alt="{alt}" loading="{"eager" if i < 2 else "lazy"}" decoding="async"><span class="era-year">{y}<small>{sm}</small></span></figure>'
        f'<div class="era-body"><p class="era-place">{place}</p><p class="era-txt">{t}</p><p class="era-cred">' + (f'<a href="{src}" rel="noopener">{cred}</a>' if src else cred) + '</p></div></article>'
        for i, (y, sm, place, t, img, alt, cred, src) in enumerate(ERAS))
    dots = ''.join(f'<button type="button" class="era-dot" data-i="{i}" style="left:{i/(len(ERAS)-1)*100:.3f}%" aria-label="{y} · {place}"><span>{y}</span></button>' for i, (y, sm, place, *_r) in enumerate(ERAS))
    d = g['doors']([
        ('Csempetár', 'Régi csempék közelről, a gótikától egy 1879-es gyári mintakönyvig.', 'csempetar/', 'mintakonyv-1879-07-falburkolo-csempek.jpg', 'Díszes csempék mintalapja 1879-ből', '50% 50%'),
        ('Galéria', 'Egész kályhák, régiek és maiak. Szűrj színre, és jelöld meg a kedvenceidet.', 'galeria/', 'galeria/zold-nappali.jpg', 'Zöld csempés kályha egy nagy ablakos nappaliban', '50% 50%')])
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Nézd meg közelről</p>
    <h1 class="h1">Csempék <em>és kályhák</em></h1>
    <p class="lead">Kezdd egyetlen csempével, vagy nézd meg rögtön az egész kályhát.</p>
  </header>
  {d}
</div>
<div style="height:104px"></div>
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
    <p class="era-more"><a class="link" href="{{P}}tudastar/a-palotatol-a-paraszthazig/">A teljes történet {g['ARROW']}</a></p>
  </div>
</section>

'''
    g['page']('csempek-es-kalyhak', 'Csempék és kályhák képekben – Parázsló', 'Régi kályhacsempék hatszáz évből, és régi meg mai cserépkályhák képekben.',
              body, css=('pages.css', 'home.css'), js=('eras.js',), current='csempek-es-kalyhak/')
