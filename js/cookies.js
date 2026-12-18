/* Aviso de cookies (ES/EN). La decisión se guarda en localStorage 'been-cookies'. */
(function(){
var K='been-cookies',GA='G-5MT664W9L1';/* ID de Google Analytics 4 (G-XXXXXXXXXX). Vacío = no se carga nada */
function ga(){if(!GA||window.gtag)return;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA)}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!window.gtag)return;var h=a.getAttribute('href')||'';if(h.indexOf('wa.me')>-1)gtag('event','click_whatsapp');else if(h.indexOf('tel:')===0)gtag('event','click_telefono');else if(h.indexOf('mailto:')===0)gtag('event','click_correo')});
var v0;try{v0=localStorage.getItem(K)}catch(e){}
if(v0==='accepted')ga();
if(v0)return;
var T={es:{p:'Usamos almacenamiento local para recordar tu idioma y, si aceptas, Google Analytics para medir visitas. También usamos servicios de Google (mapas y tipografías) que pueden usar cookies. Más información en nuestra',l:'Política de cookies',a:'Aceptar',r:'Rechazar',t:'Aviso de cookies'},
en:{p:'We use local storage to remember your language and, if you accept, Google Analytics to measure visits. We also use Google services (maps and fonts) that may use cookies. Learn more in our',l:'Cookie policy',a:'Accept',r:'Reject',t:'Cookie notice'}};
var st=document.createElement('style');
st.textContent='.ck{position:fixed;left:16px;bottom:16px;z-index:80;max-width:440px;padding:20px 22px;border-radius:16px;background:#fff;color:#55505a;font:400 14px/1.55 Inter,system-ui,sans-serif;box-shadow:0 8px 32px rgba(46,26,74,.16);border:1px solid #f0e9e1}.ck a{color:#603394;text-decoration:underline}.ck div{display:flex;gap:10px;margin-top:14px}.ck button{min-height:44px;padding:0 22px;border-radius:100px;font:500 14px Inter,system-ui,sans-serif;cursor:pointer;border:1.5px solid #f0e9e1;background:#fff;color:#222}.ck button.y{background:#603394;border-color:#603394;color:#fff}.ck button:focus-visible{outline:3px solid #603394;outline-offset:3px}@media(max-width:600px){.ck{left:12px;right:12px;bottom:84px;max-width:none}}';
document.head.appendChild(st);
var b=document.createElement('div');b.className='ck';b.setAttribute('role','region');
function L(){try{return localStorage.getItem('been-lang')==='en'?'en':'es'}catch(e){return 'es'}}
function draw(){var t=T[L()];b.setAttribute('aria-label',t.t);b.innerHTML='<p style="margin:0">'+t.p+' <a href="cookies.html">'+t.l+'</a>.</p><div><button type="button" class="y" data-v="accepted">'+t.a+'</button><button type="button" data-v="rejected">'+t.r+'</button></div>'}
draw();document.body.appendChild(b);
b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;try{localStorage.setItem(K,v)}catch(x){}if(v==='accepted')ga();b.remove()});
document.querySelectorAll('.lang button').forEach(function(x){x.addEventListener('click',function(){setTimeout(draw,0)})});
})();