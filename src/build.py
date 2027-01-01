# Parázsló – oldalak összerakása közös fejléccel és lábléccel
import os, html, pathlib
ROOT = pathlib.Path(__file__).parent
SITE = 'https://parazslo.hu/'
GOOGLE = ''  # a Google Search Console igazoló kódja (content="...")
PAGES = []  # ezek kerülnek a sitemap.xml-be
BUILD = ROOT.parent  # a kész oldal a repó gyökerébe kerül

# A menü a látogató útját követi: megérti, megnézi, kipróbálja, aztán velem tart a műhelyben.
# (név, cím, az alatta lévő oldalak)
NAV = [
    ('Tudástár', 'tudastar/', [('Építés', 'tudastar/epits-fel/'), ('Működés', 'tudastar/hogyan-mukodik/'), ('Öt szabály', 'tudastar/ot-szabaly/'), ('Történet', 'tudastar/a-palotatol-a-paraszthazig/')]),
    ('Csempék és kályhák', 'csempek-es-kalyhak/', [('Csempetár', 'csempetar/'), ('Galéria', 'galeria/')]),
    ('Kályhaálmodó', 'kalyhaepito/', []),
    ('Műhely', 'muhely/', [('Hatvani bontás', 'muhely/#hatvan'), ('Újrarakás', 'kalyha-tervezes/')]),
]
# Minden oldal végén egyetlen következő lépés: honnan -> (hová, cím, egy mondat)
NEXT = {
    'tudastar/epits-fel/': ('tudastar/hogyan-mukodik/', 'Hogyan működik belülről?', 'Menj végig a füsttel a tűztértől a kéményig.'),
    'rolam/': ('muhely/', 'Nézd meg, min dolgozom', 'Egy kályha, két fejezet: szétszedem, aztán újrarakom.'),
    'tudastar/hogyan-mukodik/': ('tudastar/ot-szabaly/', 'Öt szabály a helyes fűtéshez', 'Egy este a kályha mellett, öt szabállyal.'),
    'tudastar/ot-szabaly/': ('tudastar/a-palotatol-a-paraszthazig/', 'A palotától a parasztházig', 'Hatszáz év, Visegrádtól Kalotaszegig.'),
    'tudastar/a-palotatol-a-paraszthazig/': ('csempetar/', 'Hatszáz év csempéi', 'Amiről eddig olvastál, most közelről.'),
    'csempetar/': ('galeria/', 'Kályhák képekben', 'A csempék után az egész kályha, régi és mai.'),
    'galeria/': ('kalyhaepito/', 'Álmodj meg egy kályhát', 'Formát, csempét és színt te választasz.'),
    'kalyhaepito/': ('muhely/', 'Most nézd meg, hogyan készül', 'A műhelyben egy igazi kályhát szedek szét és tervezek újra.'),
    'muhely/': ('kapcsolat/', 'Van egy régi kályhád?', 'Írd meg, hol áll, és mit tudsz róla.'),
    'kalyha-tervezes/': ('kapcsolat/', 'Van két ilyen sarokcsempéd?', 'Ennyi hiányzik. Ha láttál hasonlót, írj nekem.'),
}
# Egy kályha története két fejezetben: a főoldalon és a Műhelyben is ez látszik
KETTO = [
    ('Szétszedem', 'Kályhabontás Hatvanban: mi volt a csempék mögött, és merre ment a füst.', 'muhely/#hatvan', 'naplo/hatvan-bontas.jpg', 'Okkersárga cserépkályha bontás közben', '50% 60%'),
    ('Újrarakom', 'Andornaktályára tervezem, ugyanezekből a csempékből. Darabról darabra összeáll.', 'kalyha-tervezes/', 'tervezes/ujrarakas.jpg', 'Félig összerakott kályha 3D-s terve, felülről látszanak a füstjáratok', '50% 50%'),
]
ARROW = '<span class="arr" aria-hidden="true">→</span>'
MENU_ICON = '<svg aria-hidden="true" width="20" height="10" viewBox="0 0 20 10" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M0 1h20M6 9h14"/></svg>'


def sub_label(p, href):
    """Az oldal fölötti kis felirat: melyik részben vagy, koppintva oda visz."""
    t, h = next((t, h) for t, h, sub in NAV if any(href == c for _, c in sub))
    return f'<p class="label"><a href="{p}{h}">{t}</a></p>'


