"""II. fejezet: félbevágott cserépkályha tusvonallal. Minden réteg egy SVG-ben, az állapotot a kalyha.js adja."""


def poly(pts, close=True, b=.012):
    d = f'M{pts[0][0]} {pts[0][1]}'; p = pts + ([pts[0]] if close else [])
    for i in range(len(p) - 1):
        (a, c), (e, f) = p[i], p[i + 1]; dx, dy = e - a, f - c; k = b * (1 if i % 2 else -1)
        d += f'C{a + dx / 3 - dy * k:.1f} {c + dy / 3 + dx * k:.1f} {a + dx * 2 / 3 - dy * k:.1f} {c + dy * 2 / 3 + dx * k:.1f} {e} {f}'
    return d


def rect(x, y, w, h): return poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)])
def L(d, w=2.6, x=''): return f'<path class="k" d="{d}" stroke-width="{w}" {x}/>'
def F(d, c='', x=''): return f'<path class="{c}" d="{d}" {x}/>'
def P(n, inner, x=''): return f'<g class="p p{n}" {x}>{inner}</g>'


WIND = 'M212 372C222 360 251 366 251 344C251 322 238 320 212 319C186 318 173 318 173 297C173 276 188 273 212 272C238 271 251 270 251 249C251 228 238 226 212 225C186 224 173 222 173 202C173 184 190 182 212 182C236 182 240 176 240 158C240 120 250 112 280 111C320 110 347 104 347 70L347 -30'
STRAIGHT = 'M212 372C214 320 210 250 214 200C218 176 240 176 240 158C240 120 250 112 280 111C320 110 347 104 347 70L347 -30'
SPOTS = [(347, 300, 'Kémény'), (190, 484, 'Lábazat'), (212, 410, 'Ajtó'), (212, 432, 'Tűztér'), (212, 280, 'Füstjárat'), (115, 320, 'Csempék'), (187, 156, 'Párkány és füstcső')]


