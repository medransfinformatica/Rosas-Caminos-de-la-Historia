(() => {
const $=id=>document.getElementById(id),root=document.documentElement,wrap=document.querySelector('.game-wrap');
if(matchMedia('(pointer:coarse)').matches)root.classList.add('movil');
addEventListener('touchstart',()=>root.classList.add('movil'),{once:true});
const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
async function enter(){root.classList.add('full');try{await (wrap.requestFullscreen||wrap.webkitRequestFullscreen).call(wrap);await screen.orientation.lock('landscape')}catch(e){}}
function exit(){root.classList.remove('full');if(full())(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
$('fullBtn').onclick=e=>{root.classList.contains('full')?exit():enter();e.currentTarget.blur()};
document.addEventListener('fullscreenchange',()=>{if(!full())root.classList.remove('full')});
$('pauseBtn').onclick=e=>{dispatchEvent(new KeyboardEvent('keydown',{key:'p'}));e.currentTarget.blur()};
$('startBtn').addEventListener('click',()=>{if(root.classList.contains('movil'))enter()});
wrap.addEventListener('contextmenu',e=>e.preventDefault());

// controles táctiles
const zona=$('zona'),stick=$('stick'),knob=$('knob'),touch=document.querySelector('.touch');
const send=(k,on)=>dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{key:k}));
const acts=[...touch.querySelectorAll('[data-k]')],fingers=new Map(),down=new Set();
let mover=null,origin=0;
function set(k,on,el){if(on===down.has(k))return;on?down.add(k):down.delete(k);send(k,on);if(el)el.classList.toggle('on',on);if(on&&el&&navigator.vibrate)navigator.vibrate(12)}
function move(x){const d=x-origin;knob.style.transform=`translateX(${Math.max(-48,Math.min(48,d))}px)`;
 set('arrowleft',d<-10);set('arrowright',d>10);set('shift',Math.abs(d)>55);stick.classList.toggle('corre',Math.abs(d)>55)}
// el botón más cercano al dedo, aunque no caiga justo encima
function near(e){let best=null,min=1;for(const b of acts){const r=b.getBoundingClientRect(),v=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)/(r.width*.8);if(v<min){min=v;best=b}}return best}
function refresh(){for(const b of acts)set(b.dataset.k,[...fingers.values()].includes(b),b)}
function stop(){mover=null;knob.style.transform='';for(const k of['arrowleft','arrowright','shift'])set(k,false);stick.classList.remove('corre')}
touch.addEventListener('pointerdown',e=>{e.preventDefault();window.esTactil=true;try{touch.setPointerCapture(e.pointerId)}catch(_){}
 const b=near(e);if(b){fingers.set(e.pointerId,b);refresh()}
 else if(e.target.closest('#zona')){mover=e.pointerId;const r=stick.getBoundingClientRect();origin=r.x+r.width/2;move(e.clientX)}});
touch.addEventListener('pointermove',e=>{if(e.pointerId===mover)move(e.clientX);else if(fingers.has(e.pointerId)){const b=near(e);if(b){fingers.set(e.pointerId,b);refresh()}}});
const up=e=>{if(e.pointerId===mover)stop();if(fingers.delete(e.pointerId))refresh()};
['pointerup','pointercancel','lostpointercapture'].forEach(v=>touch.addEventListener(v,up));
const reset=()=>{fingers.clear();refresh();stop()};
addEventListener('blur',reset);document.addEventListener('visibilitychange',reset);addEventListener('orientationchange',reset);
if(root.classList.contains('movil'))window.esTactil=true;
})();
