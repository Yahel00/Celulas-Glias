const SC_OCCIPITAL=[
titleScene('El lóbulo occipital','Ubicación, visión, conexiones y patologías','oc',OC,'gOc','El lóbulo occipital'),
{name:'Temas',segs:['En este video veremos su ubicación anatómica, su procesamiento visual, sus conexiones cerebrales y las patologías derivadas de su daño.'],
 build(g){
  const B=makeBrain(g,{x:800,y:330,s:.62});
  const C=[['target','Ubicación',HIP],['eye','Visión',OC],['move','Conexiones',SKY],['bolt','Patologías',RED]].map(([ic,n,c],i)=>chip(g,320+i*320,640,ic,n,c,'below',30));
  return(lt,A)=>{B.all(.12);B.set('oc',.8+.2*Math.sin(lt*3));C.forEach((c,i)=>op(c,ease((A.st(0)-.6-i*1.4)/.5)))};
}},
{name:'Dónde está',segs:[
  '¿Dónde está ubicado el lóbulo occipital?',
  'En la parte de atrás de la cabeza, en la nuca: es la parte trasera del cerebro, bajo el hueso de la nuca.',
  'Limita por arriba con el lóbulo parietal y descansa justo encima del cerebelo.',
  'Es el más pequeño: el lóbulo más compacto de los cuatro.'],
 build(g){
  const H=makeHead(g,{x:560,y:450,s:1.0});
  const [nx,ny]=H.w(300,60);const nu=el('g',{},g);el('circle',{cx:nx,cy:ny,r:60,fill:'none',stroke:HIP,'stroke-width':4,'stroke-dasharray':'3 10','stroke-linecap':'round'},nu);txt(nu,nx+90,ny+10,'Nuca',42,HIP,'start',900);
  const [ox,oy]=bw(H,290,-20);const lo=el('g',{},g);leader(lo,[ox+10,oy-10],[ox+110,oy-150],OC);txt(lo,ox+110,oy-165,'Lóbulo occipital',42,OC,'middle',900);
  const [px,py]=bw(H,120,-170),[cx,cy]=bw(H,230,150);
  const lp=el('g',{},g);txt(lp,px-40,py-90,'Parietal (arriba)',36,PA,'middle',900);leader(lp,[px,py],[px-30,py-75],PA);
  const lc=el('g',{},g);txt(lc,cx+40,cy+150,'Cerebelo (abajo)',36,'#d9a7a0','middle',900);leader(lc,[cx,cy],[cx+30,cy+115],'#d9a7a0');
  const bars=el('g',{},g);txt(bars,1330,250,'Tamaño de los lóbulos',36,WHITE,'middle',900);
  const BR=[['Frontal',FR,1],['Temporal',SKY,.54],['Parietal',PA,.46],['Occipital',OC,.42]].map(([n,c,v],i)=>{const y=330+i*85;txt(bars,1150,y+10,n,30,c,'end',900);el('rect',{x:1170,y:y-16,width:360,height:32,rx:16,fill:'#1c2452'},bars);return{r:el('rect',{x:1170,y:y-16,width:0,height:32,rx:16,fill:c},bars),v,i}});
  const sm=txt(bars,1330,680,'el más pequeño y compacto',32,OC,'middle',900);
  return(lt,A)=>{
    H.brain.all(.12);const pul=.8+.2*Math.sin(lt*3);H.brain.set('oc',A.i===0?ease(A.st(0)/1)*pul:pul);
    op(nu,A.i===1?ease(A.st(1)/.6):A.i===2?.4:0);op(lo,A.i===1||A.i===2?ease((A.st(1)-1.5)/.6):0);
    H.brain.set('pa',A.i===2?.75:.0);op(lp,A.i===2?ease(A.st(2)/.6):0);op(lc,A.i===2?ease((A.st(2)-2)/.6):0);
    op(bars,A.i===3?ease(A.st(3)/.5):0);BR.forEach(b=>set(b.r,{width:f(360*b.v*(A.i===3?ease((A.st(3)-.4-b.i*.3)/1):0))}));op(sm,A.i===3?ease((A.st(3)-2.2)/.5):0);
  };
}},
{name:'Funciones',segs:[
  '¿Qué funciones tiene? Primero, recibe las señales visuales: capta los impulsos que llegan desde los ojos.',
  'Distingue colores y formas: interpreta tonos, bordes, luces y sombras.',
  'Detecta movimiento: calcula velocidad, dirección y profundidad espacial.',
  'Y reconoce rostros y letras: identifica caras familiares y permite la lectura.'],
 build(g){
  const H=makeHead(g,{x:450,y:450,s:.92});
  const [ex,ey]=H.w(-232,-22),[ox,oy]=bw(H,285,-20);
  const eye=el('ellipse',{cx:ex,cy:ey,rx:16,ry:9,fill:'#cfe6ff',opacity:.9},g);
  const path=el('path',{d:`M${ex} ${ey}C${ex+150} ${ey+60} ${ox-200} ${oy+70} ${ox} ${oy}`,fill:'none',stroke:OC,'stroke-width':6,'stroke-dasharray':'4 10','stroke-linecap':'round'},g);
  const pp=pulses(g,path,4,'#f1e3ff',9);
  const lb=el('g',{},g);txt(lb,ex-10,ey-70,'Ojos',36,'#cfe6ff','middle',900);txt(lb,(ex+ox)/2,ey+150,'impulsos visuales',30,OC,'middle',900);
  const P1=el('g',{},g);txt(P1,1200,130,'Colores y formas',46,OC,'middle',900);
  [[1060,300,'#ff6b8a'],[1200,300,'#4cc9f0'],[1340,300,'#ffcf5c']].forEach(([x,y,c],i)=>{if(i===0)el('rect',{x:x-50,y:y-50,width:100,height:100,rx:10,fill:c},P1);else if(i===1)el('circle',{cx:x,cy:y,r:52,fill:c},P1);else el('path',{d:`M${x-55} ${y+48}L${x} ${y-52}L${x+55} ${y+48}Z`,fill:c},P1)});
  const sph=el('circle',{cx:1200,cy:520,r:90,fill:'url(#gCard)'},P1);
  const dl=document.querySelector('defs');if(!document.getElementById('gSph')){const gr=el('radialGradient',{id:'gSph',cx:'35%',cy:'30%',r:'75%'},dl);el('stop',{offset:0,'stop-color':'#fff'},gr);el('stop',{offset:.35,'stop-color':'#c38bff'},gr);el('stop',{offset:1,'stop-color':'#1a0d3a'},gr)}
  set(sph,{fill:'url(#gSph)'});el('ellipse',{cx:1240,cy:625,rx:100,ry:16,fill:'#000',opacity:.45},P1);
  txt(P1,1200,690,'tonos · bordes · luces y sombras',30,WHITE,'middle',800);
  const P2=el('g',{},g);txt(P2,1200,130,'Movimiento',46,OC,'middle',900);
  const trail=[...Array(6)].map((_,i)=>el('circle',{r:30-i*3,fill:OC,opacity:.5-i*.07},P2));const ball=el('circle',{r:34,fill:'#f1e3ff'},P2);
  const vec=el('path',{fill:'none',stroke:HIP,'stroke-width':6,'stroke-linecap':'round'},P2);
  txt(P2,1200,690,'velocidad · dirección · profundidad',30,WHITE,'middle',800);
  const P3=el('g',{},g);txt(P3,1200,130,'Rostros y letras',46,OC,'middle',900);
  const fg=el('g',{transform:'translate(1060 400) scale(2.4)'},P3);IC.face(fg,HIP);
  const lt3=txt(P3,1370,440,'Hola',90,WHITE,'middle',900);
  txt(P3,1060,560,'caras familiares',30,HIP,'middle',800);txt(P3,1370,560,'lectura',30,WHITE,'middle',800);
  return(lt,A)=>{
    H.brain.all(.12);H.brain.set('oc',.8+.2*Math.sin(lt*3));
    op(path,A.i===0?ease((A.st(0)-1)/.8):.35);pp(lt,.5,A.i===0?ease((A.st(0)-1.5)/.6):.3);op(lb,A.i===0?ease((A.st(0)-1)/.6):0);op(eye,1);
    op(P1,A.i===1?ease(A.st(1)/.5):0);op(P2,A.i===2?ease(A.st(2)/.5):0);op(P3,A.i===3?ease(A.st(3)/.5):0);
    const u=(lt*.35)%1,bx=lerp(940,1460,u),by=420-Math.sin(u*Math.PI)*150,sc=.6+.6*u;
    trail.forEach((c,i)=>{const w=Math.max(0,u-(i+1)*.03);set(c,{cx:f(lerp(940,1460,w)),cy:f(420-Math.sin(w*Math.PI)*150),transform:''})});
    set(ball,{cx:f(bx),cy:f(by),r:f(34*sc)});set(vec,{d:`M${f(bx)} ${f(by)}l${f(90)} ${f(-Math.cos(u*Math.PI)*90)}`});
    const rd=A.i===3?clamp((A.st(3)-1.5)/2):0;lt3.textContent='Hola'.slice(0,Math.ceil(rd*4))||'';
  };
}},
{name:'Conexiones',segs:[
  '¿Cómo se conecta con el resto del cerebro? Desde la corteza visual salen dos corrientes:',
  'la vía dorsal, la ruta del «dónde», va hacia el lóbulo parietal: calcula la posición espacial y guía los movimientos.',
  'La vía ventral, la ruta del «qué», va hacia el lóbulo temporal: reconoce rostros, palabras y objetos conocidos.',
  'Y el fascículo frontooccipital lo une con el lóbulo frontal: conecta la atención visual con decisiones rápidas.'],
 build(g){
  const B=makeBrain(g,{x:800,y:430,s:1.08});
  const O=B.w(290,-20);
  const K=[['pa',PA,.35,[1080,110],'Vía dorsal · ¿Dónde?','posición espacial y movimientos','middle'],['te',SKY,-.35,[520,690],'Vía ventral · ¿Qué?','rostros, palabras y objetos','middle'],['fr',FR,.3,[330,150],'Fascículo frontooccipital','atención visual → decisiones','middle']];
  const items=K.map(([k,c,bend,lp,n,u,anc])=>{const tgt=B.w(...PT[k]),pa=arc(g,O,tgt,bend,{stroke:c,'stroke-width':9,'stroke-linecap':'round',opacity:.95});const pu=pulses(g,pa,3,'#fff',9),lg=el('g',{},g);txt(lg,lp[0],lp[1],n,40,c,anc,900);txt(lg,lp[0],lp[1]+38,u,28,WHITE,anc,700);return{k,pa,pu,lg}});
  const hub=el('circle',{cx:O[0],cy:O[1],r:20,fill:OC,stroke:'#fff','stroke-width':3},g);
  const t=txt(g,800,90,'Dos corrientes desde la corteza visual',44,WHITE,'middle',900);
  return(lt,A)=>{
    B.all(.12);B.set('oc',.85+.15*Math.sin(lt*3));op(t,A.i===0?ease(A.st(0)/.6):0);
    items.forEach((it,i)=>{const act=A.i===i+1,seen=A.i>i+1;B.set(it.k,act?.85:A.i===0&&i<2?.3+.2*Math.sin(lt*3+i):seen?.4:.12);
      const v=A.i===0?(i<2?ease((A.st(0)-2-i*.6)/.5)*.6:0):act?ease(A.st(i+1)/.5):seen?.35:0;op(it.pa,v);it.pu(lt,.5,act?1:A.i===0&&i<2?.5*v:0);op(it.lg,act?ease(A.st(i+1)/.5):seen?.45:0)});
  };
}},
{name:'Patologías',segs:[
  '¿Qué enfermedades aparecen cuando se daña el lóbulo occipital?',
  'La ceguera cortical, por una lesión bilateral en la corteza V1: hay pérdida visual aunque los ojos estén sanos.',
  'La agnosia visual, por daño en las áreas asociativas V2 a V4: la persona ve los objetos, pero no puede reconocerlos.',
  'La hemianopsia homónima, por un infarto o tumor en un hemisferio: ceguera en la mitad del campo visual.',
  'Y la epilepsia occipital, por descargas eléctricas anómalas: destellos, alucinaciones y crisis visuales.'],
 build(g){
  const K=makeBack(g,{x:420,y:330,s:.78,reg:'oc',base:0});
  txt(g,280,140,'Izq.',28,WHITE,'middle',900);txt(g,560,140,'Der.',28,WHITE,'middle',900);
  const nm=txt(g,420,580,'',40,RED,'middle',900),cs=txt(g,420,625,'',28,WHITE,'middle',700);
  const VX=1150,VY=380,VR=230;
  const dl=document.querySelector('defs'),cp=el('clipPath',{id:'vfc'},dl);el('circle',{cx:VX,cy:VY,r:VR},cp);
  el('circle',{cx:VX,cy:VY,r:VR+8,fill:'none',stroke:OC,'stroke-width':4},g);
  const V=el('g',{'clip-path':'url(#vfc)'},g);
  el('rect',{x:VX-VR,y:VY-VR,width:VR*2,height:VR*2,fill:'#3a6ea8'},V);el('rect',{x:VX-VR,y:VY+80,width:VR*2,height:VR,fill:'#2f7a4d'},V);
  const sun=el('circle',{cx:VX+120,cy:VY-120,r:45,fill:'#ffe066'},V);
  const house=el('g',{},V);el('rect',{x:VX-170,y:VY-10,width:140,height:110,fill:'#f2e6d8'},house);el('path',{d:`M${VX-190} ${VY-10}L${VX-100} ${VY-90}L${VX-10} ${VY-10}Z`,fill:'#d1363f'},house);el('rect',{x:VX-120,y:VY+40,width:40,height:60,fill:'#7a4a2a'},house);
  const tree=el('g',{},V);el('rect',{x:VX+85,y:VY+20,width:24,height:90,fill:'#7a4a2a'},tree);el('circle',{cx:VX+97,cy:VY,r:60,fill:'#3fae5a'},tree);
  const blk=el('rect',{x:VX-VR,y:VY-VR,width:VR*2,height:VR*2,fill:'#03040c'},V);
  const half=el('rect',{x:VX-VR,y:VY-VR,width:VR,height:VR*2,fill:'#03040c'},V);
  const qs=[[VX-100,VY-110],[VX+97,VY-75],[VX+120,VY-98]].map(([x,y])=>txt(V,x,y,'?',72,WHITE,'middle',900));
  const fl=[...Array(7)].map((_,i)=>el('path',{d:'M0 -30L8 -8L30 0L8 8L0 30L-8 8L-30 0L-8 -8Z',fill:['#fff','#ffe066','#ff6b8a','#4cc9f0'][i%4]},V));
  const zig=el('path',{fill:'none',stroke:'#fff','stroke-width':6,'stroke-linejoin':'round'},V);
  const sy=txt(g,VX,VY+VR+60,'',30,WHITE,'middle',800);
  const eyes=el('g',{},g);[-40,40].forEach(dx=>{const e=el('g',{transform:`translate(${VX+dx} ${VY-VR-45}) scale(.6)`},eyes);IC.eye(e,PA)});
  const N=[['',''],['Ceguera cortical','lesión bilateral en V1','pérdida visual con ojos sanos'],['Agnosia visual','áreas asociativas V2–V4','ve objetos sin poder reconocerlos'],['Hemianopsia homónima','infarto o tumor en un hemisferio','ceguera en mitad del campo visual'],['Epilepsia occipital','descargas eléctricas anómalas','destellos, alucinaciones y crisis']];
  const t0=txt(g,800,90,'',1);const tt=txt(g,420,580,'Campo visual normal',34,MUTE,'middle',800);
  return(lt,A)=>{
    const pul=.7+.3*Math.abs(Math.sin(lt*4)),i=A.i;
    const n=N[i];nm.textContent=n[0];cs.textContent=n[1]||'';sy.textContent=n[2]||'campo visual';op(nm,i>0?ease(A.st(i)/.5):0);op(cs,i>0?ease((A.st(i)-.6)/.5):0);op(tt,i===0?1:0);
    K.set(-1,i===1||i===2?pul:i===4?(Math.sin(lt*13)>0?1:.2):0,i===2?ORB:RED);K.set(1,i===1||i===2||i===3?pul:i===4?(Math.sin(lt*11+1)>0?1:.2):0,i===2?ORB:RED);
    op(blk,i===1?ease((A.st(1)-1.5)/1.2):0);op(eyes,i===1?ease((A.st(1)-3)/.6):0);
    qs.forEach((q,k)=>op(q,i===2?ease((A.st(2)-1.5-k*.5)/.4):0));
    op(half,i===3?ease((A.st(3)-1.5)/1):0);
    fl.forEach((s,k)=>{const r=rng(k*7+Math.floor(lt*6))();const on=i===4&&r>.45;op(s,on?1:0);set(s,{transform:`translate(${f(VX-150+((k*97+Math.floor(lt*6)*53)%300))} ${f(VY-150+((k*61+Math.floor(lt*6)*37)%300))}) scale(${f(.8+r)})`})});
    let d='';if(i===4){for(let x=0;x<=8;x++)d+=(x?'L':'M')+f(VX-200+x*50)+' '+f(VY+150+(x%2?-30:30)*Math.sin(lt*9))}set(zig,{d});op(zig,i===4?.8:0);
  };
}},
{name:'Cuadro',segs:['Este cuadro resume las cuatro patologías: el trastorno, su causa en el lóbulo occipital y su síntoma principal.',{d:1.5}],
 build(g){
  const t=txt(g,800,95,'Enfermedades por daño en el lóbulo occipital',44,WHITE,'middle',900);
  const H=el('g',{},g);[['Trastorno',260],['Causa occipital',780],['Síntoma principal',1300]].forEach(([n,x])=>txt(H,x,180,n,30,MUTE,'middle',900));el('line',{x1:60,y1:200,x2:1540,y2:200,stroke:'#26305e','stroke-width':2},H);
  const R=[['Ceguera cortical','Lesión bilateral en corteza V1','Pérdida visual con ojos sanos'],['Agnosia visual','Daño en áreas asociativas (V2-V4)','Ve objetos sin poder reconocerlos'],['Hemianopsia homónima','Infarto o tumor en un hemisferio','Ceguera en mitad del campo visual'],['Epilepsia occipital','Descargas eléctricas anómalas','Destellos, alucinaciones y crisis']].map((r,i)=>{const y=275+i*120,q=el('g',{},g);
    el('rect',{x:60,y:y-50,width:1480,height:100,rx:18,fill:'url(#gCard)',stroke:i%2?OC:RED,'stroke-width':2},q);txt(q,260,y+11,r[0],32,i%2?OC:RED,'middle',900);txt(q,780,y+10,r[1],28,WHITE,'middle',700);txt(q,1300,y+10,r[2],28,WHITE,'middle',700);return q});
  return(lt,A)=>{op(t,ease(lt/.6));op(H,ease((lt-.4)/.6));R.forEach((q,i)=>op(q,ease((lt-1-i*1.2)/.5)))};
}},
{name:'En suma',segs:['En suma, el lóbulo occipital es el centro de la visión: recibe lo que captan los ojos, lo interpreta y lo comparte con el resto del cerebro, para que podamos ver y entender lo que vemos.'],tail:3.5,
 build(g){
  el('circle',{cx:800,cy:430,r:320,fill:'url(#gOc)'},g);
  const B=makeBrain(g,{x:800,y:420,s:.72});
  const ic=[[420,300,'eye',OC],[420,520,'shapes',HIP],[1180,300,'move',SKY],[1180,520,'face',HIP]].map(([x,y,i,c])=>chip(g,x,y,i,'',c));
  const t1=txt(g,800,770,'El lóbulo occipital',72,'#f3eaff','middle',900);
  return(lt,A)=>{B.all(.15);B.set('oc',.8+.2*Math.sin(lt*3));ic.forEach((c,i)=>op(c,ease((lt-.5-i*.6)/.6)));op(t1,ease((lt-A.d(0)-.3)/1))};
}},
];
