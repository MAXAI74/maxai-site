const specials={61:'galya',38:'klad',18:'mask'}
const subject=t=>t.subject||{title:({61:'Проверка на кассе',38:'Сигнал под землёй',18:'Чужое лицо'})[t.index],about:kinds[specials[t.index]][1]}
function menu(){
 clearGame();game=null;back.textContent='Игры';back.disabled=true;setRoute()
 const icons={
 line:'<path d="M7 14H36M7 24H24M7 34H18M34 22l7 7-10 10-9 2 2-9Z"/>',
 pairs:'<rect x="5" y="6" width="25" height="32" rx="4" transform="rotate(-9 16 22)"/><rect x="17" y="11" width="25" height="32" rx="4" fill="#40325c"/><path d="m29 20 6 7-6 7-6-7Z"/>',
 puzzle:'<path d="M6 6h13a5 5 0 1 0 10 0h13v13a5 5 0 1 0 0 10v13H29a5 5 0 1 0-10 0H6V29a5 5 0 1 0 0-10Z"/>'
 }
 const modes=[['line','Верни слова на место','Пять строк из песни'],['pairs','Найди пару','Восемь пар обложек'],['puzzle','Собери обложку','Пазл из девяти частей']]
 function card([id,title,desc]){return '<button class="mode '+id+'" data-id="'+id+'"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">'+icons[id]+'</svg><strong>'+title+'</strong><small>'+desc+'</small></button>'}
 const won=t=>{try{return (t.index===61&&Number(localStorage.galHigh)>0)||!!localStorage.getItem('mx-won-'+t.index)}catch{return false}}
 main.innerHTML='<div class="row"><h1>Игры по песням</h1><button id="mix">Наугад ↝</button></div><div class="pick"><button id="prev" aria-label="Предыдущий релиз">‹</button><label class="picker"><span></span><select aria-label="Выбери релиз">'+catalog.map(t=>'<option value="'+t.slug+'">'+(won(t)?'✓ ':'')+t.title+'</option>').join('')+'</select></label><button id="next" aria-label="Следующий релиз">›</button></div><div id="preview"></div><details id="library"><summary>Все игры по песням · '+catalog.length+'</summary><input type="search" placeholder="Найти песню или игру" aria-label="Поиск"><div id="shelf"></div></details>'
 function render(){
 const t=current(),s=subject(t);$('select').value=t.slug;$('.picker span').textContent=t.title
 $('#preview').innerHTML='<button data-id="'+(specials[t.index]||'story')+'" class="hero" style="--wash:rgb('+t.accent+');--art:url('+artwork(t)+')"><span class="by">'+(won(t)?'✓ Пройдено · ':'')+t.title+'</span><strong>'+s.title+'</strong><span>'+s.about+'</span><b>Играть →</b></button><h2>Ещё с этой музыкой</h2><section class="modes">'+modes.filter(([id])=>id!=='line'||t.hasLines).map(card).join('')+'</section>'
 setRoute()
 }
 function change(t){cancelPending();selected=t.slug;render()}
 $('select').onchange=e=>change(catalog.find(t=>t.slug===e.target.value))
 $('#mix').onclick=()=>change(catalog.filter(t=>t.slug!==selected)[rand(catalog.length-1)])
 for(const [id,d] of [['#prev',-1],['#next',1]])$(id).onclick=()=>change(catalog[(catalog.indexOf(current())+d+catalog.length)%catalog.length])
 const norm=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'')
 function shelf(){const q=norm($('input').value);$('#shelf').innerHTML=catalog.filter(t=>norm(t.title+subject(t).title).includes(q)).map(t=>'<button class="entry" data-song="'+t.slug+'"><img loading="lazy" width="48" height="48" src="'+artwork(t)+'" alt=""><span><strong>'+t.title+'</strong><small>'+subject(t).title+'</small></span><i>'+(won(t)?'✓':'▶')+'</i></button>').join('')||'<p>Совпадений нет</p>'}
 $('input').oninput=shelf;$('#library').ontoggle=()=>{if($('#library').open)shelf()}
 main.onclick=e=>{const b=e.target.closest('[data-id],[data-song]');if(!b)return;if(b.dataset.song){selected=b.dataset.song;start(specials[current().index]||'story')}else start(b.dataset.id)}
 render()
}
