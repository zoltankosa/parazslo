def ic(d): return f'<svg viewBox="0 0 20 20" aria-hidden="true">{d}</svg>'


# név, hely, oldal, csempeméret, mit készít, ár
MAKERS = (
    ('Szentesi Cserépkályha', 'Szentes', 'https://www.szentesicserepkalyha.hu/', '22,7 × 22,7, 34 vagy 45,4 cm', 'Kapus, sima, szemes, dekorált és gyűrt csempe, íves csempe kerek kályhához.', 'Árlista, 2026'),
    ('Nádasd Kerámia', 'Borsodnádasd', 'https://www.nadasdkeramia.hu/', '22,5 × 25,5 cm', 'Kapus és sima csempe tulipánnal, szarvassal, pipaccsal, életfával.', 'Bolti ár, 2026'),
    ('Kályhaház', 'Bánd', 'https://www.kalyhahaz.hu/kalyhacsempe/', '22 × 22 és 22 × 25 cm', 'Kapus, keretes és sima csempe, fríz, talapzat, legyező.', 'Árlista, 2025'),
    ('Költőcsempe', 'Szada', 'https://www.koltocsempe.hu/', '22,5 × 22,5 cm-től 45,3 cm magasig', 'Tányéros, gyémántos, golyós, kapus csempe. A Nádasddal egy cég, a két család összeépíthető.', 'Ajánlatra'),
    ('MatKerámia', 'Magyarszombatfa', 'https://www.matkeramia.hu/kalyhacsempe/', '22 × 22, 25, 44 vagy 66 cm', 'Szecessziós pipacs és búzavirág, mélykapus, mélytányéros, sima.', 'Ajánlatra'),
    ('KeramikArt', 'Pécs', 'https://keramikart.hu/viszonteladoknak/kalyhacsempek/', 'Méretet nem közöl', 'Barokk, reneszánsz, kapus és szemes csempe, egyedi mázak.', 'Ajánlatra'),
    ('Vilmos Kályha', 'Marcali', 'https://www.vilmoskalyha.hu/kalyhacsempe/', 'Méretet nem közöl', 'Kézzel nyomott, kézzel festett csempe, saját tervek.', 'Ajánlatra'),
    ('Lehr', 'Esztergom', 'http://www.lehr.hu/kalyhacsempe/', '22 × 22 és 22 × 28 cm', 'Kazettás, kapus, szarvasos, tiroli és barokk csempe.', 'Ajánlatra'),
    ('Amrita', 'Kézdivásárhely', 'https://www.amrita.ro/', '23 × 23 cm', 'Régi erdélyi csempék újraalkotása, kézzel festve.', 'Ajánlatra'),
    ('Teracota Mediaș', 'Medgyes', 'https://teracota.ro/', '22 × 24 cm', '1906 óta kézzel festett erdélyi csempe.', '82–88 lej / db'),
    ('Sommerhuber', 'Steyr, Ausztria', 'https://www.sommerhuber.com/', '22 × 22 cm-től 89 cm magasig', 'Nagy, finoman bordázott csempe és hagyományos kapus minta.', 'Ajánlatra'),
    ('Angermayer', 'Eberschwang, Ausztria', 'https://www.angermayer.at/', 'Egyedi méret', 'Kézzel mintázott barokk, pikkelyes és kerek kályhák.', 'Ajánlatra'),
)


