import html,json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
cases=json.loads((ROOT/'casos/cases.json').read_text())
def e(s):return html.escape(str(s),quote=True)
for c in cases:
 slug=c['slug'];url='https://www.clevr.cl/casos/'+slug+'/'
 metrics=''
 if c['metrics']:
  metrics='<div class="case-metrics">'+''.join('<div class="case-metric"><strong>'+e(n)+'</strong><span>'+e(label)+'</span></div>' for n,label in c['metrics'])+'</div>'
 features=''.join('<article class="feature"><h3>'+e(t)+'</h3><p>'+e(p)+'</p></article>' for t,p in c['features'])
 steps=''.join('<div class="flow-step"><small>0'+str(i+1)+'</small><b>'+e(t)+'</b></div>' for i,t in enumerate(c['steps']))
 savings=''.join('<tr>'+''.join('<td>'+e(x)+'</td>' for x in r)+'</tr>' for r in c['savings'])
 action=('<a class="btn secondary" href="'+c['demo']+'">Explorar demo del sistema ↗</a>' if c['demo'] else '<a class="btn secondary" href="'+c['related']+'">Ver la solución relacionada ↗</a>')
 schema=json.dumps({'@context':'https://schema.org','@type':'WebPage','name':c['title'],'description':c['intro'],'url':url,'inLanguage':'es-CL'},ensure_ascii=False).replace('</','<\\/')
 page=f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{e(c['title'])} · Caso Clevr</title><meta name="description" content="{e(c['intro'])}"><link rel="canonical" href="{url}"><meta property="og:title" content="{e(c['title'])} · Clevr"><meta property="og:description" content="{e(c['intro'])}"><meta property="og:url" content="{url}"><meta property="og:type" content="website"><meta property="og:image" content="https://www.clevr.cl/android-chrome-512x512.png"><link rel="icon" href="/favicon.ico?v=20261211"><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261211"><link rel="stylesheet" href="/casos/case.css"><script defer src="/casos/case.js"></script><script type="application/ld+json">{schema}</script></head><body>
