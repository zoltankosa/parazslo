# Kályhatervezés: a hatvani bontás története és a tervező.
# A tervező fájljai: src/tervezo (az index.src.txt-ből lesz index.html)
import pathlib, shutil
I = '{P}assets/img/tervezes/'


def arrow(d, dash=False):
    return f'<path d="{d}" fill="none" stroke="#161412" stroke-width="15" stroke-linecap="round" opacity=".55"/><path d="{d}" fill="none" stroke="#F2A65A" stroke-width="8"{" stroke-dasharray=" + chr(34) + "4 17" + chr(34) if dash else ""} stroke-linecap="round" marker-end="url(#kt-a)"/>'


def dot(x, y, n):
    return f'<circle cx="{x}" cy="{y}" r="33" fill="#FAF8F5" stroke="#161412" stroke-width="4"/><text x="{x}" y="{y + 14}" font-size="40" font-weight="500" text-anchor="middle" fill="#161412">{n}</text>'


def fig(f, alt, cap, pos='50% 50%'):
    return f'<figure><img src="{I}{f}.jpg" alt="{alt}" loading="lazy" decoding="async" style="object-position:{pos}"><figcaption>{cap}</figcaption></figure>'


def build(g):
    ways = ''.join(f'<li><b>{i + 1}</b><span>{t}</span></li>' for i, t in enumerate((
        'Középen hátul fel, közvetlenül a tűztér fölött.', 'Jobb hátul le. A tető alatt fordul át.', 'Jobb elöl fel. Alul jön előre.',
        'Bal elöl le, miután átment a tűztér fölötti polcon.', 'Bal hátul fel, aztán ki a füstcsövön.')))
    nums = ''.join(f'<div><dt>{n}</dt><dd>{t}</dd></div>' for n, t in (
        (26, 'sarokcsempe'), (43, 'egész csempe'), (2, 'L alakú csempe a hamuajtó mellől'), (2, 'csempe tisztítónyílással'), (2, 'öntöttvas ajtó'), (5, 'talapzatelem')))
    svg = '<svg viewBox="0 0 1500 763" aria-hidden="true"><defs><marker id="kt-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F2A65A" stroke="#161412" stroke-width=".8"/></marker></defs>' + arrow('M700 560L722 420', True) + arrow('M765 325Q860 235 925 315') + arrow('M962 395L985 500', True) + arrow('M935 585L470 585') + arrow('M388 520L395 415', True) + arrow('M425 335L462 292') + dot(738, 360, 1) + dot(958, 350, 2) + dot(1000, 555, 3) + dot(395, 575, 4) + dot(392, 365, 5) + '</svg>'
    body = f'''
<div class="wrap kt">
  <header class="page-head">
    <p class="label">Műhely</p>
    <h1 class="h1">Kályha<em>tervezés</em></h1>
    <p class="lead">Hatvanban szétszedtem egy kályhát. Andornaktályán tervezem az újjáépítését. Itt végignézheted, mi volt benne, és hogyan áll majd össze újra.</p>
  </header>

  <section class="grid" aria-labelledby="kt-1">
    <figure class="kt-hero"><img src="{I}bontas.jpg" alt="Okkersárga mázas cserépkályha bontás közben, mellette kék pulóveres férfi porvédő maszkban" width="1400" height="1867" fetchpriority="high"></figure>
    <div class="kt-side">
      <h2 class="h2" id="kt-1">Elmentem <em>Hatvanba</em></h2>
      <div class="kt-tx">
        <p>Ez volt az első kályhabontásom. Egy okkersárga, mázas kályha várt rám a nyolcvanas évek elejéről, kalapált mintájú csempékkel.</p>
        <p>Már árammal fűtötték. De amint belenéztem, látszott, hogy valamikor fával is tüzeltek benne.</p>
      </div>
    </div>
  </section>

  <section class="kt-ch grid" aria-labelledby="kt-v">
    <div style="grid-column:1 / 7">
      <h2 class="h2" id="kt-v">Negyven másodperc, <em>mielőtt szétszedem</em></h2>
      <div class="kt-tx"><p>A teteje már hiányzik, de a köpeny még áll. Körbejárom, hogy lásd a csempéket, az ajtókat és a kormos belsejét.</p></div>
    </div>
    <figure class="kt-v" style="grid-column:8 / 12"><video controls playsinline preload="none" poster="{{P}}assets/video/hatvani-kalyha.jpg" aria-label="Körbejárom a hatvani kályhát"><source src="{{P}}assets/video/hatvani-kalyha.mp4" type="video/mp4"></video></figure>
  </section>

  <section class="kt-ch" aria-labelledby="kt-2">
    <h2 class="h2" id="kt-2">Felülről <em>lefelé</em></h2>
    <div class="kt-tx"><p>Egy kályhát fordítva ismersz meg, ha bontod. Először a tetejét látod, legvégül azt a helyet, ahol a tűz égett.</p></div>
    <div class="kt-down">
      {fig('teto', 'A kályha teteje felbontva, agyag és törmelék a mázas perem között, rajta kalapács', '<b>A tető alatt</b> agyag és törmelék.')}
      {fig('polc', 'A kályha belseje felülről: kormos aknák, köztük falak, rajtuk kalapács és csavarhúzó', '<b>Lejjebb</b> aknák sora, köztük vastag falak. A korom a kályha túlsó végén a legfeketébb.')}
      {fig('tuzter', 'A tűztér felülről: világos samottfalak között öntöttvas rostély', '<b>Legalul</b> a tűztér, hátul az öntöttvas rostéllyal.')}
    </div>
  </section>

  <section class="kt-ch" aria-labelledby="kt-3">
    <h2 class="h2" id="kt-3">Merre ment <em>a füst?</em></h2>
    <div class="kt-tx"><p>A fényképekből raktam össze az útját. Öt járaton ment végig, mielőtt kilépett a kéménybe. Ezalatt adta át a melegét a falaknak.</p></div>
    <figure class="kt-map"><div><img src="{I}jaratok.jpg" alt="A kályha belseje felülről, az öt járat számozva, nyilakkal" loading="lazy" width="1400" height="712">{svg}</div>
    <figcaption>Alul a kályha eleje. Folytonos nyíl: a képen látszik az átvezetés. Pontozott nyíl: takarásban volt, a falakból következtettem rá.</figcaption></figure>
    <ol class="kt-way">{ways}</ol>
  </section>

  <section class="kt-ch grid" aria-labelledby="kt-4">
    <figure style="grid-column:1 / 7"><img src="{I}elemek.jpg" alt="Okkersárga kályhacsempék, sarokelemek és talapzatdarabok sorba rakva a földön" loading="lazy" style="width:100%"><figcaption>Majdnem minden darab, sorba rakva.</figcaption></figure>
    <div style="grid-column:8 / 13">
      <h2 class="h2" id="kt-4">Ami <em>megmaradt</em></h2>
      <div class="kt-tx"><p>Kiraktam a darabokat a földre, megszámoltam és lemértem őket.</p></div>
      <dl class="kt-num">{nums}</dl>
      <p class="kt-note">A számokból kijön az eredeti méret: négy csempe széles, két és fél csempe mély, hét sor magas. Két sarok hiányzik.</p>
    </div>
  </section>
  <div class="grid" style="margin-top:var(--g)">
    <div style="grid-column:1 / 7">{fig('sarok', 'Lekerekített sarokcsempe okkersárga, hajszálrepedezett mázzal', 'Sarokcsempe. Az egyik szára hosszú, a másik rövid, ettől lesz kötésben a fal.')}</div>
    <div style="grid-column:7 / 13">{fig('lista', 'Kézzel írt lista a kályha darabjairól és méreteiről', 'A kézzel írt lista a darabokról.')}</div>
  </div>

  <section class="kt-ch" aria-labelledby="kt-5">
    <h2 class="h2" id="kt-5">Újra összerakom, <em>először képernyőn</em></h2>
    <div class="kt-tx"><p>Andornaktályán tervezem az újjáépítést, ugyanezekből a darabokból. Ehhez készült ez a cserépkályha-tervező. Darabonként mutatja, mi hova kerül, és merre megy majd a füst.</p>
    <p>Az én készletemmel indul. Írd át a számokat, és a te csempéidből is tervez.</p></div>
    <div class="kt-tool"><iframe src="tervezo/#osszerakas" title="Cserépkályha-tervező" loading="lazy" allow="clipboard-write"></iframe></div>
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
'''
    g['page']('kalyha-tervezes', 'Kályhatervezés: egy hatvani kályha új élete – Parázsló', 'Hatvanban szétszedtem egy cserépkályhát, Andornaktályán tervezem az újjáépítését. Fotók a belsejéről és egy 3D-s cserépkályha-tervező.',
              body, css=('tervezes.css',), current='kalyha-tervezes/')
    src = pathlib.Path(__file__).parent.parent / 'tervezo'
    out = g['BUILD'] / 'kalyha-tervezes' / 'tervezo'
    out.mkdir(parents=True, exist_ok=True)
    for f in src.iterdir():
        shutil.copy(f, out / ('index.html' if f.name == 'index.src.txt' else f.name))
