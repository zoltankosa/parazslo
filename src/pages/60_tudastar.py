ART = [('Történet', 'A palotától a parasztházig', 'tudastar/a-palotatol-a-paraszthazig/', 'Hatszáz év, Visegrádtól Kalotaszegig.'),
 ('Működés', 'Hogyan működik a cserépkályha?', 'tudastar/hogyan-mukodik/', 'Kattintható metszet: a tűztértől a kéményig, és miért melegít még másnap is.'),
 ('Tudás', 'Öt szabály a helyes fűtéshez', 'tudastar/ot-szabaly/', 'Öt kártya és egy rövid kvíz arról, hogyan fűts biztonságosan és jól.'),
 ('Csempetár', 'Hatszáz év csempéi', 'csempetar/', 'Gótikus mérművektől a gyári mintalapig, egy 1879-es mintakönyvvel és egy játékkal.'),
 ('Műhely', 'Tanoncnapló', 'tanoncnaplo/', 'Amit a képzésen és a műhelyben tanulok, hibákkal együtt.')]

def build(g):
    items = ''.join(f'<li class="reveal"><a href="{{P}}{h}"><span class="cat">{c}</span><span><h2>{t}</h2><p>{s}</p></span><span class="arr" aria-hidden="true">→</span></a></li>' for c, t, h, s in ART)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Tudástár</p>
    <h1 class="h1">Tudás<em>tár</em></h1>
    <p class="lead">Minden, amit eddig összegyűjtöttem a cserépkályháról: történet, működés, fűtés és régi minták. Ajánlott sorrendben.</p>
    <p data-fuzet aria-live="polite"></p>
  </header>
  <ul class="arch">{items}</ul>
</div>
'''
    g['page']('tudastar', 'Tudástár – Parázsló', 'Cikkek a cserépkályháról: történet, működés, helyes fűtés, régi mintakönyv.',
              body, css=('pages.css',), current='tudastar/')
    # régi címek átirányítása
    for old in ('archive', 'archivum'):
        g['redirect'](old, 'tudastar/')
