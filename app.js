const $=q=>document.querySelector(q)
const svg=(d,cl='')=>`<svg class="${cl}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const out=svg('M5 19 19 5M5 5h14v14'), arrow=svg('M3 12h18m-7-7 7 7-7 7')
const logo=`<a href="#/" class="logo" aria-label="AI Workforce home"><img alt="" src="assets/logo.webp">AIWorkforce<span>.ai</span></a>`
const links={'implementation':'AI Implementation','training':'Team Training','institute':'Institute','about':'About Us','how-it-works':'How It Works'}
const navigation=Object.entries(links).map(([key,label])=>`<a href="#/${key}">${label}</a>`).join('')
const book=`<button class="cta" data-book>Book a Call ${out}</button>`
const watch=`<button class="watch" data-film><span class="play">${svg('M7 4 20 12 7 20Z')}</span>Watch How It Works<span class="duration">0:25</span></button>`
const tag=t=>`<span class="eyebrow">${t}</span>`
const more=(url,text)=>`<a href="#/${url}" class="more">${text} ${arrow}</a>`
$('.bar').innerHTML=logo+`<nav id="links" aria-label="Main">${navigation}</nav>`+book+`<button class="menu" aria-controls="links" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>`
$('footer').innerHTML=`<div class="wrap"><div class="footrow">${logo}<nav aria-label="Footer">${navigation}</nav></div><div class="legal"><span>© 2026 AIWorkforce.ai</span><button data-top>Back to top ↑</button></div></div>`
const divisions=[
 ['implementation','Solve my business problems','Connect your systems and take repetitive work off your team’s plate.','AI Implementation'],
 ['training','Get my team using AI','Give your people hands-on practice with the work they do every day.','Team Training'],
 ['institute','Learn to build and implement AI','Learn how to design AI agents and put them to work for a business.','AIWorkforce Institute']
]
const choices=`<section class="light pad" id="divisions"><div class="wrap"><div class="center">${tag('Three ways to move forward')}<h2>What do you want AI to do for you?</h2></div>
<div class="grid offers">${divisions.map(([id,title,desc,label])=>`<a class="offer lift" href="#/${id}"><div class="shot"><img loading="lazy" src="assets/${id}.jpg" alt=""></div><div class="offertext"><small>${label}</small><h3>${title}</h3><p>${desc}</p><span class="more">Explore ${id==='implementation'?'Implementation':id==='training'?'Team Training':'the Institute'} ${arrow}</span></div></a>`).join('')}</div></div></section>`
const uses=[
 ['Sales','Keep inquiries and follow-ups moving.','A quote request comes in. AI pulls the order history and drafts a reply. Your rep checks the price and sends it.','M3 18 10 11 14 15 22 5M15 5h7v7'],
 ['Operations','Cut back on repetitive admin.','An order arrives by email. AI matches line items to your catalog and flags missing details for the order desk.','M2 3h7v7H2zM15 14h7v7h-7zM5 10v6q0 2 2 2h5M19 14V8q0-2-2-2h-5'],
 ['Customer Service','Get requests to the right people.','When a delivery runs late, AI finds the shipment record and routes the customer’s question to the right person with the details attached.','M4 17l-2 5 6-2A10 9 0 1 0 4 17ZM8 10h8M8 14h5'],
 ['Marketing','Turn a brief into a campaign.','Start with a product brief. AI drafts emails, social posts and a launch schedule for your team to review.','M3 9h5l12-5v16L8 15H3ZM6 15l1 6h4l-2-6M8 9v6'],
 ['Branding','Keep your message consistent.','Before a proposal goes out, AI checks it against your brand guide and highlights claims that need a source.','M12 1 22 7v10l-10 6-10-6V7zM2 7l10 6 10-6M12 13v10M7 4l10 6'],
 ['Scaling','Give new hires a repeatable process.','AI turns your onboarding checklist into assigned tasks and alerts a manager when a new hire needs help.','M4 20v-5M10 20V9M16 20V4M22 20V1']
]
const applications=`<section class="pad night"><div class="wrap"><div class="statement"><h2>Everyone sold you AI.<br>Nobody made it save you<br class="wide"> time or money. <em>We do.</em></h2></div>
<div class="grid uses">${uses.map(([name,summary,example,path])=>`<details class="lift use"><summary>${svg(path)}<h3>${name}</h3><p>${summary}</p><span class="plus"></span></summary><p class="example">${example}</p></details>`).join('')}</div><div class="center">${book}</div></div></section>`
const steps=[['Find the problem','We follow a task from start to finish with the people who do it. Where does it wait, repeat or come back to you?'],['Build the solution','We connect AI to your tools, set review points and train your team on its own work.'],['Measure the outcome','We compare time spent, response times and completed work, then refine the process.']]
const trio=items=>`<div class="grid tri">${items.map(([t,d],i)=>`<article class="lift"><span>0${i+1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`
const processBlock=`<section class="light pad"><div class="wrap">${tag('How we work')}<h2>One problem. A clear path forward.</h2>${trio(steps)}${more('how-it-works','What happens after you book')}</div></section>`
const leadership=(full=false)=>`<section class="pad people"><div class="wrap split"><div>${tag('Our leadership')}<h2>Built by people who have run businesses.</h2><p>Founder JT Foxx and CEO Francie Baldwin ran 87 profitable businesses and brands at the same time.</p><p>They know what it costs when every decision lands on the owner’s desk. That experience shapes how our business operators and AI specialists work with your team.</p>${full?'':more('about','About AI Workforce')}</div><div class="portraits">${[['jt.webp','JT Foxx','Founder'],['francie.jpg','Francie Baldwin','CEO']].map(([img,n,r])=>`<figure class="lift"><img src="assets/${img}" loading="lazy" alt="${n}"><figcaption>${n}<small>${r}</small></figcaption></figure>`).join('')}</div></div></section>`
const closing=(title='Start with one business problem.',desc='Tell us what keeps coming back to you. We’ll look at where AI can help and what to do first.')=>`<section class="pad end center"><div class="wrap"><img src="assets/logo.webp" alt="" width="88"><h2>${title}</h2><p>${desc}</p>${book}</div></section>`
const tracks=['M608 453 614 399 601 382 609 325 629 302 686 310 729 280 740 134','M726 470 730 422 772 387 774 339 822 302','M778 534 817 539 854 512 953 520 991 513','M748 650 788 659 840 737 907 751 922 807','M677 697 666 778 700 830 697 900','M552 642 485 631 428 673 321 693','M548 570 479 559 454 527 356 512','M557 479 518 474 475 419 372 353']
const art=`<div class="art" aria-hidden="true"><img src="assets/hero.jpg" alt="" fetchpriority="high"><svg viewBox="0 0 1254 1254">${tracks.map((d,i)=>`<path d="${d}" pathLength="100" style="animation-delay:-${i*.73}s"/>`).join('')}</svg></div>`
const home=()=>`<section class="hero"><div class="wrap stage"><div class="intro">${tag('The AI Implementation Company')}<h1>Make Your Business<br>Less Dependent<br><em>On You.</em></h1><p>We find what’s slowing your business down, build AI into the tools you use, and train your team to run it.</p><div class="actions">${book}${watch}</div></div>${art}<button class="motion" aria-label="Pause animation"></button></div></section>`+choices+applications+processBlock+leadership()+closing()
const courses='<a class="cta" href="https://aiworkforce.ai/institute" rel="noopener" target="_blank">View Training Options '+out+'</a>'
const services={
 implementation:{
 title:'Less work waiting<br>on you.',desc:'We build AI agents and connect the tools your team already uses. Start with one task that takes too long.',
 label:'What we do',heading:'Built around the way you operate.',
 items:[['Find the starting point','Follow the work from request to delivery. Identify the handoff that costs time and decide how to measure it.'],['Improve existing tools','Review your software and fix gaps between your inbox, customer records and operations systems.'],['Build AI agents','Give each agent a defined job. Set boundaries for what it can do and when a person needs to step in.'],['Connect the workflow','Move information between tools so employees can stop typing the same details in multiple places.']],
 faq:[['Do we have to replace our software?','We review the tools you have first. If a change is necessary, we discuss it with you as part of the plan.'],['Can we start with one AI employee?','Yes. We agree on a specific task, the information it needs, who checks the work and how to measure success.'],['How will we know it works?','We agree on a baseline before building. For a sales team, that could be how long a customer waits for a quote.'],['What happens on the first call?','A business analyst asks about your current process, the problem and what a better result would look like.']]
 },
 training:{
 title:'Get your team<br>using AI with<br>confidence.',desc:'Live training in your office or over Zoom. Your people practice with the tools they use and the work they have to do tomorrow.',
 label:'Training around real work',heading:'From a first prompt to a daily habit.',
 items:[['Start with your people','We look at roles, experience and the tasks your team wants to improve.'],['Practice on real tasks','Reps draft follow-ups. Managers summarize reports. Service staff turn long email threads into clear next steps.'],['Check the work','Learn how to write a useful request, check the response and spot a mistake before it reaches a customer.'],['Keep what works','Turn successful exercises into repeatable workflows colleagues can use after the session.']],
 faq:[['Can you train a small team?','Yes. The program can fit a small team, an entire department or a larger organization.'],['Can you come to our office?','Yes. The team offers in-person sessions and live Zoom training. We’ll confirm location and scheduling on the call.'],['Which tools do you teach?','Training can cover ChatGPT, Claude, Gemini, Grok, Muse by Meta, Microsoft Copilot, custom tools and private AI networks.'],['Does this teach me to build AI systems?','Team Training focuses on everyday tasks. Explore the Institute to learn how to build and deploy workflows.']]
 },
 institute:{
 title:'Learn to build<br>AI that works.',desc:'Learn how to spot costly business problems, build AI workflows and deliver an implementation for your company or a client. Training starts at $98.',
 label:'The opportunity',heading:'Turn a business problem into a working system.',
 items:[['Find the cost','Map a process and identify the delays, repeated work and missed opportunities that matter to the business.'],['Design an agent','Define a job, its inputs and its limits. Decide which decisions stay with a person.'],['Build a workflow','Connect the tools that people use to get the work done. Test what happens when information is missing.'],['Show the impact','Compare the new process to the original and explain the difference in terms a business owner can use.']],
 faq:[['Can I use these skills in my own company?','Yes. You can apply the approach to your own operations or offer implementation as a service.'],['How is this different from Team Training?','The Institute focuses on building solutions. Team Training helps employees use AI in their daily roles.'],['Where can I see programs and pricing?','View Training Options opens the live AIWorkforce Institute page for current program details and availability.']]
 }
}
const list=(label,title,rows)=>`<section class="pad light"><div class="wrap split"><div>${tag(label)}<h2>${title}</h2></div><div class="rows">${rows.map(([t,d],i)=>`<article><small>0${i+1}</small><div><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div></div></section>`
const faq=items=>`<section class="pad faq"><div class="wrap split">${tag('Common questions')}<div>${items.map(([t,d])=>`<details><summary>${t}<span class="plus"></span></summary><p>${d}</p></details>`).join('')}</div></div></section>`
const subHero=(id,t,d,img,action=book)=>`<section class="subhero"><div class="wrap split"><div>${tag(id==='institute'?'AIWorkforce Institute':links[id])}<h1>${t}</h1><p>${d}</p><div class="actions">${action}${id==='institute'?'':watch}</div></div>${img}</div></section>`
const service=id=>{
 const s=services[id]
 return subHero(id,s.title,s.desc,`<img class="cover" alt="" src="assets/${id}.jpg">`,id==='institute'?courses:book)+list(s.label,s.heading,s.items)+(id==='implementation'?applications+processBlock:id==='training'?`<section class="pad night"><div class="wrap"><h2>A small team. A department.<br><em>A whole organization.</em></h2><p>We tailor each session to your people, their roles and the tools they have. When you need a custom workflow, our implementation team can build it with you.</p>${more('implementation','Explore AI Implementation')}</div></section>`:`<section class="pad night"><div class="wrap split"><div>${tag('AIWorkforce Institute with JT Foxx')}<h2>Learn to think like an operator.</h2><p>Start with the problem a business would pay to solve. Then decide where a new workflow can make a measurable difference.</p>${courses}</div><img class="founder" src="assets/jt.webp" alt="JT Foxx"></div></section>`)+faq(s.faq)+closing(id==='training'?'Bring your team up to speed.':id==='institute'?'Looking for team training?':undefined,id==='implementation'?undefined:'Tell us about your people and the work you want them to improve.')
}
function about(){
 return subHero('about','We know business.<br>We make AI work.','We bring business operators and AI specialists together to help companies run with fewer decisions waiting on the owner.','<img class="cover" src="assets/training.jpg" alt="">')+leadership(true)+list('Our approach','Start with the business problem.',[['Define the outcome','Ask what needs to improve. Agree on a measure the team can track.'],['Improve the process','Sometimes a better handoff or a change to existing software is enough.'],['Implement and measure','Build what the team needs, teach them to use it and compare the results.']])+choices+`<section class="night pad"><div class="wrap">${tag('Our people')}<h2>Global reach. A local problem.</h2><p>Our AI specialists, business operators and network of 198 strategic sales partners work with founders, growing teams and established companies around the world.</p></div></section>`+list('Who we help','From your first idea to your next location.',[['Professional services','Accounting practices, consulting firms and specialists.'],['Trades and local businesses','HVAC, plumbing, electrical and construction teams.'],['Experts and educators','Coaches, trainers, speakers and course creators.'],['Sales and commerce','Agencies, retailers and online stores.'],['Growing organizations','Teams working across departments or locations.'],['Founders and startups','Entrepreneurs launching a first or next business.']])+closing()
}
function how(){
 return subHero('how-it-works','Your business<br>comes first.','Bring one problem to the call. Our business and AI analysts will look at the work together and explain your options.',art+'<button class="motion" aria-label="Pause animation"></button>')+list('After you book','What happens next?',[
 ['Book a call','Use the orange button to go to the team’s booking page.'],['Share the details','Complete a short form about your business and the challenge you want to discuss.'],['Meet a business analyst','Walk through the work, who handles it and what a better result would mean.'],['Get a technical review','Our business analyst and AI specialists review feasibility, existing tools and the changes required.'],['Meet again','We explain what’s possible, where AI can help and whether there’s a good reason to move forward.']])+`<section class="pad night"><div class="wrap">${tag('Understanding comes first')}<h2>Sometimes the fix is<br><em>a better handoff.</em></h2><p>When two teams use different price lists, adding AI can make the wrong answer arrive faster. We look at your process, your data and your software before recommending a change.</p></div></section>
 <section class="pad light"><div class="wrap">${tag('What you can expect')}<h2>Three answers before you decide.</h2>${trio([['What we can do','Which opportunities we can help with and what each one could change for your business.'],['Where AI falls short','What’s outside the scope of the project and which issues you may need to address first.'],['When we can start','A realistic timeline based on the work involved and our team’s availability.']])}</div></section>`+closing()
}
const panel=$('#cinema'),player=$('video'),booking=$('#booking')
function menu(open){$('header').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',String(open))}
function closeDialog(d){if(d===panel)player.pause();d.close()}
for(const d of [panel,booking]){
 d.addEventListener('click',e=>{if(e.target.closest('.close')||e.target===d&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))closeDialog(d)})
 d.addEventListener('close',()=>{if(d===panel){player.pause();panel.querySelector('details').open=false}})
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function motion(){
 document.body.classList.toggle('paused',paused)
 const b=$('.motion')
 if(b){b.setAttribute('aria-label',paused?'Play animation':'Pause animation');b.innerHTML=paused?svg('M7 4 20 12 7 20Z'):svg('M9 6v12M15 6v12')}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button')
 if(el?.matches('.menu'))return menu(!$('.open'))
 if($('.open'))menu(false)
 if(!el)return
 if(el.matches('[data-film]')){panel.showModal();player.currentTime=0;player.play().catch(()=>{})}
 if(el.matches('[data-book]'))booking.showModal()
 if(el.matches('.motion')){paused=!paused;motion()}
 if(el.matches('[data-top]')||el.getAttribute('href')===location.hash)scrollTo({top:0,behavior:paused?'instant':'smooth'})
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.open')){menu(false);$('.menu').focus()}})
function render(){
 if(location.hash==='#main')return
 const id=location.hash.slice(2)
 for(const d of [booking,panel])if(d.open)closeDialog(d)
 menu(false)
 document.title='AIWorkforce.ai — '+(Object.hasOwn(links,id)?links[id]:'The AI Implementation Company')
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash===location.hash?'page':'false'))
 $('#main').innerHTML=Object.hasOwn(services,id)?service(id):id==='about'?about():id==='how-it-works'?how():home()
 motion();scrollTo(0,0)
}
window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true})})
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus()}
render()
