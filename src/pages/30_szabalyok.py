import json, html
CARDS = [('Csak száraz, kezeletlen fát', 'Légszáraz a fa, ha 20% alatti a nedvességtartalma; ehhez legalább 1–2 évig száradjon. Festett, lakkozott fa, raklap, bútorlap és építési hulladék soha.'),
 ('Felülről gyújts', 'Alulra a vastag hasábok, fölé a gyújtós, és felülről gyújtsd meg, nyitott légbeömlőkkel.'),
 ('Egyszerre, nagy lánggal', 'Egy adag fát égess el forrón, ne pislákoló parazsat tarts egész nap. A kályha a tömegében tárolja a hőt.'),
 ('Ne fojtsd el a tüzet', 'Oxigénhiányos égésnél szén-monoxid keletkezik, és ez a kályharobbanások egyik oka is. Amíg láng van, ne zárd el a levegőt.'),
 ('Évente ellenőrizd', 'Nézesd át a kályhát és a kéményt szakemberrel, és legyen szén-monoxid-érzékelő a lakásban. Ha az ajtón visszafüstöl, tisztítás kell.')]
QUIZ = [['A frissen vágott fa is jó, csak lassabban ég.', False, 'A nedves fa hőjét a víz elpárologtatása viszi el, és kátrány rakódik le a kéményben.'],
 ['A régi ablakkeret jó gyújtós.', False, 'A festett, lakkozott fa füstje mérgező.'],
 ['A cserépkályhát akkor fűtöd jól, ha egész nap kicsit rakod.', False, 'Egyszer, forrón kell égetni.'],
 ['Ha az ajtón füst jön ki, a kályha tisztításra szorulhat.', True, 'A visszafüstölés gyakran az első figyelmeztető jel.'],
 ['A szén-monoxid színtelen és szagtalan, ezért kell érzékelő.', True, 'Nem látod és nem érzed, csak az érzékelő jelez.']]
SRC = [('Katasztrófavédelem: Szén-monoxid-mérgezés megelőzése megfelelő fűtéssel, tüzeléssel', 'https://otb.katasztrofavedelem.hu/application/uploads/documents/2024-12/84974.pdf'),
 ('WWF Biobalance: fatüzelési kiadvány', 'https://biobalance.wwf.hu/sitemedia/letolthetoanyagok/1715161234.pdf'),
 ('Pénzcentrum, 2026: cserépkályha-robbanások', 'https://www.penzcentrum.hu/hellovidek/20260114/mikor-kell-aggodnod-a-kalyhad-miatt-ime-3-hiba-ami-eletveszelyes-robbanast-okozhat-1191848')]

STACK = [('Vastag hasábok', 'alulra, a rács fölé'), ('Vékonyabb hasábok', 'keresztben a vastagokra'), ('Gyújtós', 'vékony, száraz fa'), ('Gyújtókocka', 'a gyújtós tetejére'), ('Gyufa', 'gyújtsd meg felülről')]
WRONG = [('Festett léc', 'Festett, lakkozott fát soha: a füstje mérgező, és a kéményt is tönkreteszi.'), ('Frissen vágott fa', 'A nyers fa füstöl és kormol. Csak 20% alatti nedvességű, 1–2 évig szárított fát rakj be.')]

def build(g):
    import importlib.util as _iu, pathlib as _pl, random as _r
    _sp = _iu.spec_from_file_location('stack_svg', _pl.Path(__file__).parent.parent / 'stack_svg.py'); _st = _iu.module_from_spec(_sp); _sp.loader.exec_module(_st)
    items = [('ok', i, n, d) for i, (n, d) in enumerate(STACK)] + [('no', i, n, d) for i, (n, d) in enumerate(WRONG)]
    _r.Random(7).shuffle(items)
    tray = ''.join(f'<button type="button" class="tray-b" data-kind="{k}" data-i="{i}" data-why="{html.escape(d) if k == "no" else ""}"><b>{n}</b></button>' for k, i, n, d in items)
    stack = f'''<section class="stack" aria-labelledby="stack-title">
    <div class="stack-grid">
      <div class="stack-stage">{_st.svg()}</div>
      <div class="stack-panel">
        <p class="label">Játék</p>
        <h2 class="h2" id="stack-title">Rakd meg<br><em>a tüzet.</em></h2>
        <p class="stack-sub">Koppints a darabokra jó sorrendben, alulról felfelé. Kettő nem való a kályhába.</p>
        <p class="stack-msg" data-smsg aria-live="polite">Mi kerül legalulra?</p>
        <div class="tray">{tray}</div>
        <button class="btn ghost" type="button" data-sreset hidden>Újra</button>
      </div>
    </div>
  </section>'''
    cards = ''.join(f'''<button class="card reveal" type="button" aria-pressed="false" aria-label="{i+1}. szabály: {r}. Fordítsd meg a magyarázatért.">
  <span class="card-in"><span class="face front"><span class="num">{i+1}</span><span class="rule">{r}</span><span class="hint">Fordítsd meg</span></span>
  <span class="face back"><span class="why">{w}</span><span class="hint">Vissza</span></span></span></button>''' for i, (r, w) in enumerate(CARDS))
    src = ''.join(f'<li><a href="{u}" rel="noopener">{html.escape(n)}</a></li>' for n, u in SRC)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Tudás</p>
    <h1 class="h1">Öt szabály,<br><em>amit meghálál</em></h1>
    <p class="lead">A cserépkályha nem kandalló. Lassan melegszik fel, és lassan adja vissza, amit kapott.</p>
  </header>
  <section class="cards" aria-label="Öt szabály">{cards}</section>
  {stack}
  <p class="safety"><b>Biztonság.</b> Szén-monoxid-mérgezés gyanúja esetén azonnal szellőztess, hagyd el a lakást, és hívd a 112-t.</p>
  <section class="quiz" aria-labelledby="quiz-title">
    <p class="label ink">Kvíz</p>
    <h2 class="h2" id="quiz-title" style="margin-top:24px">Mi maradt <em>meg?</em></h2>
    <p class="q-count"></p>
    <p class="q" aria-live="polite"></p>
    <div class="ans"></div>
    <p class="fb" aria-live="polite"></p>
    <script type="application/json" id="quiz-data">{json.dumps(QUIZ, ensure_ascii=False)}</script>
  </section>
  <div class="sources"><h2>Források</h2><ul>{src}</ul></div>
</div>
{g['issue_foot']('{P}', 'tudastar/ot-szabaly/')}
'''
    g['page']('tudastar/ot-szabaly', 'Öt szabály a helyes fűtéshez – Parázsló',
              'Öt szabály a cserépkályha biztonságos és jó fűtéséhez, és egy rövid kvíz.', body, css=('pages.css',), js=('pages.js',), current='tudastar/')