def svg(play=True, extra=''):
    o = '''<defs><radialGradient id="kl-g"><stop offset="0" stop-color="#F2A65A" stop-opacity=".62"/><stop offset="1" stop-color="#F2A65A" stop-opacity="0"/></radialGradient>
<radialGradient id="kl-h"><stop offset="0" stop-color="#E8843A" stop-opacity=".6"/><stop offset="1" stop-color="#E8843A" stop-opacity="0"/></radialGradient>
<linearGradient id="kl-s" gradientUnits="userSpaceOnUse" x1="0" y1="372" x2="0" y2="0"><stop offset="0" stop-color="#FFB35C"/><stop offset=".6" stop-color="#C9A98A"/><stop offset="1" stop-color="#9A968F"/></linearGradient>
<clipPath id="kl-w"><path d="M36 22H132V122H36Z"/></clipPath></defs>'''
    # ablak
    o += F(rect(36, 22, 96, 100), 'sky') + '<g clip-path="url(#kl-w)"><path class="snow" d="M36 122V106C54 84 74 84 80 96C92 80 116 86 136 104V122Z"/><g class="moon"><path d="M98 40a20 20 0 1 0 14 32a24 24 0 0 1-14-32z"/><circle cx="54" cy="46" r="1.6"/><circle cx="66" cy="92" r="1.6"/><circle cx="118" cy="98" r="1.6"/><circle cx="50" cy="108" r="1.6"/></g><circle class="sun" cx="92" cy="112" r="30"/></g>'
    o += L(rect(28, 14, 96, 100)) + L('M76 14C77 48 75 80 76 114M28 64C60 63 92 65 124 64', 2)
    o += '<ellipse class="warm" cx="184" cy="320" rx="190" ry="220" fill="url(#kl-h)"/>'
    # tervrajz
    if play: o += '<g class="plan"><path d="M326 0V500M368 0V500M72 470H302V500H72ZM84 170H290V470H84ZM72 145H302V163H72Z"/></g>'
    o += P(1, F(rect(334, -30, 42, 532), 'brk2') + L('M326 -30C327 60 325 88 326 98M326 124C327 250 325 380 326 500M368 -30C366 160 369 340 368 500') + L('M326 40H346M348 74H368M326 170H344M350 214H368M326 268H346M348 330H368M326 392H344M350 446H368', 1.6, 'opacity=".5"'))
    o += P(2, F(rect(80, 476, 230, 30), 'stone') + L(rect(72, 470, 230, 30)))
    o += P(4, F('M156 350H268V470H156Z', 'back') + F('M150 350H162V470H150ZM262 350H274V470H262ZM162 460H262V470H162Z', 'brk') + L('M150 470C151 430 149 390 150 350L162 350V470M274 470C273 430 275 390 274 350L262 350V470M162 460C194 458 230 461 262 460', 2.2))
    o += P('5a', F('M156 164H268V352H156Z', 'back') + F('M150 164H162V352H150ZM262 164H274V352H262Z', 'brk') + L('M150 352C151 290 149 230 150 164M162 352V164M274 352C273 290 275 230 274 164M262 352V164', 2.2))
    for i, (x, y) in enumerate([(162, 340), (184, 292), (162, 244), (184, 196)]):
        o += P('5b', F(rect(x + 3, y + 3, 78, 11), 'brk') + L(rect(x, y, 78, 11), 2.2), f'style="--d:{i * 170}ms"')
    # füst
    o += f'<path class="stream" d="{WIND}"/><path class="smoke" d="{WIND}"/>' + (f'<path class="route" d="{WIND}"/><path class="wrong" d="{STRAIGHT}"/>' if play else '')
    o += '<ellipse class="glow" cx="212" cy="404" rx="190" ry="170" fill="url(#kl-g)"/>'
    # hamu, fa, láng
    o += '<g class="ash">' + F('M168 462C180 446 206 452 216 446C232 442 250 452 258 462Z', 'ashf') + L('M164 460C178 442 204 450 214 443C232 438 250 450 258 460', 2.2) + '</g>'
    o += '<g class="logs">' + ''.join(F(rect(x, y, w, h), 'log') + L(rect(x - 2, y - 2, w, h), 2) for x, y, w, h in [(172, 440, 38, 18), (214, 440, 38, 18), (190, 422, 42, 16)]) + L('M184 416L206 404M200 418L226 402M222 416L240 408', 2.4) + '</g>'
    o += '<g class="flame"><g><path d="M196 412C188 388 206 382 202 360C220 372 224 384 220 396C228 390 230 382 228 376C240 390 238 402 230 412Z" fill="#E8602C"/><path d="M206 411C202 396 212 392 210 380C220 390 222 400 218 411Z" fill="#FFD58A"/><path d="M193 412C184 386 204 380 199 356C220 368 224 382 219 394C227 388 229 380 227 372C242 388 240 402 230 412" fill="none" stroke="#F3E8D6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>'
    # csempék alulról felfelé
    for r in range(5):
        y = 168 + (4 - r) * 60
        o += P(6, F(rect(89, y + 5, 60, 55), 'tile') + F(rect(279, y + 4, 14, 54), 'tile') + f'<circle class="dish" cx="121" cy="{y + 33}" r="19"/>' + L(rect(84, y, 62, 57)) + L(f'M97 {y + 29}C98 {y + 9} 131 {y + 8} 133 {y + 28}C134 {y + 49} 99 {y + 50} 97 {y + 29}C98 {y + 18} 112 {y + 15} 118 {y + 22}', 2) + L(rect(275, y, 15, 57), 2), f'style="--d:{r * 130}ms"')
    o += P(7, F(rect(80, 150, 226, 17), 'stone') + L(rect(72, 145, 230, 18)) + L('M228 145C229 112 236 98 262 98L326 98M252 145C252 128 256 124 272 124L326 124'))
    # ajtó: csukva (átlátszó) és nyitva
    o += P(3, '<g class="d-shut">' + L(rect(158, 360, 108, 98), 3) + L('M166 368C200 366 230 369 258 368M258 368V432M166 368V432M166 432H258M182 446H202M210 446H242', 1.8) + '</g><g class="d-open">' + F('M160 366L118 382V470L160 456Z', 'iron') + L('M156 362L112 379C111 410 113 440 112 468L156 454C157 424 155 394 156 362Z') + L('M124 408C130 394 144 392 146 404C145 418 128 424 124 408Z', 2) + '</g>')
    # hőhullámok, macska
    o += '<g class="waves">' + ''.join(f'<path d="M{x} {y}C{x - 12} {y + 12} {x + 8} {y + 22} {x - 6} {y + 38}"/><path opacity=".45" d="M{x - 18} {y + 6}C{x - 28} {y + 16} {x - 12} {y + 24} {x - 24} {y + 36}"/>' for x, y in ((58, 206), (48, 280), (60, 354))) + '</g>'
    o += '<g class="cat">' + F('M10 500C2 470 24 448 48 456C66 448 82 462 76 482C74 494 66 500 58 500Z', 'catf') + L('M4 498C-4 464 22 442 44 452L45 438L55 447L67 440L69 456C76 468 70 482 56 482C46 482 40 474 42 466M4 498C14 504 48 503 58 496C64 490 56 484 46 488C36 491 24 492 18 486') + L('M50 462C52 464 55 464 57 462M61 462C63 464 65 463 66 461', 1.6) + '</g>'
    o += L('M-300 501C-100 500 20 499 72 500M302 500C330 502 500 499 700 501')
    if not play:
        o += '<g class="ember"><circle r="15" opacity=".25"/><circle r="8"/></g>' if not extra else extra
        return f'<svg class="kl-svg" viewBox="0 0 390 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Félbevágott cserépkályha: a füst a tűztértől négy terelőlap között kanyarogva jut a kéménybe">{o}</svg>'
    # gyufa
    o += '<g class="match" role="button" tabindex="-1" aria-label="Gyufa: meggyújtom a gyújtóst"><circle cx="286" cy="418" r="46" fill="transparent"/><circle class="m-r" cx="300" cy="428" r="28"/><path d="M250 398L300 428" stroke="#F0D3A2" stroke-width="6" stroke-linecap="round"/><path class="m-f" d="M250 400C236 396 240 382 236 370C252 376 260 388 256 398Z" fill="#FFD58A"/><circle cx="251" cy="398" r="4.5" fill="#B0102A"/></g>'
    # két út, amit a rajzon lehet megérinteni
    def card(way, x, w, path, head, label, name):
        cx = x + w / 2
        return (f'<g data-way="{way}" role="button" tabindex="0" aria-label="{name}"><rect class="pk-hit" x="{x}" y="112" width="{w}" height="350" rx="10"/>'
                f'<path class="pk-path" d="{path}"/><path class="pk-head" d="{head}"/><rect class="pk-pill" x="{cx - 66}" y="126" width="132" height="44" rx="22"/><text x="{cx}" y="154">{label}</text></g>')
    o += '<g class="pick">' + card('straight', 74, 136, 'M184 352L184 196', 'M172 208L184 190L196 208', 'Egyenes', 'Egyenesen fel menjen a füst') + card(
        'wind', 214, 136, 'M238 352C238 330 262 332 262 312C262 294 232 298 232 278C232 260 262 264 262 244C262 226 232 230 232 210L232 196', 'M220 208L232 190L244 208', 'Kanyargós', 'Kanyarogva menjen a füst') + '</g>'
    o += ''.join(f'<g class="spot" data-s="{i}" role="button" tabindex="-1" aria-label="{n} felépítése"><circle cx="{x}" cy="{y}" r="36" fill="transparent"/><circle class="s1" cx="{x}" cy="{y}" r="28"/><circle class="s2" cx="{x}" cy="{y}" r="18"/><path d="M{x - 7} {y}H{x + 7}M{x} {y - 7}V{y + 7}"/></g>' for i, (x, y, n) in enumerate(SPOTS))
    return f'<svg class="kl-svg" viewBox="0 0 390 520" preserveAspectRatio="xMidYMax meet" role="group" aria-label="Félbevágott cserépkályha, amelyet te építesz fel">{o}</svg>'