def doors(items, h='h2'):
    """Nagy képes ajtók: (cím, szöveg, link, kép, leírás, képhelyzet)"""
    return '<ul class="doors">' + ''.join(f'<li><a href="{{P}}{u}"><img src="{im if im.startswith("http") else "{P}assets/img/" + im}" alt="{alt}" loading="lazy" decoding="async" style="object-position:{pos}"><span class="d-t"><{h}>{t}</{h}>{ARROW}</span><span class="d-p">{x}</span></a></li>' for t, x, u, im, alt, pos in items) + '</ul>'


def header(p, dark=False, current=''):
    logo = 'logo-sotet-hatterre.png' if dark else 'logo-vilagos-hatterre.png'
    links = ''.join(
        f'<a href="{p}{h}"' + (' aria-current="page"' if h == current else ' aria-current="true"' if any(c == current for _, c in sub) else '') + f'>{t}</a>' for t, h, sub in NAV + [('Rólam', 'rolam/', [])])
    return f'''<header class="site-header{' dark' if dark else ''}">
  <a class="brand" href="{p or './'}" aria-label="Parázsló – főoldal"><img src="{p}assets/img/{logo}" alt="" width="23" height="30"><span>Parázsló</span></a>
  <nav class="nav" aria-label="Fő menü">{links}</nav>
  <button class="menu-btn" type="button" data-menu-open aria-expanded="false" aria-controls="menu">Menü {MENU_ICON}</button>
</header>'''


def menu_panel(p):
    links = ''.join(f'<div class="mp-g"><a href="{p}{h}">{t}</a>' + (f'<div class="mp-s">{"".join(f"""<a href="{p}{c}">{n}</a>""" for n, c in sub)}</div>' if sub else '') + '</div>' for t, h, sub in NAV)
    return f'''<div class="menu-panel" id="menu" role="dialog" aria-modal="true" aria-label="Menü">
  <div class="site-header dark">
    <a class="brand" href="{p or './'}" aria-label="Parázsló – főoldal"><img src="{p}assets/img/logo-sotet-hatterre.png" alt="" width="23" height="30"><span>Parázsló</span></a>
    <button class="menu-btn" style="display:flex" type="button" data-menu-close>Bezár <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 2l12 12M14 2L2 14"/></svg></button>
  </div>
  <nav aria-label="Menü">{links}</nav>
  <p class="mp-f"><a href="{p or './'}">Főoldal</a><a href="{p}rolam/">Rólam</a><a href="{p}kapcsolat/">Kapcsolat</a></p>
</div>'''


def footer(p):
    main = ''.join(f'<li><a href="{p}{h}">{t}</a></li>' for t, h, _ in NAV)
    return f'''<footer class="site-footer">
  <div class="wrap">
    <div class="grid">
      <div style="grid-column:1 / 5">
        <a class="f-brand" href="{p or './'}" aria-label="Parázsló – főoldal"><img src="{p}assets/img/logo-sotet-hatterre.png" alt="" width="31" height="40"><span>Parázsló</span></a>
        <p class="f-desc">A cserépkályháról, egyszerűen: hogyan működik, milyen szép lehet, és hogyan készül.</p>
      </div>
      <p class="f-line" style="grid-column:5 / 10">Lassan ad,<br>sokáig emlékezik.</p>
      <nav class="f-nav" aria-label="Lábléc" style="grid-column:10 / 13">
        <div><p>Parázsló</p><ul>{main}</ul></div>
        <div><p>Közvetlenül</p><ul><li><a href="{p}csempetar/">Csempetár</a></li><li><a href="{p}galeria/">Galéria</a></li><li><a href="{p}kalyha-tervezes/">Újrarakás</a></li><li><a href="{p}rolam/">Rólam</a></li><li><a href="{p}kapcsolat/">Kapcsolat</a></li></ul></div>
      </nav>
    </div>
    <div class="f-bar grid">
      <p style="grid-column:1 / 5">© 2026 Parázsló</p>
      <p style="grid-column:5 / 10">A régi metszetek közkincsek: Hausleiter &amp; Eisenbeis, Frankfurt, 1879.</p>
      <p style="grid-column:10 / 13">Kósa-Szánthó Zoltán</p>
    </div>
  </div>
</footer>
<button class="to-top" type="button" aria-label="Vissza a tetejére"><svg class="tt-ring" aria-hidden="true" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24.5"/><circle class="tt-p" cx="26" cy="26" r="24.5" pathLength="100"/></svg><svg class="tt-a" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 14V2M3 7l5-5 5 5"/></svg></button>'''


