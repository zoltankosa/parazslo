from urllib.parse import quote
MAIL = 'zoltan@clarityrepublic.com'
# (cím, mit küldj, tárgy, levélkezdés)
OKOK = [
    ('Van egy régi kályhám', 'Küldj róla egy képet, és írd meg, hol áll és mit tudsz róla.', 'Egy régi kályha',
     'Szia Zoltán!\n\nVan egy régi kályhám, amiről írnék.\n\nHol áll:\nMit tudok róla:\n\n(Képet is csatolok.)\n'),
    ('Ismerek egy mestert', 'Kályhást, fazekast, gyűjtőt, akiről érdemes írni.', 'Egy mester, akiről írhatnál',
     'Szia Zoltán!\n\nIsmerek valakit, akiről érdemes lenne írni.\n\nKi ő és mivel foglalkozik:\nHonnan ismerem:\n'),
    ('Hibát találtam', 'Rossz évszám, téves leírás, nem működő gomb. Szólj, és kijavítom.', 'Hiba az oldalon',
     'Szia Zoltán!\n\nHibát találtam.\n\nMelyik oldalon:\nMi a hiba:\n'),
]


def build(g):
    A = g['ARROW']
    rows = ''.join(f'<li><a href="mailto:{MAIL}?subject={quote(s)}&amp;body={quote(b.replace(chr(10), chr(13) + chr(10)))}"><span><b>{t}</b><i>{d}</i></span>{A}</a></li>' for t, d, s, b in OKOK)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Kapcsolat</p>
    <h1 class="h1">Írj egy <em>kályháról.</em></h1>
    <p class="lead">Ha tudsz egy kályháról, csempéről vagy mesterről, akiről érdemes írni, írj nekem. Miről szólna a leveled?</p>
  </header>
  <ul class="k-list" aria-label="Miről írnál?">{rows}</ul>
  <section class="k-mail" aria-labelledby="k-mail-t">
    <img src="{{P}}assets/img/zoltan.jpg" alt="Zoltán" width="480" height="600" loading="lazy" decoding="async">
    <div>
      <h2 id="k-mail-t">Vagy írj bármi másról</h2>
      <a class="k-addr" href="mailto:{MAIL}">{MAIL}</a>
      <button class="k-copy" type="button" data-copy="{MAIL}"><span aria-live="polite">Cím másolása</span></button>
      <p class="k-note">Kályhás tanonc vagyok. Kályhát még nem vállalok.</p>
    </div>
  </section>
</div>
'''
    g['page']('kapcsolat', 'Kapcsolat – Parázsló', 'Tudsz egy régi kályháról, csempéről vagy mesterről? Írj Zoltánnak, a Parázsló kályhás tanoncának.',
              body, css=('pages.css',), js=('pages.js',), current='kapcsolat/')
