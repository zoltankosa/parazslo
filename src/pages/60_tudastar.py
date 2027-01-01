ART = [('Építés', 'Építs fel egy kályhát', 'tudastar/epits-fel/', 'Görgetésre összeáll, begyullad és átmelegszik.'),
 ('Működés', 'Hogyan működik a cserépkályha?', 'tudastar/hogyan-mukodik/', 'Menj végig a füsttel a tűztértől a kéményig, és nézd meg, mi marad bent.'),
 ('Fűtés', 'Öt szabály a helyes fűtéshez', 'tudastar/ot-szabaly/', 'Egy este a kályha mellett, öt szabállyal.'),
 ('Történet', 'A palotától a parasztházig', 'tudastar/a-palotatol-a-paraszthazig/', 'Hatszáz év, Visegrádtól Kalotaszegig.')]

def build(g):
    items = ''.join(f'<li class="reveal"><a href="{{P}}{h}"><span class="cat">{c}</span><span><h2>{t}</h2><p>{s}</p></span><span class="arr" aria-hidden="true">→</span></a></li>' for c, t, h, s in ART)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Érts meg egy kályhát</p>
    <h1 class="h1">Tudás<em>tár</em></h1>
    <p class="lead">Hogyan működik, hogyan kell befűteni, és honnan jön. Négy rövid rész, ebben a sorrendben.</p>
  </header>
  <ul class="arch">{items}</ul>
</div>
<div style="height:104px"></div>
'''
    g['page']('tudastar', 'Tudástár – Parázsló', 'Cikkek a cserépkályháról: működés, helyes fűtés, történet.',
              body, css=('pages.css',), current='tudastar/')
    # régi címek átirányítása
    for old in ('archive', 'archivum'):
        g['redirect'](old, 'tudastar/')
