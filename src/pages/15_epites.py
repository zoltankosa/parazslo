# Felépül, aztán befűt: görgetésre összeálló kályha (korábban a főoldal közepe volt)
def build(g):
    import importlib.util as _iu, pathlib as _pl
    _sp = _iu.spec_from_file_location('kalyha_svg', _pl.Path(__file__).parent.parent / 'kalyha_svg.py'); _m = _iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
    here = 'tudastar/epits-fel/'
    body = _m.html(g['ARROW'], g['sub_label']('{P}', here)) + '<div id="tovabb">' + g['next_step']('{P}', here) + '</div>'
    g['page']('tudastar/epits-fel', 'Építs fel egy cserépkályhát – Parázsló', 'Görgetésre felépül, begyullad és átmelegszik egy félbevágott cserépkályha. A végén tudni fogod, miért fűt még másnap is.',
              body, css=('home.css', 'kalyha.css', 'pages.css'), js=('scrolly.js', 'kalyha.js'), current=here)