def next_step(p, here):
    h, t, d = NEXT[here]
    return f'<div class="wrap"><a class="next-ch big" href="{p}{h}"><span>Következő</span><b>{t}</b><i>{d}</i>{ARROW}</a></div>'


def page(path, title, desc, body, css=(), js=(), dark_header=False, current='', header_inside=False):
    depth = path.count('/') + 1 if path else 0
    p = '../' * depth
    import hashlib
    ver = lambda rel: hashlib.md5((ROOT / 'assets' / rel).read_bytes()).hexdigest()[:8]
    css_links = ''.join(f'<link rel="stylesheet" href="{p}assets/css/{c}?v={ver("css/" + c)}">' for c in ('site.css',) + tuple(css))
    js_tags = ''.join(f'<script src="{p}assets/js/{j}?v={ver("js/" + j)}" defer></script>' for j in ('site.js',) + tuple(js))
    head = '' if header_inside else f'<div class="wrap">{header(p, dark_header, current)}</div>'
    url = SITE + (path.strip('/') + '/' if path else '')
    PAGES.append(url)
    seo = f'<link rel="canonical" href="{url}">\n<meta property="og:url" content="{url}">\n<meta property="og:type" content="website">\n<meta property="og:locale" content="hu_HU">'
    if not path:
        import json
        seo += '\n<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Parázsló', 'url': SITE, 'inLanguage': 'hu', 'description': desc}, ensure_ascii=False) + '</script>'
        if GOOGLE:
            seo += f'\n<meta name="google-site-verification" content="{GOOGLE}">'
    doc = f'''<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
{seo}
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="https://parazslo.hu/assets/img/tuz-hatter-allokep.jpg">
<meta name="theme-color" content="#0F0C0A">
<link rel="icon" type="image/png" sizes="96x96" href="{p}assets/img/favicon-96.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display:ital,wght@0,300;0,400;1,300&amp;family=Inter+Tight:wght@300;400;500&amp;display=swap" rel="stylesheet">
{css_links}
{js_tags}
</head>
<body>
<a class="skip" href="#tartalom">Ugrás a tartalomhoz</a>
{head}
{menu_panel(p)}
<main id="tartalom">
{body.replace('{P}', p)}
</main>
{footer(p)}
</body>
</html>
'''
    out = BUILD / path / 'index.html' if path else BUILD / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding='utf-8')
    return out


def redirect(path, target):
    p = '../' * (path.count('/') + 1)
    out = BUILD / path / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f'<!doctype html><meta charset="utf-8"><title>Átirányítás</title><script>location.replace("{p}{target}"+location.hash)</script><meta http-equiv="refresh" content="0; url={p}{target}"><link rel="canonical" href="{SITE}{target.split("#")[0]}"><a href="{p}{target}">Tovább</a>', encoding='utf-8')


def not_found():
    pass


if __name__ == '__main__':
    import importlib.util, shutil
    if BUILD.exists():
        for f in BUILD.rglob('*.html'):
            f.unlink()
    BUILD.mkdir(exist_ok=True)
    shutil.copytree(ROOT / 'assets', BUILD / 'assets', dirs_exist_ok=True)
    for mod in sorted((ROOT / 'pages').glob('*.py')):
        spec = importlib.util.spec_from_file_location(mod.stem, mod)
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        m.build(globals())
        print('built', mod.stem)
    (BUILD / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc></url>\n' for u in PAGES) + '</urlset>\n', encoding='utf-8')
    (BUILD / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n', encoding='utf-8')
    # A CNAME fájl (parazslo.hu) csak a domain átállításakor kerül be,
    # különben a teszt cím a még Hostingerre mutató domainre irányítana.
    (BUILD / '.nojekyll').write_text('')
    (BUILD / 'CNAME').write_text('parazslo.hu\n')
