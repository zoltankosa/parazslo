# Főoldal: gyors áttekintés. 1. a kérdés és a válasz  2. egy este a kályhával  3. kályhasor  4. a kályha, amit újrarakok
NAP = [('Este hét', 'Begyújtok.', 'Egy-két óra nagy láng, aztán kialszik. Többet nem kell rátenni.'),
       ('Éjfél', 'Már nem ég.', 'A csempe mégis most a legmelegebb. A tűz melege a falakban van.'),
       ('Reggel hét', 'Még mindig fűt.', 'A kályha lassan adja vissza, amit este kapott. Ennyi az egész titka.')]
# Kályhasor: a Kályhaálmodó kész stílusai, valódi méretarányban. (fájl, név, egy mondat, falszín, a kályha linkje, képszélesség 1160 magasnál)
SOR = [
    ('szecesszios', 'Szecessziós', 'Alul pipacsok, fölül búzavirágok.', '#DDE8DC', '#k5=08681000o940726900000245', 634),
    ('barokk', 'Barokk', 'Kék oszlopok, a tetején kis vázák.', '#F3DFBE', '#k5=08681000834070832353g2b5', 639),
    ('falusi', 'Falusi', 'Meleg padka körben. Egy hely már foglalt.', '#CCDFDB', '#k5=08671220210572i100091135', 1229),
    ('gotikus', 'Gótikus', 'Csúcsívek és gyémántminta, mélyzöldben.', '#F3DCCD', '#k5=0a681000300022e001000235', 735),
    ('kerek', 'Kerek', 'Fehér, sima, és nincs egyetlen sarka sem.', '#C6D5C4', '#k5=086550000342700300069105', 561),
    ('kuckos', 'Kuckós', 'Piros-fehér kockák, mellette meleg ülőhely.', '#D3E1E8', '#k5=08672020i3330108000a8225', 854),
    ('bordas', 'Bordás', 'Zsályazöld, sűrű bordákkal. A legcsendesebb.', '#F2DDD3', '#k5=28520000gd4200gd0000d1a5', 623),
    ('art-deco', 'Art deco', 'Sötétkék és sárga, a tetején kupola.', '#E9E4D6', '#k5=186640000h42440n0000n3a5', 639),
]
ELSO = 1  # ez áll középen betöltéskor

