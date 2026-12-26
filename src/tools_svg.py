"""Szerszámok és anyagok tusvonallal, egy közös, kártyáról kártyára futó asztalvonalon.
A színfolt mindig a tárgy saját körvonala, kicsit elcsúsztatva, ezért az arányok nem csúszhatnak szét.
Lista és használat: MKIK Kályhás jegyzet 2.2–2.3 és 5.1; formák: Ofen- und Keramikmuseum Velten, Karl Dahm (Ofensetzer-készlet)."""
import math

SRC = 'https://mkik.hu/download/125/kalyhas-jegyzet'
SRC2 = 'https://okmhb.de/objekt-des-monats-maerz-2023/'
R, O, G, C, S, B, V = '#B0102A', '#E5A53A', '#4F7F6C', '#D9734A', '#DCCDB2', '#BFD0CB', '#8FA59B'


def P(*pts, z=True):
    """Sokszög kézzel húzott, alig ívelt élekkel."""
    n = len(pts); d = f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
    for i in range(n if z else n - 1):
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % n]; b = .012 * (1 if i % 2 else -1)
        d += f'Q{(x1 + x2) / 2 - (y2 - y1) * b:.1f} {(y1 + y2) / 2 + (x2 - x1) * b:.1f} {x2:.1f} {y2:.1f}'
    return d + ('Z' if z else '')


def E(cx, cy, rx, ry=None):
    ry = ry or rx
    return f'M{cx - rx} {cy}A{rx} {ry} 0 1 1 {cx + rx} {cy}A{rx} {ry} 0 1 1 {cx - rx} {cy}Z'


def coil():
    d = ''
    for k, (dx, dy) in enumerate(((0, 0), (5, -4), (-4, 3), (3, 6), (-6, -3))):
        d += E(108 + dx, 128 + dy, 58 - k * 1.5, 56 - k * 1.5)
    return d


def dots(pts): return ''.join(f'M{x} {y}h.1' for x, y in pts)


