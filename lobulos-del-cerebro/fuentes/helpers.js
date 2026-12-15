/* ---------- ayudas comunes de los lóbulos ---------- */
const ORB='#ffb15c',ACM='#ff8c5c',CC='#f4f1ff',BROCA='#9db4ff';
/* zona teñida dentro del cerebro lateral (recortada al contorno) */
function region(B,d){const tg=B.lob.fr.parentNode,p=el('path',{d,style:'mix-blend-mode:color',opacity:0},tg);
  const gp=el('path',{d,style:'mix-blend-mode:screen',opacity:0},B.glo.fr.parentNode);
  return(v,c)=>{set(p,{fill:c,opacity:f(clamp(v)*.85)});set(gp,{fill:c,opacity:f(clamp(v)*.14)})}}
const FRZ={
  motor:'M-40 -400L25 -400L22 -236L-40 6L-100 16L-38 -236Z',
  dl:'M-400 -400L-40 -400L-38 -236L-100 16L-215 -38L-400 -38Z',
  orb:'M-400 -38L-215 -38L-100 16L-200 30L-400 62Z',
  post:'M25 -400L80 -400L74 -236L18 -2L-40 6L22 -236Z'};
/* cuerpo calloso y cíngulo (vista interna, coordenadas del cerebro lateral) */
const CCD='M-150 -18C-175 -70 -90 -102 20 -100C120 -98 190 -70 182 -26C178 -8 160 -4 150 -16C135 -52 80 -66 10 -64C-60 -62 -100 -48 -108 -22C-112 -8 -128 -2 -150 -18Z';
const CINGD='M-175 6C-200 -100 -70 -138 30 -136C150 -134 222 -92 210 -12C204 30 170 52 150 60';
function inside(B){const g=el('g',{},B.inner);
  const cing=el('path',{d:CINGD,fill:'none',stroke:'#ffd98a','stroke-width':22,'stroke-linecap':'round',opacity:.85,filter:'url(#glow)'},g);
  const cc=el('path',{d:CCD,fill:CC,stroke:'#c9c2ff','stroke-width':3,filter:'url(#glow)'},g);
  const fib=el('g',{},g);for(let i=0;i<9;i++){const x=-120+i*35;el('path',{d:`M${x} ${-62-Math.cos((x-15)/210*1.6)*38}l${6+i} 26`,stroke:'#9a8fe0','stroke-width':2,opacity:.6},fib)}
  B.inner.insertBefore(g,B.inner.firstChild);
  return{g,cc,cing,fib}}
