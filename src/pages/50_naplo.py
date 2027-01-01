# Új bejegyzés: másold le a minta szótárt, töltsd ki, és tedd a lista ELEJÉRE (legújabb elöl).
# 'minta': True -> nem jelenik meg az oldalon. Üres szövegmező címe sem jelenik meg.
# 'videok': (név az assets/video mappában: név.mp4 + név.jpg borítókép, képaláírás)
# 'reszek': (részcím, videók, képek) – egy történet lépései sorban
# 'kepek': (fájl az assets/img/naplo mappában, képaláírás, leírás, vágás helye)
# 'id': horgony a közvetlen linkhez; 'vege': kész HTML a bejegyzés végére
def arrow(d, dash=False):
    return f'<path d="{d}" fill="none" stroke="#161412" stroke-width="15" stroke-linecap="round" opacity=".55"/><path d="{d}" fill="none" stroke="#F2A65A" stroke-width="8"{" stroke-dasharray=" + chr(34) + "4 17" + chr(34) if dash else ""} stroke-linecap="round" marker-end="url(#kt-a)"/>'


def dot(x, y, n):
    return f'<circle cx="{x}" cy="{y}" r="33" fill="#FAF8F5" stroke="#161412" stroke-width="4"/><text x="{x}" y="{y + 14}" font-size="40" font-weight="500" text-anchor="middle" fill="#161412">{n}</text>'



def fust_utja():
    ways = ''.join(f'<li><b>{i + 1}</b><span>{t}</span></li>' for i, t in enumerate((
        'Középen hátul fel, közvetlenül a tűztér fölött.', 'Jobb hátul le. A tető alatt fordul át.', 'Jobb elöl fel. Alul jön előre.',
        'Bal elöl le, miután átment a tűztér fölötti polcon.', 'Bal hátul fel, aztán ki a füstcsövön.')))
    svg = '<svg viewBox="0 0 1500 763" aria-hidden="true"><defs><marker id="kt-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F2A65A" stroke="#161412" stroke-width=".8"/></marker></defs>' + arrow('M700 560L722 420', True) + arrow('M765 325Q860 235 925 315') + arrow('M962 395L985 500', True) + arrow('M935 585L470 585') + arrow('M388 520L395 415', True) + arrow('M425 335L462 292') + dot(738, 360, 1) + dot(958, 350, 2) + dot(1000, 555, 3) + dot(395, 575, 4) + dot(392, 365, 5) + '</svg>'
    return f'''<section class="npart kt"><h3>4. Merre ment a füst?</h3><p class="np">A fényképekből raktam össze az útját. Öt járaton ment végig, mielőtt kilépett a kéménybe. Ezalatt adta át a melegét a falaknak.</p>
    <figure class="kt-map"><div><img src="{{P}}assets/img/naplo/hatvan-fust-utja.jpg" alt="A kályha belseje felülről, az öt járat számozva, nyilakkal" loading="lazy" width="1400" height="712">{svg}</div>
    <figcaption>Alul a kályha eleje. Folytonos nyíl: a képen látszik az átvezetés. Pontozott nyíl: takarásban volt, a falakból következtettem rá.</figcaption></figure>
    <ol class="kt-way">{ways}</ol>
    <p class="np"><a class="link" href="{{P}}kalyha-tervezes/">Így tervezem újra, ugyanezekből a csempékből <span class="arr" aria-hidden="true">→</span></a></p></section>'''


ENTRIES = [
    {'id': 'hatvan', 'datum': '2026. december 31.', 'cim': 'Kályhabontás Hatvanban', 'cimkek': ['Csempe', 'Tűztér', 'Történet'],
     'mit_csinaltam': '', 'mit_tanultam': '', 'ami_nem_sikerult': '', 'kepek': [],
     'bevezeto': 'Ez volt az első kályhabontásom. Egy okkersárga, mázas kályha várt rám a nyolcvanas évek elejéről, kalapált mintájú csempékkel. Már árammal fűtötték. De amint belenéztem, látszott, hogy valamikor fával is tüzeltek benne.',
     'reszek': [
        ('1. Még áll', [('hatvani-kalyha', 'Körbejárom a kályhát. A teteje már hiányzik, de a köpeny még áll.')], []),
        ('2. Bontom', [], [('hatvan-bontas.jpg', 'Sorról sorra lefelé.', 'Okkersárga mázas cserépkályha bontás közben, mellette kék pulóveres férfi porvédő maszkban', '50% 60%'),
                          ('hatvan-teto.jpg', 'A tető alatt agyag és törmelék.', 'A kályha teteje felbontva, agyag és törmelék a mázas perem között, rajta kalapács', '50% 50%')]),
        ('3. Felülről lefelé', [], [('hatvan-jaratok-felulrol.jpg', 'Aknák sora, köztük vastag falak. A korom a kályha túlsó végén a legfeketébb.', 'A kályha belseje felülről: kormos aknák, köztük falak, rajtuk kalapács és csavarhúzó', '50% 50%'),
                          ('hatvan-tuzter.jpg', 'Legalul a tűztér, hátul az öntöttvas rostéllyal.', 'A tűztér felülről: világos samottfalak között öntöttvas rostély', '50% 50%')]),
     ], 'vege': fust_utja},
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
        lead = f'<p>{e["bevezeto"]}</p>' if e.get('bevezeto') else ''
        end = e['vege']() if e.get('vege') else ''
        aid = f' id="{e["id"]}"' if e.get('id') else ''
        rows += f'''<article class="nentry entry"{aid} data-tags="{','.join(e['cimkek'])}">{date}<h2>{e['cim']}</h2>{lead}{text}{media(e.get('videok', []), e['kepek'])}{parts}{end}</article>'''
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
              body, css=('pages.css', 'tervezes.css'), js=('pages.js',), current='tanoncnaplo/')