# (név, leírás, [(szín, körvonal), …], [részletvonalak], elforgatás)
TOOLS = [
    ('Kályháskalapács', 'Hegyes vége leveri a kapcsokat és kiszedi a bélést, a lapos téglát és cserepet farag.',
     [(O, 'M34 176Q30 184 36 194L62 193L230 168L228 146Q140 158 60 172Z'), (V, 'M230 196L262 196L259 146Q258 122 246 98Q234 74 222 34Q219 28 216 36Q216 78 224 106Q230 128 230 150Z')], ['M60 172Q57 184 62 193', 'M231 180L261 180', 'M230 146Q244 140 259 146'], ''),
    ('Kőműveskalapács', 'Lapos, éles vége téglát tör, a tompa helyére ütögeti.',
     [(O, 'M34 178Q30 186 36 196L64 194L190 172L188 150Q120 162 62 174Z'), (V, 'M186 196L224 196L222 118Q224 92 246 56L238 48Q202 76 190 112Z')], ['M187 180L223 180', 'M189 146Q206 140 222 146', 'M232 62L242 70'], ''),
    ('Kályháskés', 'Acélpenge, nyél nélkül. Kalapáccsal ütve levágja a csempe védőszegélyét.',
     [(V, 'M40 128L282 128L282 180L190 180Q184 150 160 150Q136 150 130 180L40 180Z')], ['M52 128L52 180', 'M270 128L270 180', 'M70 140L108 140'], 'rotate(-17 160 150) translate(0 -24)'),
    ('Lyukasztó', 'Hegyes acél, 10–15 centis. Kalapáccsal ütve vágja a csempét.',
     [(R, 'M52 136Q46 148 52 160L214 160L214 136Z'), (V, 'M214 136L252 142L280 148L252 154L214 160Z')], ['M52 148L214 148', 'M252 142L252 154'], 'rotate(-24 160 148) translate(0 -8)'),
    ('Kályhásfogó', 'Lecsípi a kályhásdrótot, és a csempe bordájára illeszti a kapcsot.',
     [(G, 'M150 84Q124 70 124 44Q126 18 156 16L157 26Q142 30 142 46Q144 62 168 72Q176 84 172 96Q198 140 208 192Q202 200 194 194Q180 140 152 104Z'),
      (G, 'M170 84Q196 70 196 44Q194 18 164 16L163 26Q178 30 178 46Q176 62 152 72Q144 84 148 96Q122 140 112 192Q118 200 126 194Q140 140 168 104Z')], [E(160, 87, 6), 'M130 28L147 32', 'M190 28L173 32'], ''),
    ('Véső', 'Fémszerszám, 25–30 centis. Helyet nyit a füstcső bekötésének.',
     [(V, 'M44 136L58 134L58 164L44 162Z'), (V, 'M58 138L224 138L268 130L274 130L274 168L268 168L224 160L58 160Z')], ['M262 131L262 167', 'M58 149L222 149'], 'rotate(-20 160 150) translate(0 -2)'),
    ('Gumikalapács', 'Kemény, de rugalmas fej. Szintbe üti a fedőcsempéket.',
     [(O, 'M150 104L170 104L172 196L148 196Z'), (G, 'M96 44Q88 74 96 104L224 104Q232 74 224 44Z')], ['M112 44Q104 74 112 104', 'M208 44Q216 74 208 104'], ''),
    ('Kőműveskanál', 'Téglakályhához, lábazathoz és kemencéhez.',
     [(V, 'M36 188L148 138Q160 148 158 192Q96 200 36 188Z'), (R, 'M206 118Q214 102 232 98L282 92Q292 96 288 106Q286 114 276 116L222 126Q210 128 206 118Z')], ['M150 164Q172 160 176 138Q180 122 206 118', 'M156 172Q182 168 184 142Q188 130 210 125', 'M228 99Q224 112 230 124'], ''),
    ('Talpas derékszög', 'Talpa a csempe élének fekszik. Megmutatja, pontos-e a sarok.',
     [(S, P((70, 26), (96, 26), (96, 164), (70, 164))), (O, P((52, 164), (272, 164), (272, 196), (52, 196))), (G, P((52, 164), (74, 146), (294, 146), (272, 164))), (G, P((272, 164), (294, 146), (294, 178), (272, 196)))], [''.join(f'M96 {y}h{-12 if k % 5 == 0 else -7}' for k, y in enumerate(range(38, 144, 9)))], ''),
    ('Vízmérték', 'Beállítja a függőlegest és a vízszintest.',
     [(G, P((26, 150), (294, 150), (294, 196), (26, 196))), (O, 'M134 156L186 156Q190 164 186 172L134 172Q130 164 134 156Z')], [P((38, 150), (38, 196), z=False), P((282, 150), (282, 196), z=False), 'M150 156L150 172M170 156L170 172', E(160, 164, 7, 5), E(66, 173, 13), 'M61 162L61 184M71 162L71 184', E(254, 173, 13), 'M243 168L265 168M243 178L265 178'], ''),
    ('Colstok', 'Összehajtható mérce a hosszméréshez.',
     [(O, P((44, 192), (88, 70), (102, 75), (58, 197))), (O, P((88, 74), (102, 69), (146, 191), (132, 196))), (O, P((132, 192), (176, 70), (190, 75), (146, 197))), (O, P((176, 74), (190, 69), (234, 191), (220, 196))), (O, P((220, 192), (264, 70), (278, 75), (234, 197)))],
     [E(95, 78, 3), E(139, 188, 3), E(183, 78, 3), E(227, 188, 3)] + [f'M{x0 + t * 5.2:.1f} {172 - t * 14.4:.1f}l7 2.5' for x0 in (52, 140, 228) for t in range(6)], ''),
    ('Alumínium jelölő', 'Benedvesítve a csempe mázán is nyomot hagy.',
     [(B, 'M60 138L226 138L262 150L226 162L60 162Q54 150 60 138Z')], ['M226 138Q220 150 226 162', 'M60 150L222 150'], 'rotate(28 160 150) translate(-10 -2)'),
    ('Csiszolókő', 'Durva szemcséjű kő, 20×12×3 centis. A csempe élét csiszolja.',
     [(V, P((38, 150), (128, 92), (284, 116), (208, 180))), (G, P((38, 150), (208, 180), (208, 200), (38, 168))), (G, P((208, 180), (284, 116), (284, 136), (208, 200)))],
     [dots([(96, 138), (126, 118), (150, 146), (178, 128), (206, 150), (228, 126), (142, 106), (184, 158), (110, 152), (248, 122), (166, 114), (74, 146)])], 'translate(0 -4)'),
    ('Rakóléc', 'Egyenesen tartja a falat, amíg a csempesor rögzül. Háromszögű drótkapocs fogja oda.',
     [(O, P((20, 160), (216, 160), (216, 196), (20, 196)))], ['M32 172Q90 168 130 174T206 172', 'M40 185Q100 182 150 186T208 184', 'M236 193L266 134L298 193Z'], ''),
    ('Gyökérkefe', 'Kemény növényi szálú kefe a tisztításhoz.',
     [(C, 'M50 138Q52 112 84 108L236 108Q268 112 270 138L270 146L50 146Z'), (S, 'M62 146L258 146L266 196L54 196Z')], [''.join(f'M{x} 146L{x + (x - 160) * .05:.1f} {188 + (x % 3) * 3}' for x in range(74, 254, 11))], ''),
    ('Keverőláda', 'Ebben készül a habarcs. Ötven-hatvan liter fér bele.',
     [(S, P((40, 112), (280, 112), (252, 196), (68, 196))), (C, 'M58 112Q84 84 118 92Q140 66 172 80Q206 68 224 92Q250 90 262 112Z')], ['M34 104L286 104L286 114L34 114Z', 'M100 114L112 196M160 114L160 196M220 114L208 196'], ''),
]