function seeThrough(B,v){B.img.setAttribute('opacity',f(1-.6*clamp(v)))}
function sulcus(B,d,c){const p=el('path',{d,fill:'none',stroke:c,'stroke-width':9,'stroke-linecap':'round',filter:'url(#glow)'},B.top);const L=p.getTotalLength();return v=>{op(p,v>0?1:0);set(p,{'stroke-dasharray':`${f(L*clamp(v))} ${f(L)}`})}}
const SURCO_CENTRAL='M22 -236C8 -170 -10 -80 -40 6',SURCO_LATERAL='M-205 30C-100 14 40 -6 130 -22C150 -26 165 -36 175 -45';
/* tarjeta con título y texto */
function card(p,x,y,w,h,title,lines,c,ts=34,ls=26){const g=el('g',{transform:`translate(${x} ${y})`},p);
  el('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:22,fill:'url(#gCard)',stroke:c,'stroke-width':2.5},g);
  el('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:22,fill:'none',stroke:c,'stroke-width':7,opacity:.22,filter:'url(#soft)'},g);
  const n=lines.length,top=-((ts*1.1)+(n*ls*1.25))/2+ts*.85;
  txt(g,0,top,title,ts,c,'middle',900);lines.forEach((s,i)=>txt(g,0,top+ts*.4+ls*1.25*(i+1),s,ls,WHITE,'middle',700));return g}
function node(p,x,y,label,sub,c,r=70){const g=el('g',{transform:`translate(${x} ${y})`},p);
  el('circle',{r,fill:'url(#gCard)',stroke:c,'stroke-width':4},g);el('circle',{r,fill:'none',stroke:c,'stroke-width':10,opacity:.22,filter:'url(#soft)'},g);
  const L=label.split('\n');L.forEach((s,i)=>txt(g,0,(i-(L.length-1)/2)*30+10,s,26,WHITE,'middle',900));
  if(sub)txt(g,0,r+36,sub,24,c,'middle',800);return g}
Object.assign(IC,{
  hand(p,c){el('path',{d:'M-22 34V-4L-34 -18Q-38 -26 -30 -28L-16 -14V-34Q-16 -40 -10 -40T-4 -34V-14V-40Q-4 -46 2 -46T8 -40V-14V-36Q8 -42 14 -42T20 -36V-12V-28Q20 -33 25 -33T30 -28V14Q30 34 10 34Z',fill:'none',stroke:c,'stroke-width':5,'stroke-linejoin':'round'},p)},
  thermo(p,c){el('path',{d:'M-8 18V-30Q-8 -40 0 -40T8 -30V18',fill:'none',stroke:c,'stroke-width':5},p);el('circle',{cx:0,cy:28,r:13,fill:c},p);el('rect',{x:-3,y:-14,width:6,height:36,fill:c},p);el('path',{d:'M14 -28H24M14 -16H22M14 -4H24',stroke:c,'stroke-width':4},p)},
  press(p,c){el('path',{d:'M0 -40V0M-16 -16L0 0L16 -16',fill:'none',stroke:c,'stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'},p);el('path',{d:'M-38 22Q0 8 38 22V34H-38Z',fill:c},p)},
  joint(p,c){el('path',{d:'M-34 -30L-4 0L26 -26',fill:'none',stroke:c,'stroke-width':9,'stroke-linecap':'round'},p);el('circle',{cx:-4,cy:2,r:11,fill:'#0a1030',stroke:c,'stroke-width':5},p);el('path',{d:'M-30 22A40 40 0 0 0 22 22',fill:'none',stroke:c,'stroke-width':4,'stroke-dasharray':'3 7','stroke-linecap':'round'},p)},
  eye(p,c){el('path',{d:'M-40 0Q0 -34 40 0Q0 34 -40 0Z',fill:'none',stroke:c,'stroke-width':5},p);el('circle',{r:13,fill:c},p);el('circle',{cx:-4,cy:-4,r:4,fill:'#0a1030'},p)},
  pen(p,c){el('path',{d:'M-30 30L-24 10L18 -32L30 -20L-12 22Z M-24 10L-12 22',fill:'none',stroke:c,'stroke-width':5,'stroke-linejoin':'round'},p);el('path',{d:'M-36 40Q-20 30 -6 40T24 40',fill:'none',stroke:c,'stroke-width':4,'stroke-linecap':'round'},p)},
  calc(p,c){txt(p,0,12,'2+2=?',30,c,'middle',900).style.stroke='none'},
  lr(p,c){el('path',{d:'M-38 0H38M-24 -14L-38 0L-24 14M24 -14L38 0L24 14',fill:'none',stroke:c,'stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'},p);txt(p,-22,-22,'I',22,c,'middle',900).style.stroke='none';txt(p,22,-22,'D',22,c,'middle',900).style.stroke='none'},
  cube(p,c){el('path',{d:'M-26 -10L0 -26L26 -10V20L0 36L-26 20Z M-26 -10L0 6L26 -10 M0 6V36',fill:'none',stroke:c,'stroke-width':5,'stroke-linejoin':'round'},p)},
  target(p,c){el('circle',{r:32,fill:'none',stroke:c,'stroke-width':5},p);el('circle',{r:18,fill:'none',stroke:c,'stroke-width':5},p);el('circle',{r:6,fill:c},p)},
  move(p,c){el('path',{d:'M-40 14H10',stroke:c,'stroke-width':4,'stroke-dasharray':'4 8','stroke-linecap':'round'},p);el('circle',{cx:22,cy:14,r:12,fill:c},p);el('path',{d:'M-20 -24H30M18 -34L30 -24L18 -14',fill:'none',stroke:c,'stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'},p)},
  shapes(p,c){el('rect',{x:-36,y:-30,width:30,height:30,rx:4,fill:'#ff6b8a'},p);el('circle',{cx:20,cy:-14,r:16,fill:'#4cc9f0'},p);el('path',{d:'M-14 34L4 4L22 34Z',fill:'#ffcf5c'},p)},
  letters(p,c){txt(p,0,14,'Aa',40,c,'middle',900).style.stroke='none'},
  gear(p,c){el('circle',{r:20,fill:'none',stroke:c,'stroke-width':8,'stroke-dasharray':'9 6'},p);el('circle',{r:8,fill:c},p)},
  battery(p,c){el('rect',{x:-34,y:-18,width:62,height:36,rx:6,fill:'none',stroke:c,'stroke-width':5},p);el('rect',{x:30,y:-8,width:6,height:16,fill:c},p);el('rect',{x:-27,y:-11,width:14,height:22,fill:c},p)},
  mask(p,c){el('path',{d:'M-34 -24Q0 -34 34 -24Q36 18 0 34Q-36 18 -34 -24Z',fill:'none',stroke:c,'stroke-width':5},p);el('path',{d:'M-18 -6Q-12 -12 -6 -6M6 -6Q12 -12 18 -6M-12 14Q0 6 12 14',fill:'none',stroke:c,'stroke-width':4,'stroke-linecap':'round'},p)},
});
/* fondo radial de color de cada lóbulo */
const glowDef=(id,c)=>{const d=document.querySelector('defs');if(document.getElementById(id))return;const g=el('radialGradient',{id,r:'50%'},d);el('stop',{offset:0,'stop-color':c,'stop-opacity':.34},g);el('stop',{offset:1,'stop-color':c,'stop-opacity':0},g)};
glowDef('gFr',FR);glowDef('gPa',PA);glowDef('gOc',OC);glowDef('gAll','#b4c4ff');
/* escena de título de capítulo */
function titleScene(name,sub,key,col,grad,chapter){return{name:'Título',chapter,segs:[{d:5}],tail:0,build(g){
  el('circle',{cx:400,cy:430,r:310,fill:`url(#${grad})`},g);
  const B=makeBrain(g,{x:400,y:420,s:.7}),t1=txt(g,710,430,name,86,'#f2f4ff','start',900),t2=txt(g,714,500,sub,42,col,'start',800);
  return lt=>{B.all(.18*ease(lt/1.5));B.set(key,ease((lt-.6)/1.6)*(.85+.15*Math.sin(lt*3)));op(B.g,ease(lt/1));op(t1,ease((lt-1)/1));op(t2,ease((lt-1.6)/1))};
}}}
function draw(p,d,c,w,extra={}){const e=el('path',Object.assign({d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round'},extra),p);const L=e.getTotalLength();return{e,L,set(v,o=1){op(e,v>0?o:0);set(e,{'stroke-dasharray':`${f(L*clamp(v))} ${f(L+1)}`})}}}
const bw=(H,x,y)=>H.w(15+x*.78,-70+y*.78);
