"""Szerszámos láda: rajzolt szerszámok nagy, lapozható kártyákon."""

DEFS = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="tl-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F1EC"/><stop offset=".45" stop-color="#B9B4AC"/><stop offset="1" stop-color="#6E6962"/></linearGradient>
<linearGradient id="tl-steel2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8F8A83"/><stop offset="1" stop-color="#5A554F"/></linearGradient>
<linearGradient id="tl-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9BC82"/><stop offset=".4" stop-color="#C98D4E"/><stop offset="1" stop-color="#7C4C22"/></linearGradient>
<linearGradient id="tl-rubber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B5651"/><stop offset=".3" stop-color="#34302C"/><stop offset="1" stop-color="#0E0C0A"/></linearGradient>
<linearGradient id="tl-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8324A"/><stop offset=".35" stop-color="#B0102A"/><stop offset="1" stop-color="#650716"/></linearGradient>
<linearGradient id="tl-vial" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F7A8"/><stop offset=".5" stop-color="#C9DB3F"/><stop offset="1" stop-color="#7E9214"/></linearGradient>
<linearGradient id="tl-copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD0A0"/><stop offset=".5" stop-color="#D07E42"/><stop offset="1" stop-color="#7A3F18"/></linearGradient>
<linearGradient id="tl-br1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DDB0"/><stop offset="1" stop-color="#DDB67C"/></linearGradient>
<linearGradient id="tl-br2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2A567"/><stop offset="1" stop-color="#A87840"/></linearGradient>
<linearGradient id="tl-br3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C6D38"/><stop offset="1" stop-color="#6F4920"/></linearGradient>
<radialGradient id="tl-sh"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs></svg>'''


def _dots(pts, c, o):
    return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" opacity="{o}"/>' for x, y, r in pts)


SH = '<ellipse cx="160" cy="{y}" rx="{r}" ry="13" fill="url(#tl-sh)"/>'

TROWEL = SH.format(y=206, r=112) + '''<g transform="rotate(-24 160 120)">
<path d="M34 120 146 76q12-3 12 9v70q0 12-12 9z" fill="url(#tl-steel)"/><path d="M34 120h124v35q0 12-12 9z" fill="#4E4943" opacity=".42"/><path d="M34 120 146 76" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" fill="none"/>
<path d="M150 120h14c14 0 10-22 26-22h12" fill="none" stroke="#4C4741" stroke-width="10" stroke-linecap="round"/><path d="M150 118h14c14 0 10-22 26-22h12" fill="none" stroke="#C9C4BC" stroke-width="5" stroke-linecap="round"/>
<path d="M206 87c22-7 52-7 74 0 9 3 9 19 0 22-22 7-52 7-74 0z" fill="url(#tl-wood)"/><path d="M212 91c20-5 44-5 62-1" stroke="#FFE3BC" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="198" y="85" width="13" height="26" rx="3" fill="url(#tl-steel)"/></g>'''

LEVEL = SH.format(y=196, r=124) + '''<g transform="rotate(-14 160 120)">
<rect x="24" y="92" width="272" height="56" rx="6" fill="url(#tl-red)"/><path d="M30 95h260" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><rect x="38" y="104" width="244" height="32" rx="3" fill="#000" opacity=".16"/>
<rect x="18" y="90" width="16" height="60" rx="4" fill="url(#tl-rubber)"/><rect x="286" y="90" width="16" height="60" rx="4" fill="url(#tl-rubber)"/>
<rect x="124" y="100" width="72" height="32" rx="5" fill="#1B1714"/><rect x="129" y="106" width="62" height="20" rx="10" fill="url(#tl-vial)"/><ellipse cx="160" cy="113" rx="13" ry="6" fill="#FBFFE0" opacity=".92"/><path d="M145 106v20M175 106v20" stroke="#1B1714" stroke-width="1.8"/>
<g><circle cx="72" cy="120" r="17" fill="#1B1714"/><rect x="66" y="106" width="12" height="28" rx="6" fill="url(#tl-vial)"/><circle cx="72" cy="117" r="4.5" fill="#FBFFE0"/><circle cx="248" cy="120" r="17" fill="#1B1714"/><g transform="rotate(45 248 120)"><rect x="242" y="106" width="12" height="28" rx="6" fill="url(#tl-vial)"/><circle cx="248" cy="117" r="4.5" fill="#FBFFE0"/></g></g></g>'''

STONE = SH.format(y=190, r=122) + '''<path d="M52 122 124 78h148l-68 44z" fill="#B9B3AA"/><path d="M52 122h152v30H52z" fill="#8C867E"/><path d="M204 122l68-44v30l-68 44z" fill="#6B655E"/>
<path d="M52 152h152v24H52z" fill="#B4613C"/><path d="M204 152l68-44v24l-68 44z" fill="#7D3E22"/><path d="M52 122h152l68-44" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none"/>
<path d="M52 152h152l68-44" stroke="#000" stroke-opacity=".25" stroke-width="1.5" fill="none"/>''' + _dots([(96, 112, 1.6), (120, 98, 1.3), (150, 110, 1.8), (172, 92, 1.4), (198, 104, 1.6), (222, 88, 1.3), (140, 88, 1.2), (84, 134, 1.6), (112, 142, 1.3), (150, 132, 1.5), (182, 143, 1.6), (226, 126, 1.4), (250, 106, 1.5)], '#3A352F', '.45') + _dots([(80, 162, 1.7), (108, 168, 1.4), (140, 161, 1.6), (176, 168, 1.8), (232, 146, 1.5), (254, 128, 1.4)], '#FFD3AE', '.5')

_coil = ''.join(f'<ellipse cx="{128 + k * 1.5}" cy="{104 + k * 7}" rx="{72 - (k % 3) * 2}" ry="{27 - (k % 2) * 2}" transform="rotate({-9 + (k % 3) * 3} 130 {104 + k * 7})" fill="none" stroke="#3A1D0A" stroke-width="7.5"/><ellipse cx="{128 + k * 1.5}" cy="{104 + k * 7}" rx="{72 - (k % 3) * 2}" ry="{27 - (k % 2) * 2}" transform="rotate({-9 + (k % 3) * 3} 130 {104 + k * 7})" fill="none" stroke="url(#tl-copper)" stroke-width="5"/>' for k in range(6))
WIRE = SH.format(y=184, r=120) + _coil + '''<path d="M196 118c26 4 34-22 58-30" fill="none" stroke="#3A1D0A" stroke-width="7.5" stroke-linecap="round"/><path d="M196 118c26 4 34-22 58-30" fill="none" stroke="url(#tl-copper)" stroke-width="5" stroke-linecap="round"/>
<path d="M232 176v-34q0-8 8-8h32q8 0 8 8v34" fill="none" stroke="#3E3934" stroke-width="12" stroke-linejoin="round"/><path d="M231 175v-34q0-8 8-8h32q8 0 8 8v34" fill="none" stroke="url(#tl-steel)" stroke-width="8"/>'''

MALLET = SH.format(y=212, r=104) + '''<g transform="rotate(34 160 120)"><path d="M151 92h18l4 128q0 8-13 8t-13-8z" fill="url(#tl-wood)"/><path d="M151 92h7l-3 134q-8-1-8-6z" fill="#FFE3BC" opacity=".42"/><path d="M165 110l3 104" stroke="#5E3614" stroke-opacity=".45" stroke-width="1.5"/>
<rect x="92" y="34" width="136" height="64" rx="13" fill="url(#tl-rubber)"/><path d="M104 40h112" stroke="#fff" stroke-opacity=".32" stroke-width="3" stroke-linecap="round"/><path d="M110 36v60M210 36v60" stroke="#000" stroke-opacity=".55" stroke-width="2"/><path d="M112 36v60M212 36v60" stroke="#fff" stroke-opacity=".12" stroke-width="1.5"/></g>'''

BRICK = SH.format(y=194, r=126) + '''<path d="M44 116 120 72h160l-70 44z" fill="url(#tl-br1)"/><path d="M44 116h166v62H44z" fill="url(#tl-br2)"/><path d="M210 116l70-44v60l-70 46z" fill="url(#tl-br3)"/><path d="M44 116h166l70-44" stroke="#FFF1D2" stroke-opacity=".8" stroke-width="1.8" fill="none"/>
<text x="127" y="156" text-anchor="middle" font-family="Inter Tight,Arial,sans-serif" font-weight="600" font-size="21" letter-spacing="5" fill="#6F4920" opacity=".75">SAMOTT</text>''' + _dots([(110, 100, 1.8), (140, 88, 1.4), (172, 104, 1.6), (206, 86, 1.8), (236, 80, 1.3), (62, 130, 1.8), (92, 126, 1.3), (188, 130, 1.6), (70, 168, 1.5), (120, 170, 1.7), (196, 167, 1.4), (232, 138, 1.5), (258, 110, 1.6)], '#6B431B', '.5')

TOOLS = [
    ('Kőműveskanál', 'Ezzel kerül a habarcs a samott téglák közé és a csempék mögé.', TROWEL),
    ('Vízmérték', 'Minden csempesor vízszintes. Ha az alsó elcsúszik, a többi is vele megy.', LEVEL),
    ('Csiszolókő', 'A csempe pereméhez. Ettől ér össze szorosan két csempe, és lesz vékony a fuga.', STONE),
    ('Drót és kapocs', 'A csempéket egymáshoz és a kályha testéhez fogja.', WIRE),
    ('Gumikalapács', 'Finom ütésekkel igazítja helyére a csempét. A gumi kíméli a mázat.', MALLET),
    ('Samott tégla', 'Tűzálló agyag. Ebből épül a tűztér és a füstjárat, és ez nyeli el a hőt.', BRICK),
]


def html():
    n = len(TOOLS)
    cards = ''.join(f'<li class="tl-card"><div class="tl-pic"><svg viewBox="0 0 320 240" aria-hidden="true">{svg}</svg></div><div class="tl-txt"><h3>{t}</h3><p>{d}</p></div></li>' for t, d, svg in TOOLS)
    return f'''<section class="tools" aria-labelledby="tools-title">
    <p class="label ink">A szerszámos láda</p>
    <h2 class="h2" id="tools-title" style="margin-top:20px">Ezekkel <em>dolgozik a kályhás.</em></h2>
    {DEFS}
    <ul class="tl-rail" tabindex="0" aria-label="Szerszámok, vízszintesen lapozható">{cards}</ul>
    <div class="tl-dots" aria-hidden="true">{'<i></i>' * n}</div>
  </section>'''
