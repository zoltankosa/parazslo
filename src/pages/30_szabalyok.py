import html, importlib.util as _iu, pathlib as _pl

NOTE = 'https://mkik.hu/download/125/kalyhas-jegyzet'
RULES = [
    ('Száraz, kezeletlen fát égess', 'Legalább egy-két évig száradjon, és húsz százalék alatt legyen a nedvessége. Festett, lakkozott fa, raklap és bútorlap soha.'),
    ('Egy adagot, nagy lánggal', 'A kályha a tömegében tárolja a hőt. Egy rendes tűz többet ér, mint egész esti pislákolás.'),
    ('Felülről gyújts', 'Alulra a vastag hasábok, föléjük a gyújtós. Kisebb tűztérnél elölről hátrafelé is jó.'),
    ('Hagyd levegőhöz jutni', 'Amíg láng vagy parázs van, ne zárd el a levegőt. Levegő nélkül szén-monoxid keletkezik, és a felgyűlt gáz be is robbanhat.'),
    ('Évente nézesd át', 'Szakember ellenőrizze a kályhát és a kéményt. Legyen szén-monoxid-érzékelő a lakásban.'),
]
SRC = [('Kályhás jegyzet, Magyar Kereskedelmi és Iparkamara: nedvesség, égés, veszteség', NOTE),
       ('Katasztrófavédelem: szén-monoxid-mérgezés megelőzése', 'https://otb.katasztrofavedelem.hu/application/uploads/documents/2024-12/84974.pdf'),
       ('Baranya Megyei Tűzmegelőzési Bizottság: kéménytűz megelőzése', 'https://baranya.katasztrofavedelem.hu/application/uploads/documents/2016-02/42839.pdf'),
       ('WWF Biobalance: fatüzelési kiadvány', 'https://biobalance.wwf.hu/sitemedia/letolthetoanyagok/1715161234.pdf'),
       ('Pénzcentrum, 2026: cserépkályha-robbanások', 'https://www.penzcentrum.hu/hellovidek/20260114/mikor-kell-aggodnod-a-kalyhad-miatt-ime-3-hiba-ami-eletveszelyes-robbanast-okozhat-1191848')]


def pile(lost):
    """Húsz hasáb vége; az utolsó `lost` darab megy el a kéményen."""
    o = ''
    for i in range(20):
        r, c = divmod(i, 5); x, y = 22 + c * 40, 24 + (3 - r) * 40; gone = i >= 20 - lost; w = ((i * 7) % 5 - 2) * .8
        o += f'<g{" class=gone" if gone else ""}><circle cx="{x + 3}" cy="{y + 3}" r="15"/><path d="M{x - 15} {y + w:.1f}C{x - 16} {y - 20} {x + 16} {y - 20} {x + 15} {y + w:.1f}C{x + 15} {y + 20} {x - 15} {y + 20} {x - 15} {y + w:.1f}C{x - 9} {y - 9} {x + 9} {y - 9} {x + 7} {y + 1}C{x + 6} {y + 8} {x - 5} {y + 7} {x - 4} {y}"/></g>'
    return f'<svg viewBox="0 0 206 172" aria-hidden="true">{o}</svg>'


def build(g):
    sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); K = _iu.module_from_spec(sp); sp.loader.exec_module(K)
    spikes = ''.join(f'<path d="M347 40L{347 + dx} {40 + dy}"/>' for dx, dy in ((-17, -7), (-18, 3), (-14, 12), (17, -7), (18, 3), (14, 12), (-7, 16), (7, 16), (0, 18), (-10, -14), (10, -14)))
    extra = f'<g class="brush"><path d="M347 -340V40"/>{spikes}</g>'
    ol = ''.join(f'<li><b>{t}</b><p>{x}</p></li>' for t, x in RULES)
    src = ''.join(f'<li><a href="{u}" rel="noopener">{html.escape(n)}</a></li>' for n, u in SRC)
    body = f'''
<div class="wrap">
  <header class="page-head">
    {g['sub_label']('{P}', 'tudastar/ot-szabaly/')}
    <h1 class="h1">Öt szabály,<br><em>amit a kályha meghálál</em></h1>
    <p class="lead">Rosszul fűteni nagyjából kétszer annyi pazarlás. Húsz hasábból ennyinek a melege megy ki a kéményen:</p>
  </header>
  <div class="loss" role="group" aria-label="Hőveszteség a kéményen át">
    <figure>{pile(3)}<figcaption><b>15–18%</b><span>ha jól fűtesz</span></figcaption></figure>
    <figure>{pile(7)}<figcaption><b>35–40%</b><span>ha rosszul</span></figcaption></figure>
  </div>
  <p class="loss-n">A különbség öt szabályon múlik. Görgess végig velünk egy estét.</p>
</div>
<section class="kl fu ev" id="este" data-mood="este" aria-labelledby="ev-t">
  <div class="kl-in">
    <p class="fu-temp"><span data-en></span><b class="ev-d" aria-hidden="true">{'<i></i>' * 5}</b></p>
    <div class="kl-scene">{K.svg(play=False, extra=extra)}</div>
    <div class="kl-tx" aria-live="polite"><h2 id="ev-t"></h2><p></p></div>
    <div class="kl-ct"><p class="sc-hint" data-hint></p></div>
  </div>
</section>
<div class="wrap">
  <p class="ev-safe"><b>Szén-monoxid gyanúja esetén</b> azonnal szellőztess, menj ki a friss levegőre, és hívd a <span style="white-space:nowrap">112-t.</span> Nem látod és nem érzed a szagát.</p>
  <section class="ev-list" aria-labelledby="ev-lt"><h2 class="h2" id="ev-lt">Az öt szabály <em>röviden</em></h2><ol>{ol}</ol></section>
  <div class="sources"><h2>Források</h2><ul>{src}</ul></div>
</div>
{g['next_step']('{P}', 'tudastar/ot-szabaly/')}
'''
    g['page']('tudastar/ot-szabaly', 'Öt szabály a helyes fűtéshez – Parázsló',
              'Egy este a cserépkályha mellett, öt szabállyal: melyik fát, mennyit, hogyan.', body, css=('pages.css', 'kalyha.css'), js=('scrolly.js', 'este.js'), current='tudastar/')
