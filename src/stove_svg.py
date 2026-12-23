# A kályha SVG-rajza. 360×640, a csempék 75×75.
COLS, ROWS, TS, X0, Y0 = 4, 7, 75, 30, 71
DOOR = {(5, 1), (5, 2), (6, 1), (6, 2)}

MOTIF = ('<path d="M37.5 14C44 24 44 31 37.5 37.5C31 31 31 24 37.5 14Z'
         'M37.5 61C31 51 31 44 37.5 37.5C44 44 44 51 37.5 61Z'
         'M14 37.5C24 31 31 31 37.5 37.5C31 44 24 44 14 37.5Z'
         'M61 37.5C51 44 44 44 37.5 37.5C44 31 51 31 61 37.5Z"/>'
         '<circle cx="37.5" cy="37.5" r="4.5"/>'
         '<path d="M22 22l5 5M53 22l-5 5M22 53l5-5M53 53l-5-5" stroke-width="2.4" stroke-linecap="round" fill="none"/>')


def tile(i, r, c):
    x, y = X0 + c * TS, Y0 + r * TS
    return (f'<g class="tile" data-i="{i}" data-r="{r}" style="--d:{c*55}ms" transform="translate({x} {y})">'
            f'<rect class="slot" x="4" y="4" width="67" height="67" rx="2"/>'
            f'<g class="t-body"><g class="t-scale">'
            f'<rect x=".5" y=".5" width="74" height="74" fill="currentColor"/>'
            f'<rect x=".5" y=".5" width="74" height="74" fill="url(#bevel)"/>'
            f'<rect x="8" y="8" width="59" height="59" rx="4" fill="currentColor"/>'
            f'<rect x="8" y="8" width="59" height="59" rx="4" fill="url(#pillow)"/>'
            f'<rect x="8" y="8" width="59" height="59" rx="4" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1"/>'
            f'<g transform="translate(.8 .8)" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.16)">{MOTIF}</g>'
            f'<g fill="rgba(0,0,0,.24)" stroke="rgba(0,0,0,.24)">{MOTIF}</g>'
            f'<rect x=".5" y=".5" width="74" height="74" fill="none" stroke="rgba(0,0,0,.45)"/>'
            f'</g></g></g>')


