'use strict'
const stories={}
function song(n,title,about,rules,play){stories[n]={title,about,rules,play}}
function scene(t,board,meter,msg,finish){
 const story=stories[t.index], list=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 board.className='stage';board.dataset.art=t.index;board.style.setProperty('--art','url("'+artwork(t)+'")')
 board.innerHTML='<div class="visual"></div><div class="keys"></div>'
 const art=board.firstChild,keys=board.lastChild
 let ended=false
 const show=(s,m='',note='')=>{art.innerHTML=frameArt(t.index,s,m,note);if(meter.textContent!==m)meter.textContent=m;if(msg.textContent!==note)msg.textContent=note}
 const keysOf=(items,fn,cols=2,grid=false)=>{
 keys.textContent='';keys.style.setProperty('--cols',cols);keys.className='keys'+(grid?' tiles':'')
 items.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.disabled=v===null;b.textContent=v==null?'':v;dressKey(b,v,t.index,grid,i);b.setAttribute('aria-label',grid?'Ряд '+(1+Math.floor(i/cols))+', место '+(i%cols+1)+' · '+(v||'пусто'):v||'Пусто');b.onclick=()=>{if(!ended){fn(i,b)}};keys.append(b)});enrichButtons(keys)
 }
 function done(s,ok=true){if(ended)return;ended=true;clearTimeout(timer)
 if(ok)try{localStorage.setItem('mx-won-'+t.index,'1')}catch{}
 finish(ok?'Пройдено':'Попробуй ещё',s,0)}
 const lose=s=>done(s,false),after=(ms,fn)=>{clearTimeout(timer);timer=setTimeout(()=>{if(!ended&&board.isConnected)fn()},ms)}
 const loop=fn=>{let elapsed=0,prev=performance.now();function run(){const now=performance.now();if(!document.hidden){elapsed+=Math.min(80,now-prev);fn(elapsed/1000)}prev=now;if(!ended)after(32,run)}run()}
 const svg=s=>'<svg viewBox="0 0 320 116" width="100%" aria-hidden="true">'+s+'</svg>'
 const orb=(x,y,r=8,c='var(--ink)')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const bar=(x,w,c='var(--ink)')=>'<rect x="'+x+'" y="47" width="'+w+'" height="22" rx="8" fill="'+c+'"/>'
 const track=(x,l,w)=>svg(bar(10,300,'#ffffff25')+bar(10+l*3,w*3,'#b1fdae88')+orb(10+x*3,58,8,'white'))
 const grid=(n,w,f,click)=>keysOf(list(n,f),click,w,true)
 const sum=a=>a.reduce((x,y)=>x+y,0)
 const pick=a=>a[rand(a.length)]
 const walk=(p,d,w)=>p+[-w,1,w,-1][d]
 const adjacent=(a,b,w)=>Math.abs(a%w-b%w)+Math.abs(Math.floor(a/w)-Math.floor(b/w))===1
 const dirs=['↑','→','↓','←']
 const note=s=>msg.textContent=s
 story.play({show,keysOf,done,lose,after,loop,grid,list,svg,orb,bar,track,sum,pick,walk,adjacent,dirs,note,art,meter,keys,t})
}
song(1,'Кем я стал','Собери портрет из решений прошлого.','Начни с единицы. Пройди три развилки, чтобы получить число на зеркале.',({show,keysOf,done,lose,pick})=>{
 let x=1,i=0;const goal=pick([9,11,12,14,15,18,20]),ways=[[2,4],[2,3],[3,5]]
 function draw(){show('Я сейчас · '+x,'В зеркале · '+goal,'Шаг '+(i+1)+' из 3')
 const [a,b]=ways[i];keysOf([i===1?'Удвоить':'Прибавить '+a,i===1?'Утроить':'Прибавить '+b],j=>{x=i===1?x*(j?b:a):x+(j?b:a);if(++i===3)return x===goal?done('Узнал себя. Все три решения привели к '+x+'.'):lose('Получилось '+x+'. Попробуй другую развилку.');draw()})}draw()
})
song(2,'Дальний разговор','Два часовых пояса. Один свободный вечер.','Найди час, когда оба дома. Здесь можно звонить с 18 до 22 включительно, там — с 20 до 21. Смещение меняется.',({show,keysOf,done,note})=>{
 let i=0,h=16;function draw(){let d=[3,-1,2][i];show(h+':00  ↔  '+(h+d)%24+':00','Разговор '+(i+1)+' из 3','Там разница '+(d>0?'+':'')+d+' ч')
 keysOf(['− час','Позвонить','+ час'],j=>{if(j===1){if(h<18||h>22||h+d<20||h+d>21)return note('Один из вас ещё занят.');if(++i===3)return done('У вас снова нашлось время поговорить.');h=16}else h=Math.min(23,Math.max(14,h+j-1));draw()},3)}draw()
})
song(3,'Кольца волхвов','Сними оковы и вернись на землю.','Жрец запер три кольца на первом столбе. Перенеси их на третий. Выбирай откуда и куда. Большое на малое класть нельзя.',({show,keysOf,done,note})=>{
 let a=[[3,2,1],[],[]],p=-1;function draw(){show(a.map((x,i)=>'<div class="pole'+(p===i?' lifted':'')+'">'+x.slice().reverse().map(v=>'<b data-ring="'+v+'" style="width:'+v*28+'%"></b>').join('')+'</div>').join(''),'На земле · '+a[2].length+' / 3',p<0?'Выбери столб с кольцом':'Перенеси верхнее кольцо со столба '+(p+1))
 keysOf(['I','II','III'],i=>{if(p<0){if(a[i].length)p=i}else{if(a[i][a[i].length-1]<a[p][a[p].length-1])return note('Здесь кольцо меньше.');a[i].push(a[p].pop());p=-1}if(a[2].length===3)return done('Кольца спали. Антей снова чувствует землю.');draw()},3)}draw()
})
song(4,'Источник','Соедини родник с берегом души.','Поворачивай русла по часовой стрелке. Вода идёт от капли к сердцу. Собери одну непрерывную линию через все девять клеток.',({show,grid,done,list})=>{
 const goal=[1,1,2,1,1,3,0,1,1],corner=[2,3,5,6],a=goal.map((v,i)=>(v+1+rand(3))%(corner.includes(i)?4:2))
 function draw(){show('💧 ↘　　↘ ♡','Вход слева сверху · выход справа снизу','Верхний и нижний ряд идут вправо, средний — влево.')
 grid(9,3,i=>(corner.includes(i)?'└┌┐┘':'│─')[a[i]],i=>{a[i]=(a[i]+1)%(corner.includes(i)?4:2);if(a.join()==goal.join())return done('Вода дошла до берега.');draw()})}draw()
})
song(5,'Время на близких','Дни исчезают, пока ты откладываешь встречи.','За семь дней успей увидеть троих. Смотри, кто уезжает раньше. День отъезда ещё в твоём распоряжении.',({show,keysOf,done,lose})=>{
 let day=1,people=[['Друг',3,7],['Брат',2,2],['Родители',2,5]]
 function draw(){show('День '+day,'До конца недели · '+(8-day),'Время в пути входит в длительность.')
 keysOf(people.map(([s,d,l])=>s+' · '+d+' дн. · до '+l+'-го'),i=>{let [s,d,l]=people.splice(i,1)[0];day+=d;if(day-1>l)return lose(s+' уже в дороге. Начни с самой срочной встречи.');if(!people.length)return done('Семь дней, три встречи. Никто не остался на потом.');draw()},1)}draw()
})
song(6,'Шквал','Разверни парус под меняющимся ветром.','Ветер сносит лодку вбок на число клеток у стрелки. Руль добавляет свой сдвиг. Останься в фарватере шесть переходов.',({show,keysOf,done,lose,list,pick})=>{
 let x=3,i=0;function draw(){let d=pick([-2,-1,1,2]);show(list(7,j=>j===x?'⛵':'﹏').join(''),'Переход '+(i+1)+' / 6 · '+(d<0?'←':'→')+Math.abs(d),'На следующем участке открыты клетки 2–6.')
 keysOf(['←2','←1','0','1→','2→'],j=>{x+=d+j-2;if(x<1||x>5)return lose('Ветер прижал лодку к берегу.');if(++i===6)return done('Штиль кончился. Ты поймал свой ветер.');draw()},5)}draw()
})
song(7,'Ля-ля-ля','Признайся, пока в голове не остался один сумбур.','Убери слова-паразиты. Каждое «ля» исчезает вместе с соседним «ля». Оставь только «Ты нравишься мне».',({show,keysOf,done,note})=>{
 let a=['Ты','ля','это','ля','как его','нравишься','ля','ну','ля','мне']
 function draw(){show(a.join(' '),'Лишних слов · '+(a.length-3));keysOf(a,i=>{if(['Ты','нравишься','мне'].includes(a[i]))return note('Эти слова нужны.');if(a[i]==='ля'){if(a[i+1]==='ля')a.splice(i,2);else if(a[i-1]==='ля')a.splice(i-1,2);else return note('Сначала убери слова между двумя «ля».')}else a.splice(i,1);if(a.length===3)return done('Ты нравишься мне. Получилось сказать прямо.');draw()},3)}draw()
})
song(8,'След сна','Запомни то, что исчезнет при пробуждении.','Смотри на знаки. Когда они погаснут, восстанови их в обратном порядке. Три сна становятся длиннее.',({show,keysOf,done,lose,after,list,pick})=>{
 let n=3;const signs=['☾','✧','◈','☀'];function round(){const a=list(n,()=>pick(signs));keysOf([],()=>{});show(a.join('　'),'Сон '+(n-2)+' / 3');after(n*700,()=>{show('· '.repeat(n),'Начни с последнего знака');keysOf(signs,i=>{if(signs[i]!==a.pop())return lose('Сон растаял. Вспоминай с конца.');if(!a.length)return ++n===6?done('Три сна остались с тобой.'):round();show('· '.repeat(a.length),'Ещё '+a.length)},4)})}round()
})
song(9,'Семь голосов','Узнай песни трибьюта по фрагментам текста.','Раздай семи записям их названия. После верного ответа услышишь соответствующую версию.',({show,keysOf,done,note,t})=>{
 let ids=shuffle([1,2,3,4,5,6,8]);function draw(){const id=ids[0],titles=shuffle(ids.map(i=>catalog.find(x=>x.index===i).title));show('«'+verses[id][0]+'»','Узнано · '+(7-ids.length)+' / 7')
 keysOf(titles,j=>{if(titles[j]!==catalog.find(x=>x.index===id).title)return note('Эта строка из другой песни.');const s=$('#panel select');s.value=t.samples.find(x=>x.label===titles[j]).id;s.onchange();ids.shift();if(!ids.length){show('Семь голосов вместе','Финальная запись');keysOf(['Завершить'],()=>done('Все семь голосов снова вместе.'),1);return}draw()})}draw()
})
song(10,'Листопад','Поймай осенние листья между порывами ветра.','Двигай корзину под золотой лист. Поймай пять. Три промаха завершат осень.',({show,keysOf,done,lose,loop,svg,orb,bar})=>{
 let x=2,n=0,m=0,k=0,p=rand(5);keysOf(['←','→'],j=>x=Math.min(4,Math.max(0,x+(j?1:-1))))
 loop(t=>{let y=(t-k)/(2.9-n*.22);if(y>=1){if(x===p)n++;else m++;if(n===5)return done('Золотой букет собран.');if(m===3)return lose('Листья легли на скамейку.');k=t;p=rand(5);y=0}
 show(svg('<text x="'+(18+p*62+12*Math.sin(y*6.28))+'" y="'+(22+y*75)+'" font-size="26">🍂</text><rect x="'+(11+x*62)+'" y="98" width="50" height="9" rx="4" fill="var(--ink)"/>'),'Листья '+n+' / 5 · мимо '+m+' / 3')})
})
song(11,'Город засыпает','Погаси окна до появления луны.','Каждое окно переключает свой свет и свет соседей по вертикали и горизонтали. Погаси весь дом.',({show,grid,done,adjacent,list})=>{
 let a=list(9,()=>false);function flip(k){a=a.map((v,i)=>i===k||adjacent(k,i,3)?!v:v)}
 shuffle(list(9,i=>i)).slice(0,3).forEach(flip)
 function draw(){show('☾　'+a.filter(Boolean).length+' окон','Тихий час');grid(9,3,i=>a[i]?'🟨':'▪',i=>{flip(i);if(!a.some(Boolean))return done('Город уснул. В окне осталась луна.');draw()})}draw()
})
song(12,'Антон на линии','Распознай звонки с обещанием миллиона.','Не пропусти обычные звонки. Оцени, что просит собеседник, даже если на экране знакомое имя.',({show,keysOf,done,lose})=>{
 let a=shuffle([['Антон','Вам миллион! Продиктуйте ПИН.',0],['Мама','Назови код из банковского сообщения.',0],['Антон','Я у подъезда. Спустишься?',1],['Друг','Переведи на чужую карту, потом объясню.',0],['Брат','Во сколько приходить на ужин?',1]])
 function draw(){let [s,m,k]=a.pop();show('«'+m+'»','На экране · '+s,'Ещё звонков после этого · '+a.length);keysOf(['Сбросить','Продолжить'],i=>{if(i!==k)return lose(k?'Разговор был обычным.':'Знакомое имя не гарантирует, кто звонит.');if(!a.length)return done('Антон всё ещё обещает миллион. Телефон уже в кармане.');draw()})}draw()
})
song(13,'Под позолотой','За красивой витриной прячется настоящий поступок.','У тебя две проверки на три обещания. Раскрой, кто помог без выгоды, и выбери его.',({show,keysOf,done,lose,note})=>{
 const a=shuffle([['Цветы','Счёт за букет прислали тебе.'],['Стихи','Эти строки разосланы всем подряд.'],['Молчание','Всю ночь ждал с тобой в приёмном покое.']]);let seen=[]
 function draw(){show(seen.map(i=>a[i].join(' · ')).join('<br>')||'Три знака внимания','Проверок осталось · '+(2-seen.length))
 keysOf(a.map(([v],i)=>seen.includes(i)||seen.length===2?null:'Проверить · '+v).concat(a.map(([v])=>'Выбрать · '+v)),i=>{if(i<3){seen.push(i);draw()}else if(a[i-3][0]==='Молчание')done('Рядом остался тот, кто ничего не обещал.');else lose(a[i-3][1])},3)}draw()
})
song(14,'Ближний свет','Дойди домой по дороге, которую видно на один шаг.','Начни в левом верхнем углу. Иди по светлым соседним клеткам к дому. В тупике можно вернуться.',({show,grid,done,adjacent})=>{
 let x=0,seen=new Set();function draw(){show('☾　　⌂','До дома минимум шагов · '+(8-x%5-Math.floor(x/5)));grid(25,5,i=>i===x?'●':i===24?'⌂':adjacent(i,x,5)||seen.has(i)?[2,5,7,9,13,16,19,21].includes(i)?'×':'✧':'·',i=>{if(!adjacent(i,x,5)||[2,5,7,9,13,16,19,21].includes(i))return;seen.add(x);x=i;if(x===24)return done('У порога горит свет.');draw()})}draw()
})
song(15,'Вдох и тишина','Поймай паузу между вдохом и выдохом.','На вдохе круг растёт. Нажми в момент, когда он замер. Затем поймай паузу на выдохе. Три точные паузы подряд.',({show,keysOf,done,loop,svg,orb,note})=>{
 let count=0,last=-1,phase=0,k=0
 keysOf(['Поймать паузу'],()=>{if(k===last)return;if(phase<2){count=0;return note('Круг ещё движется.')}last=k;if(++count===3)return done('Ты услышал тишину между звуками.');note('Есть. Жди следующую паузу.')},1)
 loop(t=>{k=Math.floor(t/3);phase=t%3;const v=Math.min(1,phase/2);show(svg(orb(160,58,50,'#ffffff14')+orb(160,58,12+36*(k%2?1-v:v),phase>=2?'var(--ink)':'#97a9e3')),'Паузы · '+count+' / 3',phase>=2?(last===k?'Есть!':'Сейчас'):(k%2?'Выдох':'Вдох'))})
})
song(16,'Синий кот','В бреду всё в комнате вдруг пошло наоборот.','Считай охотников и собак. Синий кот меняет правило — при нём выбирай тех, кого меньше. Без него выбирай большинство.',({show,keysOf,done,lose,list})=>{
 let k=0;function draw(){let cat=k%2===1||k===4,n=1+rand(4),m=5-n;show(shuffle([...list(n,()=>'🧔'),...list(m,()=>'🐕'),...(cat?['🐈‍⬛']:[])]).join(' ').replace('🐈‍⬛','<span style="color:#65baff">СИНИЙ КОТ</span>'),'Видение '+(k+1)+' / 6')
 keysOf(['Охотники','Собаки'],j=>{if((j===0)!==((n>m)!==cat))return lose('Охотников '+n+', собак '+m+'. '+(cat?'Кот всё перевернул.':'Кота не было.'));if(++k===6)return done('Комната снова пуста. Кот умывается как обычно.');draw()})}draw()
})
song(17,'Последний перрон','Отпусти уходящий поезд, сохранив тёплые мгновения.','Оставь три воспоминания на пять мест. Поезд забирает всё остальное. Порядок нельзя менять.',({show,keysOf,done,lose})=>{
 let a=[['Запах чая',1],['Длинный спор',4],['Смешной снимок',2],['Целый вокзал',5],['Тепло руки',2]],p=5,n=0
 function draw(){let [s,v]=a.shift();show(s+' · '+v,'Мест '+p+' · сохранено '+n+' / 3','Впереди ещё '+a.length);keysOf([p>=v?'Оставить':null,'Отпустить'],i=>{if(!i){p-=v;n++}if(n===3)return done('Поезд ушёл. Три тёплых мгновения остались.');if(!a.length)return lose('В памяти не хватило места для трёх мгновений.');draw()})}draw()
})
song(19,'Просвет','Верни небу цвет за металлической пеленой.','Сдвигай три створки. Первая тянет вторую, вторая — третью. Совмести все просветы в центре, на отметке 3.',({show,keysOf,done,svg,bar,orb})=>{
 let a=[0,2,4];function draw(){show(svg(a.map((x,i)=>'<g transform="translate(0,'+((i-1)*32)+')">'+bar(10,300,'#b2c3d74a')+orb(40+60*x,58,11,x===2?'var(--ink)':'#9ddaff')+'</g>').join('')),a.map(x=>x+1).join('　·　'),'После пятой отметки снова первая.')
 keysOf(['I + II','II + III','III'],i=>{a[i]=(a[i]+1)%5;if(i<2)a[i+1]=(a[i+1]+1)%5;if(a.every(x=>x===2))return done('Сквозь сталь снова видно небо.');draw()},3)}draw()
})
song(20,'Сыквенный ток','Поменяй украденные согласные местами.','Выбери два перепутанных начала слов, чтобы вернуть обычный смысл трём оговоркам из песни.',({show,keysOf,done,note})=>{
 const rounds=[[['С','Т'],['ЫКВЕННЫЙ ','ОК']], [['ФИЛ','КУР'],['ЕЙНОЕ ','Е']], [['С','КЛ'],['ОНИТ В ','ОН']]]
 let k=0;function draw(){let [heads,ends]=rounds[k],p=-1;show(heads[0]+ends[0]+heads[1]+ends[1],'Оговорка '+(k+1)+' / 3','Поменяй начала слов.');keysOf(shuffle([...heads,...ends]),(j,b)=>{if(!heads.includes(b.textContent))return note('Нужны начала обоих слов.');if(p===j)return;if(p<0){p=j;b.disabled=true;return}const result=k===1?'КУРИНОЕ ФИЛЕ':heads[1]+ends[0]+heads[0]+ends[1];if(++k===3)return done(result+' — теперь можно спать.');draw();note('Получилось «'+result+'».')},2)}draw()
})
song(21,'Химия или полёт','Уравновесь земное притяжение и ощущение полёта.','Сердце должно оказаться на высоте 7 с запасом сил 3. Полёт тратит силы, пауза возвращает их и опускает на один этаж.',({show,keysOf,done,lose,svg,orb})=>{
 let h=0,e=5,n=0;function draw(){show(svg(orb(160,104-h*10,10)+orb(190,34,4,'white')),'Высота '+h+' / 7 · силы '+e+' / 3','Осталось ходов · '+(8-n));keysOf([e&&h<=8?'Взлететь +2':null,h>0?'Пауза −1':null],i=>{h+=i?-1:2;e+=i?2:-1;if(h===7&&e===3)return done('Паришь и всё ещё чувствуешь землю.');if(++n===8)return lose('Попробуй четыре взлёта и одну паузу.');draw()})}draw()
})
song(22,'Между льдинами','Пролети сквозь ночной пролив.','Светлая точка летит вверх. В каждом ряду есть один просвет. Меняй полосу до столкновения.',({show,keysOf,done,lose,loop,svg,orb,list})=>{
 let lane=1,k=0,gap=rand(3),last=0;keysOf(['Лево','Центр','Право'],i=>lane=i,3)
 loop(t=>{let y=(t-last)*42;if(y>=93){if(gap!==lane)return lose('Путь преградила льдина.');if(++k===7)return done('Сны и льдины остались позади.');last=t;gap=(gap+1+rand(2))%3;y=0}
 show(svg(list(3,i=>i===gap?'':'<rect x="'+(10+i*103)+'" y="'+y+'" width="95" height="14" rx="5" fill="#b9eaff"/>').join('')+orb(57+lane*103,104)), 'Проливы · '+k+' / 7')})
})
song(23,'Свободный вечер','Умести собственные желания в один вечер.','Заполни ровно 180 минут. Оставь время и на компанию, и на себя. Повторное касание отменяет выбор.',({show,keysOf,done,sum})=>{
 const a=[['Двор',75],['Кино с друзьями',120],['Йога',45],['Наушники',60],['Прогулка',30]];let set=new Set()
 function draw(){let v=sum([...set].map(i=>a[i][1]));show((180-v)+' мин','До полуночи','Первые два занятия — с друзьями. Остальные — свои.')
 keysOf(a.map(([s,d],i)=>(set.has(i)?'✓ ':'')+s+' · '+d),i=>{set.has(i)?set.delete(i):set.add(i);if(sum([...set].map(j=>a[j][1]))===180&&[...set].some(j=>j<2)&&[...set].some(j=>j>=2))return done('У этого вечера есть место и для тебя.');draw()})}draw()
})
song(24,'Одно движение','Две фигуры движутся зеркально. Встреться в центре.','Стрелки ведут белую точку. Золотая идёт в обратную сторону. Стены останавливают каждую отдельно.',({show,grid,keysOf,done,dirs,walk,adjacent,list})=>{
 let a=0,b=24;const wall=[2,6,8,16,18,22]
 function draw(){show('<div class="map">'+list(25,i=>'<span>'+(i===a?'⚪':i===b?'🟡':wall.includes(i)?'■':i===12?'♡':'·')+'</span>').join('')+'</div>','Общая цель · ♡')
 keysOf(dirs,i=>{function go(x,d){let y=walk(x,d,5);return y>=0&&y<25&&adjacent(x,y,5)&&!wall.includes(y)?y:x}a=go(a,i);b=go(b,(i+2)%4);if(a===12&&b===12)return done('Два пути сошлись в одной точке.');draw()},4)}draw()
})
song(25,'Огонь до рассвета','Сбереги пламя на ночном переходе.','Ветер отнимает деления у огня. Трижды можно прикрыть его ладонью, дважды — добавить по два деления. Продержись шесть привалов.',({show,keysOf,done,lose})=>{
 let a=shuffle([1,1,2,2,3,3]),f=4,s=3,b=2;function draw(){let v=a.shift();show('🔥 '+f+'　　Ветер −'+v,'Следом · '+(a.join(' · ')||'рассвет'))
 keysOf(['Идти',s?'Прикрыть · '+s:null,b?'Добавить · '+b:null],i=>{if(i===1)s--;else{if(i===2){b--;f+=2}f-=v}if(f<=0)return lose('Пламя погасло. Прикрой его от сильных порывов.');if(!a.length)return done('Пламя встречает рассвет вместе с вами.');draw()},3)}draw()
})
song(26,'На краю','Удержи две искры на одной орбите.','Внешняя искра движется сама. Подгони внутреннюю по углу и нажми «Вместе». Поймай три совпадения.',({show,keysOf,loop,done,svg,orb})=>{
 let a=0,b=0,n=0,cool=0,time=0;keysOf(['−30°','Вместе','+30°'],i=>{if(i!==1)a+=(i-1)*Math.PI/6;else if(time>cool){if(Math.cos(a-b)>.93){cool=time+1.5;if(++n===3)done('Обе искры движутся вместе.')}else n=0}},3)
 loop(t=>{time=t;b=t*(1.15+n*.16);show(svg([35,51].map(r=>'<circle cx="160" cy="58" r="'+r+'" stroke="#ffffff55" fill="none"/>').join('')+orb(160+35*Math.cos(a),58+35*Math.sin(a))+orb(160+51*Math.cos(b),58+51*Math.sin(b),6,'#ff986d')),'Совпадения · '+n+' / 3',time<cool?'Попадание':Math.cos(a-b)>.93?'Вместе!':'Совмести углы')})
})
song(27,'Бит без слов','Сыграй партию ударных поверх оригинала.','Касайся площадки, когда падающие ноты пересекают белую черту. Попади хотя бы в 7 из 10 ударов.',({show,keysOf,loop,done,lose,svg,orb})=>{
 const beats=[1.68,3.15,4.37,6.51,8.05,10.04,11.67,13.37,16.8,18.08]
 let hit=new Set(),offset=0,now=0,feedback='',until=0
 keysOf(['Удар'],()=>{const j=beats.findIndex((b,i)=>!hit.has(i)&&Math.abs(b-now)<.23);if(j>=0)hit.add(j);feedback=j>=0?'В такт!':'Мимо';until=now+.46},1)
 loop(t=>{if(audio&&!audio.paused&&audio.readyState>=2)offset=audio.currentTime-t;now=t+offset
 if(now>18.5)return hit.size>=7?done('Твоя партия · '+hit.size+' из 10.'):lose('Попаданий · '+hit.size+'. Смотри на черту.')
 show(svg('<path d="M25 92H295" stroke="white" stroke-width="2"/>'+beats.map((b,i)=>hit.has(i)?'':orb(160,92+(now-b)*66,10)).join('')),'Попадания · '+hit.size+' / 10',now<until?feedback:'Лови ноту на линии')})
})
song(28,'Бам / бук','Отвечай на слоги барабанщика.','Барабанщик показывает первую половину. Добавляй противоположный слог. В двойном такте повтори его вместо ответа.',({show,keysOf,done,lose})=>{
 let n=0;function draw(){let b=rand(2),echo=n%3===2;show(['БАМ','БУК'][b]+(echo?' × 2':' → ?'),'Такт '+(n+1)+' / 10',echo?'Двойной · повтори':'Обычный · дополни')
 keysOf(['БАМ','БУК'],i=>{if((b===i)!==echo)return lose('Сбился ритм на такте '+(n+1)+'.');if(++n===10)return done('Бамбук! Десять тактов без ошибки.');draw()})}draw()
})
song(29,'Созвездие грёз','Нарисуй созвездие одним росчерком.','Начни с любой звезды. Пройди каждую линию ровно один раз. Уже пройденные линии тускнеют.',({show,keysOf,done,lose,note,svg,orb})=>{
 const p=[[60,102],[60,45],[160,12],[260,45],[260,102]],edges=['01','12','23','34','04','13','03','14'];let x=-1,used=[]
 function draw(){show(svg(edges.map(e=>{let [a,b]=e.split('');return '<path d="M'+p[a]+'L'+p[b]+'" stroke="'+(used.includes(e)?'#ffffff20':'#d7c6ff')+'" stroke-width="2"/>'}).join('')+p.map(([a,b],i)=>orb(a,b,11,i===x?'#ffd36a':'#d3c7ff')+'<text x="'+a+'" y="'+(b+5)+'" text-anchor="middle" font-size="14">'+(i+1)+'</text>').join('')),'Линии · '+used.length+' / 8')
 keysOf([1,2,3,4,5],i=>{if(x!==-1){let e=[x,i].sort().join('');if(!edges.includes(e)||used.includes(e))return note('Здесь нет свободной линии.');used.push(e)}x=i;if(used.length===8)return done('Все звёзды соединены одной нитью.');if(!edges.some(e=>!used.includes(e)&&e.includes(x)))return lose('Тупик. Начни с нижней звезды.');draw()},5)}draw()
})
song(30,'Сохранить имена','Верни выцветшие буквы в памятную надпись.','У каждой строки остался след. Вставь пропущенные буквы по порядку. Ошибку можно исправить.',({show,keysOf,done,note})=>{
 let letters=shuffle(['А','Я','Е','М','И']),s='П·М·ТЬ  О  Н·Х  Б·СС·ЕРТНА',n=0,target='АЯИЕМ'
 function draw(){show(s,'Восстановлено · '+n+' / 5');keysOf(letters,i=>{if(letters[i]!==target[n])return note('Посмотри на первую пустую позицию.');s=s.replace('·',letters[i]);letters.splice(i,1);if(++n===5)return done('Память о них бессмертна.');draw()},Math.min(5,letters.length))}draw()
})
song(31,'Глазами ребёнка','Дорисуй второе крыло бабочки по клеткам.','Левое крыло готово. Зажги справа его зеркальную копию. Середина — тело бабочки.',({show,grid,done,list})=>{
 let a=[1,0,1,1,0,1,1,1,1,0],b=list(10,()=>0);function draw(){show('✧　🦋　✧','Совпадений · '+a.filter((x,i)=>x===b[i]).length+' / 10')
 grid(25,5,i=>{let r=Math.floor(i/5)*2,c=i%5;return c===2?'│':c<2?(a[r+c]?'◆':'·'):(b[r+4-c]?'◆':'○')},i=>{if(i%5<3)return;let j=Math.floor(i/5)*2+4-i%5;b[j]=1-b[j];if(b.join()===a.join())return done('Бабочка расправила оба крыла.');draw()})}draw()
})
song(32,'Внезапное «Ах»','Заметь редкий момент среди будней.','Только на «Ах» нажми кнопку. Дождись трёх таких мгновений. Ложное нажатие или пропуск прерывает серию.',({show,keysOf,done,lose,after,pick})=>{
 let n=0,ready=false;function next(){ready=false;show(pick(['Будильник','Остановка','Планёрка','Очередь','Лифт']),'Поймано · '+n+' / 3');after(800+rand(2200),()=>{ready=true;show('Ах!','Сейчас');after(980,()=>lose('Момент ушёл.'))})}
 keysOf(['Поймать'],()=>{if(!ready)return lose('Слишком рано.');if(++n===3)return done('Даже в буднях нашлось три «Ах».');next()},1);next()
})
song(33,'День сурка','Обычный день повторяется. Ночью она забирает часть воспоминания.','Запомни вечерний порядок. На каждом новом круге одно действие исчезает. Назови его, чтобы вернуть осколок мечты.',({show,keysOf,done,lose,after})=>{
 let a=['Работа','Магазин','Ужин','Компьютер','Зубная щётка'],n=0
 function draw(){keysOf([],()=>{});show(a.join(' · '),'День '+(n+1)+' · запомни подробности');after(3500,()=>{let x=a.splice(rand(a.length),1)[0];show(a.join(' · '),'Ночь · чего теперь нет?');const choices=shuffle([...a,x]);keysOf(choices,i=>{if(choices[i]!==x)return lose('Ночью исчезло «'+x+'».');if(++n===3)return done('Ты заметил, что забирает ночь. Осколки снова вместе.');draw()})})}draw()
})
song(34,'Земной путь','Проведи ежа под ветками, не отрываясь от земли.','Камни переползай, перед лисой сворачивайся. Свернуться дважды подряд нельзя. На полянке можно отдохнуть.',({show,keysOf,done,lose})=>{
 let a=['🌿','🪨','🦊','🌿','🦊','🪨','🌿','🦊'],rest=true;function draw(){show('🦔　'+a.slice(0,3).join('　'),'Впереди · '+a.length,'Ближайшее препятствие слева.')
 keysOf(['Ползти',rest?'Свернуться':null,'Отдохнуть'],i=>{let x=a.shift();if((x==='🦊'&&i!==1)||(x==='🪨'&&i!==0)||(i===2&&x!=='🌿'))return lose('На этом участке нужен другой манёвр.');if(i)rest=i===2;if(!a.length)return done('До леса добрался своим ходом. Крылья не понадобились.');draw()},3)}draw()
})
song(35,'Билет в тишину','Построй путь от города к себе через далёкие места.','Собери цепочку билетов от вокзала к тишине. Нужно увидеть и океан, и вулкан. В запасе 8 часов.',({show,keysOf,done,lose})=>{
 let loc='Вокзал',time=8,visited=[];const routes={'Вокзал':[['Порт',2],['Вулкан',4]],'Порт':[['Океан',1],['Вулкан',3]],'Океан':[['Вулкан',3],['Тишина',2]],'Вулкан':[['Океан',3],['Тишина',2]]}
 function draw(){show(loc,'Осталось · '+time+' ч',visited.join(' → '));let opts=routes[loc];keysOf(opts.map(([s,h])=>s+' · '+h+' ч'),i=>{let [s,h]=opts[i];time-=h;visited.push(loc);loc=s;if(time<0)return lose('Поезд ушёл. Путь через порт короче.');if(loc==='Тишина')return visited.includes('Вулкан')&&visited.includes('Океан')?done('За шумом океана и гулом вулкана наконец тишина.'):lose('Ты пропустил часть маршрута.');draw()})}draw()
})
song(36,'Когда рак свистнет','Останови время в тот самый невозможный момент.','Зафиксируй три барабана на сочетании «Рак · Гора · Свист». Нажимай на барабан, когда нужно его остановить. Ещё одно нажатие запустит его снова.',({show,keysOf,done,loop})=>{
 const reels=[['Рак','Щука','Кот'],['Луг','Мост','Гора','Море'],['Стук','Свист','Шёпот','Шорох','Звон']],locked=[false,false,false],a=[1,0,3]
 keysOf(['Кто','Где','Звук'],(i,b)=>{locked[i]=!locked[i];b.textContent=(locked[i]?'✓ ':'')+['Кто','Где','Звук'][i];if(locked.every(Boolean)&&a.join()==='0,2,1')done('Рак на горе свистнул. Что теперь делать с «никогда»?')},3)
 loop(t=>{a.forEach((v,i)=>{if(!locked[i])a[i]=(i+1+Math.floor(t/(1.1-.12*i)))%reels[i].length});show(a.map((x,i)=>reels[i][x]).join(' · '),'Рак · Гора · Свист',locked.every(Boolean)?'Запусти неверные барабаны заново.':'Остановлено · '+locked.filter(Boolean).length+' / 3')})
})
song(37,'Ещё пять минут','Отвоюй выходной у будильников.','Отключи все будильники. Каждый звонит в свой час. Нажимай только на звенящий, пока не наступил полдень.',({show,grid,loop,done,lose,list,pick})=>{
 let a=list(9,i=>i),k=-1,last=-1;loop(t=>{if(t>=18)return lose('Уже полдень. Осталось звонков · '+a.length);if(Math.floor(t/1.5)===last)return;last=Math.floor(t/1.5);k=pick(a);draw()})
 function draw(){show('⏰　'+(8+Math.floor(last/3))+':'+['00','20','40'][last%3],'Осталось · '+a.length);grid(9,3,i=>!a.includes(i)?null:i===k?'🔔':'·',i=>{if(i!==k)return;a.splice(a.indexOf(i),1);if(!a.length)return done('В доме тихо. Выходной твой.');k=-1;draw()})}
})
song(39,'Доза света','Соблазн даёт силы сразу, но оставляет след.','Пройди шесть кварталов. Не дай силам упасть до нуля, а яду подняться до шести. Тёмная улица отнимает две силы и один яд. Неон даёт три силы и три яда.',({show,keysOf,done,lose})=>{
 let e=5,p=0,n=0;function draw(){show('Силы '+e+'　Яд '+p,'Пройдено · '+n+' / 6');keysOf(['Тёмная улица','Неон'],i=>{e+=i?3:-2;p=Math.max(0,p+(i?3:-1));if(e<=0||p>=6)return lose(e<=0?'Город забрал последние силы.':'Слишком много неона.');if(++n===6)return done('Ты вышел из города до того, как погасли огни.');draw()})}draw()
})
song(40,'Танец до зари','Выучи зеркальные шаги партнёра.','Повтори показанную связку по порядку. Лево и право меняются местами, шаг вперёд и назад остаётся тем же.',({show,keysOf,done,lose,dirs,list})=>{
 let a=list(8,i=>i?rand(4):1),n=0;function draw(){show(a.map((x,i)=>i<n?'·':dirs[x]).join(' '),'Шаг '+(n+1)+' / 8');keysOf(dirs,i=>{if(i!==[0,3,2,1][a[n]])return lose('Вы наступили друг другу на ноги.');if(++n===a.length)return done('Восемь шагов в такт. За окном уже светает.');draw()},4)}draw()
})
song(41,'Ещё один шаг','Ступай по числам, которые указывают длину шага.','Из первой клетки доберись точно до финиша. Прыгай на указанное число делений вперёд или назад. Есть семь ходов.',({show,keysOf,done,lose})=>{
 let x=0,n=7,a=[2,2,3,1,4,2,3,3,0]
 function draw(){show(a.map((v,i)=>x===i?'['+v+']':v||'⚑').join(' '),'Ходов · '+n);keysOf([x>=a[x]?'← Назад':null,x+a[x]<=8?'Вперёд →':null],i=>{x+=(i?1:-1)*a[x];if(x===8)return done('Шаг назад тоже оказался частью пути.');if(!--n)return lose('После двух прыжков вперёд сделай шаг назад.');draw()})}draw()
})
song(42,'На дне','Перелей горечь между двумя чашами.','Большая чаша вмещает пять мер, малая — три. Оставь ровно четыре в большой. Переливать можно до края или до пустого дна.',({show,keysOf,done})=>{
 let a=0,b=0;function draw(){show(a+' / 5　　'+b+' / 3','Отмерь четыре');keysOf(['Наполнить 5','Наполнить 3','5 → 3','3 → 5','Вылить 5','Вылить 3'],i=>{let x=Math.min(a,3-b),y=Math.min(b,5-a);[a,b]=[[5,b],[a,3],[a-x,b+x],[a+y,b-y],[0,b],[a,0]][i];if(a===4)return done('Чаша больше не полна до краёв.');draw()})}draw()
})
song(43,'Старая частота','Поймай далёкую мелодию по двум ручкам приёмника.','Грубая ручка меняет частоту на 1, тонкая на 0,1. Чем ближе потерянный голос, тем сильнее сигнал.',({show,keysOf,done,svg,bar,pick})=>{
 let x=940,target=pick([913,928,956,973,981]);function draw(){let power=100-Math.abs(x-target);show(svg(bar(10,300,'#ffffff25')+bar(10,power*3)),'Частота '+(x/10).toFixed(1)+' МГц · сигнал '+power+'%');keysOf(['−1','−0,1','+0,1','+1'],i=>{x=Math.max(900,Math.min(990,x+[-10,-1,1,10][i]));if(x===target)return done('Поймал знакомый голос на '+(x/10).toFixed(1)+' МГц.');draw()},4)}draw()
})
song(44,'Гирлянда','Зажги ёлку, не перегрузив ветви.','Распредели шесть ламп по трём веткам. На каждой должно быть ровно семь единиц света. Числа идут по порядку.',({show,keysOf,done,lose})=>{
 let a=[0,0,0],v=shuffle([1,2,3,4,5,6]);function draw(){show('🎄　'+a.join('　·　'),'Лампа · '+v[0],'Далее '+(v.slice(1).join(' → ')||'куранты'));keysOf(['Верх','Середина','Низ'],i=>{a[i]+=v.shift();if(a[i]>7)return lose('Ветка перегружена. Ищи пары с суммой семь.');if(!v.length)return done('Гирлянда сияет от макушки до пола.');draw()},3)}draw()
})
song(45,'Следы под снегом','Проведи Цуцика от фонаря до тёплого дома.','Он идёт за тобой только по свежим следам. Проложи смежный путь от фонаря до дома, обходя сугробы. Не наступай на старые следы.',({show,grid,done,lose,adjacent,list})=>{
 let path=[0],snow=[2,5,8,11,13,15,21],x=0;function draw(){show('🏮　🐕　⌂','Следов · '+path.length,'Дом в правом нижнем углу.');grid(25,5,i=>i===x?'🐕':i===24?'🏠':snow.includes(i)?'❄':path.includes(i)?'🐾':'·',i=>{if(!adjacent(x,i,5)||path.includes(i)||snow.includes(i))return;x=i;path.push(i);if(x===24)return done('Под фонарём остались только следы. Цуцик дома.');if(!list(25,j=>j).some(j=>adjacent(x,j,5)&&!path.includes(j)&&!snow.includes(j)))return lose('Сугробы замкнули путь.');draw()})}draw()
})
song(46,'Билет в Майами','Пляж и блины или подушка и кот? Раздели сон и утро.','Отправляй детали из песни в сон или в комнату, где проснулся герой. Собери всю картину.',({show,keysOf,done,lose})=>{
 let a=shuffle(['Шляпа с полями','Пляж','Чай с блинами','Верхний этаж','Кот','Подушка','Простыня'].map((s,i)=>[s,Number(i>3)]));function draw(){let [s,v]=a.pop();show(s,'Деталь '+(7-a.length)+' / 7');keysOf(['Сон','Утро'],j=>{if(j!==v)return lose(v?'Это осталось рядом после пробуждения.':'Эту деталь герой видел во сне.');if(!a.length)return done('Вместо Майами рядом мурлычет кот.');draw()})}draw()
})
song(47,'Форточка','Выпусти мошек, не распахивая всё окно.','Стрелки создают сквозняк сразу для всех мошек. Выведи их через щель вверху по центру. У края они останавливаются.',({show,keysOf,done,dirs,list,walk,adjacent})=>{
 let a=[5,14,21,23];function draw(){show('<div class="map">'+list(25,i=>'<span>'+(a.includes(i)?'✣':i===2?'↑':'·')+'</span>').join('')+'</div>','В комнате · '+a.length);keysOf(dirs,i=>{a=a.map(x=>{let y=walk(x,i,5);if(x===2&&!i)return -1;return y>=0&&y<25&&adjacent(x,y,5)?y:x}).filter(x=>x>=0);if(!a.length)return done('Окно свободно. Чай ещё не совсем остыл.');draw()},4)}draw()
})
song(48,'Семейная плёнка','Склей немые кадры детства, юности и зрелости.','Кадры перепутаны. Одно касание разворачивает весь отрезок от начала до выбранного кадра. Собери жизнь по порядку.',({show,keysOf,done})=>{
 const a=shuffle(['Мамины руки','Первый класс','Выпускной','Первая работа','Седина'].map((v,i)=>[v,i]));if(a[0][1]===0)a.reverse()
 function draw(){show('◀　▣　▣　▣　▶','Хроника без звука','Разверни начало плёнки до нужного кадра.');keysOf(a.map(([v],i)=>i+1+'　'+v),i=>{a.unshift(...a.splice(0,i+1).reverse());if(a.every(([,k],j)=>k===j))return done('Плёнка идёт от маминых рук до первой седины.');draw()},1)}draw()
})
song(49,'Сквозь искры','Проведи свет через взлетающий огненный поток.','Нажимай «Импульс», чтобы подняться. Отпусти, чтобы снижаться. Пролети через пять просветов.',({show,keysOf,done,lose,svg,orb,loop,pick})=>{
 let y=58,vy=0,x=310,n=0,gap=58,last=0,go=false;keysOf(['Импульс ↑'],()=>{go=true;vy=-63},1)
 loop(t=>{const dt=t-last;last=t;if(go){vy+=108*dt;y+=vy*dt;x-=dt*(76+4*n);if(y<3||y>113||Math.abs(x-54)<13&&Math.abs(y-gap)>26)return lose('Искра погасла. Короткие импульсы удерживают высоту.');if(x<13){if(++n===5)return done('Ты вынес свет из пыли.');gap=pick([38,55,76]);x=310}}
 show(svg(orb(54,y,5,'#fff797')+'<path d="M'+x+' 0V'+(gap-32)+'M'+x+' 116V'+(gap+32)+'" stroke="#fd9159" stroke-width="14" stroke-dasharray="5 3"/>'),'Просветы · '+n+' / 5',go?'Держись в воздухе':'Первый импульс запускает полёт')})
})
song(50,'Двойной пульс','Сведи два биения в одну волну.','Эталон сверху. Меняй частоту и сдвиг нижней волны. Совмести все пики с пунктиром.',({show,keysOf,done,svg,list})=>{
 let f=1,s=2,target=3+rand(2),phase=rand(4);function draw(){function path(n,p,y,col){return '<polyline fill="none" stroke="'+col+'" stroke-width="3" '+(col==='#ffffff30'?'stroke-dasharray="4 4"':'')+' points="'+list(301,i=>(10+i)+','+(y-18*Math.sin(i*n*Math.PI/150+p*Math.PI/2))).join(' ')+'"/>'}
 show(svg(path(target,phase,28,'#ffb0ac')+path(target,phase,86,'#ffffff30')+path(f,s,86,'var(--ink)')),'Частота '+f+' · сдвиг '+s,'Частота идёт от 1 до 5, сдвиг — от 0 до 3.')
 keysOf(['Частота','Сдвиг'],i=>{if(i)s=(s+1)%4;else f=f%5+1;if(f===target&&s===phase)return done('Два пульса бьются в унисон.');draw()})}draw()
})
song(51,'Ночной тыгыдык','Спаси чашки от кота, который уже приготовился прыгнуть.','Стрелка показывает направление следующего прыжка. Успей убрать чашку с места приземления. После каждого прыжка кот разгоняется.',({show,grid,done,lose,walk,dirs,adjacent,list,pick,after,keysOf})=>{
 let x=4,k=0;function draw(){let d=pick([0,1,2,3].filter(i=>{let z=walk(x,i,3);return z>=0&&z<9&&adjacent(x,z,3)})),target=walk(x,d,3)
 show('🐈　'+dirs[d],'Спасено · '+k+' / 8','Коснись чашки в одном шаге от кота.');grid(9,3,i=>i===x?'🐈':'☕',i=>{if(i!==target)return lose('Звон на кухне! Кот цел, чашка — вдребезги.');x=target;if(++k===8)return done('Все чашки целы. Кот уснул у тебя на коленях.');draw()})
 after(3300-k*240,()=>lose('Кот прыгнул раньше.'))}show('🐈　☕','Ночь на кухне');keysOf(['Разбудить кота'],draw,1)
})
song(52,'Два крыла','Верни равновесие ангелу в полутёмном баре.','На левом крыле четыре пера, на правом одно. Подними оба ровно до шести. Каждое решение меняет вес крыльев.',({show,keysOf,done,lose})=>{
 let l=4,r=1,n=6;function draw(){show('🪽 '+l+'　·　'+r+' 🪽','Решений осталось · '+n);keysOf(['+2 слева, −1 справа','−1 слева, +2 справа','+1 обоим'],i=>{l+=[2,-1,1][i];r+=[-1,2,1][i];if(l===6&&r===6)return done('Оба крыла расправились.');if(!--n||l<0||r<0)return lose('Одно крыло перевесило.');draw()},1)}draw()
})
song(53,'Снег на ладонях','Донеси снежинку до огня, пока она не растаяла.','Двигай снежинку из угла на огонёк. Каждый шаг по тёплой клетке стоит две единицы холода. По снегу — одну.',({show,grid,done,lose,adjacent})=>{
 let x=0,cold=7;const hot=[1,2,5,7,8,13]
 function draw(){show('❄　'+cold,'Дойди до огня · можно потратить последнюю единицу');grid(16,4,i=>i===x?'❄':i===15?'🔥':hot.includes(i)?'☀':'·',i=>{if(!adjacent(x,i,4))return;x=i;cold-=hot.includes(i)?2:1;if(i===15&&cold>=0)return done('В ладонях на секунду встретились снег и огонь.');if(cold<=0)return lose('Снег растаял. Ищи более холодную дорожку.');draw()})}draw()
})
song(54,'Внутренний голос','Сохрани своё слово, пока вокруг гремят двери.','Дверь каждый раз сдвигает буквы вправо. Выбирай по порядку буквы «ВОЛЯ». После каждого выбора оставшиеся буквы сдвинутся.',({show,keysOf,done,lose})=>{
 let a=shuffle([...'ВОЛЯШУМ']),s='';function draw(){show(s+'·'.repeat(4-s.length),'Собери слово «ВОЛЯ»');keysOf(a,i=>{if(a[i]!=='ВОЛЯ'[s.length])return lose('Шум перебил голос.');s+=a.splice(i,1)[0];if(s==='ВОЛЯ')return done('Слово осталось с тобой.');a.unshift(a.pop());draw()},4)}draw()
})
song(55,'Между датами','Вмести целую жизнь в короткую черту.','Размести подряд четыре периода без перекрытий. Нажми первую клетку каждого периода. Золотая отметка должна попасть в середину трёхлетнего путешествия.',({show,grid,done,lose,note})=>{
 let a=Array(10).fill('·'),k=0,v=[2,3,1,4];function draw(){show(['Учёба','Путь','Встреча','Семья'][k]+' · '+v[k],'Год со звездой · 4','Участок идёт вправо, затем переходит на следующую строку.')
 grid(10,5,i=>a[i]==='·'&&i===3?'★':a[i],i=>{if(i+v[k]>10||a.slice(i,i+v[k]).some(j=>j!=='·'))return note('Здесь период не поместится.');if(k===1&&i!==2)return note('Год со звездой должен быть в середине пути.');if(k!==1&&i<=4&&i+v[k]>2)return note('Здесь пройдёт путешествие.');a.fill(['У','П','В','С'][k],i,i+v[k]);if(++k===4)return done('На короткой черте уместилась целая история.');if(!a.join('').includes('·'.repeat(v[k])))return lose('Остались разрозненные годы.');draw()})}draw()
})
song(56,'Снова жив','Постепенно раскачай маятник уставшего утра.','Подтолкни маятник в нижней точке четыре раза. Двойной толчок в одном проходе не считается.',({show,loop,svg,orb,keysOf,done})=>{
 let x=0,n=0,c=-1,phase=0;keysOf(['Подтолкнуть'],()=>{if(c===phase)return;c=phase;if(Math.abs(x)<.32){if(++n===4)done('Утро снова набрало ход.')}else n=Math.max(0,n-1)},1)
 loop(t=>{let a=t*1.7;phase=Math.floor(a/Math.PI);x=Math.cos(a);let xx=160+x*(32+n*22),yy=101-45*x*x;show(svg('<path d="M160 4L'+xx+' '+yy+'" stroke="#fff9" stroke-width="2"/>'+orb(xx,yy,11,Math.abs(x)<.32?'var(--ink)':'#ffd9b2')),'Энергия · '+n+' / 4',Math.abs(x)<.32?'Толкай!':'Жди нижней точки')})
})
song(57,'Свет в осколках','Собери луч из разбитых зеркал.','Поворачивай зеркала на пути луча от левого края к солнцу справа внизу. Луч меняет направление на каждом зеркале.',({show,grid,done,walk,adjacent,keys})=>{
 let m={2:0,6:1,5:0,13:0};function draw(){let p=0,d=1,path=[];while(p>=0&&p<16&&!path.includes(p)){path.push(p);if(p===15&&d===1)return done('В осколках появился рассвет.');if(p in m)d=(m[p]?[3,2,1,0]:[1,0,3,2])[d];let q=walk(p,d,4);if(!adjacent(p,q,4))break;p=q}
 show('→　　☀','Длина луча · '+path.length,'Коснись наклонной черты.');grid(16,4,i=>i===0?'→':i===15?'☀':i in m?(m[i]?'╲':'╱'):path.includes(i)?'✦':'·',i=>{if(i in m){m[i]^=1;draw()}})
 for(const [j,z] of path.entries()){
 const cell=keys.children[z],before=path[j-1],next=j+1<path.length?path[j+1]:z+[-4,1,4,-1][d]
 if(z!==15)cell.innerHTML+=vector([before===undefined?-1:before-z,next-z].map(delta=>({1:'M24 24H48','-1':'M24 24H0',4:'M24 24V48','-4':'M24 24V0'})[delta]).filter(Boolean).map(d=>stroke(d,'#fff7ad',3)).join(''),48,48,'ray')
 }}draw()
})
song(58,'Дежурный свет','Передавай свет между двумя окнами до рассвета.','Искра летит от окна к окну. Подхвати её у подсвеченного края. После каждого перелёта ночь ускоряется.',({show,keysOf,loop,done,lose,svg,orb,bar})=>{
 let n=0,x=0,k=0,time=0;keysOf(['Левое окно','Правое окно'],i=>{if(i!==1-n%2||x<.77)return lose('Окно открылось раньше времени.');k=time;x=0;if(++n===6)return done('Уже рассвет. Оба окна всё ещё горят.')})
 loop(t=>{time=t;x=(t-k)/(2.9-n*.22);if(x>1.08)return lose('Окно погасло.');show(svg(bar(n%2?0:242,78,'#ffd49d55')+orb(16+288*(n%2?1-x:x),58,10,'#ffc980')),'Перелёты · '+n+' / 6',x>=.77?'Сейчас!':'Следи за искрой')})
})
song(59,'Свои границы','Определи, кого впустить за порог.','Дай ключ только тому, кто уважает твоё «нет». Сначала откажи в просьбе и посмотри на реакцию. Ключей два.',({show,keysOf,done,lose})=>{
 let a=shuffle([['Покажешь переписку?','Тебе что, есть что скрывать?',false],['Поговорим?','Конечно, давай в другой раз.',true],['Останешься ещё?','Понимаю. Доброй дороги!',true],['Дай ключи.','После всего, что я для тебя сделал?',false]]),n=0
 function draw(){let [s,r,k]=a.pop();show('«'+s+'»','Ключей · '+(2-n));keysOf(['Сегодня нет'],()=>{show('«'+r+'»','Ответ на отказ');keysOf(['Оставить за порогом','Дать ключ'],i=>{if(Boolean(i)!==k)return lose(k?'Твой отказ приняли спокойно.':'В ответ на отказ прозвучало давление.');n+=i;if(!a.length)return done('Дверь открывается с твоего согласия.');draw()})},1)}draw()
})
song(60,'Разные маршруты','Найди общий вечер для двоих с разными вкусами.','Выбери три остановки. У каждого должно получиться ровно пять очков. Повторное нажатие убирает остановку.',({show,keysOf,done,sum})=>{
 const a=[['Танцы',4,0],['Кино',2,2],['Тишина',0,4],['Сквер',1,1],['Кафе',3,1],['Дом',1,3]],p=new Set()
 function draw(){let x=sum([...p].map(i=>a[i][1])),y=sum([...p].map(i=>a[i][2]));if(p.size===3&&x===5&&y===5)return done('Разные вкусы, общий вечер.');show('Она '+x+'　Он '+y,'Остановки · '+p.size+' / 3');keysOf(a.map(([v,l,r],i)=>!p.has(i)&&p.size===3?null:(p.has(i)?'✓ ':'')+v+' '+l+' / '+r),i=>{p.has(i)?p.delete(i):p.add(i);draw()})}draw()
})
song(62,'След на стекле','Освободи запотевшее стекло от старых следов.','Соедини одинаковые знаки на одной линии без преград. После удаления остальные следы осыпаются вниз.',({show,grid,done,lose,adjacent,list,keys})=>{
 let a=['◉','◇','△','△','◉','◇','✦','☾','♢','♢','✦','☾','♡','♡','✧','✧'],p=-1
 function valid(x,y){if(x===y||!a[x]||a[x]!==a[y]||x%4!==y%4&&Math.floor(x/4)!==Math.floor(y/4))return false;let d=x%4===y%4?4:1;for(let i=Math.min(x,y)+d;i<Math.max(x,y);i+=d)if(a[i])return false;return true}
 function draw(){show(p<0?'❄　　☀':'Выбрано · '+a[p],'Следов · '+a.filter(Boolean).length);grid(16,4,i=>a[i],i=>{if(p<0)p=i;else if(valid(p,i)){a[p]=a[i]=null;p=-1;for(let x=0;x<4;x++){let q=list(4,y=>a[x+y*4]).filter(Boolean);for(let y=3;y>=0;y--)a[x+y*4]=q.pop()||null}if(!a.some(Boolean))return done('Стекло чистое. За ним новый день.');if(!a.some((_,x)=>a.some((_,y)=>valid(x,y))))return lose('Следы перекрыли друг друга.')}else p=p===i?-1:i;draw()});if(p>=0)keys.children[p].setAttribute('aria-pressed','true')}draw()
})
song(63,'Кого боится стадо','Пастух прогнал волков. Почему в загоне стало на одну овцу меньше?','Осмотри два места до заката. Сопоставь слова пастуха со следами и выбери, куда вывести стадо.',({show,keysOf,done,lose,list,pick,svg,orb})=>{
 const gate=rand(3),trap=(gate+1+rand(2))%3,wolf=3-gate-trap,names=['У реки','У мельницы','У сосен']
 const clue=[['У кормушки','Кормом выложена дорожка к воротам «'+names[trap]+'». За ними щеколда только снаружи.'],['На опушке','Свежие волчьи следы у ворот «'+names[wolf]+'».'],['У ручья','От ворот «'+names[gate]+'» следы овец идут в обе стороны.'],['У сарая','В старой записи сказано: «Через ворота „'+names[gate]+'“ стадо всегда возвращалось целиком».']]
 let seen=[],stage=0
 function draw(){
 const checked=i=>i===gate?(seen.includes(2)||seen.includes(3)):i===wolf?seen.includes(1):seen.includes(0)
 const sky=svg(`<defs>
 <linearGradient id="meadow" x2="0" y2="1"><stop stop-color="#76543d"/><stop offset=".46" stop-color="#50523b"/><stop offset="1" stop-color="#1b3030"/></linearGradient>
 <g id="fir"><path fill="#203233" d="M0 0l-7 14h3l-6 10h7v5h5v-5h8L4 14h3Z"/><path fill="#526646" d="M0 1L-7 14L-2 12L-7 20L0 18Z"/></g>
 <g id="sheep"><ellipse cy="7" rx="12" ry="2" fill="#192d31"/><path d="M-5 0v7m9-7v7" stroke="#181925" stroke-width="2.4"/><path fill="#efd6aa" d="M-8 3Q-14 -3 -7 -5Q-4 -9 0 -7Q7 -9 9 -3Q9 5 2 5Q-4 7 -8 3"/><ellipse rx="7" ry="4" cy="-2" fill="#fff1d2"/><ellipse cx="7" cy="-1" rx="3.6" ry="4.3" fill="#3c2a32"/><path d="M4 -3l-3 -3m8 3 3-3" stroke="#3c2a32" stroke-width="2.6"/><circle cx="8" cy="-2" r=".85" fill="#fff9cd"/></g>
 <g id="gate"><path d="M0 28V-1M56 28V-1M0 2H56M0 18H56M2 19L54 1M2 1L54 19" fill="none" stroke="#493029" stroke-width="5"/><path d="M-1 26V-2M55 26V-2M0 0H56M0 16H56M2 17L54 0M2 0L54 17" fill="none" stroke="#dfae70" stroke-width="2"/></g></defs>
 <path fill="url(#meadow)" d="M0 48Q70 64 145 47T320 45V116H0Z"/>
 <path fill="#7da6ab" d="M48 51Q-10 73 36 83T0 114H58Q101 88 47 80T48 51"/>
 <path fill="none" stroke="#fdd998" stroke-width="1.5" d="M28 66h11m-21 6h12m24 13h8m-21 9h23m-57 12h24"/>
 <g transform="translate(155 23)"><path d="M-10 30l5-25h10l5 25Z" fill="#c59a75"/><path fill="#40282c" d="M-8 7L0 -3 8 7ZM-3 30V20H3V30"/><g stroke="#312432" stroke-width="4"><path d="M-14 19L14 -9M-14 -9L14 19"/><path d="M-15 17l9-9M4 13l9 9M6 3l10-10M-16 -7l9 9" stroke="#dbb67f" stroke-width="2"/><animateTransform attributeName="transform" type="rotate" from="0 0 5" to="360 0 5" dur="14s" repeatCount="indefinite"/></g></g>
 <use href="#fir" x="257" y="24"/><use href="#fir" x="274" y="15"/><use href="#fir" x="289" y="27"/>
 <path d="M0 104Q120 68 320 92V116H0Z" fill="#273c36"/>
 ${list(60,i=>'<path d="M'+((i*37)%320)+' '+(95+i*7%21)+'l-2 -4 3 2 2 -4" fill="'+['#a7814a','#5e6644','#3a5443'][i%3]+'"/>').join('')}
 ${list(3,i=>'<g transform="translate('+(24+i*105)+' 55)"><use href="#gate"/><rect x="17" y="-2" width="22" height="22" rx="5" fill="#302b32" stroke="'+(checked(i)?'#ffef92':'#9e7a5a')+'" stroke-width="1.5"/><text x="28" y="14" text-anchor="middle" fill="white" font-size="14">'+(i+1)+'</text></g>').join('')}
 ${list(6,i=>'<use href="#sheep" x="'+(80+i*29)+'" y="'+(95+i%2*8)+'"/>').join('')}`)
 show(sky,seen.length===2?'Закат · выбери ворота':'Осмотров до заката · '+(2-seen.length),'Пастух зовёт к воротам «'+names[trap]+'».')
 const log=document.createElement('div');log.className='log';log.textContent=seen.map(i=>clue[i][1]).join(' ');if(seen.length)document.querySelector('.visual').after(log)
 if(!stage)keysOf(clue.map(([s],i)=>seen.includes(i)?null:s),i=>{log.remove();seen.push(i);if(seen.length===2)stage=1;draw()})
 else keysOf(names.map((s,i)=>(i+1)+' · '+s),i=>{if(i===wolf)return lose('У этих ворот волки. Свежие следы были на опушке.');if(i===trap)return lose('Щеколда захлопнулась снаружи. Пастух сам заманил стадо кормом.');show('За спиной щёлкнул засов.','Стадо на свободе','Пастух протягивает корм и зовёт последнюю овцу обратно.');log.remove();keysOf(['Вернуть овцу за кормом','Увести её вместе со стадом'],j=>j?done('Все овцы ушли. Пастух закрыл пустой загон.'):lose('Овца узнала руку, которая её кормила, и оказалась в ловушке.'),1)},1)
 }draw()
})
