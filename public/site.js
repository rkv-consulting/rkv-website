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
const examples=[
 {title:'Ecommerce',caption:'Reusable water bottle',measure:'We’d watch for clicks to the product page and orders.',
  intro:'One product, three ways in. Here’s how we might open a video for a water bottle that doesn’t leak.',
  paths:[
   [['Hook','“Your gym bag is wet again, isn’t it?”'],['Middle','An AI creator pulls out a soaked towel, then turns our bottle upside down over a laptop.'],['Ending','“Link’s below. Your bag will thank you.”']],
   [['Hook','A full bottle is dropped down a flight of stairs. No words.'],['Middle','Close-up of the lid. One click opens it, one click seals it.'],['Ending','“Comment BOTTLE and we’ll send you the link.”']],
   [['Hook','“Things I stopped packing this month.”'],['Middle','Faceless shot of a bag being packed. Plastic bags and spare towels go back in the drawer.'],['Ending','“One bottle. See the colors.”']]
  ]},
 {title:'Apps and startups',caption:'Photo cleanup app',measure:'We’d watch for sign-ups and first use of the feature.',
  intro:'Nobody shares a feature list. We take one thing your app does and make people want to see it work.',
  paths:[
   [['Hook','“There’s a stranger in the best photo from your trip.”'],['Middle','A cartoon tourist keeps wandering into every picture until someone taps Remove.'],['Ending','“Try it on one photo.”']],
   [['Hook','A finger circles the stranger. Gone.'],['Middle','Real screen recording, one tap at a time, with a sound on every step.'],['Ending','“That was the whole thing. Try yours.”']],
   [['Hook','“Post the photo. Not the crowd.”'],['Middle','An AI creator holds up the phone and swipes between the first photo and the finished one.'],['Ending','“Free to try. Link in bio.”']]
  ]},
 {title:'Streamers and film',caption:'Four-hour live stream',measure:'We’d watch for full views, shares and new followers.',
  intro:'Hours of footage already exist. We find the moments people would send to a friend.',
  paths:[
   [['Hook','“He had one job.”'],['Middle','Ten seconds of setup, then the mistake chat still won’t let go.'],['Ending','Cut on the reaction so it loops straight back to the start.']],
   [['Hook','The best moment plays first, with no introduction.'],['Middle','Big captions, a tight crop on the face and the action underneath.'],['Ending','“Live tonight.” with the channel name.']],
   [['Hook','“Watch chat change its mind.”'],['Middle','Early doubts on screen, then the win.'],['Ending','“Follow for part two.”']]
  ]}
];
const choices=all('.choices button'),switches=all('.switcher button');
let active=0;
function selectCase(i){
 choices.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 timeline.innerHTML=examples[active].paths[i].map(([title,body])=>'<div><h3>'+title+'</h3><p>'+body+'</p></div>').join('');
}
function selectExample(i){
 active=i;
 const example=examples[i];
 $('#measure').textContent=example.measure;
 switches.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 $('.context h2').textContent=example.title;
 $('.context p').textContent=example.intro;
 $('.caption span').textContent=example.caption;
 selectCase(0);
}
switches.forEach((b,n)=>b.onclick=()=>selectExample(n));
choices.forEach((b,n)=>b.onclick=()=>selectCase(n));
selectExample(0);

const jobs=all('.jobs button'),samples=all('.sample'),clips=samples.map(p=>p.querySelector('video'));
let shown=0,near=false;
const still=()=>reduced.matches||document.body.classList.contains('stopped');
function playShown(){
 clips.forEach((v,i)=>{if(i===shown&&near&&!still())v.play().catch(()=>{});else v.pause()});
}
jobs.forEach((button,i)=>button.onclick=()=>{
 shown=i;
 jobs.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 samples.forEach((panel,n)=>panel.hidden=i!==n);
 playShown();
 if(matchMedia('(max-width: 980px)').matches)$('#preview').scrollIntoView({block:'nearest'});
});
new IntersectionObserver(([e])=>{near=e.isIntersecting;playShown()},{threshold:.2}).observe($('#preview'));
document.addEventListener('motionchange',playShown);
// Only one video with sound plays at a time.
const ads=all('.ads video');
for(const v of [...ads,...clips])v.addEventListener('play',()=>{if(ads.includes(v)||!v.muted)for(const o of [...ads,...clips])if(o!==v)o.pause()});

// Fetch videos shortly before they come into view, so play starts at once.
const light=navigator.connection?.saveData;
function fetchAhead(videos,area){
 const io=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)return;
  io.disconnect();
  const next=i=>{
   const v=videos[i];
   if(!v)return;
   let moved=false;
   const go=()=>{if(!moved){moved=true;next(i+1)}};
   if(v.readyState>=4)return go();
   v.addEventListener('canplaythrough',go,{once:true});
   v.addEventListener('error',go,{once:true});
   setTimeout(go,6000);
   if(v.preload!=='auto'){v.preload=light?'metadata':'auto';if(v.paused&&v.readyState===0)v.load()}
  };
  next(0);
 },{rootMargin:'1200px 0px'});
 io.observe(area);
}
fetchAhead(clips,$('#preview'));
fetchAhead(ads,$('.ads'));

const estimate=$('#estimate'),fields=all('#estimate input');
const cash=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const plain=new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
function calculate(){
 const [count,price,hours]=fields.map(input=>input.valueAsNumber);
 const bad=fields.find(input=>!input.validity.valid);
 $('#bars').hidden=!!bad;
 const title=$('#gain strong'),sub=$('#gain span');
 if(bad){
  title.textContent='Check your inputs';
  sub.textContent=['Enter a whole number from 0 to 10,000.','Enter a price from 0 to 100,000.','Enter from 0 to 100 hours.'][fields.indexOf(bad)];
  return;
 }
 title.textContent=cash.format(count*price*12);
 sub.textContent='a year on single videos';
 $('#fees').textContent=cash.format(count*price)+' a month';
 const h=plain.format(count*hours);
 $('#time').textContent=h+(h==='1'?' hour':' hours')+' a month';
}
estimate.oninput=calculate;
estimate.onreset=()=>requestAnimationFrame(calculate);
estimate.onsubmit=e=>e.preventDefault();
calculate();

// Client reviews. The section stays hidden until reviews.json holds a real one, with the client's written permission.
fetch('reviews.json').then(r=>r.ok?r.json():[]).then(list=>{
 const good=(Array.isArray(list)?list:[]).filter(x=>x&&x.permission===true&&['words','name','role','company'].every(k=>typeof x[k]==='string'&&x[k].trim()));
 for(const x of good){
  const f=document.createElement('figure'),q=document.createElement('blockquote'),c=document.createElement('figcaption'),b=document.createElement('b'),s=document.createElement('span');
  q.textContent=x.words;b.textContent=x.name;s.textContent=x.role+', '+x.company;c.append(b,s);
  if(x.connection){const n=document.createElement('span');n.textContent=x.connection;c.append(n)}
  f.append(q,c);$('#reviews .quotes').append(f);
 }
 if(good.length)$('#reviews').hidden=false;
}).catch(()=>{});
