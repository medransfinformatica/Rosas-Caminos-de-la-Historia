(() => {
const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
const W=320,H=180,WORLD=640,FLOOR=160;
const levels=[
{name:"Buenos Aires, 1829",fact:"En 1829, Juan Manuel de Rosas asumió por primera vez como gobernador de Buenos Aires. La provincia atravesaba fuertes disputas políticas.",question:"¿En qué año asumió Rosas por primera vez como gobernador de Buenos Aires?",answers:["1820","1829","1852"],correct:1,scene:"city",bg:0,guide:'ciudadana',foes:['inf_azul', 'inf_rojo']},
{name:"La vida en la estancia",fact:"La ganadería y la producción de cueros y otros derivados tuvieron gran importancia en la economía bonaerense. La vida rural era diversa y desigual.",question:"¿Qué actividad tuvo gran importancia en la economía bonaerense del período?",answers:["La ganadería","La industria automotriz","La extracción de petróleo"],correct:0,scene:"pampa",bg:1,guide:'gaucho',foes:['inf_negro', 'cab_rojo']},
{name:"Federales y unitarios",fact:"Federales y unitarios reunían proyectos políticos diversos. No fueron bloques completamente homogéneos: existieron diferencias y conflictos dentro de cada espacio.",question:"¿Qué discutían, entre otros temas, federales y unitarios?",answers:["La organización política del territorio","La llegada de internet","La construcción de ferrocarriles eléctricos"],correct:0,scene:"town",bg:2,guide:'soldado',foes:['inf_rojo', 'inf_azul', 'inf_verde']},
{name:"La campaña de 1833",fact:"Entre 1833 y 1834, Rosas dirigió una campaña militar al sur para ampliar la frontera. Hubo alianzas con algunos pueblos indígenas y, contra otros, combates con muchos muertos y cautivos.",question:"¿Hacia dónde se dirigió la campaña de 1833?",answers:["Hacia la frontera sur", "Hacia el Alto Perú", "Hacia el Paraguay"],correct:0,scene:"pampa",bg:1,guide:'gaucho',foes:['cab_rojo', 'inf_rojo', 'cab_verde']},
{name:"La suma del poder, 1835",fact:"En 1835, tras el asesinato de Facundo Quiroga, Rosas volvió al gobierno de Buenos Aires con la suma del poder público. Sus opositores sufrieron censura y persecución.",question:"¿Qué caudillo fue asesinado en 1835, antes del regreso de Rosas?",answers:["Estanislao López", "Facundo Quiroga", "Martín Miguel de Güemes"],correct:1,scene:"city",bg:0,guide:'ciudadana',foes:['inf_rojo', 'inf_negro', 'cab_azul']},
{name:"La Ley de Aduanas",fact:"La Ley de Aduanas, sancionada en 1835, fijó aranceles altos y prohibiciones para proteger a algunos productores locales frente a las importaciones.",question:"¿Qué buscaba, entre otras cosas, la Ley de Aduanas de 1835?",answers:["Eliminar el puerto", "Declarar la independencia", "Proteger producciones locales"],correct:2,scene:"port",bg:3,guide:'soldado',foes:['inf_verde', 'inf_azul', 'inf_rojo']},
{name:"La Confederación Argentina",fact:"Durante el período, Buenos Aires conservó un papel central por sus recursos y el control de las relaciones exteriores de la Confederación, en un contexto de tensiones entre provincias.",question:"¿Qué provincia tuvo un papel central por el puerto y la aduana?",answers:["Mendoza","Buenos Aires","Jujuy"],correct:1,scene:"port",bg:3,guide:'ciudadana',foes:['inf_azul', 'cab_verde', 'inf_negro']},
{name:"El bloqueo francés, 1838",fact:"Entre 1838 y 1840, Francia bloqueó el puerto de Buenos Aires. El conflicto terminó con un acuerdo entre ambas partes.",question:"¿Qué país bloqueó el puerto de Buenos Aires en 1838?",answers:["Francia", "España", "Portugal"],correct:0,scene:"river",bg:4,guide:'soldado',foes:['inf_negro', 'inf_azul', 'cab_verde']},
{name:"La Vuelta de Obligado, 1845",fact:"El 20 de noviembre de 1845 se produjo el combate de la Vuelta de Obligado, durante el conflicto por la navegación de los ríos interiores y la intervención anglo-francesa.",question:"¿Qué se recuerda en la Vuelta de Obligado?",answers:["Un conflicto por la navegación de los ríos y la intervención extranjera","La declaración de independencia","La fundación de Córdoba"],correct:0,scene:"river",bg:4,guide:'soldado',foes:['inf_azul', 'inf_rojo', 'cab_azul']},
{name:"El pronunciamiento de Urquiza",fact:"En 1851, Justo José de Urquiza se pronunció contra la continuidad de Rosas al frente de las relaciones exteriores y reunió apoyos para enfrentarlo.",question:"¿Quién encabezó el pronunciamiento de 1851 contra Rosas?",answers:["Manuel Belgrano","Justo José de Urquiza","Domingo F. Sarmiento"],correct:1,scene:"camp",bg:5,guide:'urquiza',foes:['cab_azul', 'inf_verde', 'inf_azul']},
{name:"Caseros, 1852",fact:"El 3 de febrero de 1852, las fuerzas de Rosas fueron derrotadas en la batalla de Caseros por el Ejército Grande liderado por Urquiza.",question:"¿Qué consecuencia tuvo la batalla de Caseros?",answers:["La caída del gobierno de Rosas","La creación del Virreinato","La Revolución de Mayo"],correct:0,scene:"battle",bg:6,guide:'gaucho',foes:['cab_azul', 'cab_rojo', 'inf_azul', 'inf_negro']},
{name:"El exilio",fact:"Tras la derrota, Rosas partió al exilio en Gran Bretaña. Murió en Southampton en 1877. Su figura sigue generando debates historiográficos.",question:"¿Dónde vivió Rosas durante su exilio?",answers:["Brasil","Gran Bretaña","Chile"],correct:1,scene:"england",bg:7,guide:'ciudadana',foes:['inf_negro', 'inf_verde']}
];
const IMG={};
'urquiza gaucho ciudadana soldado pergamino moneda corazon estrella suelo tabla fondo0 fondo1 fondo2 fondo3 fondo4 fondo5 fondo6 fondo7'.split(' ').concat(['rosas','inf_azul','inf_rojo','inf_verde','inf_negro','cab_azul','cab_rojo','cab_verde'].flatMap(c=>'q w0 w1 w2 w3 r0 r1 r2 r3 j0 j1 j2 a0 a1 a2 a3'.split(' ').map(f=>c+'_'+f))).forEach(n=>{IMG[n]=new Image();IMG[n].src=(window.ASSETS&&ASSETS[n])||`img/${n}.png`});
// dibuja en coordenadas del juego (imagen a 1/3 de tamaño)
function img(n,x,y,w,h,flip){const i=IMG[n];if(!i.width)return;w=w||i.width/3;h=h||i.height/3;ctx.save();ctx.translate(Math.round(x*3)/3+(flip?w:0),Math.round(y*3)/3);if(flip)ctx.scale(-1,1);ctx.drawImage(i,0,0,w,h);ctx.restore()}
// centrada en una caja y apoyada en su base
function foot(n,e,flip,bob=0){const i=IMG[n],w=i.width/3,h=i.height/3;img(n,e.x+e.w/2-w/2,e.y+e.h-h+bob,w,h,flip)}
const CX={rojo:27,azul:27,bandido:25,oficial:27,jinete:40};
let items=[],coins=0,stars=0,dead=[];
// Personaje animado: torso y dos piernas por separado, anclado en los pies
function actor(n,e,o={}){const i=IMG[n];if(!i.width)return;const k=1.15/3,w=i.width*k,h=i.height*k,hip=Math.round(i.height*(o.hip||.68));
 ctx.save();ctx.translate(e.x+e.w/2,e.y+e.h);if(o.flip)ctx.scale(-1,1);ctx.translate(o.dx||0,0);ctx.rotate(o.lean||0);ctx.scale(1,o.sy||1);
 const ph=o.walk,moving=ph!=null,bob=moving?-Math.abs(Math.cos(ph))*1.5:0;
 if(moving&&CX[n]){const c=CX[n],ov=4;
  [[0,c,-1],[c,i.width-c,1]].forEach(([sx,sw,side])=>{ctx.save();ctx.translate(-w/2+c*k,-h+hip*k+bob);ctx.rotate(Math.sin(ph)*side*(n==='jinete'?.13:.27));
   ctx.drawImage(i,sx,hip-ov,sw,i.height-hip+ov,(sx-c)*k,-ov*k,sw*k,(i.height-hip+ov)*k-Math.max(0,Math.cos(ph)*side)*2);ctx.restore()});
  ctx.drawImage(i,0,0,i.width,hip,-w/2,-h+bob,w,hip*k)}
 else ctx.drawImage(i,-w/2,-h+bob,w,h);
 ctx.restore()}
const cav=c=>c.startsWith('cab'),inf=c=>c.startsWith('inf');
// elige el cuadro según lo que esté haciendo el personaje
function pose(c,o){const step=d=>(o.walk/d|0);
 if(o.atk)return c+'_a'+Math.min(3,(20-o.atk)/4|0);if(o.shot)return c+(inf(c)?'_j2':'_a3');
 if(cav(c)){if(o.air)return c+(o.vy<0?'_j1':'_j2');if(o.run)return c+'_'+['j0','a0','j2','a3'][step(1)%4];if(o.walk)return c+'_'+['j0','a0'][step(1.6)%2];return c+'_q'}
 if(o.air)return c+(o.vy<-1.5?'_j2':o.vy<1.5?'_j1':'_j2');if(o.run)return c+'_r'+step(1.1)%4;if(o.walk)return c+'_w'+step(1.3)%4;return c+'_q'}
function pistol(x,y,f,fire){const q=(a,b,w,h,c)=>rect(x+f*a,y+b,f*w,h,c);q(-1,-2,12,5,'#1b1420');q(0,-1,10,2,'#c3ccd6');q(0,1,4,1,'#6b4030');q(-1,2,4,4,'#1b1420');q(0,2,2,3,'#8a5a3a');if(fire)flash(x+f*11,y,f)}
function slash(x,y,f){ctx.strokeStyle='#dff0ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,13,f>0?-1.1:4.24,f>0?1.1:2.04,f<0);ctx.stroke()}
function kill(e){if(--e.hp>0){burst(e.x+e.w/2,e.y+8,'#ff8a5a');beep(150,.1);return}dead.push({...e,t:30});enemies.splice(enemies.indexOf(e),1);burst(e.x+5,e.y+10,'#f4ecd8');score+=5;beep(220,.15);setHud()}
function puff(x,y,vx,c='#e8dcc8',t=18,r=2){dust.push({x,y,vx,vy:-.25,t,c,r,g:0})}
function flash(x,y,dir){rect(x,y-2,dir*5,5,'#ffb02e');rect(x+dir*3,y-1,dir*7,3,'#fff6b0');rect(x+dir*1,y-5,dir*2,11,'#ffe066')}

function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function text(t,x,y,c='#fff',s=6){ctx.font=s+"px 'Press Start 2P',monospace";ctx.textAlign='center';ctx.fillStyle='#1b1420';ctx.fillText(t,Math.round(x)+1,y+1);ctx.fillStyle=c;ctx.fillText(t,Math.round(x),y)}

let level=0,score=0,lives=3,playing=false,paused=false,gate=false,docTaken=false,camera=0,tick=0,msg='',msgT=0,audio;
const keys={},p={x:20,y:133,w:10,h:27,vx:0,vy:0,ground:false,face:1,safe:0};
let platforms=[],enemies=[],dust=[],doc={},npc={x:540,y:133},exit={x:600};
function beep(f,d=.08){if(!audio)return;const o=audio.createOscillator(),g=audio.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.04,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}
function say(t){msg=t;msgT=130}
function setHud(){$('levelName').textContent=`${level+1}/${levels.length} · ${levels[level].name}`;$('score').textContent=score;$('lives').textContent=lives;$('factText').textContent=levels[level].fact}
function makeLevel(){const dx=(level*13)%30-15;
 platforms=level>=2?[{x:0,y:FLOOR,w:356},{x:390,y:FLOOR,w:250}]:[{x:0,y:FLOOR,w:WORLD}];
 [[90,126,48],[170,98,44],[290,124,56],[400,100,48],[482,126,36]].forEach(([x,y,w])=>platforms.push({x:x+dx,y,w,float:true}));
 const d=platforms.filter(a=>a.float)[level%2?3:1];doc={x:d.x+d.w/2-4,y:d.y-14};
 const foe=(type,x,a,b)=>{const c=cav(type),w=c?32:10,h=c?40:27;return{type,x,a,b,w,h,hp:c?2:1,v:(c?.7:.4)+level*.02,y:FLOOR-h,shoots:type==='inf_azul'||type==='inf_negro'||type==='inf_verde',wait:90+x%70}};
 const POS=[[200,130,270],[460,405,500],[300,235,340],[150,110,230]];
 enemies=levels[level].foes.map((t,i)=>foe(t,...POS[i]));
 items=[...platforms.filter(a=>a.float&&a!==d).map(a=>({type:'moneda',x:a.x+a.w/2-4,y:a.y-15})),{type:'estrella',x:373,y:70},...(level%2?[{type:'corazon',x:250,y:100}]:[])];
 Object.assign(p,{x:20,y:133,vx:0,vy:0,safe:90});camera=0;docTaken=false;gate=false;dust=[];dead=[];shots=[];setHud();say(levels[level].name)}
function burst(x,y,c){for(let i=0;i<10;i++)dust.push({x,y,vx:Math.random()*2-1,vy:-Math.random()*2,t:25,c})}
function hurt(fell){if(!fell&&p.safe>0)return;lives--;beep(110,.25);
 if(lives<=0){lives=3;score=Math.max(0,score-10);makeLevel();say('REINTENTÁ EL NIVEL');return}
 p.safe=90;if(fell)Object.assign(p,{x:20,y:133,vx:0,vy:0});else{p.vy=-2.8;p.x=Math.max(0,p.x-p.face*14)}setHud()}

function step(){tick++;if(msgT)msgT--;if(p.safe)p.safe--;
 dust=dust.filter(d=>d.t--);dust.forEach(d=>{d.x+=d.vx;d.y+=d.vy;d.vy+=d.g??.1});dead=dead.filter(d=>d.t--);
 const l=keys.arrowleft||keys.a,r=keys.arrowright||keys.d;
 p.hold=(l||r)?(p.hold||0)+1:0;p.run=(!window.esTactil&&p.hold>35)||(keys.shift&&p.hold>0);const sp=p.run?2.4:1.4;
 if(l){p.vx=-sp;p.face=-1}else if(r){p.vx=sp;p.face=1}else p.vx*=.6;
 if(p.atk)p.atk--;if(keys.x&&!p.atk&&!p.shot){p.atk=20;beep(250,.07)}
 if(p.atk===11)for(const e of [...enemies]){const d=(e.x+e.w/2-p.x-5)*p.face;if(d>-6&&d<30+e.w/2&&Math.abs(e.y+e.h-p.y-p.h)<24)kill(e)}
 const J=keys[' ']||keys.arrowup||keys.w||keys.z;if(J&&!p.jk)p.buf=8;p.jk=J;p.coy=p.ground?7:(p.coy||0)-1;
 if((p.buf>0&&p.coy>0)||(J&&p.ground)){p.vy=-4.6;p.buf=p.coy=0;p.ground=false;beep(420)}else if(p.buf>0)p.buf--;
 p.vy=Math.min(5,p.vy+.22);const wasAir=!p.ground,fall=p.vy;if(p.shot)p.shot--;if(p.land)p.land--;
const feet=p.y+p.h;p.x=Math.max(0,Math.min(WORLD-p.w,p.x+p.vx));p.y+=p.vy;p.ground=false;
 for(const a of platforms)if(p.vy>=0&&p.x+p.w>a.x&&p.x<a.x+a.w&&feet<=a.y&&p.y+p.h>=a.y){p.y=a.y-p.h;p.vy=0;p.ground=true}
 if(p.y>H)return hurt(true);
 if(p.ground&&wasAir&&fall>2){p.land=8;for(const d of[-1,1])puff(p.x+5,p.y+26,d*.8)}
 if(p.ground&&Math.abs(p.vx)>.4){const a=p.walk||0;p.walk=a+.2;if((a/Math.PI|0)!==(p.walk/Math.PI|0)){puff(p.x+5-p.face*5,p.y+26,-p.face*.4);beep(90,.04)}}else p.walk=0;
 if(cool)cool--;if((keys.f||keys.j)&&!cool&&!p.atk){cool=24;shots.push({x:p.x+5+p.face*24,y:p.y+6,v:p.face*4,mine:true,t:50});beep(160,.12);beep(70,.18);p.shot=14;puff(p.x+5+p.face*27,p.y+6,p.face*.5,'#cfd3da',22,3)}
 for(const e of [...enemies]){if(e.shot)e.shot--;if(e.atk)e.atk--;if(e.cd)e.cd--;
  const man=true,dx=p.x-e.x,level0=Math.abs(p.y+p.h-FLOOR)<8;
  if(man){if(!e.cd&&!e.shot&&Math.abs(dx)<(cav(e.type)?34:26)&&level0){e.atk=20;e.cd=80;e.face=Math.sign(dx)||1;beep(300,.07)}
   if(e.atk===8&&Math.abs(dx)<(cav(e.type)?40:30)&&Math.abs(p.y+p.h-e.y-e.h)<20&&p.safe<=0)return hurt(false);
   e.run=!e.shoots&&Math.abs(dx)<100&&Math.abs(dx)>20&&level0;
   if(!e.air&&!e.atk&&!e.shot&&Math.abs(dx)<70&&(!p.ground&&p.vy<0||e.run)&&Math.random()<.025){e.air=true;e.vy=-3.4}
   if(e.air){e.vy+=.22;e.y+=e.vy;if(e.y>=FLOOR-e.h){e.y=FLOOR-e.h;e.air=false;e.vy=0}}}
  e.moved=false;
  if(!e.shot&&!e.atk&&e.v){const x0=e.x;
   if(e.run)e.x=Math.max(e.a-40,Math.min(e.b+40,e.x+Math.sign(dx)*(cav(e.type)?1.8:1.3)));
   else{if(e.x<e.a)e.v=Math.abs(e.v);if(e.x>e.b)e.v=-Math.abs(e.v);e.x+=e.v}
   e.moved=e.x!==x0;if(e.x<2)e.x=2;if(e.moved){e.face=Math.sign(e.x-x0);e.walk=(e.walk||0)+.2}}
  if(e.shoots){const d=p.x-e.x;if(e.wait>0)e.wait--;else if(Math.abs(d)<150&&p.x>60){shots.push({x:e.x+e.w/2+Math.sign(d)*13,y:e.y+10,v:Math.sign(d)*1.8,t:110});e.wait=160-level*5;e.shot=22;e.dir=e.face=Math.sign(d)||1;puff(e.x+e.w/2+e.dir*15,e.y+9,e.dir*.4,'#cfd3da',26,3);beep(130,.08)}}
  
  if(p.x<e.x+e.w&&p.x+p.w>e.x&&p.y<e.y+e.h&&p.y+p.h>e.y){
   if(p.vy>0&&feet<=e.y+5){kill(e);p.vy=-3.2}else if(!man){hurt(false);return}}}
 for(const b of [...shots]){b.x+=b.v;const gone=()=>shots.splice(shots.indexOf(b),1);if(!b.t--){gone();continue}
  if(b.mine){const e=enemies.find(e=>b.x>e.x&&b.x<e.x+e.w&&b.y>e.y-2&&b.y<e.y+e.h);if(e){kill(e);gone()}}
  else if(b.x>p.x&&b.x<p.x+p.w&&b.y>p.y&&b.y<p.y+p.h){gone();return hurt(false)}}
 for(const o of [...items])if(p.x<o.x+10&&p.x+p.w>o.x&&p.y<o.y+12&&p.y+p.h>o.y){items.splice(items.indexOf(o),1);beep(1200,.1);if(o.type==='moneda'){coins++;score+=2}else if(o.type==='estrella'){stars++;score+=15}else lives=Math.min(5,lives+1);setHud()}
 if(!docTaken&&Math.abs(p.x-doc.x)<11&&Math.abs(p.y+16-doc.y)<20){docTaken=true;score+=10;beep(880,.15);burst(doc.x+4,doc.y,'#f2c66d');say('¡DOCUMENTO!');setHud()}
 camera=Math.max(0,Math.min(WORLD-W,p.x-130));
 if(p.x>exit.x){if(gate&&docTaken){beep(660,.2);nextLevel()}else if(!msgT)say(docTaken?'HABLÁ CON EL GUÍA':'FALTA EL DOCUMENTO')}}

let shots=[],cool=0;
const GUIDES=['ciudadana','gaucho','soldado','ciudadana','soldado','urquiza','gaucho','ciudadana'];
function draw(){ctx.setTransform(3,0,0,3,0,0);
 rect(0,0,W,H,level===levels.length-1?'#7b6fae':'#5d9ae0');
 const bg=IMG['fondo'+levels[level].bg];if(bg.width){const w=bg.width/3,h=bg.height/3;img('fondo'+levels[level].bg,-camera*(w-W)/(WORLD-W),FLOOR+10-h,w,h)}
 ctx.save();ctx.translate(-Math.round(camera*3)/3,0);
 rect(356,FLOOR,34,H-FLOOR,level>=2?'#14203f':'#0000');
 for(const a of platforms){const t=a.float?'tabla':'suelo',step=a.float?a.w:22;for(let x=0;x<a.w;x+=step){const w=Math.min(step,a.w-x);img(t,a.x+x,a.y,w,a.float?9:H-a.y)}}
 foot('tabla',{x:exit.x,y:FLOOR-52,w:32,h:6});rect(exit.x+2,FLOOR-46,3,46,'#8a5a3a');rect(exit.x+27,FLOOR-46,3,46,'#8a5a3a');rect(exit.x+5,FLOOR-46,22,46,gate&&docTaken?'#8fe0a066':'#4a2a3088');
 if(!docTaken)img('pergamino',doc.x-3,doc.y-4+Math.sin(tick/14)*2);
 items.forEach(o=>img(o.type,o.x,o.y+Math.sin((tick+o.x)/12)));
 const close=Math.abs(p.x-npc.x)<45;
 actor(levels[level].guide,{x:npc.x,y:FLOOR-27,w:10,h:27},{flip:p.x<npc.x,sy:1+Math.sin(tick/20)*.02,dx:close?Math.sin(tick/9):0,lean:close?Math.sin(tick/12)*.07:0});
 if(close){rect(npc.x-18,FLOOR-52,46,13,'#f4ecd8');rect(npc.x+2,FLOOR-39,4,3,'#f4ecd8');ctx.font="5px 'Press Start 2P',monospace";ctx.textAlign='center';ctx.fillStyle='#1b1420';ctx.fillText(gate?'¡SEGUÍ!':'E: HABLAR',npc.x+5,FLOOR-43)}
 else text(gate?'✓':'!',npc.x+5,FLOOR-40-(tick>>4)%2,'#ffe08a',8);
 for(const e of enemies){const f=e.face||Math.sign(e.v)||-1,rec=e.shot>10?(e.shot-10)/3:0;
  actor(pose(e.type,{atk:e.atk,shot:e.shot,air:e.air,vy:e.vy,run:e.run&&e.moved,walk:e.moved?e.walk:0}),e,{flip:f<0,dx:-rec});
  if(cav(e.type)&&e.atk>4&&e.atk<13)slash(e.x+e.w/2+f*16,e.y+10,f);
  if(e.shot>16)flash(e.x+e.w/2+f*13,e.y+10,f);
  if(e.shoots&&e.wait<30&&tick%8<4)text('!',e.x+e.w/2,e.y-19,'#ff5a4a',7)}
 for(const d of dead){ctx.globalAlpha=Math.min(1,d.t/15);actor(d.type+'_q',{...d,y:d.y-Math.sin(d.t/30*Math.PI)*8},{flip:(d.face||d.v)<0,lean:-(30-d.t)/30*1.5});ctx.globalAlpha=1}
 {ctx.globalAlpha=p.safe%12>6?.55:1;const rec=p.shot>8?(p.shot-8)/2:0,moving=p.ground&&p.walk>0;
  actor(pose('rosas',{atk:p.atk,shot:p.shot,air:!p.ground,vy:p.vy,run:moving&&p.run,walk:moving?p.walk:0}),p,{flip:p.face<0,dx:-rec,sy:p.land?1-p.land*.015:1});
  if(p.atk>4&&p.atk<13)slash(p.x+5+p.face*9,p.y+9,p.face);
  if(p.shot)pistol(p.x+5+p.face*(14-rec),p.y+6,p.face,p.shot>9);ctx.globalAlpha=1}
 dust.forEach(d=>rect(d.x,d.y,d.r||2,d.r||2,d.c));
 for(const b of shots){rect(b.x-b.v*3,b.y,8,1,'#ff9a3c');rect(b.x,b.y-1,4,3,b.mine?'#fff3a0':'#2a2020')}
 ctx.restore();
 rect(3,3,120,15,'#101c44cc');for(let i=0;i<Math.min(lives,5);i++)img('corazon',6+i*12,5,11,11);
 img('moneda',48,5,9,11);text('×'+coins,70,14);img('estrella',88,5,11,11);text('×'+stars,110,14);
 if(msgT)text(msg.toUpperCase(),W/2,32,'#ffe08a',7);if(paused&&playing&&$('quiz').classList.contains('hidden'))text('PAUSA',W/2,90,'#fff',12)}
let last=0,acc=0;
function loop(t){acc+=Math.min(100,t-last);last=t;while(acc>=1000/60){if(playing&&!paused)step();acc-=1000/60}draw();requestAnimationFrame(loop)}

function interact(){if(!playing||paused)return;if(Math.abs(p.x-npc.x)<30&&p.y>110){if(gate)say('EL PASO ESTÁ ABIERTO');else openQuiz()}else say('ACERCATE AL GUÍA')}
function openQuiz(){paused=true;const l=levels[level],box=$('answers');$('quizTitle').textContent=l.name;$('quizText').textContent=l.question;$('feedback').textContent='';$('continueBtn').classList.add('hidden');box.innerHTML='';
 l.answers.forEach((a,i)=>{const b=document.createElement('button');b.textContent=(i+1)+'. '+a;b.onclick=()=>{[...box.children].forEach(x=>x.disabled=true);const ok=i===l.correct;if(ok){gate=true;score+=20;beep(990,.2)}else beep(150,.2);$('feedback').textContent=ok?'¡Correcto! Abriste el paso. +20 puntos.':'No es correcto. Leé el archivo del nivel y volvé a intentarlo.';$('feedback').style.color=ok?'#9fe0a8':'#ffd18a';setHud();$('continueBtn').classList.remove('hidden')};box.appendChild(b)});$('quiz').classList.remove('hidden')}
$('continueBtn').onclick=()=>{$('quiz').classList.add('hidden');paused=false;canvas.focus()};
function nextLevel(){if(level<levels.length-1){level++;makeLevel()}else{playing=false;$('finalScore').textContent=`Puntaje final: ${score} puntos`;$('finish').classList.remove('hidden')}}
function start(){audio=audio||(window.AudioContext&&new AudioContext());level=score=coins=stars=0;lives=3;playing=true;paused=false;makeLevel();$('intro').classList.add('hidden');$('finish').classList.add('hidden');document.activeElement.blur()}
$('startBtn').onclick=start;$('restartBtn').onclick=start;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;if(playing&&!paused&&(k===' '||k.startsWith('arrow')))e.preventDefault();if(k==='e'&&!e.repeat)interact();if(k==='p'&&!e.repeat&&playing&&$('quiz').classList.contains('hidden')){paused=!paused}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});

makeLevel();requestAnimationFrame(loop);
})();
