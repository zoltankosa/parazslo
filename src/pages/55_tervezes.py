# Kályhatervezés: görgetős összerakás, készlet, tervező. A bontás története a Naplóban van (50_naplo.py).
# A tervező fájljai: src/tervezo (az index.src.txt-ből lesz index.html)
import pathlib, shutil
I = '{P}assets/img/tervezes/'


def fig(f, alt, cap, pos='50% 50%'):
    return f'<figure><img src="{I}{f}.jpg" alt="{alt}" loading="lazy" decoding="async" style="object-position:{pos}"><figcaption>{cap}</figcaption></figure>'


def build(g):
    # a görgetős összerakás lépései: (fajta, sor, cím, szöveg)
    st = [('base', 0, 'Talapzat', 'Minden itt kezdődik. Ha ez ferde, minden sor ferde lesz.')]
    rows = ('Először mindig a sarkok. Középre a hamuajtó, két oldalán az L alakú csempék.',
            'A tüzelőajtó a hamuajtó fölé kerül, egy egész csempe helyére.',
            'Minden fuga fölé csempe közepe jut. Ettől lesz kötésben a fal.',
            'A balos és a jobbos sarkok soronként helyet cserélnek.',
            'Hátulról kályhásdrót fogja össze a szomszédos csempéket.',
            'Ebben a változatban a hátulja tégla.',
            'Az utolsó sorban fogynak el a sarkok. Hátul egy félbevágott csempe pótolja őket.')
    ins = ('Alul a hamutér, fölötte a rostély. A két szélen már indulnak a járatok.',
           'Samottból felmegy a tűztér fala. Ugyanez a fal a járatoké is.',
           'Az ajtó fölött samott hidalja át a nyílást.',
           'A tűztér hátul fedelet kap. Elöl nyitva marad, ott száll fel a láng.',
           'Falak választják szét az első és a hátsó járatokat.',
           'Bekerül a polc, amely fölött a füst átmegy balra. Hátul a füstcső.',
           'Jobb hátul alacsonyabb marad a fal. Ott fordul át a füst a második járatba.')
    for i in range(7):
        st += [('row', i, f'{i + 1}. sor', rows[i]), ('in', i, f'{i + 1}. sor, belül', ins[i])]
    st += [('top', 0, 'Kályhatető', 'Innen már nem lehet belátni.'), ('gas', 0, 'A füst útja', 'Öt járat, fel és le. Mire a füst kiér, a melegét a falakban hagyja.')]
    steps = ''.join(f'<li data-k="{k}" data-i="{i}"><b>{t}</b><span>{x}</span></li>' for k, i, t, x in st)
    nums = ''.join(f'<div><dt>{n}</dt><dd>{t}</dd></div>' for n, t in (
        (26, 'sarokcsempe'), (43, 'egész csempe'), (2, 'L alakú csempe a hamuajtó mellől'), (2, 'csempe tisztítónyílással'), (2, 'öntöttvas ajtó'), (5, 'talapzatelem')))
    body = f'''
<div class="wrap kt kt-page">
  <header class="page-head">
    <p class="label">Műhely</p>
    <h1 class="h1">Újra<em>rakás</em></h1>
    <p class="lead">Egy bontott kályha csempéiből tervezek újat Andornaktályán. Görgess, és darabról darabra összeáll.</p>
  </header>

  <section class="kt-build" aria-label="A kályha összerakása lépésről lépésre">
    <div class="kt-stage" aria-hidden="true">
      <canvas></canvas>
      <div class="kt-cap"><div class="kt-bar"><i></i></div><span class="kt-cnt"></span><h2></h2><p></p></div>
      <a class="kt-skip" href="#tervezo" tabindex="-1">Ugrás a tervezőhöz ↓</a>
    </div>
    <ol class="kt-steps">{steps}</ol>
  </section>

  <section class="kt-ch grid" aria-labelledby="kt-4" id="keszlet">
    <figure style="grid-column:1 / 7"><img src="{I}elemek.jpg" alt="Okkersárga kályhacsempék, sarokelemek és talapzatdarabok sorba rakva a földön" loading="lazy" style="width:100%"><figcaption>Majdnem minden darab, sorba rakva.</figcaption></figure>
    <div style="grid-column:8 / 13">
      <h2 class="h2" id="kt-4">Ebből <em>építem</em></h2>
      <div class="kt-tx"><p>A csempék egy hatvani kályhából valók, amit magam bontottam szét. Kiraktam a darabokat a földre, megszámoltam és lemértem őket.</p>
        <p><a class="link" href="{{P}}tanoncnaplo/#hatvan">A bontás a naplóban {g['ARROW']}</a></p></div>
      <dl class="kt-num">{nums}</dl>
      <p class="kt-note">A számokból kijön az eredeti méret: négy csempe széles, két és fél csempe mély, hét sor magas. Két sarok hiányzik.</p>
    </div>
  </section>
  <div class="grid" style="margin-top:var(--g)">
    <div style="grid-column:1 / 7">{fig('sarok', 'Lekerekített sarokcsempe okkersárga, hajszálrepedezett mázzal', 'Sarokcsempe. Az egyik szára hosszú, a másik rövid, ettől lesz kötésben a fal.')}</div>
    <div style="grid-column:7 / 13">{fig('lista', 'Kézzel írt lista a kályha darabjairól és méreteiről', 'A kézzel írt lista a darabokról.')}</div>
  </div>

  <section class="kt-ch" aria-labelledby="kt-5" id="tervezo">
    <h2 class="h2" id="kt-5">Újra összerakom, <em>először képernyőn</em></h2>
    <div class="kt-tx"><p>Andornaktályán tervezem az újjáépítést, ugyanezekből a darabokból. Ehhez készült ez a cserépkályha-tervező. Darabonként mutatja, mi hova kerül, és merre megy majd a füst.</p>
    <p>Az én készletemmel indul. Írd át a számokat, és a te csempéidből is tervez.</p></div>
    <div class="kt-tool"><iframe src="tervezo/?v=2#osszerakas" title="Cserépkályha-tervező" loading="lazy" allow="clipboard-write"></iframe></div>
    <p style="margin-top:12px"><a class="link" href="tervezo/#osszerakas">Megnyitom teljes képernyőn {g['ARROW']}</a></p>
    <p class="kt-note">A tervező számításai közelítések, nem kiviteli terv. Tanonc vagyok: mielőtt egy ilyen kályhában tűz gyullad, szakképzett kályhásnak és kéményseprőnek is látnia kell.</p>
  </section>

  <section class="kt-ch" aria-labelledby="kt-6">
    <h2 class="h2" id="kt-6">Ami még <em>nyitott</em></h2>
    <ul class="kt-open">
      <li><b>A két hiányzó sarok.</b> Vagy találok még két ilyet, vagy téglából falazom a hátulját.</li>
      <li><b>A füst útja.</b> Az eredeti a számítás szerint nagyjából hét méter volt, kétszer annyi, mint amennyi ekkora kályhához kell. Lehet, hogy rövidebb lesz.</li>
      <li><b>A sarokcsempék mérete.</b> Ezen áll vagy bukik, hogy a sorok pontosan összeérnek‑e.</li>
    </ul>
  </section>
</div>
{g['issue_foot']('{P}', 'kalyha-tervezes/')}
<script src="tervezo/engine.js" defer></script><script src="tervezo/view3d.js" defer></script><script src="tervezo/guide.js" defer></script><script src="tervezo/defaults.js" defer></script><script src="{{P}}assets/js/tervezes.js" defer></script>
'''
    g['page']('kalyha-tervezes', 'Újrarakás: bontott cserépkályha 3D-ben, darabról darabra – Parázsló', 'Egy bontott cserépkályha újjáépítésének terve: görgetve összeálló 3D-s kályha, készlet és cserépkályha-tervező.',
              body, css=('tervezes.css',), current='kalyha-tervezes/')
    src = pathlib.Path(__file__).parent.parent / 'tervezo'
    out = g['BUILD'] / 'kalyha-tervezes' / 'tervezo'
    out.mkdir(parents=True, exist_ok=True)
    for f in src.iterdir():
        shutil.copy(f, out / ('index.html' if f.name == 'index.src.txt' else f.name))
