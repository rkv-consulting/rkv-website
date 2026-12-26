'use strict';
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
const toggleNav=open=>{menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)};
menu.onclick=()=>toggleNav(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleNav(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleNav(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleNav(false)});
