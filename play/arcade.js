'use strict'
const $=s=>document.querySelector(s),main=$('main'),back=$('#back'),quit=$('#exit'),embedded=top!==self
let catalog,selected,audio,timer,game,muted=false
const choices=new Map()
const kinds={galya:['галя_отмена','Проверь чек на кассе за 45 секунд.'],klad:['клад','По сигналу металлоискателя найди пятак.'],mask:['хамелеон','Заметь, какая маска сменила цвет.']}
const cover=t=>'/media/preview-v1/'+encodeURIComponent(t.slug)+'.webp'
const rand=n=>Math.floor(Math.random()*n)
function shuffle(a){for(let i=a.length-1;i;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function stop(){clearTimeout(timer);if(audio){audio.pause();audio=null}main.className='';document.querySelector('header b').textContent='MAXAI';main.replaceChildren();window.scrollTo(0,0)}
function current(){return catalog.find(t=>t.slug===selected)}
function setRoute(hash=''){history.replaceState(null,'','?song='+encodeURIComponent(selected)+(choices.has(current().index)?'&version='+choices.get(current().index):'')+(hash?'#'+hash:''))}
function closeHub(){if(embedded)parent.postMessage('mx-close',location.origin);else location.href='/'}
if(embedded){quit.textContent='Закрыть ×';quit.onclick=e=>{e.preventDefault();closeHub()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(game)menu();else closeHub()}})
document.addEventListener('visibilitychange',()=>{if(!audio)return;if(document.hidden)audio.pause();else audio.play().catch(()=>{})})
function menu(){
 stop();game=null;back.textContent='Игры';back.disabled=true;setRoute()
 const ids=Object.keys(kinds).sort((a,b)=>Number(kinds[b][0]===selected)-Number(kinds[a][0]===selected))
 const card=(id,t,title,desc)=>`<button class="card" data-id="${id}" style="--wash:rgba(${t.accent},.38)"><img src="${cover(t)}" alt=""><span><strong>${title}</strong><small>${desc}</small></span><i aria-hidden="true">▶</i></button>`
 const puzzle=()=>(verses[current().index]?card('line',current(),'Верни слова на место','Собери пять строк песни «'+current().title+'».'):'')+card('pairs',current(),'Найди пару','Запомни, где спрятаны восемь пар обложек.')+card('puzzle',current(),'Собери обложку','«'+current().title+'» · поменяй фрагменты местами.')
 const special=ids.map(id=>{const [slug,desc]=kinds[id],t=catalog.find(t=>t.slug===slug);return card(id,t,t.title,desc)}).join('')
 const pick='<section><h2>Игры по релизу</h2><select aria-label="Выбери релиз">'+catalog.map(t=>`<option value="${t.slug}" ${t.slug===selected?'selected':''}>♫ ${t.title}</option>`).join('')+'</select><small>Музыка включается при старте игры.</small><div id="preview">'+puzzle()+'</div></section>'
 main.innerHTML='<h1>Во что сыграем?</h1>'+(kinds[ids[0]][0]===selected||!context?special+pick:pick+special)
 $('select').onchange=e=>{selected=e.target.value;setRoute();$('#preview').innerHTML=puzzle()}
 main.onclick=e=>{const b=e.target.closest('[data-id]');if(b)start(b.dataset.id)}
}
function start(id){
 stop();main.onclick=null;back.disabled=false;back.textContent='← Все игры';back.onclick=menu;game=id
 if(kinds[id])selected=kinds[id][0];if(id==='line'&&!verses[current().index])game=id='pairs'
 setRoute(id)
 const t=current(),listen=`<a class="go" href="${t.listen}" target="_blank" rel="noopener">▶ Слушать</a>`
 if(id==='galya'){main.className='full';main.innerHTML='<iframe id="gal" title="Галя, отмена!" src="galya/index.html" allow="web-share"></iframe>';document.querySelector('header b').innerHTML=listen;return}
 const puzzle=id==='puzzle',mask=id==='mask'
 const rules=id==='line'?'Нажимай на слова в том порядке, в котором они звучат в песне. За строку без подсказки — два очка.':id==='pairs'?'Открывай по две карты. Найди одинаковые обложки за минимум ходов.':puzzle?'Нажми на два фрагмента, чтобы поменять их местами. Собери картинку за минимум ходов.':mask?'Запомни маски. После вспышки нажми на ту, что сменила цвет. У тебя три жизни.':'Найди пятак за 7 проб. Цифра показывает расстояние до него в шагах по прямой или с поворотом. По диагонали ходить нельзя.'
 main.innerHTML=`<div id="panel"><div class="row"><h1>${t.title}</h1>${puzzle?'<img id="hint" alt="Образец" src="'+cover(t)+'">':''}<button id="sound">Звук</button></div><p>${rules}</p><div class="meter" role="status"></div><div class="board"></div><p id="msg" aria-live="polite"></p><footer>${listen}<button id="again">Заново</button><button id="share">Поделиться</button></footer></div>`
 const board=$('.board'),meter=$('.meter'),msg=$('#msg')
 $('#again').onclick=()=>start(id)
 const share=async e=>{const url=location.href;try{if(navigator.share)await navigator.share({title:'MAXAI · '+t.title,url});else{await navigator.clipboard.writeText(url);e.target.textContent='Скопировано'}}catch(err){if(err.name!=='AbortError')window.prompt('Ссылка на игру',url)}}
 $('#share').onclick=share
 function finish(title,details,value){
 clearTimeout(timer);if(audio){audio.pause();audio=null}
 const key='maxai:'+id+':'+selected
 let record=''
 try{let best=Number(localStorage.getItem(key))||0;if(value>0&&(!best||((mask||id==='line')?value>best:value<best)))localStorage.setItem(key,best=value);if(best)record=' · Рекорд '+best}catch{}
 main.innerHTML=`<div class="result"><img src="${cover(t)}" alt=""><h1>${t.title}</h1><h2>${title}</h2><p>${details+record}</p><div class="row"><button id="again" class="go">Ещё раз</button>${listen}<button id="share">Поделиться</button></div></div>`
 $('#again').onclick=()=>start(id);$('#share').onclick=share;window.scrollTo(0,0)
 }
 function cells(n,cls,fn){board.style.setProperty('--n',n);board.replaceChildren();return Array.from({length:n*n},(_,i)=>{const b=document.createElement('button');b.className=cls;b.setAttribute('aria-label','Ряд '+(1+Math.floor(i/n))+', место '+(1+i%n));b.onclick=()=>fn(i,b);board.append(b);return b})}
 const versions=t.samples, sound=$('#sound')
 const pick=()=>versions.find(v=>v.id===choices.get(t.index))||versions[0]
 const url=()=>'/play/songs/'+pick().id+'.mp3'
 const source=url()
 if(source){
 audio=new Audio(source);audio.loop=true
 const track=audio
 function play(){
 track.muted=muted
 sound.textContent=muted?'Включить звук':'Выключить звук'
 track.play().catch(()=>{if(audio===track)sound.textContent='Включить звук'})
 }
 sound.onclick=()=>{muted=track.paused?false:!muted;play()}
 track.onerror=()=>{sound.textContent='Повторить загрузку';sound.onclick=()=>{track.load();play()}}
 if(versions.length>1){
 const sel=document.createElement('select')
 sel.setAttribute('aria-label',t.index===9?'Песня трибьюта':'Версия песни')
 for(const v of versions)sel.add(new Option('♫ '+v.label,v.id,false,v.id===pick().id))
 sel.onchange=()=>{choices.set(t.index,Number(sel.value));setRoute(id);track.src=url();play()}
 sound.parentElement.after(sel)
 }
 play()
 }else sound.replaceWith(Object.assign(document.createElement('small'),{textContent:'Без фонограммы'}))
 if(id==='line'){
 const pool=shuffle([...verses[t.index]]).slice(0,5)
 let score=0,step=0
 board.className='words'
 function nextLine(){
 const line=pool[step],original=line.split(/\s+/),words=shuffle([...original])
 while(words.join(' ')===original.join(' ')&&new Set(original).size>1)shuffle(words)
 const answer=document.createElement('div');answer.className='answer';answer.textContent='…'
 const options=document.createElement('div');options.className='options'
 board.replaceChildren(answer,options)
 let built=[],clean=true
 meter.textContent='Строка '+(step+1)+' из 5 · Очки '+score
 msg.textContent='С какого слова начинается строка?'
 for(const w of words){
 const b=document.createElement('button');b.textContent=w;options.append(b)
 b.onclick=()=>{
 if(w!==original[built.length]){clean=false;msg.textContent='Попробуй ещё. Подсказка — «'+original[built.length]+'»';return}
 b.disabled=true;built.push(w);answer.textContent=built.join(' ');msg.textContent='Продолжай…'
 if(built.length===words.length){score+=clean?2:1;msg.textContent=clean?'Точно! +2':'Строка собрана! +1';step++;timer=setTimeout(()=>step===5?finish('Пять строк собраны','Очков '+score+' из 10',score):nextLine(),1200)}
 }
 }
 }
 nextLine();return
 }
 if(id==='pairs'){
 const pack=shuffle([t,...shuffle(catalog.filter(x=>x!==t)).slice(0,7)])
 const a=shuffle([...pack,...pack]);let open=-1,locked=false,moves=0,hits=0
 const show=()=>meter.textContent='Пар '+hits+' из 8 · Ходов '+moves
 show()
 const deck=cells(4,'flip',(i,b)=>{
 if(locked||i===open||b.disabled)return
 b.style.backgroundImage='url("'+cover(a[i])+'")';b.textContent='';b.setAttribute('aria-label',a[i].title)
 if(open<0){open=i;return}
 moves++;const prev=deck[open]
 if(a[open]===a[i]){
 hits++;msg.textContent='«'+a[i].title+'»';b.disabled=prev.disabled=true;open=-1
 if(hits===8)timer=setTimeout(()=>finish('Все пары найдены!','Ходов '+moves,moves),800)
 }else{
 locked=true;timer=setTimeout(()=>{for(const c of [b,prev]){c.style.backgroundImage='';c.textContent='M';c.setAttribute('aria-label','Карта '+(deck.indexOf(c)+1))}locked=false;open=-1},950)
 }
 show()
 })
 deck.forEach((b,i)=>{b.textContent='M';b.setAttribute('aria-label','Карта '+(i+1))});return
 }
 if(puzzle){
 let a=shuffle([0,1,2,3,4,5,6,7,8]),pick=-1,moves=0
 while(a.filter((v,i)=>i===v).length>2)shuffle(a)
 const pieces=cells(3,'piece',i=>{if(pick<0)pick=i;else{if(i!==pick){[a[i],a[pick]]=[a[pick],a[i]];moves++}pick=-1}draw()})
 function draw(){let right=0;pieces.forEach((b,i)=>{const v=a[i];b.style.backgroundImage='url("'+cover(t)+'")';b.style.backgroundPosition=(v%3)*50+'% '+Math.floor(v/3)*50+'%';b.classList.toggle('picked',i===pick);if(i===v)right++});meter.textContent='Ходов '+moves+' · На месте '+right+' из 9';if(right===9){board.style.pointerEvents='none';pieces.forEach(b=>b.disabled=true);board.style.gap='0';timer=setTimeout(()=>finish('Обложка собрана!','Ходов '+moves,moves),580)}}
 draw();return
 }
 if(!mask){
 const target=rand(36);let tries=0,last=12
 meter.textContent='Осталось проб · 7'
 cells(6,'soil',(i,b)=>{
 const d=Math.abs(i%6-target%6)+Math.abs(Math.floor(i/6)-Math.floor(target/6))
 b.disabled=true;b.classList.add('used');b.textContent=d;tries++;meter.textContent='Осталось проб · '+(7-tries)
 if(!d||tries===7){const coin=board.children[target];coin.className='soil found';coin.textContent='5 к';Array.from(board.children).forEach(c=>c.disabled=true);msg.textContent=d?'Вот где был пятак!':'Есть сигнал!';timer=setTimeout(()=>finish(d?'Пятак ускользнул':'Пятак найден!',d?'Попробуй ещё раз':'Проб '+tries,d?0:tries),1200);return}
 b.textContent=d;b.style.background='hsl('+(42-d*3)+' 70% '+(48-d*3)+'%)';b.style.color='#fff';msg.textContent=(tries===1?'Первый сигнал':d<last?'Теплее':d===last?'Так же далеко':'Холоднее')+' · '+d+' '+(d===1?'шаг':d<5?'шага':'шагов')+' до монеты';last=d
 });return
 }
 let lives=3,score=0
 const colors=['#fc9e58','#7369ed','#24b694','#de4779']
 function round(){
 const n=score<3?2:score<7?3:4,target=rand(n*n),a=Array.from({length:n*n},()=>rand(4))
 meter.textContent='Угадано '+score+' · '+'♥ '.repeat(lives)
 msg.textContent='Запомни цвета…'
 const masks=cells(n,'mask',i=>{
 masks.forEach(b=>b.disabled=true);masks[target].style.outline='3px solid #d5ff93'
 if(i===target){score++;msg.textContent='Верно!'}else{lives--;msg.textContent='Менялась выделенная маска';masks[i].style.opacity='.35'}
 timer=setTimeout(()=>lives?round():finish('Маски сняты','Угадано '+score,score),900)
 })
 masks.forEach((b,i)=>{b.disabled=true;b.style.setProperty('--hue',colors[a[i]]);b.innerHTML='<svg viewBox="0 0 100 90" aria-hidden="true"><path fill="#fff6df" d="M8 16Q30 2 50 20Q70 2 92 16C86 74 66 64 50 80C34 64 14 74 8 16"/><path fill="#24172d" d="M19 30Q38 28 44 44Q25 47 19 30M81 30Q62 28 56 44Q75 47 81 30M38 57Q50 62 62 57Q50 71 38 57"/></svg>'})
 timer=setTimeout(()=>{board.style.opacity='0';timer=setTimeout(()=>{masks[target].style.setProperty('--hue',colors[(a[target]+1+rand(3))%4]);board.style.opacity='1';masks.forEach(b=>b.disabled=false);msg.textContent='Какая маска поменяла цвет?'},340)},1600+n*230)
 }
 round()
}
const context=new URLSearchParams(location.search).get('song')
fetch('/src/tracks.json?v=3').then(r=>r.json()).then(data=>{catalog=data.reverse();selected=catalog.some(t=>t.slug===context)?context:catalog[0].slug;const v=new URLSearchParams(location.search).get("version");if(v!==null&&current().samples.some(x=>x.id===Number(v)))choices.set(current().index,Number(v));const id=location.hash.slice(1);if(Object.hasOwn(kinds,id)||['puzzle','line','pairs'].includes(id))start(id);else menu()}).catch(()=>{main.innerHTML='Не удалось загрузить каталог. <a href="/play/">Повторить</a>'})
