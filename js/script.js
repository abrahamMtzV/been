/* Idioma ES/EN y menú móvil. Texto en español = contenido del HTML; inglés = atributo data-en (o data-en-alt / data-en-aria / data-en-content) */
(function(){
var M=[['alt','en-alt'],['aria-label','en-aria'],['content','en-content']];
function set(l){
  document.documentElement.lang=l==='en'?'en':'es-MX';
  document.querySelectorAll('[data-en]').forEach(function(e){
    if(e.dataset.es===undefined)e.dataset.es=e.innerHTML;
    e.innerHTML=l==='en'?e.dataset.en:e.dataset.es});
  M.forEach(function(p){document.querySelectorAll('[data-'+p[1]+']').forEach(function(e){
    var s='data-es-'+p[0];if(!e.hasAttribute(s))e.setAttribute(s,e.getAttribute(p[0])||'');
    e.setAttribute(p[0],l==='en'?e.getAttribute('data-'+p[1]):e.getAttribute(s))})});
  document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
  try{localStorage.setItem('been-lang',l)}catch(e){}
}
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.lang)})});
try{if(localStorage.getItem('been-lang')==='en')set('en')}catch(e){}
var nav=document.getElementById('nav'),bg=document.getElementById('burger');
bg.addEventListener('click',function(){bg.setAttribute('aria-expanded',nav.classList.toggle('open'))});
document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)})});
})();
/* Zoom de fotos (lightbox): clic, Enter o espacio; Esc o clic fuera para cerrar; clic en la imagen = acercar/alejar */
(function(){
var last;
function close(){var l=document.querySelector('.lb');if(!l)return;l.remove();document.body.style.overflow='';document.removeEventListener('keydown',esc);if(last)last.focus()}
function esc(e){if(e.key==='Escape')close()}
function open(f){var i=f.querySelector('img');if(!i)return;last=f;
  var l=document.createElement('div');l.className='lb';l.setAttribute('role','dialog');l.setAttribute('aria-modal','true');l.setAttribute('aria-label',i.alt);
  l.innerHTML='<button type="button" class="lb-x" aria-label="Cerrar / Close">×</button><div class="lb-s"><img></div>';
  var im=l.querySelector('img');im.src=i.currentSrc||i.src;im.alt=i.alt;
  im.addEventListener('click',function(){im.classList.toggle('z')});
  l.addEventListener('click',function(e){if(e.target===l||e.target.className==='lb-s'||e.target.className==='lb-x')close()});
  document.body.appendChild(l);document.body.style.overflow='hidden';document.addEventListener('keydown',esc);l.querySelector('.lb-x').focus()}
document.querySelectorAll('.zoom').forEach(function(f){
  var i=f.querySelector('img');if(!i)return;
  function ready(){f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label',i.alt)}
  if(i.complete&&i.naturalWidth)ready();else i.addEventListener('load',ready);
  f.addEventListener('click',function(){if(f.getAttribute('role')==='button')open(f)});
  f.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&f.getAttribute('role')==='button'){e.preventDefault();open(f)}});
});
})();