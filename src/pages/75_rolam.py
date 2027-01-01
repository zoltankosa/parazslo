def build(g):
    body = f'''
<div class="wrap">
  <div class="me">
    <img src="{{P}}assets/img/zoltan.jpg" alt="Kósa-Szánthó Zoltán" width="480" height="600" decoding="async">
    <header class="page-head">
      <p class="label">Rólam</p>
      <h1 class="h1"><span style="white-space:nowrap">Kósa-Szánthó</span><br><em>Zoltán</em></h1>
      <p class="lead">Huszonöt éve tervezek márkákat, arculatot és digitális felületeket, szabadúszóként. Most ugyanezt a figyelmet kapja a kályha: a szerkezetét tanulom, és azt, hogyan lehet a szoba legszebb darabja.</p>
      <p class="lead">Ezt az oldalt azért írom, hogy amit a mesterségről megtudok, ne csak az enyém legyen.</p>
    </header>
  </div>
  <section class="me-k" aria-labelledby="me-k-t">
    <h2 class="h2" id="me-k-t">Kályhás <em>tanonc</em></h2>
    <p>2026 szeptembere óta akkreditált kályhásképzésre járok, a Békés Megyei Népművészeti Egyesülethez. A célom, hogy művészi igénnyel tervezett kályhákat építsek.</p>
  <section class="progress" data-start="2026-09-01" data-end="2028-04-30" aria-label="A képzés állása">
    <p class="label ink">A képzés</p>
    <p class="now" style="margin-top:16px"></p>
    <div class="bar"><span class="done"></span><span class="dot"></span></div>
    <div class="ends"><span>2026. szeptember</span><span>2028. április</span></div>
  </section>
  </section>
</div>
{g['next_step']('{P}', 'rolam/')}
'''
    g['page']('rolam', 'Rólam: Kósa-Szánthó Zoltán – Parázsló', 'Kósa-Szánthó Zoltán tervező. Huszonöt éve tervez márkákat és digitális felületeket, most kályhásnak tanul.',
              body, css=('pages.css',), js=('pages.js',), current='rolam/')
