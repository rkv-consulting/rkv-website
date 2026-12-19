'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const contact=$('#inquiry'),menu=$('#menu');
function toggleNav(open){
 menu.setAttribute('aria-expanded',String(open));
 $('#nav').classList.toggle('open',open);
}
menu.onclick=()=>toggleNav(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleNav(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleNav(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleNav(false)});
$('#privacy').onclick=()=>$('#privacyInfo').showModal();
for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const dlg of all('dialog'))dlg.addEventListener('click',e=>{
 if(e.target!==dlg)return;
 const r=dlg.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
});
for(const b of all('[data-contact]'))b.onclick=()=>contact.showModal();

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pause=$('#pause');

function pauseScene(paused){
 $('.hero').classList.toggle('paused',paused);

 document.body.classList.toggle('stopped',paused);
 document.dispatchEvent(new Event('motionchange'));
 pause.title=paused?'Play animation':'Pause animation';
 pause.setAttribute('aria-label',pause.title);
 pause.querySelector('path').setAttribute('d',paused?'M3 1.5v13L14 8Z':'M3 2h3v12H3zm7 0h3v12h-3z');
}
function motionSetting(){
 pauseScene(reduced.matches);
 pause.hidden=reduced.matches;
}
motionSetting();
reduced.addEventListener('change',motionSetting);
pause.onclick=()=>pauseScene(!$('.hero').classList.contains('paused'));
const timeline=$('#events');
const paths=[
 timeline.innerHTML,
 `<div><h3>Read the reply</h3><p>“Can you finish the installation before we open on Monday?”</p></div>
 <div><h3>Stop the reminder</h3><p>The customer already replied. The system cancels the scheduled follow-up.</p></div>
 <div><h3>Check availability</h3><p>The project lead gets a task to confirm crew availability before promising a date.</p></div>`,
 `<div><h3>Verify approval</h3><p>Sam accepted the estimate in the quoting system.</p></div>
 <div><h3>Close the follow-up</h3><p>The system cancels reminders and marks the quote as won in the sales pipeline.</p></div>
 <div><h3>Prepare the job</h3><p>The scheduler receives a draft work order with the approved scope and customer details.</p></div>`
];

const examples=[
 {
  title:'Lead response',caption:'New inquiry',prompt:'Choose what the customer sent.',
  intro:'A request for an estimate lands in the inbox after closing. The system checks the address and scope of work before offering an appointment.',
  options:['Complete request','Missing details','Existing client'],
  paths:[
   [['Read the inquiry','A store manager needs a site visit for a new sign at a downtown location.'],['Check coverage','The address is in range. Two technicians have openings this week.'],['Offer a visit','The customer gets a choice of times. The system checks availability again when they book.']],
   [['Identify the gap','The request mentions a new sign but leaves out the store address.'],['Ask one question','“Which store address should we use for the site visit?”'],['Hold scheduling','The system waits for the address before checking coverage or offering times.']],
   [['Match the account','The email matches an existing account with an active installation.'],['Check for overlap','The request mentions a new sign at the same location.'],['Ask the account owner','The owner checks whether the request changes the current job before opening another one.']]
  ]
 },
 {title:'Quote follow-up',caption:'Service estimate',prompt:$('#prompt').textContent,intro:$('.context p').textContent,options:['No reply','Has a question','Approved'],paths},
 {
  title:'Scheduling',caption:'Approved installation',prompt:'Choose a scheduling condition.',
  intro:'A customer accepts a quote for a Friday installation. The system checks crew availability, parts, and access to the site.',
  options:['Crew available','Parts delayed','Site closed'],
  paths:[
   [['Check the job','The accepted quote calls for a two-person crew and a lift.'],['Match resources','A qualified crew, a lift, and the installation kit are available on Friday.'],['Prepare the work order','The scheduler reviews the assigned crew and appointment before confirming with the customer.']],
   [['Check inventory','One mounting bracket is due on Monday.'],['Hold the booking','The crew stays available for other jobs while dispatch checks the delivery date.'],['Offer a new date','Dispatch reviews Tuesday’s opening and can offer it once the bracket arrives.']],
   [['Check access','The building manager says the loading area will be closed on Friday.'],['Flag the conflict','The system pauses the Friday confirmation and alerts the scheduler.'],['Confirm access','The scheduler asks for the next available access window before assigning the crew.']]
  ]
 }
];
const choices=all('.choices button'),switches=all('.switcher button');
let active=1;
function selectCase(i){
 const steps=examples[active].paths[i];
 choices.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 timeline.innerHTML=typeof steps==='string'?steps:steps.map(([title,body])=>'<div><h3>'+title+'</h3><p>'+body+'</p></div>').join('');
}
function selectExample(i){
 active=i;
 const example=examples[i];
 $('#measure').textContent=['Track response time and appointments booked.','Track quote acceptance and time to decision.','Track scheduling errors and admin time per job.'][i];
 switches.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 $('.context h2').textContent=example.title;
 $('.context p').textContent=example.intro;
 $('#prompt').textContent=example.prompt;
 $('.caption span').textContent=example.caption;
 choices.forEach((b,n)=>b.textContent=example.options[n]);
 selectCase(0);
}
switches.forEach((b,n)=>b.onclick=()=>selectExample(n));

