S = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'
TOOLS = [
    ('Kőműveskanál', 'A habarcsot ezzel hordja fel a kályhás: a samott tégla közé, és a csempék mögé, a töltéshez.',
     f'<svg viewBox="0 0 64 64" {S}><path d="M10 54l22-22"/><path d="M28 36l6-6"/><path d="M32 30L52 8l4 22-24 4z"/><path d="M8 56l4-4"/></svg>'),
    ('Vízmérték', 'Minden csempesornak pontosan vízszintesnek kell lennie. Egy félrecsúszott alsó sor a tetejéig elviszi a kályhát.',
     f'<svg viewBox="0 0 64 64" {S}><rect x="6" y="24" width="52" height="16" rx="3"/><rect x="26" y="28" width="12" height="8" rx="4"/><path d="M32 29v6"/></svg>'),
    ('Csiszolókő', 'A csempe peremét csiszolják vele, hogy a szomszédos csempék szorosan összeérjenek. Így lesz vékony a fuga.',
     f'<svg viewBox="0 0 64 64" {S}><path d="M10 40l10-18h34L44 40z"/><path d="M10 40v6h34l10-18v-6"/><path d="M44 40v6"/></svg>'),
    ('Drót és kapocs', 'A csempéket kapcsokkal fogják egymáshoz, és dróttal kötik a belső szerkezethez. Ettől áll egyben a kályha teste.',
     f'<svg viewBox="0 0 64 64" {S}><path d="M14 18v-6h12v6"/><path d="M38 18v-6h12v6"/><path d="M8 34c8-8 16 8 24 0s16 8 24 0"/><path d="M8 46c8-8 16 8 24 0s16 8 24 0"/></svg>'),
    ('Gumikalapács', 'A csempét óvatosan, finom ütésekkel teszi a helyére. A gumi nem töri a mázat.',
     f'<svg viewBox="0 0 64 64" {S}><rect x="10" y="10" width="30" height="16" rx="5"/><path d="M25 26v30"/><path d="M21 56h8"/></svg>'),
    ('Samott tégla', 'Égetett, tűzálló agyag. Ebből épül a tűztér és a füstjárat: bírja a lángot, és elnyeli a hőt.',
     f'<svg viewBox="0 0 64 64" {S}><path d="M8 26l14-8h34l-14 8z"/><path d="M8 26v20h34V26"/><path d="M42 46l14-8V18"/><path d="M8 36h34M25 26v10M18 36v10M34 36v10"/></svg>'),
]

def html():
    btns = ''.join(f'<button type="button" class="tool" aria-pressed="{"true" if i == 0 else "false"}" data-t="{n}" data-d="{d}">{s}<span>{n}</span></button>' for i, (n, _, s) in enumerate([(t[0], t[1], t[2]) for t in TOOLS]) for d in [TOOLS[i][1]])
    return f'''<section class="tools" aria-labelledby="tools-title">
    <p class="label ink">A szerszámos láda</p>
    <h2 class="h2" id="tools-title" style="margin-top:20px">Ezekkel <em>dolgozik a kályhás.</em></h2>
    <div class="tools-grid">{btns}</div>
    <div class="tool-panel" aria-live="polite"><h3>{TOOLS[0][0]}</h3><p>{TOOLS[0][1]}</p></div>
  </section>'''