MATERIALS = [
    ('Kályhacsempe', 'Hátul üreges. A bordák közé kerül a bélés, a bordákra a drótkapocs.',
     [(G, P((84, 40), (236, 40), (236, 192), (84, 192))), (C, P((104, 60), (216, 60), (216, 172), (104, 172)))], [P((116, 72), (204, 72), (204, 160), (116, 160)), 'M104 60L116 72M216 60L204 72M216 172L204 160M104 172L116 160', 'M130 100Q160 92 188 100M130 124Q160 116 188 124'], ''),
    ('Samott', 'Tűzálló kerámia. Téglából, idomból és takarólapból épül belőle a tűztér.',
     [(O, P((34, 142), (92, 112), (268, 112), (214, 142))), (C, P((34, 142), (214, 142), (214, 196), (34, 196))), (C, P((214, 142), (268, 112), (268, 164), (214, 196)))], [dots([(62, 162), (92, 178), (124, 160), (152, 180), (184, 164), (76, 184), (168, 152), (108, 126), (168, 124), (222, 122)])], ''),
    ('Agyag', 'Vízzel formázható, száradva megszilárdul. Ebből készül az agyaghabarcs.',
     [(C, 'M52 196Q38 162 72 148Q74 112 116 112Q134 78 176 88Q214 88 222 124Q264 128 266 162Q278 184 262 196Z')], ['M72 148Q92 146 104 156', 'M116 112Q136 114 144 128', 'M222 124Q206 126 200 140', 'M128 170Q160 158 190 172', 'M146 100Q160 96 172 102'], ''),
    ('Homok', 'Soványítja az agyagot. Kevésbé zsugorodik és reped tőle a habarcs.',
     [(O, 'M34 196Q92 168 128 118Q152 84 170 92Q192 104 214 144Q240 178 290 196Z')], [dots([(150, 118), (168, 110), (184, 136), (140, 146), (164, 150), (200, 160), (118, 166), (150, 176), (184, 178), (222, 180), (92, 184), (250, 188), (128, 188)]), 'M170 92Q160 128 176 156'], ''),
    ('Hódfarkú cserép', 'Lapos tetőcserép. Darabjait agyagba ágyazva bélelik és ékelik a csempét.',
     [(C, 'M70 34L158 34L158 150Q154 188 114 194Q74 188 70 150Z'), (R, P((186, 122), (262, 112), (272, 158), (238, 196), (192, 196)))], ['M104 34L104 46L124 46L124 34', 'M92 64L92 168M114 64L114 180M136 64L136 168', 'M210 126L214 190M236 122L240 182'], ''),
    ('Kályhásdrót', '2,8 milliméteres acélhuzal. A belőle hajlított kapocs fogja össze a csempéket.',
     [(O, E(108, 128, 60) + E(108, 128, 44))], [coil(), 'M196 196L200 156Q201 148 210 148L276 148Q285 148 286 156L290 196'], ''),
    ('Öntöttvas', 'Ajtók és rostélyok anyaga. Bírja a hőt, de rideg, ütésre törik.',
     [(V, P((82, 34), (238, 34), (238, 196), (82, 196))), (G, 'M100 126L100 92Q104 54 160 52Q216 54 220 92L220 126Z'), (G, P((100, 142), (220, 142), (220, 184), (100, 184)))], ['M74 58L86 58L86 78L74 78ZM74 104L86 104L86 124L74 124Z', 'M206 96L228 96L228 104L206 104Z', 'M124 153L196 153M124 163L196 163M124 173L196 173', 'M160 112Q138 104 150 84Q154 90 157 90Q156 74 168 66Q168 82 176 90Q184 106 160 112Z'], ''),
    ('Üvegkerámia', 'Az ajtó ablaka. A hőtől alig tágul, ezért nem reped el.',
     [(B, P((84, 36), (236, 36), (236, 196), (84, 196))), (R, 'M160 178Q112 172 124 132Q130 116 142 104Q144 122 152 126Q148 88 172 64Q172 96 188 112Q208 142 194 162Q184 176 160 178Z')], ['M160 178Q144 166 156 142Q172 156 160 178', 'M98 76L126 48M98 96L146 48', 'M222 156L202 176'], ''),
]


