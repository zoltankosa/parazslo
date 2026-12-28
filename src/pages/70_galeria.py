import json
import os
from PIL import Image
SO, CE, GY = 'Gyártói referenciafotó: Sommerhuber, engedéllyel', 'Gyártói referenciafotó: Cerampiù, engedéllyel', 'A Parázsló képgyűjtéséből, engedéllyel'
AI = 'A Parázsló képgyűjtéséből, engedéllyel. Mesterséges intelligenciával készült kép.'
# fájl, cím, szín, mit látsz, forrás
G = [
 ('majolika-barna', 'Díszes barna kályha faragott faburkolat között', 'barna', ['Kerek közepű, színes szélű csempék.', 'Fent virágváza, két oldalán nőalakok.', 'Az egész gömbölyű lábakon áll.'], GY),
 ('barokk-zold', 'Zöld, aljától tetejéig mázas kályha könyvespolcok között', 'zold', ['Zöld, sávosan lefolyó máz.', 'Lépcsőzetes, tagolt test.', 'Körben fapad, gerendás szoba.'], SO),
 ('fischer-kalyha', 'Kék virágos kályha Fischer jelzésével', 'kek', ['Kézzel festett indák az egész kályhán.', 'Középen címeres korong, alatta áttört rács.', 'A minta átfut egyik csempéről a másikra.'], GY),
 ('mezsarga', 'Mézsárga, két tömbből álló kályha', 'sarga', ['Sűrű, függőleges bordák a csempéken.', 'A máz a mélyedésekben sötétebb.', 'Alacsony elülső tömb, mögötte magasabb.'], SO),
 ('zold-bezs-ives', 'Krémszínű kályha zöld párkányokkal', 'bezs', ['Íves tükrű csempék, némelyiken levélminta.', 'Zöld párkány és néhány zöld csempe.', 'Balra alacsony padka.'], GY),
 ('zold-nappali', 'Zöld csempés kályha egy nagy ablakos nappaliban', 'zold', ['Zöld, sima csempék.', 'Nagy ablak, sok fény: a máz csillog.', 'A kályha a szoba közepe.'], SO),
 ('oroszlanos', 'Oroszlánfejes, színes mázú díszkályha', 'bezs', ['Két oroszlánfej az ajtó két oldalán.', 'Fent női arckép ovális keretben.', 'Oszlopok, madarak, halvány színek.'], GY),
 ('fischer-cimer', 'Festett címer egy kályha közepén', 'kek', ['Kilencágú korona, alatta madár a nádasban.', 'Domború keret görög mintával.', 'Alul a felirat: Fischer J. Budapest.'], GY),
 ('teglakalyha', 'Téglakályha sütővel és padkával', 'tegla', ['Lekerekített élű téglák, íves párkány.', 'Alul a tűztér, fölötte egy második üvegajtó.', 'Balra alacsony padka.'], GY),
 ('kek-viragos', 'Fehér kályha kék virágmintával', 'kek', ['Domború minta, kézzel kiemelt kék részek.', 'Kék párkány és kék szegély.', 'Mellette padka, párnával.'], SO),
 ('kek-viragos-reszlet', 'A kék virágminta közelről', 'kek', ['Apró függőleges rovátkák a háttérben.', 'Négy csempéből áll össze egy minta.', 'Fent kék szalag a párkányon.'], SO),
 ('rokoko-feher', 'Fehér kályha csipkés oromzattal', 'feher', ['Magas, áttört hatású csúcsdísz.', 'Középen domború virágváza.', 'A sarkokon virágos csíkok.'], GY),
 ('konyhai-zold', 'Zöld kályha és tűzhely egy sarokban', 'zold', ['Matt zöld csempék.', 'Kovácsolt hatású vasajtók.', 'Kályha és tűzhely egy sorban.'], SO),
 ('kekeszold-lepcso', 'Kékeszöld kályha lépcső alatt, égő tűzzel', 'kek', ['Kékeszöld máz.', 'A lépcső alatti hely is jó a kályhának.', 'Nagy üvegajtó: látszik a tűz.'], SO),
 ('szallodai-kek', 'Kékkel festett, háromszintes kályha egy étteremben', 'kek', ['Festett virágvázák és csavart oszlopok.', 'Arcképes mezők az oldalán.', 'Alul két boltív, tele tűzifával.'], GY),
 ('fekete-mintas', 'Fekete, mintás kályha két tér között', 'fekete', ['Sötét máz, sűrű virágminta.', 'Sárgaréz ajtók.', 'Az étkező és a nappali közé épült.'], GY),
 ('sarga-hengeres', 'Hengeres kályha sárga párkánnyal', 'sarga', ['Domború fehér minta, sárga virágsorral.', 'Kör alakú test, körbefutó pad.', 'Jobbra külön tűztér.'], SO),
 ('sarga-reszlet', 'A sárga párkány és a minta közelről', 'sarga', ['Fényes sárga máz a párkányon.', 'Festett és festetlen virágok egymás alatt.', 'Jól látszanak a fugák.'], SO),
 ('barna-parkanyos', 'Fehér, lépcsős kályha sötétbarna párkányokkal', 'feher', ['Három különböző magas tömb.', 'Íves tükrű, fehér csempék.', 'Hosszú padka sötétbarna fedlappal.'], GY),
 ('zold-mazas', 'Zöld mázas, régi formájú kályha egy világos szobában', 'zold', ['Régi forma, mai szobában.', 'Mélyzöld, változó máz.', 'Párkány és lábazat, mint régen.'], CE),
 ('fekvohely', 'Fehér téglakályha fekvőhellyel', 'tegla', ['A kályha tetején ágynyi hely.', 'Fehérre festett, rovátkolt téglák.', 'Domború díszek a kéményen.'], GY),
 ('szakallas-kandallo', 'Fehér csempekandalló szakállas arccal', 'feher', ['Faragott hatású arc a nyílás fölött.', 'Kupolás, bordázott tető.', 'Csigák, gyöngysorok, virágok.'], GY),
 ('ives-feher', 'Elefántcsontszínű, íves kályha', 'feher', ['Sima csempék, hajlított homlokfal.', 'Mintás párkány három magasságban.', 'Az ajtó is követi az ívet.'], GY),
 ('teglavoros-padkas', 'Téglavörös sarokkályha padkával', 'barna', ['Téglavörös és homokszínű csempék.', 'Ívelt háttámla és ülőpad.', 'Elöl nagy üvegajtó.'], SO),
 ('domboru-csempe', 'Domború mintás fehér csempe az égő tűztér mellett', 'feher', ['Domború, párnás csempe közelről.', 'Mellette látszik a tűz.', 'Fényes, fehér máz.'], SO),
 ('ontottvas', 'Magas, emeletes öntöttvas kályha', 'fekete', ['Nem csempe, hanem öntöttvas.', 'Áttört ajtók, közöttük üres fülkék.', 'Négy hajlított lábon áll.'], GY),
 ('freskos-kek', 'Kékes, kerek kályha egy festett fal előtt', 'kek', ['Vízszintesen hullámzó felület.', 'Karcsú, kerek test.', 'Mögötte régi falfestés.'], SO),
 ('bezs-magas', 'Bézs kályha egy magas belterű szobában', 'bezs', ['Bézs, kőhatású felület.', 'Magas, karcsú test.', 'Magas belmagassághoz illik.'], CE),
 ('kovirag', 'Kőkandalló kövekből kirakott virágcsokorral', 'tegla', ['Kövekből kirakott váza és ágak.', 'A virágok kerek kavicsok.', 'Ez kandalló, nem cserépkályha.'], GY),
 ('parasztszoba', 'Fehér, áttört csempés kályha parasztszobában', 'feher', ['Áttört, virágos csempék.', 'Hullámos sarokelemek.', 'Fekete vasállványon áll.'], AI),
 ('zold-reszlet', 'Zöld, folyatott máz közelről', 'zold', ['A máz sávokban futott le.', 'Az éleken sárgásabb, a mélyben sötétebb.', 'Párkány, nyak és lábazat ugyanabban a mázban.'], SO),
 ('barna-kerekes', 'Barna mázas kályhák kerekeken', 'barna', ['Két kisebb kályha, gurítható kerettel.', 'Balra virágos, jobbra téglamintás csempék.', 'Öntött ajtók: lófej és tölgylevél.'], GY),
 ('kagylos-ablak', 'Fehér, kerek kályha kagylódíszes ablakoknál', 'feher', ['Apró domborulatok az egész felületen.', 'Kerek test, kerek párkány.', 'Elöl üveglap védi a parkettát.'], SO),
 ('feher-domboru', 'Fehér, domború csempés kályha egy nappaliban', 'feher', ['Fehér, domború csempék.', 'Letisztult tömb.', 'Beleolvad a világos szobába.'], SO),
 ('szurke-sipos', 'Szürke kályha sarki üveggel és fatárolóval', 'fekete', ['Bordás csempék, matt szürke felület.', 'Két oldalról látszik a tűz.', 'Mellette fekete fatároló.'], SO),
 ('indas-bezs', 'Krémszínű kályha domború indákkal', 'bezs', ['Hajladozó indák keretezik az ajtót.', 'Fent és lent áttört rácsok.', 'Körben széles padka.'], GY),
 ('papagajos', 'Fehér, kerek kályha madaras tapéta előtt', 'feher', ['Sima, fényes, fehér máz.', 'Egyszerű forma a mozgalmas falnál.', 'Lekerekített üvegajtó.'], SO),
 ('sotetbarna', 'Sötétbarna, matt kályha', 'barna', ['Nagy, álló csempék.', 'Matt, diószínű felület.', 'A test a padló fölött lebeg.'], SO),
 ('zold-hattamla', 'Zöld háttámlás kályha paddal', 'zold', ['Szövethez hasonló felület.', 'Ferde háttámla, elé ülőpad.', 'Fehér tűztér a jobb oldalon.'], SO),
 ('sarok-feher', 'Magas, fehér kályha egy szoba sarkában', 'feher', ['Kihajló párkány és lábazat.', 'Sima, négyzetes csempék.', 'Enyhén ívelt oldalak.'], GY),
 ('telikert-zold', 'Zöld, steppelt háttámlás kályhapad', 'zold', ['A csempe olyan, mint a varrott bőr.', 'A pad fölött meleg háttámla.', 'Nagy ablak a havas dombokra.'], SO),
 ('kokandallo', 'Terméskő kandalló boltíves nyílással', 'tegla', ['Kövekből rakott boltív, közepén zárókő.', 'Fölötte vastag fagerenda.', 'Ez kandalló, nem cserépkályha.'], GY),
 ('faburkolat-zold', 'Szürkészöld, kerek kályha faburkolatos teremben', 'zold', ['Sima, fényes, szürkészöld máz.', 'Karcsú henger fém lábazaton.', 'Fa fal, fa padló, egyetlen szék.'], SO),
 ('feher-sarkos', 'Fehér, sarkos kályha nagy ablakok előtt', 'feher', ['Éles sarkok, modern forma.', 'Fehér, sima felület.', 'Az ablakok előtt is jól mutat.'], SO),
 ('lepcsozetes', 'Lépcsőzetes, világos kályha egy nappaliban', 'bezs', ['Lépcsőzetes, ülőpadkás forma.', 'Világos, matt felület.', 'A padkán meleg ülőhely.'], SO)]
