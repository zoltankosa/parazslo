# Főoldal: gyors áttekintés. 1. a kérdés és a válasz  2. egy este a kályhával  3. a látogató helyzete  4. a kályha, amit újrarakok
NAP = [('Este hét', 'Begyújtok.', 'Egy-két óra nagy láng, aztán kialszik. Többet nem kell rátenni.'),
       ('Éjfél', 'Már nem ég.', 'A csempe mégis most a legmelegebb. A tűz melege a falakban van.'),
       ('Reggel hét', 'Még mindig fűt.', 'A kályha lassan adja vissza, amit este kapott. Ennyi az egész titka.')]
# A látogató helyzetéből indul, nem az oldal menüjéből: (amit magáról mond, mit kap, a gomb, link, kép, leírás, képhelyzet)
HELYZET = [
    ('Van, és jól akarok fűteni vele', 'Öt szabály, hogy a meleg ne a kéményen menjen el.', 'Mutasd', 'tudastar/ot-szabaly/', 'naplo/barna-kalyha-nappaliban.jpg', 'Barna cserépkályha egy nappaliban', '50% 38%'),
    ('Nincs, de szeretnék egyet', 'Válassz formát és csempét. Azt is látod, nagyjából mennyi az anyaga.', 'Összerakom', 'kalyhaepito/', 'almodo.jpg', 'Rajzolt zöld cserépkályha', '50% 45%'),
    ('Nincs, csak szeretem nézni', 'Régi csempék és mai kályhák, közelről.', 'Nézelődöm', 'csempek-es-kalyhak/', 'galeria/zold-mazas.jpg', 'Zöld mázas, régi formájú kályha egy világos szobában', '50% 50%'),
]

def build(g):
    ARROW = g['ARROW']
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); _m = _iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
    tabs = ''.join(f'<button type="button" data-d="{i}" aria-pressed="{"true" if i == 0 else "false"}">{t}</button>' for i, (t, _, _) in enumerate(NAP))
    txts = ''.join(f'<div{" class=on" if i == 0 else ""}><h3>{h}</h3><p>{x}</p></div>' for i, (_, h, x) in enumerate(NAP))
    helyzet = ''.join(f'<li><a href="{{P}}{u}"><img src="{{P}}assets/img/{im}" alt="{alt}" loading="lazy" decoding="async" style="object-position:{pos}"><span class="hq-x"><b>{t}</b><span>{x}</span><i>{go} {ARROW}</i></span></a></li>' for t, x, go, u, im, alt, pos in HELYZET)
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

<section class="hq" aria-labelledby="hq-t">
  <div class="wrap">
    <h2 class="h2" id="hq-t">Van otthon <em>kályhád?</em></h2>
    <ul class="hq-l">{helyzet}</ul>
  </div>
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
              body, css=('home.css', 'kalyha.css'), js=('egy-este.js',), header_inside=True)