def svg(pid='a', label='Cserépkályha'):
    tiles, i = [], 0
    for r in range(ROWS):
        row = []
        for c in range(COLS):
            if (r, c) in DOOR:
                continue
            row.append(tile(i, r, c)); i += 1
        tiles.append(f'<g class="row" data-r="{r}"><g class="row-in">' + ''.join(row) + '</g></g>')
    out = f'''<svg class="stove-svg" viewBox="0 0 360 640" role="img" aria-label="ARIA">
<defs>
  <linearGradient id="bevel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
  <radialGradient id="pillow" cx=".34" cy=".28" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
  <linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
  <pattern id="brick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#B48A63"/><path d="M0 .5H40M0 10.5H40M.5 0V10M20.5 10V20" stroke="#8A6646" stroke-width="1.2"/><rect x="2" y="2" width="16" height="7" fill="#C29972" opacity=".5"/><rect x="23" y="12" width="15" height="7" fill="#A67E58" opacity=".5"/></pattern>
  <linearGradient id="iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A332D"/><stop offset="1" stop-color="#161311"/></linearGradient>
  <linearGradient id="fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFE2A8"/><stop offset=".35" stop-color="#F6A54E"/><stop offset=".75" stop-color="#D9541E"/><stop offset="1" stop-color="#B0102A" stop-opacity="0"/></linearGradient>
  <radialGradient id="glowin" cx=".5" cy=".9" r=".8"><stop offset="0" stop-color="#F2A65A" stop-opacity=".9"/><stop offset="1" stop-color="#F2A65A" stop-opacity="0"/></radialGradient>
  <radialGradient id="heat" cx=".5" cy=".75" r=".75"><stop offset="0" stop-color="#FF9A4A" stop-opacity=".75"/><stop offset="1" stop-color="#FF9A4A" stop-opacity="0"/></radialGradient>
  <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="win"><rect x="124" y="465" width="112" height="94" rx="3"/></clipPath>
  <clipPath id="coreclip"><rect class="core-reveal" x="30" y="71" width="300" height="525"/></clipPath>
  <clipPath id="body"><rect x="30" y="71" width="300" height="525"/></clipPath>
</defs>
<ellipse cx="180" cy="636" rx="190" ry="10" fill="#000" opacity=".35"/>

<g class="bp" fill="none" stroke="#F2A65A" stroke-width="1.2" stroke-dasharray="5 5" opacity=".75">
  <rect x="6" y="598" width="348" height="40"/>
  <rect x="30" y="71" width="300" height="525"/>
  <path d="M30 146H330M30 221H330M30 296H330M30 371H330M30 446H105M255 446H330M30 521H105M255 521H330M105 71V446M180 71V446M255 71V446"/>
  <rect x="105" y="446" width="150" height="150"/>
  <rect x="10" y="18" width="340" height="53"/>
  <text x="180" y="340" text-anchor="middle" font-family="Inter Tight, Arial" font-size="15" letter-spacing="3" fill="#F2A65A" stroke="none" opacity=".9">TERVRAJZ</text>
</g>
<g class="pt pt-base">
  <rect x="6" y="602" width="348" height="38" fill="#2E2925"/>
  <rect x="2" y="596" width="356" height="8" fill="#48403A"/>
  <rect x="2" y="596" width="356" height="1.5" fill="#6A5F56"/>
  <path d="M6 622H354" stroke="#24201D" stroke-width="1"/>
</g>

<g class="pt pt-core" clip-path="url(#coreclip)">
  <rect x="30" y="71" width="300" height="525" fill="url(#brick)"/>
  <rect x="30" y="71" width="300" height="525" fill="url(#band)" opacity=".35"/>
  <path class="flue" d="M180 446V420C180 400 290 404 290 380V360C290 340 70 344 70 320V296C70 276 290 280 290 256V232C290 212 70 216 70 192V168C70 148 290 152 290 128V104C290 88 180 90 180 71" fill="none" stroke="#5A3A22" stroke-width="16" stroke-linecap="round" opacity=".55"/>
  <path class="flue" d="M180 446V420C180 400 290 404 290 380V360C290 340 70 344 70 320V296C70 276 290 280 290 256V232C290 212 70 216 70 192V168C70 148 290 152 290 128V104C290 88 180 90 180 71" fill="none" stroke="#F2A65A" stroke-width="2" stroke-dasharray="5 7" opacity=".9"/>
  <rect x="105" y="446" width="150" height="150" fill="#2A1F18"/>
</g>

<g class="tiles">{''.join(tiles)}</g>

<g class="heat" clip-path="url(#body)"><rect x="30" y="71" width="300" height="525" fill="url(#heat)"/></g>
<rect class="shine" x="-160" y="18" width="120" height="580" fill="url(#shine)" clip-path="url(#body)"/>

<g class="pt pt-door">
  <rect x="105" y="446" width="150" height="150" fill="url(#iron)"/>
  <rect x="105.5" y="446.5" width="149" height="149" fill="none" stroke="#000" stroke-opacity=".7"/>
  <rect x="114" y="455" width="132" height="114" rx="4" fill="#211C18" stroke="#4A423B" stroke-width="1.5"/>
  <rect x="124" y="465" width="112" height="94" rx="3" fill="#0B0908"/>
  <g clip-path="url(#win)">
    <rect class="inglow" x="124" y="465" width="112" height="94" fill="url(#glowin)"/>
    <g class="logs">
      <rect x="134" y="536" width="92" height="13" rx="6.5" fill="#6B4A2E" transform="rotate(-6 180 542)"/>
      <rect x="138" y="544" width="86" height="12" rx="6" fill="#55391F" transform="rotate(5 180 550)"/>
      <circle cx="137" cy="540" r="5.5" fill="#C89A62"/><circle cx="137" cy="540" r="2.5" fill="none" stroke="#8A6640"/>
      <circle cx="222" cy="551" r="5" fill="#B48552"/>
    </g>
    <g class="flames">
      <path class="fl f1" d="M150 556C142 530 158 516 154 494C170 508 176 524 172 540C178 530 180 520 178 510C192 526 194 546 186 556Z" fill="url(#fire)"/>
      <path class="fl f2" d="M176 556C170 528 188 512 186 484C204 504 210 528 204 556Z" fill="url(#fire)"/>
      <path class="fl f3" d="M198 556C194 536 206 526 204 508C216 520 220 540 214 556Z" fill="url(#fire)"/>
    </g>
    <g class="sparks">{''.join(f'<circle cx="{150+k*9}" cy="540" r="{1.2+(k%3)*.5}" style="--sd:{(k*0.37)%1.6:.2f}s;--sx:{(k%5-2)*6}px" fill="#FFC27A"/>' for k in range(9))}</g>
    <g class="embers"><circle cx="160" cy="553" r="2" fill="#FFB25A"/><circle cx="184" cy="555" r="2.4" fill="#FF8A3A"/><circle cx="204" cy="552" r="1.8" fill="#FFC27A"/></g>
    <path d="M128 470L162 470L130 520Z" fill="#fff" opacity=".05"/>
  </g>
  <rect x="236" y="500" width="6" height="26" rx="3" fill="#6A5F56"/>
  <rect x="140" y="576" width="80" height="8" rx="2" fill="#0F0C0A"/>
  <g fill="#5A514A"><circle cx="112" cy="453" r="2"/><circle cx="248" cy="453" r="2"/><circle cx="112" cy="589" r="2"/><circle cx="248" cy="589" r="2"/></g>
</g>

<g class="pt pt-crown">
  <rect x="22" y="56" width="316" height="15" fill="currentColor"/><rect x="22" y="56" width="316" height="15" fill="url(#band)"/>
  <rect x="10" y="32" width="340" height="24" fill="currentColor"/><rect x="10" y="32" width="340" height="24" fill="url(#band)"/>
  <rect x="18" y="18" width="324" height="14" fill="currentColor"/><rect x="18" y="18" width="324" height="14" fill="url(#band)"/>
  <path d="M10 56H350M22 71H338M18 32H342" stroke="rgba(0,0,0,.45)"/>
  <g fill="rgba(0,0,0,.22)">{''.join(f'<rect x="{x}" y="40" width="8" height="8"/>' for x in range(26, 340, 22))}</g>
</g>

<g class="shimmer" fill="none" stroke="rgba(255,190,130,.5)" stroke-width="1.5" stroke-linecap="round"><path d="M110 12c6-6 6-12 0-18s-6-12 0-18"/><path d="M180 12c6-6 6-12 0-18s-6-12 0-18"/><path d="M250 12c6-6 6-12 0-18s-6-12 0-18"/></g>
<g class="callout" transform="translate(180 300)"><rect x="-70" y="-15" width="140" height="30" rx="15" fill="#F7EFE3"/><text x="0" y="5" text-anchor="middle" font-family="Inter Tight, Arial" font-size="13" font-weight="500" fill="#161412"></text></g>
<g class="smoke"><circle cx="180" cy="10" r="9"/><circle cx="180" cy="10" r="9"/><circle cx="180" cy="10" r="9"/><circle cx="180" cy="10" r="9"/></g>
</svg>'''
    for k in ['bevel', 'pillow', 'band', 'brick', 'iron', 'fire', 'glowin', 'heat', 'shine', 'win', 'coreclip', 'body']:
        out = out.replace(f'id="{k}"', f'id="{pid}-{k}"').replace(f'url(#{k})', f'url(#{pid}-{k})')
    return out.replace('ARIA', label)
