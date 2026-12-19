(() => {
  const toggle=document.querySelector('[data-menu-toggle]');
  const nav=document.querySelector('[data-site-nav]');
  const setMenuState=(isOpen)=>{
    if(toggle) {toggle.setAttribute('aria-expanded',String(isOpen));toggle.setAttribute('aria-label',isOpen?'Закрыть меню':'Открыть меню')};
    if(nav) nav.classList.toggle('is-open',isOpen);
    document.body.classList.toggle('menu-open',isOpen);
  };
  if(toggle) toggle.addEventListener('click',()=>setMenuState(toggle.getAttribute('aria-expanded')!=='true'));
  if(nav) nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenuState(false)));
  addEventListener('resize',()=>{if(innerWidth>760)setMenuState(false)});

  let path='index.html';
  try{path=decodeURI(location.pathname.split('/').pop()||'index.html')}catch(_){}
  document.querySelectorAll('.site-nav__link').forEach(a=>{
    let href=(a.getAttribute('href')||'').split('/').pop();
    try{href=decodeURI(href)}catch(_){}
    if(href===path)a.classList.add('is-active');
  });

  document.querySelectorAll('[data-current-year]').forEach(x=>x.textContent=String(new Date().getFullYear()));

  const normMX=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim()
  const search=document.querySelector('[data-track-search]');
  const cards=[...document.querySelectorAll('[data-track-card]')];
  const count=document.querySelector('[data-archive-count]');
  const empty=document.querySelector('[data-empty-state]');
  let year='all';
  const filter=()=>{
    const q=((search&&search.value)||'').trim().toLowerCase();
    let n=0;
    cards.forEach(c=>{
      const okYear=year==='all'||c.dataset.year===year;
      const okQ=!q||(c.dataset.search||'').toLowerCase().includes(q);
      const show=okYear&&okQ;
      c.hidden=!show;
      if(show)n++;
    });
    if(count)count.textContent='Показано: '+n;
    if(empty)empty.hidden=n!==0;
  };
  if(search)search.addEventListener('input',filter);
  document.querySelectorAll('[data-year-filter]').forEach(b=>b.addEventListener('click',()=>{
    year=b.dataset.yearFilter||'all';
    document.querySelectorAll('[data-year-filter]').forEach(x=>x.classList.toggle('is-active',x===b));
    filter();
  }));

  document.querySelectorAll('[data-share]').forEach(btn=>btn.addEventListener('click',async()=>{
    try{
      if(navigator.share){await navigator.share({title:document.title,url:location.href});return;}
      if(navigator.clipboard&&navigator.clipboard.writeText){
        await navigator.clipboard.writeText(location.href);
        const old=btn.textContent;btn.textContent='Ссылка скопирована';
        setTimeout(()=>btn.textContent=old,1800);
      }
    }catch(_){}
  }));
})();
;(()=>{
if(document.getElementById('mx-play'))return
const slug=document.body.classList.contains('track-page')?decodeURI(location.pathname.split('/').pop()).replace(/\.html$/,''):''
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open')&&!document.querySelector('dialog[open]'))document.querySelector('[data-menu-toggle]')?.click()});
const gamePages={"кто_я":1,"я_надеюсь":2,"волхвы":3,"душа":4,"уходят_дни":5,"ветер_перемен":6,"признание":7,"сны":8,"трибьют_01":9,"осень_жизни":10,"ночь":11,"говорящий_карман":12,"блуд":13,"путь_в_ночи":14,"тишина":15,"43":16,"прощание":17,"хамелеон":18,"привкус_металла":19,"словоблудие":20,"что_такое_любовь":21,"в_темноте":22,"выбор":23,"мы":24,"пламя_победы":25,"страсть":26,"нет_слов":27,"бамбук":28,"грёзы":29,"память":30,"дети":31,"ах":32,"призрак":33,"ёж":34,"путь":35,"никогда":36,"выходной":37,"клад":38,"ядовитое_блаженство":39,"ты_и_я":40,"живу":41,"горечь":42,"что_то":43,"новый_год":44,"цуцик":45,"сон":46,"мошки_на_окошке":47,"немые_сцены":48,"сквозь_пыль_и_искры":49,"пульс":50,"хаос":51,"падший_ангел":52,"тёплый_снег":53,"не_сломать":54,"промежуток":55,"оживаю":56,"пепел":57,"до_утра":58,"страх":59,"разные":60,"галя_отмена":61,"забвение":62,"пастух":63}
const url='/games/'+(slug?'?song='+encodeURIComponent(slug):'')
const style=document.createElement('style')
style.textContent=`
#mx-play{display:flex;align-items:center;gap:9px;position:fixed;z-index:500;right:max(16px,env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));padding:13px 20px;border:1px solid #fff9;border-radius:40px;background:linear-gradient(115deg,#dbff85,#91f7c4);color:#101916;font:bold 17px/1 system-ui;box-shadow:0 6px 26px #0008,0 0 24px #a3ffad30;text-decoration:none}
#mx-play:hover{background:#fff}body:has(#mx-play){padding-bottom:calc(76px + env(safe-area-inset-bottom))}
#mx-dialog{margin:auto;padding:0;position:fixed;inset:0;border:1px solid #ffffff26;border-radius:24px;width:min(720px,96vw);height:min(900px,96dvh);max-width:100%;max-height:100%;background:#101116;overflow:hidden}
#mx-dialog::backdrop{background:#05060bee}html:has(#mx-dialog[open]){overflow:hidden}
#mx-dialog iframe{width:100%;height:100%;border:0;display:block}
@media(max-width:760px),(max-height:550px){#mx-dialog{width:100%;height:100dvh;border:0;border-radius:0}#mx-play{padding:10px 15px;font-size:15px;bottom:calc(10px + env(safe-area-inset-bottom));right:12px}}`
document.head.append(style)
const link=document.createElement('a')
link.id='mx-play';link.href=url
link.innerHTML='<svg width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 5h12q4 0 5 6l1 6q0 6-7-1H9q-7 7-7 1l1-6q1-6 5-6Z"/><path d="M7 11h5m-2.5-2.5v5M18 12h.2M21 9h.2"/></svg>Игры'
document.body.append(link)
function open(e){
 if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 if(document.body.classList.contains('menu-open'))document.querySelector('[data-menu-toggle]')?.click()
 const modal=document.createElement('dialog'),frame=document.createElement('iframe')
 modal.id='mx-dialog';modal.setAttribute('aria-label','Игры MAXAI')
 frame.title='Игры MAXAI';frame.src=e.currentTarget.href;frame.allow='web-share; autoplay; clipboard-write'
 modal.append(frame);document.body.append(modal)
 const receive=m=>{if(m.origin===location.origin&&m.source===frame.contentWindow&&m.data==='mx-close')modal.close()}
 window.addEventListener('message',receive)
 modal.onclose=()=>{window.removeEventListener('message',receive);modal.remove();e.target.closest('a')?.focus({preventScroll:true})}
 modal.onclick=ev=>{if(ev.target===modal)modal.close()}
 modal.showModal();frame.focus()
}
link.onclick=open
let other=document.querySelector('[data-game]')
if(!other&&slug&&document.querySelector('.track-actions')){
 other=link.cloneNode(false);other.removeAttribute('id');other.className='button button--ghost';document.querySelector('.track-actions').append(other)
}
if(other){
 other.href=slug&&gamePages[slug]?'/games/'+gamePages[slug]+'.html':url
 other.textContent=slug?('Играть'):'Все игры'
 other.onclick=open
}
})()
