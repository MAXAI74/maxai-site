(()=>{
const script=document.currentScript
const root=new URL('../../',script.src)
const url=new URL('play/galya/index.html',root)
const slot=document.querySelector('.hero__actions') || (decodeURIComponent(location.pathname).includes('галя_отмена')&&document.querySelector('.track-actions'))
if(!slot||document.getElementById('galya-open'))return
const link=slot.querySelector('[data-game]')||document.createElement('a')
link.id='galya-open'
link.href=url.href
link.textContent='Играть • Галя, отмена!'
link.className='button button--ghost'
slot.append(link)
link.onclick=e=>{
 if(!window.HTMLDialogElement||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 const modal=document.createElement('dialog')
 modal.style.cssText='padding:0;border:0;border-radius:16px;background:#14252c;color:white;width:min(95vw,50dvh);max-height:99dvh;margin:auto'
 modal.setAttribute('aria-label','Галя, отмена!')
 modal.innerHTML='<button style="cursor:pointer;width:100%;height:38px;color:white;background:#14252c;border:0">Закрыть игру ×</button><iframe title="Галя, отмена!" style="display:block;width:100%;aspect-ratio:9/16;border:none" allow="web-share"></iframe>'
 const frame=modal.querySelector('iframe')
 frame.src=url.href
 modal.querySelector('button').onclick=()=>modal.close()
 modal.onclose=()=>{modal.remove();link.focus()}
 document.body.append(modal)
 modal.showModal()
 frame.focus()
}
})();