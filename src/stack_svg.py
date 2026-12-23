def svg():
    logs = lambda y, n, w, h, col, cls, cross=False: ''.join(
        (f'<g class="{cls}"><rect x="{190 - w/2}" y="{y - h*(k+1) - k*2}" width="{w}" height="{h}" rx="{h/2}" fill="{col}"/><circle cx="{190 + w/2 - h/2}" cy="{y - h*(k+1) - k*2 + h/2}" r="{h/2 - 2}" fill="#D9B68A" stroke="#9A6A42" stroke-width="1.5"/></g>' if not cross else
         f'<g class="{cls}"><rect x="{110 + k*(160/(n-1)) - h/2}" y="{y - h}" width="{h}" height="{h}" rx="{h/2}" fill="#E0BE90" stroke="#9A6A42" stroke-width="1.5"/></g>')
        for k in range(n))
    return f'''<svg viewBox="0 0 380 340" class="stack-svg" role="img" aria-label="A tűztér, benne a fa rétegei">
  <defs><linearGradient id="sflame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F2B270"/><stop offset=".55" stop-color="#E8924A"/><stop offset="1" stop-color="#B0102A" stop-opacity="0"/></linearGradient>
  <radialGradient id="sglow"><stop offset="0" stop-color="#FF9A4A" stop-opacity=".55"/><stop offset="1" stop-color="#FF9A4A" stop-opacity="0"/></radialGradient></defs>
  <rect x="40" y="20" width="300" height="300" fill="#B9825A"/>
  <rect x="60" y="40" width="260" height="260" fill="#1D140F"/>
  <circle class="s-glow" cx="190" cy="200" r="150" fill="url(#sglow)"/>
  <path d="M70 292h240" stroke="#5E5750" stroke-width="8"/>
  <g class="layer" data-l="0">{logs(288, 2, 210, 34, '#7A4E30', 'lg')}</g>
  <g class="layer" data-l="1">{logs(216, 5, 0, 28, '', 'lg', True)}</g>
  <g class="layer" data-l="2"><path d="M100 186l180-6M104 178l172 4M110 170l168-8M96 164l184 2" stroke="#E8CFA6" stroke-width="5" stroke-linecap="round"/></g>
  <g class="layer" data-l="3"><rect x="168" y="146" width="22" height="14" rx="2" fill="#F4EAD8"/><rect x="194" y="148" width="20" height="12" rx="2" fill="#F4EAD8"/></g>
  <g class="layer s-fire" data-l="4"><path d="M160 160C150 120 186 110 176 70C206 92 214 124 206 146C220 130 222 114 218 100C246 128 246 150 230 160Z" fill="url(#sflame)"/><path d="M182 160C180 136 196 128 190 108C210 126 212 146 204 160Z" fill="#FFE0AE"/></g>
</svg>'''
