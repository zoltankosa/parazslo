def ic(d): return f'<svg viewBox="0 0 20 20" aria-hidden="true">{d}</svg>'


def build(g):
    A = g['ARROW']
    tabs = ''.join(f'<button type="button" role="tab" data-tab="{k}" aria-selected="{"true" if i == 0 else "false"}" aria-controls="ke-panel">{t}</button>' for i, (k, t) in enumerate((('stilus', 'Stílus'), ('meret', 'Méret'), ('csempe', 'Csempe'), ('szin', 'Szín'), ('reszek', 'Részek'), ('disz', 'Díszek'))))
    body = f'''
<svg id="ke-defs" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>
<section class="ke" aria-labelledby="ke-t">
  <div class="ke-stage">
    <svg class="ke-svg" role="img" aria-label="A te kályhád"></svg>
    <div class="ke-zoom" role="group" aria-label="Nagyítás"><button type="button" data-a="zi" aria-label="Közelebb">+</button><button type="button" data-a="zo" aria-label="Távolabb" disabled>−</button></div>
    <p class="ke-hint" aria-live="polite"></p>
    <p class="ke-toast" role="status"></p>
  </div>
  <div class="ke-side">
    <h1 class="ke-title" id="ke-t">Rakj össze <em>egy kályhát</em></h1>
    <p class="ke-sum" aria-live="polite"><span class="ke-dimt"></span><span class="ke-cnt"></span></p>
    <button type="button" class="ke-price">Anyagár kiszámítása</button>
    <div class="ke-tabs" role="tablist" aria-label="Mit változtatsz?">{tabs}</div>
    <div class="ke-panel" id="ke-panel" role="tabpanel" data-tab=""></div>
    <div class="ke-act">
      <button type="button" data-a="undo">{ic('<path d="M7 4L3 8l4 4M3 8h9a5 5 0 0 1 0 9H8"/>')}Vissza</button>
      <button type="button" data-a="dice">{ic('<rect x="3" y="3" width="14" height="14" rx="2.5"/><path d="M7 7h.01M13 7h.01M10 10h.01M7 13h.01M13 13h.01" stroke-width="2.4"/>')}Lepj meg</button>
      <button type="button" data-a="img">{ic('<path d="M10 3v10M6 9l4 4 4-4M3 17h14"/>')}Kép</button>
      <button type="button" data-a="link">{ic('<path d="M8 12l5-5M9 5l2-2a4 4 0 0 1 6 6l-2 2M11 15l-2 2a4 4 0 0 1-6-6l2-2"/>')}Küldés</button>
    </div>
  </div>
</section>
<dialog class="ke-calc" aria-labelledby="ke-ct">
  <div class="ke-ci">
    <div class="ke-ch1"><h2 id="ke-ct">Mennyi anyag, mennyi pénz?</h2><button type="button" data-x aria-label="Bezárás">{ic('<path d="M4 4l12 12M16 4L4 16"/>')}</button></div>
    <div class="ke-cs">
      <div class="ke-cb"></div>
      <div class="ke-cn">
        <p><b>Becslés, nem árajánlat.</b> Nincs benne a munkadíj, a szállítás, a kémény és az alap.</p>
        <p class="ke-red">A vörös, terrakotta és mályva mázak 10% felárával számoltunk.</p>
        <p>A csempe mind a négy oldalra elég, hátul simával. A sima, mintás és feles csempéhez 5% tartalékot adtunk, ez a mi feltevésünk. A belső anyagokat egy 4 × 2,5 × 7 csempés kályha listájából arányosítottuk, a füstjárat miatt a valódi mennyiség eltérhet.</p>
        <p>Árak: <a href="https://www.szentesicserepkalyha.hu/termekek/KALYHACSEMPE/ARLISTA" rel="noopener">csempe</a> (Szentesi Cserépkályha, 2026. február), <a href="https://www.szentesicserepkalyha.hu/termekek/SEGEDANYAGOK/ARLISTA-345" rel="noopener">samott, agyag, habarcs</a> (ugyanott, 2022. ősz, ma több lehet), ajtó, cső, tégla, cserép és homok: magyar boltok listaárai, 2026. december. Mennyiség: <a href="https://tuzvarazslo.ewk.hu/cserepkalyha-felepitese" rel="noopener">tuzvarazslo.ewk.hu</a>. Nem állunk kapcsolatban egyik céggel sem.</p>
      </div>
    </div>
    <div class="ke-cf"><button type="button" data-copy>Lista másolása</button><button type="button" data-x>Bezárás</button></div>
  </div>
</dialog>
<section class="wrap ke-info">
  <div><h2>Ez játék, nem kályhaterv</h2><p>A valódi kályha tűzterét, füstjáratát és méretét képzett kályhás számolja ki. Neki viszont jól megmutatod vele, mire gondolsz.</p></div>
  <div><h2>Honnan jönnek a méretek?</h2><p>A csempék, frízek, lábazatok és párkányok méretét a <a class="link" href="https://www.szentesicserepkalyha.hu/termekek/KALYHACSEMPE/ARLISTA" rel="noopener">Szentesi Cserépkályha árjegyzékéből</a> vettük. A minták saját rajzok, a gyártónál mást találsz. A kirajzolt darabszám az elejét és a két oldalát mutatja.</p></div>
  <div><h2>Honnan jönnek az ajtók?</h2><p>Az öt méret magyar boltokban kapható öntvény kályhaajtók külső mérete. A falban hagyott nyílás ennél kisebb, és típusonként más.</p></div>
  <div><h2>Mennyire pontos az anyagár?</h2><p>Nagyságrendet mutat, nem árajánlat. A csempeárak 2026 februárjától érvényesek, a belső anyagok egy része 2022-es listáról való. A pontos anyaglistát a kályhás írja meg.</p></div>
  <p class="ke-lk"><a class="link" href="{{P}}tudastar/hogyan-mukodik/">Mi van a csempék mögött? {A}</a><a class="link" href="{{P}}csempetar/">Csempék hatszáz évből {A}</a></p>
</section>
'''
    g['page']('kalyhaepito', 'Kályhaépítő – Parázsló', 'Rakd össze a saját cserépkályhád: válassz stílust, csempét, színt, méretet és díszeket, aztán küldd el a képét.',
              body, css=('epito.css',), js=('epito.js',), current='kalyhaepito/')
