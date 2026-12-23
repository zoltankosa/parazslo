G = [('zold-nappali', 'Zöld mázas kályha egy nappaliban'), ('domboru-csempe', 'Domború csempék közelről'), ('kekeszold-lepcso', 'Kékeszöld, lépcsőzetes kályha'),
 ('zold-mazas', 'Zöld mázas csempefelület'), ('feher-domboru', 'Fehér, domború csempék'), ('bezs-magas', 'Magas, bézs kályha'),
 ('feher-sarkos', 'Fehér sarokkályha'), ('lepcsozetes', 'Lépcsőzetes kályhatest')]
PL = [('02-korai-gotikus-kalyhak', 'Korai gótikus kályha, 1879'), ('04-nemet-reneszansz-kalyhak', 'Német reneszánsz kályhák, 1879'), ('06-mor-kandallo', 'Mór kandalló, 1879')]

def build(g):
    figs = ''.join(f'<figure class="reveal"><img src="{{P}}assets/img/galeria/{f}.jpg" alt="{t}" loading="lazy"><figcaption class="cap">{t}</figcaption></figure>' for f, t in G)
    plates = ''.join(f'<figure class="reveal"><a href="{{P}}mintakonyv-1879/"><img src="{{P}}assets/img/tabla-kicsi/mintakonyv-1879-{f}.jpg" alt="{t}" loading="lazy" style="background:#fff;border:1px solid #E2DED7"></a><figcaption class="cap">{t} · közkincs</figcaption></figure>' for f, t in PL)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Galéria</p>
    <h1 class="h1">Galéria</h1>
    <p class="lead">Mai kályhák és régi táblák egymás mellett. A saját munkáim később kerülnek ide.</p>
  </header>
  <div class="gallery">{figs}{plates}</div>
  <p class="cap" style="margin-top:8px">A mai kályhák fotói gyártói referenciaképek (Sommerhuber, Cerampiù); a táblák a Hausleiter &amp; Eisenbeis 1879-es mintakönyvéből valók, közkincsek.</p>
  <p style="margin-top:40px"><a class="link" href="{{P}}mintakonyv-1879/">Mintakönyv, 1879 <span class="arr" aria-hidden="true">→</span></a></p>
</div>
{g['issue_foot']('{P}', '')}
'''
    g['page']('galeria', 'Galéria – Parázsló', 'Cserépkályhák képekben: mai kályhák és egy 1879-es mintakönyv táblái.',
              body, css=('pages.css',), current='galeria/')