COL = [('mind', 'Mind'), ('zold', 'Zöld'), ('kek', 'Kék'), ('sarga', 'Sárga'), ('feher', 'Fehér'), ('bezs', 'Bézs'), ('barna', 'Barna'), ('fekete', 'Fekete'), ('tegla', 'Tégla, kő'), ('kedvenc', '♥ Kedvenceim')]
KDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'img', 'galeria', 'k')
SIZE = {x[0]: Image.open(os.path.join(KDIR, x[0] + '.jpg')).size for x in G}
NAME = dict(COL)

def build(g):
    items = [{'src': '{P}assets/img/galeria/' + f + '.jpg', 'title': t, 'sub': ('Anyag: ' if c == 'tegla' else 'Szín: ') + NAME[c].lower(), 'notes': n, 'cred': cr, 'url': ''} for f, t, c, n, cr in G]
    cards = ''.join(f'''<figure class="gcard" data-c="{c}" data-id="{f}">
  <button class="plate gopen" type="button" data-i="{i}" aria-label="{t} nagyban"><img src="{{P}}assets/img/galeria/k/{f}.jpg" alt="{t}" width="{SIZE[f][0]}" height="{SIZE[f][1]}" loading="lazy" decoding="async"></button>
  <button class="heart" type="button" aria-pressed="false" aria-label="Kedvenc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6.7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg></button>
  <figcaption>{t}</figcaption>
</figure>''' for i, (f, t, c, n, cr) in enumerate(G))
    chips = ''.join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if k == "mind" else "false"}">{n}{" <span data-favn>0</span>" if k == "kedvenc" else ""}</button>' for k, n in COL)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Galéria</p>
    <h1 class="h1">Kályhák <em>képekben</em></h1>
    <p class="lead">Régi díszkályhák, mai formák, tégla és kő: {len(G)} kép. Szűrj színre, jelöld meg a kedvenceidet, és nézd meg őket közelről. Melyiket vinnéd haza?</p>
  </header>
  <div class="gtools">
    <div class="gchips" role="group" aria-label="Szűrés">{chips}</div>
    <button class="shuffle" type="button" data-shuffle><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h3c4 0 6 10 10 10h5M3 17h3c1.6 0 2.9-1.4 4-3.2M14 10.2C15.1 8.4 16.4 7 18 7h3M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>Keverd meg</button>
  </div>
  <p class="gempty" hidden>Még nincs kedvenced. Koppints a szívre egy kép sarkában.</p>
  <div class="gallery2">{cards}</div>
  <p class="cap" style="margin-top:16px">Gyártói referenciafotók (Sommerhuber, Cerampiù) és képek a Parázsló gyűjtéséből, engedéllyel. A forrást a nagy kép mellett találod. A régi csempék a <a href="{{P}}csempetar/" style="text-decoration:underline">Csempetárban</a> vannak.</p>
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
    g['page']('galeria', 'Galéria: kályhák képekben – Parázsló', 'Régi és mai cserépkályhák képekben: szűrj színre, jelöld a kedvenceidet, nézd meg közelről.',
              body, css=('pages.css',), js=('pages.js',), current='galeria/')