def build(g):
    A = g['ARROW']
    tabs = ''.join(f'<button type="button" role="tab" data-tab="{k}" aria-selected="{"true" if i == 0 else "false"}" aria-controls="ke-panel">{t}</button>' for i, (k, t) in enumerate((('stilus', 'Stílus'), ('meret', 'Méret'), ('csempe', 'Csempe'), ('szin', 'Szín'), ('reszek', 'Részek'), ('disz', 'Díszek'))))
    makers = ''.join(f'<li><h3><a href="{u}" rel="noopener">{n}</a></h3><p class="ke-mt">{t} · {p}</p><p>{w}</p><p class="ke-ms">{z}</p></li>' for n, t, u, z, w, p in MAKERS)
    body = f'''
<svg id="ke-defs" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>
<section class="ke" aria-labelledby="ke-t">
  <div class="ke-stage">
    <svg class="ke-svg" role="img" aria-label="A te kályhád"></svg>
    <div class="ke-zoom" role="group" aria-label="Nagyítás"><button type="button" data-a="zi" aria-label="Közelebb">+</button><button type="button" data-a="zo" aria-label="Távolabb" disabled>−</button></div>
    <button type="button" class="ke-cl" aria-label="Beállítások becsukása">{ic('<path d="M5 8l5 5 5-5"/>')}</button>
    <p class="ke-hint" aria-live="polite"></p>
    <p class="ke-toast" role="status"></p>
  </div>
  <div class="ke-side">
    <h1 class="ke-title" id="ke-t">Álmodj meg <em>egy kályhát</em></h1>
    <p class="ke-sum" aria-live="polite"><span class="ke-dimt"></span><span class="ke-cnt"></span></p>
    <button type="button" class="ke-mk" title="Gyártó választása"></button>
    <button type="button" class="ke-price">Anyagár kiszámítása</button>
    <div class="ke-tabs" role="tablist" aria-label="Mit változtatsz?">{tabs}</div>
    <div class="ke-panel" id="ke-panel" role="tabpanel" data-tab=""></div>
    <div class="ke-act">
     <div class="ke-a1">
      <button type="button" data-a="undo" aria-label="Vissza">{ic('<path d="M7 4L3 8l4 4M3 8h9a5 5 0 0 1 0 9H8"/>')}<span>Vissza</span></button>
      <button type="button" class="ke-zt" data-a="zt" aria-label="Nagyítás">{ic('<circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L18 18M6.5 9h5"/><path class="ke-zp" d="M9 6.5v5"/>')}</button>
      <button type="button" data-a="dice" aria-label="Lepj meg: véletlen kályha">{ic('<rect x="3" y="3" width="14" height="14" rx="2.5"/><path d="M7 7h.01M13 7h.01M10 10h.01M7 13h.01M13 13h.01" stroke-width="2.4"/>')}<span>Lepj meg</span></button>
     </div><div class="ke-a2">
      <button type="button" data-a="img">{ic('<path d="M10 3v10M6 9l4 4 4-4M3 17h14"/>')}<span>Kép</span></button>
      <button type="button" data-a="link">{ic('<path d="M8 12l5-5M9 5l2-2a4 4 0 0 1 6 6l-2 2M11 15l-2 2a4 4 0 0 1-6-6l2-2"/>')}<span>Küldés</span></button>
     </div>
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
        <p>A csempe mind a négy oldalra elég, hátul simával, ha a gyártó készít ilyet. A sima, mintás és feles csempéhez 5% tartalékot adtunk, ez a mi feltevésünk. A belső anyagokat egy 4 × 2,5 × 7 csempés kályha listájából arányosítottuk, a füstjárat miatt a valódi mennyiség eltérhet.</p>
        <p><span class="ke-src"></span> Samott, agyag, habarcs: <a href="https://www.szentesicserepkalyha.hu/termekek/SEGEDANYAGOK/ARLISTA-345" rel="noopener">Szentesi segédanyag-lista</a>, 2022. ősz, ma több lehet. Ajtó, cső, tégla, cserép és homok: magyar boltok listaárai, 2026. december. Mennyiség: <a href="https://tuzvarazslo.ewk.hu/cserepkalyha-felepitese" rel="noopener">tuzvarazslo.ewk.hu</a>. Egyik céggel sem állunk kapcsolatban.</p>
      </div>
    </div>
    <div class="ke-cf"><button type="button" data-copy>Lista másolása</button><button type="button" data-x>Bezárás</button></div>
  </div>
</dialog>
<section class="wrap ke-info">
  <div><h2>Ez játék, nem kályhaterv</h2><p>A valódi kályha tűzterét, füstjáratát és méretét képzett kályhás számolja ki. Neki viszont jól megmutatod vele, mire gondolsz.</p></div>
  <div><h2>Mit jelent a gyártó neve?</h2><p>Azt, hogy kinek a csempéjéből rakható ki hasonló kályha. A csempék méretét és fajtáját a gyártók oldaláról vettük, a rajz a miénk. A díszek közül csak azok maradtak, amilyet valamelyik gyártó készít. Az „Egyedi” csempemintához nem találtunk gyártót.</p></div>
  <div><h2>Hogyan illenek össze a méretek?</h2><p>Ha gyártót váltasz, a kályha nagyjából akkora marad, a csempesorokat újraszámoljuk. Ha egy gyártónál nem találtunk frízt, párkányt vagy lábazatot, a szélességben legközelebbi gyártóét illesztjük hozzá. Az anyagárnál látod, kell-e vágni rajta.</p></div>
  <div><h2>Honnan jönnek az ajtók?</h2><p>Az öt méret magyar boltokban kapható öntvény kályhaajtók külső mérete. A falban hagyott nyílás ennél kisebb, és típusonként más.</p></div>
  <div><h2>Mennyire pontos az anyagár?</h2><p>Nagyságrendet mutat, nem árajánlat. Csempeárat három magyar gyártónál és a medgyesi Teracotánál találtunk, a többi ajánlatra ad árat. A belső anyagok egy része 2022-es listáról való. A pontos anyaglistát a kályhás írja meg.</p></div>
  <p class="ke-lk"><a class="link" href="{{P}}tudastar/hogyan-mukodik/">Mi van a csempék mögött? {A}</a><a class="link" href="{{P}}csempetar/">Csempék hatszáz évből {A}</a></p>
</section>
<section class="wrap ke-makers" id="gyartok"><h2>Kályhacsempe-gyártók</h2><p class="ke-mi">Tizenkét műhely, akinek a csempéit ki tudod próbálni a kályhán. A legtöbb honlap ritkán frissül, indulás előtt telefonálj.</p><ul>{makers}</ul></section>
{g['next_step']('{P}', 'kalyhaepito/')}
'''
    g['page']('kalyhaepito', 'Kályhaálmodó: milyen legyen a cserépkályhád? – Parázsló', 'Rakd össze a saját cserépkályhád: válassz stílust, csempét, színt, méretet és díszeket, aztán küldd el a képét.',
              body, css=('epito.css',), js=('epito.js',), current='kalyhaepito/')