def build(g):
    ARROW = g['ARROW']
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); _m = _iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
    tabs = ''.join(f'<button type="button" data-d="{i}" aria-pressed="{"true" if i == 0 else "false"}">{t}</button>' for i, (t, _, _) in enumerate(NAP))
    txts = ''.join(f'<div{" class=on" if i == 0 else ""}><h3>{h}</h3><p>{x}</p></div>' for i, (_, h, x) in enumerate(NAP))
    sor = ''.join(f'<li data-n="{n}" data-t="{t}" data-w="{w}"><a href="{{P}}kalyhaepito/{h}" aria-label="{n} kályha: {t} Megnyitás a Kályhaálmodóban"><img src="{{P}}assets/img/kalyhasor/{f}.webp" alt="" width="{b}" height="1160" decoding="async" draggable="false"></a></li>' for f, n, t, w, h, b in SOR)
    _f, kn, kt, kw, kh, _b = SOR[ELSO]
    body = f'''
<section class="hero on-dark" aria-labelledby="hero-title">
  <div class="hero-media" aria-hidden="true">
    <video src="{{P}}assets/video/tuz-hatter.mp4" poster="{{P}}assets/img/tuz-hatter-allokep.jpg" autoplay muted loop playsinline preload="auto"></video>
  </div>
  <div class="hero-screen wrap">
    {g['header']('{P}', True)}
    <div class="hero-body grid">
      <div class="hero-main">
        <h1 class="h1" id="hero-title">Miért fűt a cserépkályha <em>még másnap is?</em></h1>
        <p class="lead">Mert a tűz nem a szobát fűti, hanem a kályhát. A kályha pedig egész nap adja vissza a meleget.</p>
        <a class="hero-go" href="#egy-este">Nézd meg <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>
</section>

<section class="kl dy built loaded lit" id="egy-este" data-mood="este" aria-labelledby="dy-t" style="--fire:1;--core:.2;--heat:0;--tile:rgb(76,127,108);--dish:rgb(111,166,144);--brk:rgb(184,94,54);--back:rgb(60,35,20)">
  <div class="dy-in">
    <h2 class="h2" id="dy-t">Egy tűz, <em>egy egész nap</em></h2>
    <div class="dy-sc">{_m.svg()}</div>
    <div class="dy-side">
      <div class="dy-tabs" role="group" aria-label="Napszak">{tabs}</div>
      <div class="dy-tx" aria-live="polite">{txts}</div>
      <a class="link" href="{{P}}tudastar/epits-fel/">Építsd fel darabról darabra {ARROW}</a>
    </div>
  </div>
</section>

<section class="ks" aria-labelledby="ks-t" data-i="{ELSO}" style="--w:{kw}">
  <h2 class="h2 wrap" id="ks-t">Melyik mellé <em>ülnél le?</em></h2>
  <div class="ks-room"><ul class="ks-row" tabindex="0" aria-label="Nyolc kályha egymás mellett, oldalra lapozható">{sor}</ul></div>
  <div class="wrap ks-cap">
    <button type="button" class="ks-b" data-d="-1" aria-label="Előző kályha">←</button>
    <div aria-live="polite"><h3>{kn}</h3><p>{kt}</p></div>
    <button type="button" class="ks-b" data-d="1" aria-label="Következő kályha">→</button>
    <a class="ks-go" href="{{P}}kalyhaepito/{kh}">Ezt átalakítom magamnak</a>
  </div>
  <ul class="wrap ks-more">
    <li><a href="{{P}}tudastar/ot-szabaly/"><span>Már van kályhád?</span><b>Öt szabály, hogy jól fűts vele</b>{ARROW}</a></li>
    <li><a href="{{P}}csempetar/"><span>Régi csempék érdekelnek?</span><b>Hatszáz év, közelről</b>{ARROW}</a></li>
  </ul>
</section>

<section class="hs" aria-labelledby="hs-t">
  <img class="hs-i" src="{{P}}assets/img/naplo/hatvan-bontas.jpg" alt="Zoltán porvédő maszkban szétszedi az okkersárga cserépkályhát" loading="lazy" decoding="async">
  <div class="hs-b">
    <h2 class="h2" id="hs-t">Szétszedtem egy kályhát, <em>hogy újra összerakjam</em></h2>
    <p class="hs-p">Zoltán vagyok, huszonöt éve tervező. Hatvanban bontottam le életem első kályháját. 73 csempe megmaradt belőle. Ezekből építek újat, és itt végignézheted.</p>
    <ol class="hs-s">
      <li class="ok"><a href="{{P}}muhely/#hatvan"><b>Szétszedtem</b><span>Hatvan. Mi volt a csempék mögött?</span>{ARROW}</a></li>
      <li class="now"><a href="{{P}}kalyha-tervezes/"><b>Most tervezem</b><span>Darabról darabra, 3D-ben.</span>{ARROW}</a></li>
      <li><div><b>Megépítem</b><span>Andornaktályán. Két sarokcsempe még hiányzik. <a href="{{P}}kapcsolat/">Van ilyened?</a></span></div></li>
    </ol>
    <p><a class="link" href="{{P}}rolam/">Ki vagyok? {ARROW}</a></p>
  </div>
</section>
'''
    g['page']('', 'Parázsló: a cserépkályháról, egyszerűen',
              'Miért fűt a cserépkályha még másnap is? Hogyan működik, milyen szép lehet, és hogyan készül: rajzok, képek, kályhatervező és műhelynapló.',
              body, css=('home.css', 'kalyha.css'), js=('egy-este.js', 'kalyhasor.js'), header_inside=True)
