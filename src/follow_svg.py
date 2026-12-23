FOLLOW_PTS = [(180, 420), (180, 372), (276, 372), (276, 312), (84, 312), (84, 252), (276, 252), (276, 192), (84, 192), (84, 132), (276, 132), (276, 72), (338, 72), (338, 8)]
BAFFLES = [(60, 250, 340), (110, 300, 280), (60, 250, 220), (110, 300, 160), (60, 250, 100)]


def svg():
    d = 'M' + ' L'.join(f'{x} {y}' for x, y in FOLLOW_PTS)
    tiles = ''.join(f'<path d="M40 {y}H320"/>' for y in range(100, 500, 60)) + ''.join(f'<path d="M{x} 40V500"/>' for x in range(100, 320, 60))
    baf = ''.join(f'<g class="baf" data-b="{i}"><rect x="{a}" y="{y-6}" width="{b-a}" height="12" rx="2" fill="url(#fbrick)"/><rect class="glow" x="{a}" y="{y-6}" width="{b-a}" height="12" rx="2"/></g>' for i, (a, b, y) in enumerate(BAFFLES))
    return f'''<svg viewBox="0 0 360 560" class="follow-svg" role="img" aria-label="A kályha metszete: a füst öt fordulón át kanyarog a tűztértől a kéményig.">
  <defs>
    <pattern id="fbrick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#B9825A"/><path d="M0 11.5H24M12 0V6M0 6H24" stroke="#8E5E3E" stroke-width="1" fill="none"/></pattern>
    <radialGradient id="puffg"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="currentColor" stop-opacity=".9"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
    <linearGradient id="flameg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F2B270"/><stop offset=".6" stop-color="#E8924A"/><stop offset="1" stop-color="#B0102A" stop-opacity="0"/></linearGradient>
  </defs>
  <rect x="20" y="500" width="320" height="34" fill="#2B2622"/>
  <rect x="40" y="40" width="280" height="460" fill="#243F36"/>
  <g stroke="#1A2E28" stroke-width="2" fill="none">{tiles}</g>
  <rect x="60" y="60" width="240" height="420" fill="#2A1C14"/>
  <rect x="52" y="52" width="8" height="436" fill="url(#fbrick)"/><rect x="300" y="52" width="8" height="436" fill="url(#fbrick)"/>
  <rect x="60" y="346" width="240" height="134" fill="#1D140F"/>
  <g class="flame"><path d="M150 478C142 440 168 432 160 400C186 414 192 440 186 462C198 448 200 432 196 418C220 440 222 462 210 478Z" fill="url(#flameg)"/><path d="M176 478C174 456 188 448 184 430C200 446 202 462 196 478Z" fill="#FFD9A0" opacity=".8"/></g>
  <path d="M110 486h140" stroke="#5E5750" stroke-width="6"/>
  {baf}
  <rect x="326" y="0" width="24" height="500" fill="#4A433D"/><rect x="300" y="64" width="40" height="16" fill="#4A433D"/>
  <path class="trail-bg" d="{d}"/>
  <path class="trail" d="{d}"/>
  <g class="puff" tabindex="0" role="slider" aria-label="Füst helyzete" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><circle r="30" fill="transparent"/><circle class="puff-c" r="16" fill="url(#puffg)"/></g>
  <text class="exit-t" x="318" y="30" text-anchor="end"></text>
</svg>'''
