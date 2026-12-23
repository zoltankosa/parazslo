# Új bejegyzés: másold le a minta szótárt, töltsd ki, és tedd a lista ELEJÉRE (legújabb elöl).
ENTRIES = [
    {'datum': '2026. szeptember', 'cim': 'Első nap a kályhás képzésen', 'cimkek': ['Történet'],
     'mit_csinaltam': '[ide jön a saját szöveged]', 'mit_tanultam': '[ide jön a saját szöveged]',
     'ami_nem_sikerult': '[ide jön a saját szöveged]', 'foto': '', 'minta': True},
]
TAGS = ['Agyag', 'Csempe', 'Tűztér', 'Szerszám', 'Hiba', 'Történet']

def build(g):
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('tools_svg', _pl.Path(__file__).parent.parent / 'tools_svg.py'); _t = _iu.module_from_spec(_sp); _sp.loader.exec_module(_t)
    tools = _t.html()
    tags = '<button type="button" data-tag="*" aria-pressed="true">Összes</button>' + ''.join(f'<button type="button" data-tag="{t}" aria-pressed="false">{t}</button>' for t in TAGS)
    rows = ''
    for i, e in enumerate(ENTRIES):
        badge = '<span class="badge">Minta, cseréld le</span>' if e.get('minta') else ''
        foto = f'<img src="{{P}}assets/img/naplo/{e["foto"]}" alt="{e["cim"]}" style="margin-top:24px">' if e['foto'] else ''
        rows += f'''<div class="entry" data-tags="{','.join(e['cimkek'])}">
  <button type="button" aria-expanded="false" aria-controls="e{i}"><span class="d">{e['datum']}</span><span><span class="ti">{e['cim']}{badge}</span><span class="tg">{' · '.join(e['cimkek'])}</span></span><span class="pm" aria-hidden="true">+</span></button>
  <div class="more" id="e{i}"><h3>Mit csináltam</h3><p>{e['mit_csinaltam']}</p><h3>Mit tanultam</h3><blockquote>{e['mit_tanultam']}</blockquote><h3>Ami nem sikerült</h3><p>{e['ami_nem_sikerult']}</p>{foto}</div>
</div>'''
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Műhely</p>
    <h1 class="h1">Tanonc<em>napló</em></h1>
    <p class="lead">Amit a képzésen és a műhelyben tanulok, hétről hétre. Hibákkal együtt.</p>
  </header>
  <section class="progress" data-start="2026-09-01" data-end="2028-04-30" aria-label="A képzés állása">
    <p class="label ink">A képzés</p>
    <p class="now" style="margin-top:16px"></p>
    <div class="bar"><span class="done"></span><span class="dot"></span></div>
    <div class="ends"><span>2026. szeptember</span><span>2028. április</span></div>
  </section>
  <div class="tags" role="group" aria-label="Szűrés címke szerint">{tags}</div>
  <div class="entries">{rows}</div>
  {tools}
</div>
{g['issue_foot']('{P}', 'tanoncnaplo/')}
'''
    g['page']('tanoncnaplo', 'Tanoncnapló – Parázsló', 'Egy kályhás tanonc naplója: amit a képzésen és a műhelyben tanulok, hibákkal együtt.',
              body, css=('pages.css',), js=('pages.js',), current='tanoncnaplo/')
