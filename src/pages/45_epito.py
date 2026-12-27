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
    <p class="ke-sum" aria-live="polite"></p>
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
<section class="wrap ke-info">
  <div><h2>Ez játék, nem kályhaterv</h2><p>A valódi kályha tűzterét, füstjáratát és méretét képzett kályhás számolja ki. Neki viszont jól megmutatod vele, mire gondolsz.</p></div>
  <div><h2>Honnan jön a csempeszám?</h2><p>A kályha elejét és két oldalát számoljuk, a hátulját nem. A sarokcsempék és a törés miatt a valódi szám más lesz.</p></div>
  <div><h2>Honnan jönnek az ajtók?</h2><p>Az öt méret magyar boltokban kapható öntvény kályhaajtók külső mérete. A falban hagyott nyílás ennél kisebb, és típusonként más.</p></div>
  <p class="ke-lk"><a class="link" href="{{P}}tudastar/hogyan-mukodik/">Mi van a csempék mögött? {A}</a><a class="link" href="{{P}}csempetar/">Csempék hatszáz évből {A}</a></p>
</section>
'''
    g['page']('kalyhaepito', 'Kályhaépítő – Parázsló', 'Rakd össze a saját cserépkályhád: válassz stílust, csempét, színt, méretet és díszeket, aztán küldd el a képét.',
              body, css=('epito.css',), js=('epito.js',), current='kalyhaepito/')