choices.forEach((b,n)=>b.onclick=()=>selectCase(n));


const jobs=all('.jobs button'),samples=all('.sample');
const learn=$('.try');
let shown=1;
jobs.forEach((button,i)=>button.onclick=()=>{
 shown=i;
 jobs.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 samples.forEach((panel,n)=>panel.hidden=i!==n);
 learn.textContent=['Try the inquiry workflow','Try the quote workflow','Try the scheduling workflow'][i];
 if(matchMedia('(max-width: 980px)').matches)$('#preview').scrollIntoView({block:'nearest'});
});
learn.onclick=()=>selectExample(shown);
$('.pitch a').onclick=()=>selectExample(1);
const estimates=all('.queue button');
const drafts=[
 ['Sam',$('#draft').textContent],
 ['Alex','Have the entrance dimensions changed since we quoted the sign? I can update the scope if you send the new measurements.'],
 ['Jo','Does the revised price for the sign fit your budget? I can walk you through the changes to the estimate.']
];
estimates.forEach((button,i)=>button.onclick=()=>{
 estimates.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 $('#owner').textContent='Draft for '+drafts[i][0]+' to review';
 $('#draft').textContent=drafts[i][1];
});
let arrived=false;
const facts=['#part','#decision','#dispatch','#delivery'].map($);
const initial=facts.map(el=>el.textContent);
$('#delivery').onclick=()=>{
 arrived=!arrived;
 const copy=arrived?['In stock','Ready for dispatch review','All four checks passed. The scheduler can now approve the Friday visit and confirm it with Maya.','Reset delivery']:initial;
 facts.forEach((el,i)=>el.textContent=copy[i]);
};
const estimate=$('#estimate');
const fields=all('#estimate input');
const formatter=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
function duration(minutes){
 if(minutes>0&&minutes<.01)return 'Under 0.01 min';
 const units=minutes>0&&minutes<60?minutes:minutes/60;
 return formatter.format(units)+(minutes>0&&minutes<60?' min':formatter.format(units)==='1'?' hour':' hours');
}
function calculate(){
 const [count,now,then]=fields.map(input=>input.valueAsNumber);
 const bad=fields.find(input=>!input.validity.valid);
 $('#bars').hidden=!!bad;
 const title=$('#gain strong'),sub=$('#gain span');
 if(bad){
  title.textContent='Check your inputs';
  sub.textContent=bad===fields[0]?'Enter a whole number from 0 to 100,000.':'Enter between 0 and 1,440 minutes per quote.';
  return;
 }
 const net=count*(now-then);
 title.textContent=duration(Math.abs(net));
 sub.textContent=net<0?'of extra staff time per week':net===0?'change in weekly staff time':'of staff time saved per week';
 for(const [key,minutes] of [['current',count*now],['pilot',count*then]]){
  $('#'+key+'Time').textContent=duration(minutes);
  $('#'+key+'Bar').style.width=minutes/Math.max(count*now,count*then,1e-9)*100+'%';
 }
}
estimate.oninput=calculate;
estimate.onreset=()=>requestAnimationFrame(calculate);
estimate.onsubmit=e=>e.preventDefault();
calculate();