<header class="case-nav"><a href="/" aria-label="Clevr, inicio"><img src="/demos/clevr-logo.svg" alt="Clevr"></a><nav class="case-nav-links" aria-label="Navegación"><a href="/#casos">Todos los casos</a><a href="/demos/">Demos</a><a href="/agenda/">Conversemos ↗</a></nav></header>
<main class="case-main"><p class="eyebrow">Caso Clevr / {e(c['category'])}</p><div class="case-status">{e(c['status'])}</div><h1>{e(c['title'])}</h1><p class="case-lead">{e(c['intro'])}</p><div class="actions"><a class="btn" href="#ahorro">Dónde se libera tiempo ↓</a>{action}</div>{metrics}
<div class="story-grid"><section class="story-card"><p class="eyebrow">El problema</p><h2>Trabajo que se repetía.</h2><p>{e(c['problem'])}</p></section><section class="story-card after"><p class="eyebrow">Lo que construimos</p><h2>Un proceso conectado.</h2><p>{e(c['solution'])}</p></section></div>
<section class="case-section"><p class="eyebrow">Así funciona</p><h2>Del dato al siguiente paso.</h2><div class="flow">{steps}</div><div class="feature-grid">{features}</div></section>
<section class="case-section" id="ahorro"><p class="eyebrow">Horas de trabajo y costos</p><h2>El ahorro aparece en las tareas que dejan de repetirse.</h2><p>Esta es la relación entre el trabajo manual, el cambio en el sistema y la capacidad que puede liberar el equipo.</p><div class="impact-table"><table><thead><tr><th>Tarea manual</th><th>Qué cambia con Clevr</th><th>Impacto en tiempo y costos</th></tr></thead><tbody>{savings}</tbody></table></div><div class="result-box"><h3>Resultado y alcance del proyecto</h3><p>{e(c['result'])}</p></div></section>
<section class="case-section" aria-labelledby="calc-title"><p class="eyebrow">Llévalo a tu operación</p><h2 id="calc-title">¿Cuánto vale recuperar ese tiempo?</h2><div class="calculator"><div class="calc-heading"><h3>Simula horas liberadas y su valor</h3><p>Ejemplo editable para dimensionar el impacto. Los tiempos y costos iniciales son supuestos de simulación, no un ahorro medido de este proyecto. Ajusta los valores a tu operación.</p></div><div class="calc-body"><form id="impact-calculator"><label>Volumen: {e(c['unit'])}<input name="volume" type="number" min="0" max="1000000" step="1" value="{c['volume']}"></label><label>Costo por hora del equipo (CLP)<input name="hourly" type="number" min="0" max="1000000" step="1000" value="{c['hourly']}"></label><label>Minutos manuales por tarea<input name="before" type="number" min="0" max="10000" step="1" value="{c['before']}"></label><label>Minutos con el flujo asistido<input name="after" type="number" min="0" max="10000" step="1" value="{c['after']}"></label></form><div class="calc-results" aria-live="polite"><div class="calc-result"><span>Horas liberadas al mes</span><strong id="saved-hours">—</strong></div><div class="calc-result"><span>Valor mensual del tiempo</span><strong id="time-value">—</strong></div><div class="calc-result"><span>Proyección de ese valor en 12 meses</span><strong id="annual-value">—</strong></div><div class="bar-row"><div class="bar-label"><span>Tiempo manual</span><b id="before-hours">—</b></div><div class="bar-track"><i id="before-bar"></i></div></div><div class="bar-row"><div class="bar-label"><span>Tiempo con el flujo asistido</span><b id="after-hours">—</b></div><div class="bar-track after"><i id="after-bar"></i></div></div></div></div><p class="calc-note">Cálculo: volumen × diferencia de minutos ÷ 60 × costo por hora. El ahorro de caja depende de cómo el equipo aproveche la capacidad liberada. La medición real se acuerda durante el diagnóstico y se valida con datos de operación.</p></div></section>
<section class="case-end"><div><p class="eyebrow">Tu proceso puede ser distinto</p><h2>Primero entendemos qué te quita tiempo.</h2><p>Revisamos contigo el trabajo, sus excepciones y el costo de hacerlo a mano. Después definimos una solución que tu equipo pueda usar.</p></div><a class="btn" href="/agenda/">Conversemos sobre tu operación ↗</a></section></main><footer class="case-footer"><span>Clevr · Expertos en procesos.</span><a href="/#casos">Volver a los casos →</a></footer></body></html>'''
 target=ROOT/'casos'/slug;target.mkdir(parents=True,exist_ok=True);(target/'index.html').write_text(page)

# Every homepage case opens its own explanation, rather than a demo or generic service page.
p=ROOT/'index.html';s=p.read_text();start=s.index('<!-- CASOS -->');end=s.index('<section id="propuesta"',start);section=s[start:end]
articles=list(re.finditer(r'<article class="cs-card r">[\s\S]*?</article>',section))
assert len(articles)==len(cases)
for match,c in reversed(list(zip(articles,cases))):
 article=match[0];article=re.sub(r'<div class="cs-links"><a href="[^"]+">[^<]+</a></div>','<div class="cs-links"><a href="/casos/'+c['slug']+'/">Ver qué hicimos y su impacto →</a></div>',article)
 article=article.replace('<h3>', '<p class="case-card-status">'+e(c['status'])+'</p><h3>',1) if 'case-card-status' not in article else article
 section=section[:match.start()]+article+section[match.end():]
s=s[:start]+section+s[end:];p.write_text(s)

p=ROOT/'sitemap.xml';s=p.read_text();s=re.sub(r'\s*<url>\s*<loc>https://www.clevr.cl/casos/[\s\S]*?</url>','',s)
for c in cases:s=s.replace('</urlset>','<url><loc>https://www.clevr.cl/casos/'+c['slug']+'/</loc><lastmod>2026-12-11</lastmod><priority>0.7</priority></url>\n</urlset>')
if 'https://www.clevr.cl/demos/' not in s:s=s.replace('</urlset>','<url><loc>https://www.clevr.cl/demos/</loc><lastmod>2026-12-11</lastmod><priority>0.7</priority></url>\n</urlset>')
p.write_text(s)
print('Built six case explanations and linked every homepage case.')
