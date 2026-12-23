import json
PL = [('01-cimlap', 'Címlap', ['A gyár neve díszes keretben.', 'A keret maga is egy kályhahomlokzatot utánoz.', 'A mintakönyv 1879-ben, Frankfurtban jelent meg.']),
 ('02-korai-gotikus-kalyhak', 'Korai gótikus kályha', ['Domborműves csempesorok.', 'Csipkés, várfalszerű párkány.', 'A kályha falba épült fülkében áll.']),
 ('03-gotikus-kalyhak', 'Gótikus kályhák', ['Két kályha egymás mellett.', 'Mélyen tagolt, párnás csempék.', 'Alul az alaprajz és a méretléc.']),
 ('04-nemet-reneszansz-kalyhak', 'Német reneszánsz kályhák', ['Rácsos, sűrű mintájú csempeburkolat.', 'Boltozott nyílások a lábazatban.', 'A díszítés felülről lefelé ritkul.']),
 ('05-onemet-kalyhak', 'Ónémet kályhák', ['Két emeletes, tornyos kályhatest.', 'A felső rész keskenyebb az alsónál.', 'Mintás falburkolat a háttérben.']),
 ('06-mor-kandallo', 'Mór kandalló', ['Nyílt tűzhely csempézett falon.', 'Mellette ülőkék.', 'A mennyezet is csempemintás.']),
 ('07-falburkolo-csempek', 'Falburkoló csempék', ['Egyedi csempék mintalapja.', 'Rozetták, csillagok, fonások.', 'Számozva, mint egy katalógusban.'])]

def build(g):
    grid = ''.join(f'''<button class="plate reveal" type="button" aria-label="{t} megnyitása nagyban"><span class="frame"><img src="{{P}}assets/img/tabla-kicsi/mintakonyv-1879-{f}.jpg" alt="{t}" loading="lazy" width="700" height="1000"></span><p><span>{f[:2]}</span>{t}</p></button>''' for f, t, _ in PL)
    data = [{'src': f'{{P}}assets/img/mintakonyv-1879-{f}.jpg', 'title': t, 'notes': n} for f, t, n in PL]
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Mintakönyv</p>
    <h1 class="h1">Mintakönyv,<br><em>1879</em></h1>
    <p class="lead">A frankfurti Hausleiter &amp; Eisenbeis kályhagyár mintakönyvének táblái. A képek közkincsek.</p>
  </header>
  <section class="plates" aria-label="Táblák">{grid}</section>
  <p class="cap" style="margin-top:24px">Forrás: Hausleiter &amp; Eisenbeis, Kunsttöpferei und Ofenfabrik, Frankfurt, 1879. Közkincs.</p>
  <p style="margin-top:40px"><a class="link" href="{{P}}galeria/">Galéria <span class="arr" aria-hidden="true">→</span></a></p>
</div>
<div class="viewer" role="dialog" aria-modal="true" aria-label="Tábla nagyban">
  <div class="v-stage"><img src="" alt=""></div>
  <div class="v-side">
    <p class="count"></p><h2></h2><h3>Mit látsz?</h3><ul></ul>
    <div class="v-tools">
      <button type="button" data-prev aria-label="Előző tábla">←</button><button type="button" data-next aria-label="Következő tábla">→</button>
      <button type="button" data-zout aria-label="Kicsinyítés">−</button><button type="button" data-zin aria-label="Nagyítás">+</button>
    </div>
  </div>
  <button class="v-close" type="button" aria-label="Bezárás" style="min-width:44px;min-height:44px;background:none;color:#EFEAE3;border:1px solid #3A3631;cursor:pointer;font-size:18px">✕</button>
</div>
<script type="application/json" id="plates-data">{json.dumps(data, ensure_ascii=False)}</script>
{g['issue_foot']('{P}', 'mintakonyv-1879/')}
'''
    g['page']('mintakonyv-1879', 'Mintakönyv, 1879 – Parázsló',
              'A frankfurti Hausleiter & Eisenbeis kályhagyár 1879-es mintakönyvének hét táblája, nagyítható nézőben.', body, css=('pages.css',), js=('pages.js',), current='mintakonyv-1879/')
