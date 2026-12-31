// One reversible timeline. Positions are fractions of the sticky section's travel.
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const lerp=(a,b,f)=>a+(b-a)*f
const range=(v,a,b)=>clamp((v-a)/(b-a))
const smooth=t=>t*t*(3-2*t)
const ramp=(v,a,b)=>smooth(range(v,a,b))
const TAU=2*Math.PI,{sin,cos,pow,PI}=Math
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
let stopStage=null
const chapters=[
  {at:0,label:'Overview',tag:'The AI Implementation Company',
   title:'Make Your Business<span class="break"></span> Less Dependent <span class="last">On You.</span>',
   copy:'We build AI into the tools you already use, so your team can get more done without waiting on you.'},
  {at:.33,label:'The request',tag:'A sales example · The request',
   title:'A customer needs<br>a quote.',
   copy:'The rep has the email. You know which price list applies. Until you’re free, the customer waits.'},
  {at:.61,label:'The connection',tag:'A sales example · The connection',
   title:'Bring the details<br>together.',
   copy:'We connect your inbox, order history and price lists. AI matches the request to the right customer and drafts a quote.'},
  {at:.965,label:'The result',tag:'A sales example · The result',
   title:'Your team takes<br>it from here.',
   copy:'Your rep checks the price and sends the quote. AI schedules the follow-up. Only exceptions come back to you.'}
]
function stageMarkup(){
 return `<section id="film" aria-label="AI Workforce in action"><div class="pin">
  <div id="world" aria-hidden="true"></div>
  <div class="wrap board">
  ${chapters.map(({tag,title,copy},i)=>`<article class="beat" ${i?'inert':''}>
   <div class="kicker">${tag}</div>
   ${i?`<h2>${title}</h2>`:`<h1>${title}</h1>`}
   <p>${copy}</p>
   ${i===0?`<div class="actions">${book}${watch}</div>`:i===3?`<div class="actions">${book}<button class="again" data-step="0">${svg('M3 4v6h6M3 10a9 9 0 1 1 2 8')}</button></div>`:''}
   </article>`).join('')}
   <div class="deck">
    <button class="advance">${svg('M12 3v17m-7-7 7 7 7-7')}<span>Scroll to explore</span></button>
    <div class="pager" role="group" aria-label="Jump to a chapter">
    <span class="count">01</span>
    ${chapters.map(({label},i)=>`<button data-step="${i}" title="${label}" aria-label="${label}"></button>`).join('')}
    <span>04</span></div>
    <button class="motion" aria-label="Pause animation"></button>
   </div>
  </div>
 </div></section>`
}
function mountStage(){
 const track=$('#film'),pin=$('.pin'),root=$('#world'),beats=[...track.querySelectorAll('.beat')]
 const markers=[...track.querySelectorAll('.pager button')],advance=$('.advance'),caption=$('.advance span'),counter=$('.count')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const model=puzzle(root),lights=current(root)
 const ticket=document.createElement('div')
 ticket.className='ticket'
 ticket.innerHTML=`<span>${svg('M6 3h9l4 4v14H6ZM9 15l2 2 5-6M14 3v5h5')}</span><div><strong>Quote drafted</strong><small>Ready for rep review</small></div>${svg('M4 12l5 5L20 6')}`
 root.append(ticket)
 let raf=0,time=0,last=0,p=0,distance=1,active=-1,visible=true
 function resize(){
   distance=Math.max(1,track.offsetHeight-pin.offsetHeight)
   const args=[pin.clientWidth,pin.clientHeight,getComputedStyle(pin).getPropertyValue('--portrait').trim()==='1']
   model.resize(...args);lights.resize(...args)
   wake()
 }
 const boundaries=[.175,.473,.769]
 function draw(q,t){
   // Project the moving front rim of the actual mesh onto the optical layer.
   const pull=ramp(q,.375,.58),lock=ramp(q,.648,.875),finish=ramp(q,.868,.966)
   const op=ramp(q,.255,.338)
   const rim=model.draw(t,pull,lock,q,op)
   lights.draw(t,q,rim)
   ticket.style.opacity=finish
   ticket.style.transform='translate(-50%,'+((1-finish)*47-50)+'%) scale('+(.94+.06*finish)+')'
   const i=boundaries.filter(b=>q>=b).length
   if(active!==i){
     active=i
     beats.forEach((el,n)=>{el.inert=i!==n;el.style.visibility=i===n?'visible':'hidden'})
     markers.forEach((el,n)=>el.setAttribute('aria-current',n===i?'step':'false'))
     counter.textContent='0'+(i+1)
     caption.textContent=['Scroll to explore','Connect the tools','See the result','Explore services'][i]
     advance.setAttribute('aria-label',caption.textContent)
   }
   const enter=i?range(q,boundaries[i-1],boundaries[i-1]+.038):1
   const leave=i===3?0:range(q,boundaries[i]-.038,boundaries[i])
   const fade=Math.min(enter,1-leave)
   // Never park between lines of copy when a reader stops on a boundary.
   beats[i].style.opacity=reduced.matches?1:.45+.55*smooth(fade)
   beats[i].style.transform='translateY('+(reduced.matches?0:(1-enter-leave)*25)+'px)'

 }
 function tick(ms){
   raf=0
   if(!visible||document.hidden||document.querySelector('dialog[open]')){last=0;return}
   const dt=last?Math.min(.1,(ms-last)*.001):.016
   last=ms
   const target=clamp(scrollY/distance)
   const settled=Math.abs(p-target)<.00035
   p=reduced.matches||settled||scrollY>=distance?target:lerp(p,target,1-Math.exp(-dt/.085))
   if(!paused)time+=dt
   draw(p,time)
   if(!paused||p!==target)wake()
 }
 function wake(){if(!raf)raf=requestAnimationFrame(tick)}
 const update=wake
 function jump(n){
   const end=n>=chapters.length
   const dest=end?track.offsetHeight-$('header').offsetHeight:chapters[n].at*distance
   window.scrollTo({top:dest,behavior:reduced.matches||paused?'instant':'smooth'})
   if(end)$('#divisions').focus({preventScroll:true})
 }
 $('.again').setAttribute('aria-label','Back to the start')
 track.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>jump(+b.dataset.step))
 advance.onclick=()=>jump(active+1)
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;update()})
 observer.observe(track)
 const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(pin)
 const controller=new AbortController(),options={signal:controller.signal}
 const preference=()=>{paused=reduced.matches;motion();update()}
 reduced.addEventListener('change',preference,options)
 window.addEventListener('scroll',update,{...options,passive:true})
 window.addEventListener('resize',resize,options)
 document.addEventListener('visibilitychange',update,options)
 for(const d of document.querySelectorAll('dialog'))d.addEventListener('close',update,options)
 $('.motion').addEventListener('click',update,options)
 resize();draw(0,0)
 return ()=>{controller.abort();observer.disconnect();sizeObserver.disconnect();cancelAnimationFrame(raf);model.dispose()}
}