def html(arrow):
    return f'''<section class="kl-sec" id="kalyha" aria-labelledby="act2-title">
  <div class="wrap">
    <div class="act-head grid">
      <p class="label ink">II. fejezet · Hogyan működik</p>
      <div class="act2-title"><h2 class="h2" id="act2-title">Építsd fel,<br><em>aztán gyújts be.</em></h2>
      <p class="sub">Egy este és egy reggel a kályha mellett. A végén tudni fogod, miért fűt még másnap is.</p></div>
    </div>
  </div>
  <div class="kl" data-mood="nap" data-phase="build">
    <div class="kl-in">
      <ol class="kl-ph" aria-label="Lépések"><li class="on">Építés</li><li>Tűz</li><li>Egy éjszaka</li></ol>
      <div class="kl-scene">{svg()}</div>
      <div class="kl-tx" aria-live="polite"><h3></h3><p></p></div>
      <div class="kl-ct">
        <div data-c="dots"><div class="kl-dots" aria-hidden="true">{'<i></i>' * 7}<span></span></div></div>
        <div data-c="go" hidden><button class="kl-btn" type="button" data-go></button></div>
        <div data-c="wood" class="kl-row" hidden><button type="button" data-wood="szaraz"><b>Száraz bükk</b><i>két nyáron át száradt</i></button><button type="button" data-wood="friss"><b>Friss fa</b><i>ősszel vágták</i></button><button type="button" data-wood="festett"><b>Festett deszka</b><i>régi ablakkeret</i></button></div>
        <div data-c="match" hidden><button class="kl-lk" type="button" data-light>Inkább koppintok</button></div>
        <div data-c="day" hidden>
          <div class="kl-curve"><svg viewBox="0 0 342 92" preserveAspectRatio="none" aria-hidden="true"><path class="c-fire"/><path class="c-heat"/><path class="c-all"/><path class="c-line"/></svg><span class="c-dot" aria-hidden="true"></span>
          <input type="range" min="0" max="12" step="1" value="0" aria-label="Hány órája gyújtottál be"></div>
          <div class="kl-lab" aria-hidden="true"><span style="left:0">Begyújtás</span><span style="left:25%">Kialszik</span><span style="left:41.7%">Éjfél</span><span style="right:0">Reggel</span></div>
          <button class="kl-btn" type="button" data-next></button>
        </div>
      </div>
    </div>
  </div>
  <div class="wrap"><p class="kl-note"><span class="k1"></span>a tűz <span class="k2"></span>a csempe melege · Szemléltető görbe, nem mérés.</p>
  <a class="next-line" href="#csempe"><span>Következik · III. fejezet</span>Milyen szép lehet <i aria-hidden="true">↓</i></a></div>
</section>'''
