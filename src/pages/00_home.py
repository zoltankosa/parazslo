# Főoldal: gyors áttekintés. 1. a kérdés és a válasz  2. egy este a kályhával  3. négy ajtó  4. ki vagyok
NAP = [('Este hét', 'Begyújtok.', 'Egy-két óra nagy láng, aztán kialszik. Többet nem kell rátenni.'),
       ('Éjfél', 'Már nem ég.', 'A csempe mégis most a legmelegebb. A tűz melege a falakban van.'),
       ('Reggel hét', 'Még mindig fűt.', 'A kályha lassan adja vissza, amit este kapott. Ennyi az egész titka.')]
AJTOK = [('Tudástár', 'Hogyan működik, hogyan kell befűteni, honnan jön.', 'tudastar/', 'kalyha-belul.jpg', 'Félbevágott kályha rajza, belül kanyarog a füst', '50% 60%'),
         ('Csempék és kályhák', 'Hatszáz év mintái és mai kályhák, közelről.', 'csempek-es-kalyhak/', 'galeria/zold-nappali.jpg', 'Zöld csempés kályha egy nappaliban', '40% 50%'),
         ('Kályhaálmodó', 'Rakd össze a sajátod: forma, csempe, szín.', 'kalyhaepito/', 'almodo.jpg', 'Rajzolt zöld cserépkályha, mellette alvó macska', '50% 40%'),
         ('Műhely', 'Szétszedtem egy kályhát. A csempéiből újat tervezek.', 'muhely/', 'naplo/hatvan-bontas.jpg', 'Okkersárga cserépkályha bontás közben', '50% 60%')]


def build(g):
    ARROW = g['ARROW']
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); _m = _iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
    tabs = ''.join(f'<button type="button" data-d="{i}" aria-pressed="{"true" if i == 0 else "false"}">{t}</button>' for i, (t, _, _) in enumerate(NAP))
    txts = ''.join(f'<div{" class=on" if i == 0 else ""}><h3>{h}</h3><p>{x}</p></div>' for i, (_, h, x) in enumerate(NAP))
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

<section class="hm-d" aria-labelledby="hm-d-t">
  <div class="wrap">
    <h2 class="h2" id="hm-d-t">Merre <em>indulsz?</em></h2>
    {g['doors'](AJTOK, 'h3')}
  </div>
</section>

<section class="hm-me" aria-labelledby="hm-me-t">
  <div class="wrap hm-me-in">
    <img src="{{P}}assets/img/zoltan.jpg" alt="Zoltán" width="480" height="600" loading="lazy" decoding="async">
    <div>
      <h2 class="h2" id="hm-me-t">Zoltán <em>vagyok</em></h2>
      <p>Huszonöt éve tervezek márkákat és digitális felületeket. Most a cserépkályha érdekel: régit bontok, újat tervezek, és leírom, amit közben megértek.</p>
      <p class="hm-l"><a class="link" href="{{P}}rolam/">Rólam {ARROW}</a><a class="link" href="{{P}}kapcsolat/">Írj nekem {ARROW}</a></p>
    </div>
  </div>
</section>
'''
    g['page']('', 'Parázsló: a cserépkályháról, egyszerűen',
              'Miért fűt a cserépkályha még másnap is? Hogyan működik, milyen szép lehet, és hogyan készül: rajzok, képek, kályhatervező és műhelynapló.',
              body, css=('home.css', 'kalyha.css'), js=('egy-este.js',), header_inside=True)
