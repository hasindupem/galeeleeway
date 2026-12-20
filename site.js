const menu=document.querySelector('#menu'),links=document.querySelector('nav'),lang=document.querySelector('#lang');
function expand(value){links.classList.toggle('open',value);menu.setAttribute('aria-expanded',value);menu.textContent=value?'×':'☰'}
menu.onclick=()=>expand(!links.classList.contains('open'));
links.onclick=()=>expand(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
function switchLanguage(code){
 document.querySelectorAll('[data-si]').forEach(el=>{
 el.dataset.en??=el.textContent;
 el.textContent=el.dataset[code];
 });
 document.documentElement.lang=code;
 if(typeof renderGallery==="function")renderGallery();
}
lang.onclick=()=>{const code=document.documentElement.lang==='en'?'si':'en';switchLanguage(code);try{localStorage.setItem('language',code)}catch{}};
try{if(localStorage.getItem('language')==='si')switchLanguage('si')}catch{}