def draw(parts, details, tf):
    t = f' transform="{tf}"' if tf else ''
    colour = ''.join(f'<path fill="{c}" fill-rule="evenodd" d="{d}"/>' for c, d in parts if c)
    ink = ''.join(f'<path class="tl-l" pathLength="1" d="{d}"/>' for _, d in parts) + ''.join(f'<path class="tl-l tl-d" pathLength="1" d="{d}"/>' for d in details)
    return f'<path class="tl-l" pathLength="1" d="M0 196H320"/><g class="tl-c" transform="translate(8 7)"><g{t}>{colour}</g></g><g{t}>{ink}</g>'


def rail(items, label):
    cards = ''.join(f'<li class="tl-card"><svg viewBox="0 0 320 240" aria-hidden="true">{draw(p, dt, tf)}</svg><div class="tl-txt"><h4>{t}</h4><p>{d}</p></div></li>' for t, d, p, dt, tf in items)
    return f'<ul class="tl-rail" tabindex="0" aria-label="{label}, vízszintesen lapozható">{cards}</ul><div class="tl-dots" aria-hidden="true">{"<i></i>" * len(items)}</div>'


def html():
    return f'''<section class="tools" aria-labelledby="tools-title">
    <p class="label ink">A szerszámos láda</p>
    <h2 class="h2" id="tools-title" style="margin-top:20px">Ezekkel <em>dolgozik a kályhás.</em></h2>
    <h3 class="tl-h">Kéziszerszámok</h3>{rail(TOOLS, 'Kéziszerszámok')}
    <h3 class="tl-h">Anyagok</h3>{rail(MATERIALS, 'Anyagok')}
    <p class="tl-src">Válogatás. Források: <a href="{SRC}" rel="noopener">Kályhás jegyzet, Magyar Kereskedelmi és Iparkamara</a>; a szerszámok formájához <a href="{SRC2}" rel="noopener">Ofen- und Keramikmuseum, Velten</a></p>
  </section>'''
