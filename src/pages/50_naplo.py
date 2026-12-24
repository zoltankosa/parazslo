# Új bejegyzés: másold le a minta szótárt, töltsd ki, és tedd a lista ELEJÉRE (legújabb elöl).
# 'minta': True -> nem jelenik meg az oldalon. Üres szövegmező címe sem jelenik meg.
# 'videok': (név az assets/video mappában: név.mp4 + név.jpg borítókép, képaláírás)
# 'reszek': (részcím, videók, képek) – egy történet lépései sorban
# 'kepek': (fájl az assets/img/naplo mappában, képaláírás, leírás, vágás helye)
ENTRIES = [
    {'datum': '2026. december 24.', 'cim': 'Bontott kályha a műhelyben', 'cimkek': ['Csempe'],
     'mit_csinaltam': '', 'mit_tanultam': '', 'ami_nem_sikerult': '',
     'videok': [('bontott-kalyha', 'Körbejárás a műhelyben: bontott csempék és a sarokelem belseje.')],
     'kepek': [
        ('ives-csempek.jpg', 'Íves mintájú csempék a fal mellett.', 'Drapp, íves díszítésű kályhacsempék egy fal mellé állítva', '50% 50%'),
        ('samott-az-asztalon.jpg', 'Bontott téglák az asztalon, mögöttük barna mázas kályha.', 'Kormos téglák és törmelék egy kis asztalon, mellette barna kályha és fehér csempék', '50% 45%'),
     ]},
    {'datum': '2026. december 6.', 'cim': 'A tűztér felújítása', 'cimkek': ['Tűztér', 'Agyag'],
     'mit_csinaltam': '', 'mit_tanultam': '', 'ami_nem_sikerult': '', 'kepek': [],
     'reszek': [
        ('1. Mire készülök', [('tuzter-elotte', 'A tűztér felújításáról mesélek.')], []),
        ('2. A munka', [('tuzter-belul', 'Benyúlok a tűztérbe.'),
                        ('tuzter-tapasztas', 'Tapasztom a tűztér falát.'),
                        ('tuzter-lampaval', 'A tűztér falai lámpafényben.')],
                       [('tuzter-belulrol.jpg', 'A tűztér belülről, alul a rostéllyal.', 'Egy kályha tűzterének belseje tapasztott falakkal és rostéllyal', '52% 50%')]),
        ('3. A kész kályha', [('eg-a-tuz', 'Ég a tűz.')],
                       [('barna-kalyha-nappaliban.jpg', 'A kész kályha a nappaliban. A kutya alszik.', 'Nagy, sötétbarna mázas cserépkályha egy nappaliban, a kanapén alvó kutya', '50% 42%')]),
     ]},
    {'datum': '', 'cim': 'Képek a műhelyből', 'cimkek': ['Csempe'],
     'mit_csinaltam': '', 'mit_tanultam': '', 'ami_nem_sikerult': '',
     'kepek': [
        ('barna-kalyha-a-muhelyben.jpg', 'Barna mázas kályha, két öntöttvas ajtóval. Előtte bontott csempék.', 'Kis, barna mázas cserépkályha egy műhelyben, a tetején zöld ládával, előtte bontott csempékkel', '50% 42%'),
        ('sarokcsempe-belulrol.jpg', 'Sarokcsempe hátulról: kormos agyagtapasztás a bordák között.', 'Fehér sarokcsempe hátoldala kormos agyaggal, munkaasztalon, törmelék között', '50% 48%'),
     ]},
    {'datum': '2026. szeptember', 'cim': 'Első nap a kályhás képzésen', 'cimkek': ['Történet'],
     'mit_csinaltam': '', 'mit_tanultam': '', 'ami_nem_sikerult': '', 'kepek': [], 'minta': True},
]
TAGS = ['Agyag', 'Csempe', 'Tűztér', 'Szerszám', 'Hiba', 'Történet']

def media(videok, kepek):
    vids = ''.join(f'<figure><video controls playsinline preload="none" poster="{{P}}assets/video/{v}.jpg" aria-label="{cap}"><source src="{{P}}assets/video/{v}.mp4" type="video/mp4"></video><figcaption>{cap}</figcaption></figure>' for v, cap in videok)
    if vids: vids = f'<div class="nvids{" one" if len(videok) == 1 else ""}">{vids}</div>'
    pics = ''.join(f'<figure><button type="button" class="np-b" aria-label="Kép nagyban: {alt}"><img src="{{P}}assets/img/naplo/{f}" alt="{alt}" loading="lazy" decoding="async" data-zoom style="object-position:{pos}"></button><figcaption>{cap}</figcaption></figure>' for f, cap, alt, pos in kepek)
    return vids + (f'<div class="npics">{pics}</div>' if pics else '')


def build(g):
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('tools_svg', _pl.Path(__file__).parent.parent / 'tools_svg.py'); _t = _iu.module_from_spec(_sp); _sp.loader.exec_module(_t)
    tools = _t.html()
    shown = [e for e in ENTRIES if not e.get('minta')]
    used = [t for t in TAGS if any(t in e['cimkek'] for e in shown)]
    tags = ''
    if len(shown) > 3 and len(used) > 1:
        tags = '<div class="tags" role="group" aria-label="Szűrés címke szerint"><button type="button" data-tag="*" aria-pressed="true">Összes</button>' + ''.join(f'<button type="button" data-tag="{t}" aria-pressed="false">{t}</button>' for t in used) + '</div>'
    rows = ''
    for i, e in enumerate(shown):
        text = ''.join(f'<h3>{h}</h3><p>{e[k]}</p>' for h, k in (('Mit csináltam', 'mit_csinaltam'), ('Mit tanultam', 'mit_tanultam'), ('Ami nem sikerült', 'ami_nem_sikerult')) if e[k])
        parts = ''.join(f'<section class="npart"><h3>{h}</h3>{media(v, k)}</section>' for h, v, k in e.get('reszek', []))
        date = f'<p class="nd">{e["datum"]}</p>' if e['datum'] else ''
        rows += f'''<article class="nentry entry" data-tags="{','.join(e['cimkek'])}">{date}<h2>{e['cim']}</h2>{text}{media(e.get('videok', []), e['kepek'])}{parts}</article>'''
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
  {tags}
  <div class="entries">{rows}</div>
  {tools}
</div>
{g['issue_foot']('{P}', 'tanoncnaplo/')}
'''
    g['page']('tanoncnaplo', 'Tanoncnapló – Parázsló', 'Egy kályhás tanonc naplója: amit a képzésen és a műhelyben tanulok, hibákkal együtt.',
              body, css=('pages.css',), js=('pages.js',), current='tanoncnaplo/')
