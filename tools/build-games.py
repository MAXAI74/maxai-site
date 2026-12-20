"""Generate fast direct game pages. Run when tracks or game sources change."""
from pathlib import Path
import gzip,re,json,html
root=Path(__file__).resolve().parents[1]
src=root/'play'
dest=root/'games'
dest.mkdir(exist_ok=True)
def read(fn):return (src/fn).read_text(encoding='utf-8')
def js(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
def h(x):return html.escape(x,quote=True)
def write(fn,s):
 b=s.encode()
 (dest/fn).write_bytes(b)
 return len(gzip.compress(b,compresslevel=5))
songs=list(reversed(json.loads((root/'src/tracks.json').read_text(encoding='utf-8'))))
lookup={t['index']:t for t in songs}
lyrics=json.loads(read('lines.js').split('=',1)[1].strip().rstrip(';'))
parts=re.split(r'(?m)(?=^song\(\d+,)',read('stories.js'))
engine=parts.pop(0)
game={int(s.split('(',1)[1].split(',',1)[0]):s for s in parts}
meta={int(i):[a,b,c] for i,a,b,c in re.findall(r"^song\((\d+),'([^']*)','([^']*)','([^']*)',",read('stories.js'),re.MULTILINE)}
extras={61:('Проверка на кассе','Сверь товар с чеком за 45 секунд.'),18:('Чужое лицо','Запомни маски и найди ту, которая сменила цвет.'),38:('Сигнал под землёй','Отыщи пятак по сигналам металлоискателя.')}
for i,(a,b) in extras.items():meta[i]=[a,b,b]
assert set(lookup)==set(meta) and len(lookup)==63
icons=dict(re.findall(r"^ (line|pairs|puzzle):'([^']+)'",read('lobby.js'),re.MULTILINE))
titles={'line':'Верни слова на место','pairs':'Найди пару','puzzle':'Собери обложку'}
def modes(n):
 return ''.join(f'<a href="/games/{n}.html?mode={mode}" data-mode="{mode}" class="mode" style="--art:url(/play/art/{i}.webp)"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">{icons[mode]}</svg>{title}</a>' for i,(mode,title) in enumerate(titles.items(),64) if mode!='line' or str(n) in lyrics)
links=[]
for t in songs:
 n=t['index'];a,b,_=meta[n];flag='' if str(n) in lyrics else ' data-instrumental'
 links.append(f'<a class="game" href="/games/{n}.html" data-n="{n}" data-slug="{h(t["slug"])}" data-about="{h(b)}"{flag}><span class="thumb" aria-hidden="true">{n:02d}</span><span class="label"><strong>{h(t["title"])}</strong><small>{h(a)}</small></span></a>')
menu=(root/'tools/games-menu.template').read_text(encoding='utf-8').replace('[[GAMES]]','\n'.join(links)).replace('[[MODES]]',modes(63))
print('Catalog gzip',write('index.html',menu))
# Old social links, bookmarks and embedded menus also work without JavaScript.
(src/'index.html').write_bytes((dest/'index.html').read_bytes())
# Reuse the canonical game UI. Only include the current story, its graphics and its lyric lines.
orig=(root/'tools/play-source.template').read_text(encoding='utf-8')
base=orig.split('<style>',1)[1].split('#first{',1)[0]
base=re.sub(r'\.card[^{}]*\{[^}]*\}','',base)
style1=read('stories.css').splitlines()
art=read('art.css').splitlines()
ac=read('arcade.js')
paint=read('paint.js')
styles_extra="""
#back{letter-spacing:0}.more{width:min(100%,520px);margin:18px auto 10px;padding:12px 0;border-top:1px solid #fff2}.more summary{padding:9px 0;color:var(--lime);font-weight:650;cursor:pointer}.more section{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:7px}.more .mode{display:flex;flex-direction:column;justify-content:space-between;padding:11px 9px;border-radius:14px;min-height:110px;background:linear-gradient(transparent,#101116ee 91%),var(--art) center/cover,#30294b;font-size:13px;text-shadow:0 2px 6px black}.more svg{width:24px;color:#ffe9a8}.resume{display:inline-block;margin:12px 0;color:var(--lime)}
"""
def style(n):
 css=base
 if n not in extras:
  css+='.keys,.map{display:grid;gap:8px}'+''.join(style1[3:8]+style1[9:])
 css+=''.join(line for line in art[2:] if (n==3 or '.pole' not in line) and (n in (18,38) or not line.startswith('.specialArt{')) and not line.startswith('.mode.line{'))
 def keep(m):
  selector=m[1]
  tags=re.findall(r'data-(?:art|world)="(\d+)"',selector)
  if tags and str(n) not in tags:return ''
  if n not in (7,8,9,11,12,13,16,17,20,28,30,32,33,34,35,36,37,40,41,45,46,51,53,54,55,59,62) and re.search(r'\.(?:caption|letter|bubble|stone|steel|ticket|reels|film|lyric|drum|burst|dream|trail|dance|hunters|chase|cloud|whisper|cutout|evidence|stones|azure)\b',selector):return ''
  if n not in (4,11,14,31,37,45,51,53,55,57,62) and '.tiles' in selector:return ''
  if n in extras and selector.strip().startswith(('.stage','.pole','.map','.sprite','.visual','.keys')) and '.specialArt' not in selector:return ''
  if n not in extras and selector.strip().startswith(('.mask','.soil','#gal')):return ''
  return m[0]
 css=re.sub(r'([^{}]+)\{([^{}]*)\}',keep,css)
 return css+styles_extra
def artcode(n):
 if n in extras:
  if n!=18:return "const artwork=t=>'/play/art/'+t.index+'.webp'\n"
  return paint.split('const eyes=')[0]+paint[paint.index('function maskJewel'):paint.index('function enrichButtons')]
 # Keep exact SVG figures and symbol sets, pruning cases for other releases.
 p=paint[:paint.index('function maskJewel')]+paint[paint.index('function enrichButtons'):]
 p='\n'.join(line for line in p.splitlines() if not line.startswith(' case ') or f'case {n}:' in line)
 # Only those games that use symbols need the full icon sheet.
 if n not in [4,8,11,14,16,24,31,34,37,45,47,51,53,55,57,62]:
  choices=['const eyes=','const heartArt=','const starArt=','const catArt=','const dogArt=','const snowArt=','const teaArt=','const homeArt=','const flameArt=','const bellArt=','const windowArt=','const pawArt=','const boatArt=','const treeArt=','const foxArt=','const hedgeArt=','const leafArt=']
  wanted={2:['heartArt'],6:['boatArt'],10:['leafArt'],21:['heartArt'],25:['flameArt'],58:['windowArt']}.get(n,[])
  prefix=p[:p.index('const eyes=')]
  prefix+='\n'.join(x for x in p.splitlines() if any(x.startswith('const '+v+'=') for v in wanted))
  p=prefix+"\nfunction dressKey(b,v,n,grid){if(grid&&v!=null)b.dataset.cell=v}\n"+p[p.index('function frameArt'):]
 return p
def common(n):
 source=ac[:ac.index('function gameURL')]+"""function gameURL(id){return '/games/'+current().index+'.html'+(choices.has(current().index)?'?version='+choices.get(current().index):'')+(['story','klad','galya','mask'].includes(id)?'':'#'+id)}
function setRoute(id){try{history.replaceState(null,'',gameURL(id))}catch(e){}}
function menu(){location.href='/games/?song='+encodeURIComponent(selected)}
function cancelPending(){}
function start(id){if(current().index!==own){location.href=gameURL(id);return}launchGame(id)}
"""+ac[ac.index('function closeHub'):]
 source=source.replace("back.onclick=menu","back.onclick=null").replace("'https://www.maxai.su/play/'+gameURL(id)","'https://www.maxai.su'+gameURL(id)")
 source=source.replace("track.play().catch(()=>{if(audio===track)sound.textContent='Включить звук'})","track.play().catch(()=>{if(audio===track&&!track.error)sound.textContent='Включить звук'})")
 source=source.replace("track.onerror=retry","""track.onerror=retry
 board.addEventListener('click',()=>{if(audio===track&&!track.error&&!muted&&track.paused)play()})""")
 if n!=61:source='\n'.join(x for x in source.splitlines() if not x.startswith(" if(id==='galya')"))
 if n not in (18,38):source=source[:source.index(' if(!mask){')]+'\n}'
 source=source.replace(bonusCases," if(id==='line'||id==='pairs'||puzzle)return renderBonus(id,board,meter,msg,finish,cells,t,puzzle)\n")
 return source
bonusCases=ac[ac.index(" if(id==='line'){"):ac.index(" if(!mask){")]
bonusScript="function renderBonus(id,board,meter,msg,finish,cells,t,puzzle){\n"+bonusCases+"\n}"
sizes=[]
for t in songs:
 n=t['index']
 title,about,rules=meta[n]
 track={k:t[k] for k in ('index','title','slug','samples','listen')}
 tiny=[[x['index'],x['title'],x['slug']] for x in songs]
 sheet=style(n)
 data='const own='+str(n)+',item='+js(track)+',verses={}\n'
 extra='Object.assign(verses,'+js({str(n):lyrics[str(n)]} if str(n) in lyrics else {})+')\n'
 nextTrack=songs[(songs.index(t)+1)%len(songs)]
 others=[{k:nextTrack[k] for k in ('index','title','slug')}]
 if n==9:
  # Seven different songs supply the answers for the tribute.
  featured=[1,2,3,4,5,6,8]
  others.extend({'index':i,'title':lookup[i]['title']} for i in featured if i!=nextTrack['index'])
  data+='Object.assign(verses,'+js({str(i):lyrics[str(i)][:1] for i in featured})+')\n'
 data+='catalog=[item].concat('+js(others)+');selected=item.slug\n'
 data+="const specials={18:'mask',38:'klad',61:'galya'},subject=t=>({title:"+js(title)+"})\n"
 extra+='catalog='+js(tiny)+'.map(([index,title,slug])=>index===own?item:{index,title,slug})\n'
 if n==61:data+='const checkoutPage='+js(read('galya/index.html').replace("location.protocol.startsWith('http')?' '+location.href:''","' https://www.maxai.su/games/61.html'"))+'\n'
 functions=common(n)+'\n'+artcode(n)+'\n'+('' if n in extras else engine+game[n])
 start="""
const params=new URLSearchParams(location.search),wanted=params.get('mode')||location.hash.slice(1)
if(params.has('version')&&item.samples.some(s=>s.id===Number(params.get('version'))))choices.set(own,Number(params.get('version')))
const auxiliary=['line','pairs','puzzle'].includes(wanted)
if(!auxiliary)start('story')
"""
 bonus=f'<details class="more"><summary>Ещё с этой музыкой</summary><section>{modes(n)}</section><a class="resume" href="/games/{n}.html">Вернуться к игре «{h(title)}»</a></details>'
 if n==63:
  spare=orig.split('<div id="spare" hidden>')[1].split('</div><noscript>')[0]
  spare=spare.split('<a class="go"')[0].replace('Страница открылась не полностью. Пока можно сыграть в короткую версию «Пастуха».','Короткая версия игры доступна без JavaScript.')
 else:spare='<p>Для интерактивной игры нужен JavaScript. Открой эту ссылку в браузере.</p>'
 fallback=f'<h1>{h(t["title"])}</h1><h2>{h(title)}</h2><p>{h(rules)}</p><a class="go resume" href="{h(t["listen"])}">▶ Слушать</a><noscript>{spare}</noscript>'
 document=f'''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{h(t["title"])} · {h(title)} · MAXAI</title><style>{sheet}</style></head>
<body><header><a id="back" href="/games/">← Все игры</a><b>MAXAI</b><a id="exit" href="/">На сайт</a></header><main>{fallback}</main>
<script>
{functions}
{data}
{start}
</script>
{bonus}
<script>
{bonusScript}
{extra}
if(auxiliary)start(wanted)
</script>
</body></html>'''
 write(f'{n}.html',document)
 sizes.append((len(gzip.compress(document.split('</script>',1)[0].encode(),compresslevel=5)),n))
print('63 pages. Gzip sizes',min(sizes),max(sizes), 'median',sorted(sizes)[31],'Pastuh',next(x for x,n in sizes if n==63))
