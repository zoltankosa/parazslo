import json
G = [('zold-nappali', 'Zöld csempés kályha egy nagy ablakos nappaliban', 'zold', ['Zöld, sima csempék.', 'Nagy ablak, sok fény: a máz csillog.', 'A kályha a szoba közepe.']),
     ('domboru-csempe', 'Domború mintás fehér csempe az égő tűztér mellett', 'feher', ['Domború, párnás csempe közelről.', 'Mellette látszik a tűz.', 'Fényes, fehér máz.']),
     ('kekeszold-lepcso', 'Kékeszöld kályha lépcső alatt, égő tűzzel', 'kek', ['Kékeszöld máz.', 'A lépcső alatti hely is jó a kályhának.', 'Nagy üvegajtó: látszik a tűz.']),
     ('zold-mazas', 'Zöld mázas, régi formájú kályha egy világos szobában', 'zold', ['Régi forma, mai szobában.', 'Mélyzöld, változó máz.', 'Párkány és lábazat, mint régen.']),
     ('feher-domboru', 'Fehér, domború csempés kályha egy nappaliban', 'feher', ['Fehér, domború csempék.', 'Letisztult tömb.', 'Beleolvad a világos szobába.']),
     ('bezs-magas', 'Bézs kályha egy magas belterű szobában', 'bezs', ['Bézs, kőhatású felület.', 'Magas, karcsú test.', 'Magas belmagassághoz illik.']),
     ('feher-sarkos', 'Fehér, sarkos kályha nagy ablakok előtt', 'feher', ['Éles sarkok, modern forma.', 'Fehér, sima felület.', 'Az ablakok előtt is jól mutat.']),
     ('lepcsozetes', 'Lépcsőzetes, világos kályha egy nappaliban', 'bezs', ['Lépcsőzetes, ülőpadkás forma.', 'Világos, matt felület.', 'A padkán meleg ülőhely.'])]
COL = [('mind', 'Mind'), ('zold', 'Zöld'), ('feher', 'Fehér'), ('kek', 'Kék'), ('bezs', 'Bézs'), ('kedvenc', '♥ Kedvenceim')]
NAME = dict(COL)

def build(g):
    items = [{'src': '{P}assets/img/galeria/' + f + '.jpg', 'title': t, 'sub': 'Szín: ' + NAME[c].lower(), 'notes': n, 'cred': 'Gyártói referenciafotó, engedéllyel', 'url': ''} for f, t, c, n in G]
    cards = ''.join(f'''<figure class="gcard" data-c="{c}" data-id="{f}">
  <button class="plate gopen" type="button" data-i="{i}" aria-label="{t} nagyban"><img src="{{P}}assets/img/galeria/{f}.jpg" alt="{t}" loading="lazy"></button>
  <button class="heart" type="button" aria-pressed="false" aria-label="Kedvenc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6.7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg></button>
  <figcaption>{t}</figcaption>
</figure>''' for i, (f, t, c, n) in enumerate(G))
    chips = ''.join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if k == "mind" else "false"}">{n}{" <span data-favn>0</span>" if k == "kedvenc" else ""}</button>' for k, n in COL)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Galéria</p>
    <h1 class="h1">Mai <em>kályhák</em></h1>
    <p class="lead">Mai kályhák, mai szobákban. Szűrj színre, jelöld meg a kedvenceidet, és nézd meg őket közelről. Melyiket vinnéd haza?</p>
  </header>
  <div class="gtools">
    <div class="gchips" role="group" aria-label="Szűrés">{chips}</div>
    <button class="shuffle" type="button" data-shuffle><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h3c4 0 6 10 10 10h5M3 17h3c1.6 0 2.9-1.4 4-3.2M14 10.2C15.1 8.4 16.4 7 18 7h3M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>Keverd meg</button>
  </div>
  <p class="gempty" hidden>Még nincs kedvenced. Koppints a szívre egy kép sarkában.</p>
  <div class="gallery2">{cards}</div>
  <p class="cap" style="margin-top:16px">Gyártói referenciafotók (Sommerhuber, Cerampiù), engedéllyel. A régi csempék a <a href="{{P}}csempetar/" style="text-decoration:underline">Csempetárban</a> vannak.</p>
  <p style="margin-top:40px"><a class="next-ch big" href="{{P}}tanoncnaplo/"><span>Következő</span><b>Tanoncnapló</b>{g['ARROW']}</a></p>
</div>
<div class="viewer" role="dialog" aria-modal="true" aria-label="Kép nagyban">
  <div class="v-stage"><img src="" alt=""></div>
  <div class="v-side"><p class="count"></p><h2></h2><p class="v-sub"></p><h3>Mit látsz?</h3><ul></ul><p class="v-cred"></p>
    <div class="v-tools"><button type="button" data-prev aria-label="Előző">←</button><button type="button" data-next aria-label="Következő">→</button><button type="button" data-zout aria-label="Kicsinyítés">−</button><button type="button" data-zin aria-label="Nagyítás">+</button></div></div>
  <button class="v-close" type="button" aria-label="Bezárás">✕</button>
</div>
<script type="application/json" id="plates-data">{json.dumps(items, ensure_ascii=False)}</script>
{g['issue_foot']('{P}', '')}
'''
    g['page']('galeria', 'Galéria: mai kályhák – Parázsló', 'Mai cserépkályhák képekben: szűrj színre, jelöld a kedvenceidet, nézd meg közelről.',
              body, css=('pages.css',), js=('pages.js',), current='galeria/')
