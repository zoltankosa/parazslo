import importlib.util as _iu, pathlib as _pl

NOTE = 'https://mkik.hu/download/125/kalyhas-jegyzet'
PENZ = 'https://www.penzcentrum.hu/hellovidek/20220113/a-videki-elittol-a-legszegenyebbekig-orult-sokan-futenek-vele-nem-mindegy-mire-adsz-ki-milliokat-1163857'

# (a füst hőfoka vagy None, cím, szöveg, gomb)
ALLOMAS = [
    ('700 °C', 'A tűztérben.', 'Nagy lánggal ég a fa a samott falak között. Friss levegő kell hozzá, különben mérgező szén-monoxid keletkezik.', 'Indulj a füsttel'),
    ('550 °C', 'Az első fordulónál.', 'A samott terelőlap útját állja. A füst visszafordul, a lap pedig átveszi a hője egy részét.', 'Tovább'),
    ('', 'A kályha közepén.', 'Lapról lapra hűl a füst, és lapról lapra melegszik a samott. Ez a tömeg tárolja el a tüzet.', 'Tovább'),
    ('', 'A csempék mögött.', 'A hő lassan átvándorol a falon. A csempe adja tovább a szobának, órákkal később is.', 'Ki a kéménybe'),
    ('200 °C', 'Kint, a kémény tetején.', 'Ha jól fűtesz, a hőnek csak 15–18 százaléka megy el a füsttel. A többi veled marad.', 'Még egyszer'),
]


def ink(d, w=2.6): return f'<path class="k" d="{d}" stroke-width="{w}"/>'


def build(g):
    sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); K = _iu.module_from_spec(sp); sp.loader.exec_module(K)
    data = ''.join(f'<li data-t="{t}" data-b="{b}"><b>{h}</b> {x}</li>' for t, h, x, b in ALLOMAS)
    R = K.rect
    kandallo = f'''<svg viewBox="10 0 200 206" aria-hidden="true"><ellipse class="w-g" cx="110" cy="150" rx="108" ry="84"/>
<path class="w-b" d="{R(40, 66, 146, 138)}"/><path d="{R(66, 108, 92, 96)}" fill="#1B1410"/>{ink(R(34, 60, 146, 140))}{ink(R(22, 46, 170, 15))}{ink('M64 200C63 170 65 130 64 104C92 100 124 100 152 104C153 134 151 170 152 200', 2.2)}{ink('M62 46C64 30 66 16 66 0M150 46C148 30 146 16 146 0', 2.2)}
<g class="w-f"><path d="M92 190C80 160 104 152 100 122C122 138 126 154 122 168C132 160 134 152 132 144C146 162 144 180 132 190Z" fill="#E8602C"/><path d="M104 190C100 174 112 168 110 154C122 166 124 180 118 190Z" fill="#FFD58A"/></g>{ink('M80 194L138 188M82 187L136 195', 3)}{ink('M10 201C70 199 150 202 210 201')}</svg>'''
    tiles = ''.join(f'<path class="w-t" d="{R(56 + c * 38, 50 + r * 34, 35, 31)}"/>{ink(R(52 + c * 38, 46 + r * 34, 35, 31), 1.9)}' for r in range(4) for c in range(3) if not (r == 3 and c == 1))
    kalyha = f'''<svg viewBox="10 0 200 206" aria-hidden="true"><ellipse class="w-g" cx="108" cy="120" rx="108" ry="108"/>{tiles}
<path d="{R(93, 150, 29, 28)}" fill="#1B1410"/>{ink(R(90, 148, 35, 31), 2)}<path class="w-s" d="{R(46, 184, 134, 18)}"/>{ink(R(42, 180, 134, 20))}<path class="w-s" d="{R(46, 34, 134, 12)}"/>{ink(R(42, 30, 134, 13))}{ink('M140 30C141 18 140 8 141 0M156 30C155 18 156 8 156 0', 2.2)}
<g class="w-f"><path d="M100 176C94 164 106 160 104 150C116 158 118 168 112 176Z" fill="#E8602C"/></g>{ink('M10 201C70 199 150 202 210 201')}</svg>'''
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Működés</p>
    <h1 class="h1">Hogyan működik<br><em>a cserépkályha?</em></h1>
    <p class="lead">A titok nem a tűzben van, hanem abban, amerre a füst jár. Menj végig vele.</p>
  </header>
</div>
<section class="kl fu loaded lit" id="fust" data-mood="este" aria-labelledby="fust-t">
  <div class="kl-in">
    <p class="fu-temp"><span>A füst</span><b data-temp></b></p>
    <div class="kl-scene">{K.svg(play=False)}</div>
    <div class="kl-tx" aria-live="polite"><h2 id="fust-t"></h2><p></p></div>
    <div class="kl-ct"><div>
      <div class="fu-track"><i data-fill></i>{''.join(f'<s style="left:{k * 25}%"></s>' for k in range(5))}<span class="c-dot" aria-hidden="true"></span><input type="range" min="0" max="400" step="1" value="0" aria-label="Hol jár a füst"></div>
      <button class="kl-btn" type="button" data-fgo></button>
    </div></div>
  </div>
  <ol class="fu-data">{data}</ol>
</section>
<div class="wrap">
  <p class="kl-note">Tervezési átlagértékek, nem egy adott kályha mérése. Forrás: <a href="{NOTE}" rel="noopener">Kályhás jegyzet, Magyar Kereskedelmi és Iparkamara</a></p>
  <section class="vs" aria-labelledby="cmp-title">
    <h2 class="h2" id="cmp-title">Kandalló <em>vagy cserépkályha?</em></h2>
    <p class="vs-sub">Mindkettőben egyszerre gyújtottál be. Húzd el az időt.</p>
    <div class="vs-pair">
      <figure data-v="k">{kandallo}<figcaption><b>Kandalló</b><span data-vk></span></figcaption></figure>
      <figure data-v="c">{kalyha}<figcaption><b>Cserépkályha</b><span data-vc></span></figcaption></figure>
    </div>
    <p class="vs-h" aria-hidden="true" data-vh></p>
    <input class="vs-r" type="range" min="0" max="24" step="1" value="0" aria-label="Hány órája gyújtottál be">
    <p class="kl-note">Szemléltető ábra. A kandalló kb. 5 perc, a cserépkályha kb. egy óra után kezd melegíteni, és 12–24 órán át tartja a meleget. Forrás: <a href="{PENZ}" rel="noopener">Pénzcentrum, 2022</a></p>
  </section>
</div>
{g['issue_foot']('{P}', 'tudastar/hogyan-mukodik/')}
'''
    g['page']('tudastar/hogyan-mukodik', 'Hogyan működik a cserépkályha? – Parázsló',
              'Menj végig a füsttel a tűztértől a kéményig, és nézd meg, hogyan marad bent a hő. Kandalló vagy cserépkályha?',
              body, css=('pages.css', 'kalyha.css'), js=('fust.js',), current='tudastar/')
