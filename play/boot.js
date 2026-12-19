/* The menu is usable before the rest of the response has arrived.
   Only the requested game needs to be ready. Media never gates a move. */
const verses={}
const readyParts=new Set()
let pending=null,watchdog=0
function cancelPending(){
 pending=null
 clearTimeout(watchdog)
 const n=$('#network-note')
 if(n)n.remove()
}
function canLaunch(id){
 if(!readyParts.has('core'))return false
 if(id==='galya')return readyParts.has('checkout')
 if(id==='story')return !!stories[current().index]
 if(id==='line')return readyParts.has('lines')
 return true
}
function start(id){
 cancelPending()
 if(id==='story')id=specials[current().index]||id
 if(kinds[id])selected=kinds[id][0]
 if(canLaunch(id)){launchGame(id);return}
 const t=current()
 pending={id,slug:t.slug}
 const n=document.createElement('div')
 n.id='network-note'
 n.setAttribute('role','status')
 n.innerHTML='<span></span><button type="button">Отмена</button>'
 n.querySelector('span').textContent='Открываю «'+t.title+'»…'
 n.querySelector('button').onclick=()=>{cancelPending();menu()}
 main.prepend(n)
 window.scrollTo(0,0)
 watchdog=setTimeout(()=>{
   if(!n.isConnected)return
   n.querySelector('span').textContent='Страница пришла не целиком.'
   const retry=document.createElement('a')
   retry.className='go'
   retry.textContent='Открыть заново'
   retry.href=gameURL().split('#')[0]+'&retry='+Date.now()+'#'+id
   n.append(retry)
 },6000)
}
function arrived(part){
 readyParts.add(part)
 if(pending&&pending.slug===selected&&canLaunch(pending.id))start(pending.id)
}
function boot(){
 const params=new URLSearchParams(location.search)
 const slug=params.get('song')
 selected=catalog.some(t=>t.slug===slug)?slug:catalog[0].slug
 const v=params.get('version')
 if(v!==null&&current().samples.some(x=>x.id===Number(v)))choices.set(current().index,Number(v))
 const id=location.hash.slice(1)
 menu()
 if(Object.prototype.hasOwnProperty.call(kinds,id)||['puzzle','line','pairs','story'].includes(id))start(id)
}
boot()
