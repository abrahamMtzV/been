/* Sección 3D: el empaque gira, crece y desaparece según el scroll; el fondo pasa de negro al lienzo crema */
(function(){
var sec=document.querySelector('.show');if(!sec)return;
var stick=sec.querySelector('.show-stick'),pouch=sec.querySelector('.pouch'),feats=sec.querySelectorAll('.show-feats li');
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(still){pouch.style.setProperty('--ry','-24deg');return}
var A=[11,8,16],B=[249,248,246];/* negro -> lienzo #f9f8f6 */
function cl(x){return x<0?0:x>1?1:x}
function seg(p,a,b){return cl((p-a)/(b-a))}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
var ticking=false;
function draw(){
  ticking=false;
  var r=sec.getBoundingClientRect(),total=sec.offsetHeight-innerHeight;if(total<=0)return;
  var p=cl(-r.top/total);
  var intro=ease(seg(p,0,.14)),spin=ease(seg(p,.08,.66)),grow=ease(seg(p,.64,.94)),fade=seg(p,.78,.96),bg=ease(seg(p,.82,1));
  var st=sec.style;
  st.setProperty('--ty',((1-intro)*60)+'px');
  st.setProperty('--ry',(-24+spin*384)+'deg');
  st.setProperty('--rx',(8-spin*12+grow*4)+'deg');
  st.setProperty('--s',(.82+intro*.18+grow*2.2).toFixed(3));
  st.setProperty('--o',(intro*(1-fade)).toFixed(3));
  st.setProperty('--fs',(1+grow*.8).toFixed(3));
  st.setProperty('--sheen',(100-spin*100)+'%');
  st.setProperty('--co',(1-seg(p,.16,.3)).toFixed(3));
  st.setProperty('--cy',(-seg(p,.16,.3)*30)+'px');
  st.setProperty('--glow',(1-fade).toFixed(3));
  var c=A.map(function(v,i){return Math.round(v+(B[i]-v)*bg)});
  stick.style.setProperty('--showbg','rgb('+c.join(',')+')');
  var idx=p<.3||p>.66?-1:Math.min(2,Math.floor((p-.3)/.12));
  feats.forEach(function(li,i){li.classList.toggle('on',i===idx)});
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(draw)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();
})();
