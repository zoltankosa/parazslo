import re, pathlib, html

SRC = pathlib.Path('/home/claude/prompt-I-a-palotatol-a-paraszthazig.txt').read_text(encoding='utf-8')
IDS = {'A fazékból csempe lesz': 'fazekbol-csempe', 'Királyi kályhák': 'kiralyi-kalyhak', 'Le a palotából': 'le-a-palotabol',
       'Erdély: habánok és dúcok': 'erdely', 'Ma': 'ma'}
TL = [('1340–50', 'Visegrád', 'A palota egyik korai kályhája, az áttört liliomos kályha.', 'kiralyi-kalyhak'),
      ('1458–1490', 'Mátyás udvara', 'Zöld mázas palotakályhák; egy roncsa 1991-ben került elő Visegrádon.', 'kiralyi-kalyhak'),
      ('15–16. sz.', 'A parasztházban', 'A kályhafűtés elterjed a paraszti közösségekben.', 'le-a-palotabol'),
      ('1621', 'Alvinc', 'Bethlen Gábor betelepíti a habán fazekasokat.', 'erdely'),
      ('18–19. sz.', 'Kalotaszeg', 'Fa dúcba faragott, tulipános csempék.', 'erdely'),
      ('Ma', 'A műhelyben', 'Kevés a mester; a tudást újra kézről kézre kell adni.', 'ma')]


def article_html():
    body = SRC.split('Words between *stars* are italic.')[1].split('4. SOURCES')[0].strip()
    out = []
    for para in [p.strip() for p in body.split('\n\n') if p.strip()]:
        para = html.escape(para, quote=False)
        para = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', para)
        if para.startswith('## '):
            t = para[3:]
            out.append(f'<h2 id="{IDS[t]}" class="reveal">{t}</h2>')
        else:
            out.append(f'<p class="reveal">{para}</p>')
    return '\n'.join(out)


def sources_html():
    block = SRC.split('4. SOURCES')[1].split('5. BOTTOM')[0]
    items = []
    for line in block.splitlines():
        line = line.strip()
        if not line.startswith('- '):
            continue
        name, url = line[2:].rsplit(' – ', 1)
        items.append(f'<li><a href="{url}" rel="noopener">{html.escape(name)}</a></li>')
    return '<div class="sources"><h2>Források</h2><ul>' + ''.join(items) + '</ul></div>'


def build(g):
    tl = ''.join(
        f'<button type="button" role="tab" aria-selected="false" data-text="{html.escape(t)}" data-target="{a}"><b>{y}</b><span>{pl}</span></button>'
        for y, pl, t, a in TL)
    body = f'''
<div class="wrap">
  <header class="page-head">
    <p class="label">Történet · Vezércikk</p>
    <h1 class="h1">A palotától<br><em>a parasztházig</em></h1>
    <p class="intro">Hatszáz éve fűtenek nálunk mázas csempékből rakott kályhák. Ez a cikk végigköveti, hogyan jutott el a kályha a királyi palotától a falusi szobáig.</p>
    <p class="meta-line">Olvasási idő: kb. 5 perc</p>
  </header>
  <section class="tl" aria-label="Idővonal">
    <div class="tl-line" role="tablist" aria-label="Állomások">{tl}</div>
    <div class="tl-panel" aria-live="polite"></div>
  </section>
  <article class="article-col article-body">
{article_html()}
{sources_html()}
  </article>
</div>
{g['issue_foot']('{P}', 'tudastar/a-palotatol-a-paraszthazig/')}
'''
    g['page']('tudastar/a-palotatol-a-paraszthazig', 'A palotától a parasztházig – Parázsló',
              'Hatszáz év cserépkályha: Visegrád, Mátyás udvara, a parasztház, a habán fazekasok és a kalotaszegi dúcos csempék.',
              body, css=('pages.css',), js=('pages.js',), current='tudastar/')
