const SC_FRONTAL_ALL=[
titleScene('El lóbulo frontal','Función, daño y conexiones','fr',FR,'gFr','El lóbulo frontal'),
{name:'Qué hace',segs:[
  '¿Qué hace el lóbulo frontal?',
  'La corteza motora da las órdenes del movimiento voluntario.',
  'La prefrontal controla la memoria de trabajo, la flexibilidad y la inhibición.',
  'Y madura tarde, después de las cortezas sensoriales y motoras.',
  'No hay un «ejecutivo central»: sus regiones actúan en concierto.'],
 build(g){
  el('circle',{cx:520,cy:400,r:330,fill:'url(#gFr)'},g);
  const B=makeBrain(g,{x:520,y:400,s:.95});
  const rM=region(B,FRZ.motor),rD=region(B,FRZ.dl),rO=region(B,FRZ.orb);
  const t0=txt(g,520,110,'¿Qué hace el lóbulo frontal?',50,WHITE,'middle',900);
  const c1=card(g,1240,190,560,170,'Corteza motora',['movimiento voluntario','circuitos motor y oculomotor'],ORB);
  const c2=card(g,1240,390,560,170,'Corteza prefrontal',['memoria de trabajo · flexibilidad','cognitiva · inhibición'],FR);
  const c3=el('g',{},g);card(c3,1240,600,560,190,'Madura tarde',['',''],HIP);
  const bars=[['Sensoriales y motoras',PA,.2],['Asociación (prefrontal)',FR,.55]].map(([n,c,d],i)=>{const y=632+i*50;txt(c3,990,y,n,24,WHITE,'start',800);el('rect',{x:1290,y:y-18,width:200,height:20,rx:10,fill:'#1c2452'},c3);return{r:el('rect',{x:1290,y:y-18,width:0,height:20,rx:10,fill:c},c3),d}});
  const arm=el('g',{},g);
  {const [hx,hy]=B.w(-120,-120);txt(arm,hx-40,hy-0,'',10)}
  const conc=el('g',{},g);const P=[B.w(-170,-140),B.w(-260,-10),B.w(-60,-120),B.w(-10,-150)];
  const L=[[0,1],[0,2],[1,2],[2,3],[0,3]].map(([a,b])=>arc(conc,P[a],P[b],.25,{stroke:HIP,'stroke-width':4,opacity:.8}));
  const dots=P.map(p=>el('circle',{cx:p[0],cy:p[1],r:13,fill:HIP,filter:'url(#glow)'},conc));
  const tc=txt(g,520,760,'varias regiones en concierto',34,HIP,'middle',900);
  return(lt,A)=>{
    B.all(.12);op(t0,A.i===0?ease(lt/.6):0);
    const pul=.8+.2*Math.sin(lt*3);
    B.set('fr',A.i===0?ease(A.st(0)/1)*pul:.25);
    rM(A.i===1?pul:A.i===4?.6+.3*Math.sin(lt*4):A.i>1?.35:0,ORB);
    rD(A.i===2?pul:A.i===3?.75:A.i===4?.6+.3*Math.sin(lt*4+1):0,FR);rO(A.i===2?pul:A.i===3?.75:A.i===4?.6+.3*Math.sin(lt*4+2):0,FR);
    op(c1,A.i<1?0:A.i===1?ease(A.st(1)/.5):.5);op(c2,A.i<2?0:A.i===2?ease(A.st(2)/.5):.5);op(c3,A.i<3?0:A.i===3?ease(A.st(3)/.5):.5);
    bars.forEach(b=>set(b.r,{width:f(200*(A.i<3?0:A.i>3?1:ease((A.st(3)-.3-b.d*2)/1.5)))}));
    op(conc,A.i===4?ease(A.st(4)/.6):0);op(tc,A.i===4?ease((A.st(4)-1)/.6):0);
    dots.forEach((d,i)=>set(d,{r:f(11+4*Math.sin(lt*4+i))}));
  };
}},
{name:'Dónde está',segs:[
  'Está en la parte delantera del cerebro, por encima del lóbulo temporal, que queda debajo de la cisura lateral.',
  'El surco central marca el límite entre el lóbulo frontal y el parietal.',
  'En su cara lateral se ven las circunvoluciones frontal superior, media e inferior, y el giro precentral, que es motor.',
  'En su cara medial están el giro del cíngulo y el cuerpo calloso, que lo conecta con el otro hemisferio.'],
 build(g){
  const B=makeBrain(g,{x:860,y:410,s:1.12});const I=inside(B);
  const sl=sulcus(B,SURCO_LATERAL,SKY),sc=sulcus(B,SURCO_CENTRAL,HIP);
  const rM=region(B,FRZ.motor);
  const l0=el('g',{},g);txt(l0,200,330,'Frente',40,FR,'middle',900);el('path',{d:'M270 345L440 370',stroke:FR,'stroke-width':4,'stroke-dasharray':'3 9','stroke-linecap':'round'},l0);
  const l1=el('g',{},g);txt(l1,470,500,'Cisura lateral',34,SKY,'middle',900);txt(l1,560,800,'',1);
  const lTe=txt(g,1010,640,'Lóbulo temporal',34,SKY,'middle',900);
  const l2=el('g',{},g);txt(l2,900,85,'Surco central',40,HIP,'middle',900);
  const lFr=txt(g,560,250,'Frontal',46,FR,'middle',900),lPa=txt(g,1090,170,'Parietal',40,PA,'middle',900);
  const gy=el('g',{},g);[['Superior',-175,-150],['Media',-205,-85],['Inferior',-235,-25]].forEach(([n,x,y],i)=>{const p=B.w(x,y);el('path',{d:`M${f(p[0]-30)} ${f(p[1])}H${f(p[0]+150)}`,stroke:'#ffe6b0','stroke-width':6,'stroke-linecap':'round',opacity:.85},gy);txt(gy,p[0]-50,p[1]+12,n,32,'#ffe6b0','end',900)});
  const pc=el('g',{},g);txt(pc,860,85,'Giro precentral (motor)',38,ORB,'middle',900);
  const md=el('g',{},g);txt(md,860,80,'Cara medial (vista interna)',36,MUTE,'middle',800);
  const [ccx,ccy]=B.w(20,-82),[cgx,cgy]=B.w(-60,-140);
  txt(md,cgx-330,cgy-40,'Giro del cíngulo',36,'#ffd98a','middle',900);leader(md,[cgx-50,cgy-10],[cgx-250,cgy-30],'#ffd98a');
  txt(md,1300,640,'Cuerpo calloso',36,CC,'middle',900);txt(md,1300,678,'une los dos hemisferios',28,WHITE,'middle',700);leader(md,[ccx+60,ccy+10],[1250,600],CC);
  return(lt,A)=>{
    B.all(.1);const pul=.8+.2*Math.sin(lt*3);
    B.set('fr',A.i===3?.25:pul);B.set('te',A.i===0?.6:.2);B.set('pa',A.i===1?.7:.15);
    sl(A.i===0?ease((A.st(0)-1.2)/1.5):A.i===1?.0:0);sc(A.i===1?ease(A.st(1)/1.2):A.i===2?1:0);
    op(l0,A.i===0?ease(A.st(0)/.6):0);op(lFr,A.i<=1?1:0);op(l1,A.i===0?ease((A.st(0)-2)/.6):0);op(lTe,A.i===0?ease((A.st(0)-2.5)/.6):0);
    op(l2,A.i===1?ease(A.st(1)/.6):0);op(lPa,A.i===1?ease((A.st(1)-.8)/.6):0);
    op(gy,A.i===2?ease(A.st(2)/.6):0);rM(A.i===2?ease((A.st(2)-3)/.6)*pul:0,ORB);op(pc,A.i===2?ease((A.st(2)-3)/.6):0);
    const v=A.i===3?ease(A.st(3)/1):0;seeThrough(B,v);op(I.g,v);op(md,v);
  };
}},
{name:'Partes',segs:[
  'Se divide en la corteza motora y la prefrontal, que tiene tres zonas:',
  'la dorsolateral, para la memoria de trabajo y la planeación;',
  'la orbitofrontal, para la personalidad y la inhibición;',
  'y la medial, para la motivación y la regulación emocional.'],
 build(g){
  const B=makeBrain(g,{x:470,y:420,s:.86});const I=inside(B);
  const rM=region(B,FRZ.motor),rD=region(B,FRZ.dl),rO=region(B,FRZ.orb);
  const C=[card(g,1190,160,640,140,'Corteza motora',['movimiento voluntario'],ORB),
    card(g,1190,315,640,140,'Dorsolateral',['memoria de trabajo · atención dirigida','planeación · cambio de tarea'],FR,32,24),
    card(g,1190,470,640,140,'Orbitofrontal',['personalidad · inhibición','razonamiento emocional y social'],AMY,32,24),
    card(g,1190,625,640,140,'Medial',['conocimiento de sí · motivación','regulación emocional'],HIP,32,24)];
  const t=txt(g,470,110,'Lóbulo frontal: partes y funciones',40,WHITE,'middle',900);
  return(lt,A)=>{
    B.all(.1);const pul=.8+.2*Math.sin(lt*3);op(t,ease(lt/.6));
    rM(A.i===0?pul*ease(A.st(0)/.8):.3,ORB);rD(A.i===0?.45*ease((A.st(0)-2)/.8):A.i===1?pul:.3,FR);rO(A.i===0?.45*ease((A.st(0)-2)/.8):A.i===2?pul:.3,AMY);
    op(C[0],A.i===0?ease(A.st(0)/.5):.5);[1,2,3].forEach(i=>op(C[i],A.i<i?0:A.i===i?ease(A.st(i)/.5):.5));
    const v=A.i===3?ease(A.st(3)/.8):0;seeThrough(B,v);op(I.g,v);op(I.cc,.5);
  };
}},
{name:'Tres síndromes',segs:[
  'Si cada zona se daña, aparece un síndrome distinto:',
  'en la dorsolateral, disfunción ejecutiva;',
  'en la orbitofrontal, cambios de personalidad con desinhibición;',
  'y en la medial, apatía.'],
 build(g){
  const t=txt(g,800,95,'Tres zonas, tres síndromes',48,WHITE,'middle',900);
  const hd=el('g',{},g);[['Zona',270],['Función',760],['Si se daña',1260]].forEach(([n,x])=>txt(hd,x,175,n,30,MUTE,'middle',900));el('line',{x1:90,y1:195,x2:1510,y2:195,stroke:'#26305e','stroke-width':2},hd);
  const R=[['Dorsolateral',FR,['establecer la tarea (izq.)','y monitorearla (der.)'],'Disfunción ejecutiva','gear'],
    ['Orbitofrontal',AMY,['regulación emocional','y conductual'],'Personalidad y desinhibición','mask'],
    ['Medial / cingulado',HIP,['energización: iniciar','y sostener la acción'],'Apatía','battery']].map(([z,c,fn,d,ic],i)=>{
    const y=300+i*165,rg=el('g',{},g);
    el('rect',{x:90,y:y-70,width:1420,height:140,rx:20,fill:'url(#gCard)',stroke:c,'stroke-width':2,opacity:.9},rg);
    txt(rg,270,y+12,z,36,c,'middle',900);fn.forEach((s,k)=>txt(rg,760,y-6+k*38,s,30,WHITE,'middle',700));
    const ig=el('g',{transform:`translate(1030 ${y}) scale(.8)`},rg);IC[ic](ig,c);txt(rg,1080,y+11,d,30,c,'start',900);return rg});
  return(lt,A)=>{op(t,ease(lt/.6));op(hd,ease((lt-.5)/.6));R.forEach((r,i)=>op(r,A.i<i+1?(A.i===0?.25*ease((A.st(0)-1)/.6):0):A.i===i+1?ease(A.st(i+1)/.5):.45))};
}},
{name:'Phineas Gage',segs:[
  'Un caso clásico es el de Phineas Gage, en 1848.',
  'Era un obrero ferroviario: una barra de hierro le atravesó la cabeza y sobrevivió.',
  'El daño abarcó la corteza prefrontal izquierda y la derecha, y produjo cambios de personalidad y fallas en la decisión racional y el procesamiento emocional.',
  'No hubo autopsia cuando murió, en 1861; años después se recuperó su cráneo y se reconstruyó la lesión con neuroimagen moderna.'],
 build(g){
  const H=makeHead(g,{x:500,y:470,s:.92});
  const rod=el('g',{},H.g);const rp=el('line',{x1:-215,y1:130,x2:-215,y2:130,stroke:'#8a8f9c','stroke-width':16,'stroke-linecap':'round'},rod);const rh=el('line',{x1:-215,y1:130,x2:-215,y2:130,stroke:'#e6e9f0','stroke-width':4,'stroke-linecap':'round',opacity:.7},rod);
  const flash=el('circle',{cx:-130,cy:-150,r:90,fill:'url(#gRed)'},H.g);
  const t1=txt(g,1180,180,'Phineas Gage',64,WHITE,'middle',900),t2=txt(g,1180,250,'1848 · obrero ferroviario',34,HIP,'middle',800);
  const fx=[card(g,1000,430,320,110,'Personalidad',['cambia'],AMY,32,24),card(g,1350,430,320,110,'Decisión',['racional'],FR,32,24),card(g,1180,570,360,110,'Emoción',['procesamiento'],HIP,32,24)];
  const lp=txt(g,500,85,'prefrontal izquierda y derecha',34,RED,'middle',900);
  const tl=el('g',{},g);el('line',{x1:880,y1:420,x2:1480,y2:420,stroke:'#26305e','stroke-width':4},tl);
  [[900,'1848','accidente'],[1100,'1861','muere, sin autopsia'],[1400,'hoy','neuroimagen']].forEach(([x,y,s],i)=>{el('circle',{cx:x,cy:420,r:12,fill:[HIP,GRAY,SKY][i]},tl);txt(tl,x,390,y,34,[HIP,GRAY,SKY][i],'middle',900);txt(tl,x,470,s,24,WHITE,'middle',700)});
  const scan=el('rect',{x:-330,y:-300,width:8,height:620,fill:SKY,opacity:.7,filter:'url(#glow)'},H.g);
  return(lt,A)=>{
    H.brain.all(.12);
    op(t1,A.i<3?ease(lt/.6):0);op(t2,A.i<3?ease((lt-.6)/.6):0);
    const k=A.i===1?ease((A.st(1)-.6)/1.4):A.i>1?1:0;
    const x2=lerp(-215,-50,k),y2=lerp(130,-345,k);set(rp,{x2:f(x2),y2:f(y2)});set(rh,{x2:f(x2),y2:f(y2),x1:-213,y1:126});op(rod,A.i>=1?1:0);
    op(flash,A.i===1?Math.max(0,1-Math.abs(k-.5)*3):0);
    H.brain.set('fr',A.i===2?.7+.3*Math.abs(Math.sin(lt*4)):A.i>2?.5:.15,A.i>=2?RED:FR);
    op(lp,A.i===2?ease(A.st(2)/.6):0);fx.forEach((c,i)=>op(c,A.i===2?ease((A.st(2)-1-i*.9)/.5):0));
    op(tl,A.i===3?ease(A.st(3)/.6):0);
    const sv=A.i===3?((A.st(3)-1)%3)/3:0;set(scan,{x:f(-330+sv*640)});op(scan,A.i===3&&A.st(3)>1?.8*Math.sin(sv*Math.PI):0);
  };
}},
{name:'Golpe',segs:[
  '¿Y si hay un golpe frontal en un accidente?',
  'El frontal queda justo detrás de la frente; suele dañarse su zona ventral.',
  'Hay contusión del tejido y se rompen sus conexiones.',
  'Aparecen fallas ejecutivas, de conducta social y emocional, y pérdida de independencia.'],
 build(g){
  const H=makeHead(g,{x:470,y:480,s:.9});const rO=region(H.brain,FRZ.orb);
  const imp=el('g',{},g);const [ix,iy]=H.w(-300,-140);
  for(let i=0;i<10;i++){const a=i/10*6.283;el('path',{d:`M${f(ix+Math.cos(a)*26)} ${f(iy+Math.sin(a)*26)}L${f(ix+Math.cos(a)*(i%2?52:70))} ${f(iy+Math.sin(a)*(i%2?52:70))}`,stroke:'#ffe066','stroke-width':7,'stroke-linecap':'round'},imp)}
  const t1=txt(g,1150,120,'Golpe frontal (TBI)',52,WHITE,'middle',900);
  const W=el('g',{},g);txt(W,1150,215,'Por qué se daña',36,ORB,'middle',900);['Contusión directa del tejido frontal','Se rompen las conexiones frontales','Fibras tálamo-corticales (preliminar)'].forEach((s,i)=>txt(W,1150,265+i*44,'• '+s,28,WHITE,'middle',700));
  const Q=el('g',{},g);txt(Q,1150,475,'Qué se vería',36,RED,'middle',900);
  const QI=[['gear','Fallas ejecutivas «frías»',SKY],['mask','Fallas «calientes»: social y emocional',AMY],['face','Pérdida de relaciones e independencia',HIP]].map(([ic,s,c],i)=>{const q=el('g',{},Q);const ig=el('g',{transform:`translate(870 ${545+i*80}) scale(.62)`},q);IC[ic](ig,c);txt(q,915,555+i*80,s,28,WHITE,'start',700);return q});
  const lv=txt(g,470,90,'corteza frontal ventral',34,RED,'middle',900);
  return(lt,A)=>{
    const hit=A.i===0?ease((A.st(0)-1)/.25):1,sh=A.i===0&&A.st(0)>1.2&&A.st(0)<2?Math.sin(lt*60)*6*(2-A.st(0)):0;
    set(H.g,{transform:`translate(${f(470+sh)} 480) scale(.9)`});
    op(imp,A.i===0?hit*(1-ease((A.st(0)-2.2)/1)):0);op(t1,ease(lt/.6));
    H.brain.all(.1);H.brain.set('fr',A.i===0?.35:.5,A.i>=1?mix(FR,RED,.5):FR);rO(A.i>=1?.7+.3*Math.sin(lt*4):0,RED);op(lv,A.i===1?ease((A.st(1)-1)/.6):0);
    op(W,A.i<2?0:A.i===2?ease(A.st(2)/.6):.5);op(Q,A.i===3?1:0);QI.forEach((q,i)=>op(q,A.i===3?ease((A.st(3)-.3-i*1.3)/.5):0));
  };
}},
{name:'Stroke',segs:[
  'En un stroke, importa qué arteria se tapa.',
  'La cerebral anterior irriga la cara medial: causa hemiparesia, mutismo y afasia motora transcortical,',
  'además de alteraciones del ánimo.',
  'La cerebral media irriga la cara lateral: causa disfunción ejecutiva,',
  'al establecer la tarea, a la izquierda, o al monitorearla, a la derecha.'],
 build(g){
  const KW=el('g',{style:'isolation:isolate'},g),K1=makeBack(KW,{x:800,y:340,s:.78,reg:'acm',base:0}),K2=makeBack(KW,{x:800,y:340,s:.78,reg:'aca',base:0,noImg:1});
  const t=txt(g,800,90,'Corte coronal (esquema)',34,MUTE,'middle',800);
  const la=txt(g,800,560,'ACA',40,'#ffd98a','middle',900);
  const lm1=txt(g,520,560,'ACM',40,ACM,'middle',900),lm2=txt(g,1080,560,'ACM',40,ACM,'middle',900);
  const CA=card(g,250,330,420,380,'Cerebral anterior',['cara medial','','hemiparesia y','hemihipoestesia','mutismo inicial','afasia motora transcortical'],'#ffd98a',32,24);
  const CA2=el('g',{},g);txt(CA2,250,590,'+ ánimo alterado',26,WHITE,'middle',700);
  const CM=card(g,1350,330,420,300,'Cerebral media',['cara lateral','zona dorsolateral','','disfunción ejecutiva'],ACM,32,24);
  const LR=el('g',{},g);txt(LR,1350,560,'Izq.: establecer la tarea',26,WHITE,'middle',800);txt(LR,1350,600,'Der.: monitorearla',26,WHITE,'middle',800);
  const lI=txt(g,640,140,'Izquierdo',30,WHITE,'middle',900),lD=txt(g,960,140,'Derecho',30,WHITE,'middle',900);
  return(lt,A)=>{
    op(t,ease(lt/.6));op(lI,ease(lt/.6));op(lD,ease(lt/.6));const pul=.7+.3*Math.abs(Math.sin(lt*3));
    const va=A.i===0?.35:A.i===1||A.i===2?pul:.2,vm=A.i===0?.35:A.i>=3?pul:.2;
    K2.set(-1,va,'#ffd98a');K2.set(1,va,'#ffd98a');
    K1.set(-1,A.i===4?(Math.sin(lt*2)>0?pul:.3):vm,ACM);K1.set(1,A.i===4?(Math.sin(lt*2)>0?.3:pul):vm,ACM);
    op(la,A.i===0||A.i===1||A.i===2?1:.4);op(lm1,A.i===0||A.i>=3?1:.4);op(lm2,A.i===0||A.i>=3?1:.4);
    op(CA,A.i<1?0:A.i<=2?ease(A.st(1)/.6):.45);op(CA2,A.i<2?0:A.i===2?ease(A.st(2)/.6):.45);
    op(CM,A.i<3?0:ease(A.st(3)/.6));op(LR,A.i<4?0:ease(A.st(4)/.6));
  };
}},
{name:'Bucles',segs:[
  '¿Cómo se comunica con el resto del cerebro? A través de bucles fronto-subcorticales:',
  'la señal va de la corteza prefrontal al estriado, luego al globo pálido y la sustancia negra, y al tálamo, que la devuelve a la corteza.',
  'Cinco circuitos paralelos nacen del área motora suplementaria, los campos oculares frontales, la zona dorsolateral, la orbitofrontal lateral y el cingulado anterior.'],
 build(g){
  const cx=560,cy=400,R=230;
  const N=[['Corteza\nprefrontal',FR,0],['Estriado',PA,1],['Globo pálido y\nsustancia negra',AMY,2],['Tálamo',HIP,3]].map(([n,c,i])=>{const a=-Math.PI/2+i*Math.PI/2;return{x:cx+Math.cos(a)*R,y:cy+Math.sin(a)*R,n,c}});
  const ring=el('circle',{cx,cy,r:R,fill:'none',stroke:'#3a4683','stroke-width':6},g);
  const loop=el('path',{d:`M${cx} ${cy-R}A${R} ${R} 0 1 1 ${cx-.1} ${cy-R}`,fill:'none'},g);const pl=pulses(g,loop,8,'#ffd98a',10);
  const nodes=N.map(o=>{const ng=el('g',{transform:`translate(${o.x} ${o.y})`},g);el('circle',{r:92,fill:'url(#gCard)',stroke:o.c,'stroke-width':4},ng);const L=o.n.split('\n');L.forEach((s,i)=>txt(ng,0,(i-(L.length-1)/2)*30+9,s,L.length>1?24:28,WHITE,'middle',900));return ng});
  const tt=txt(g,cx,cy+12,'bucle',30,MUTE,'middle',800);
  const back=txt(g,cx,cy+50,'el tálamo devuelve la señal',22,MUTE,'middle',700);
  const L5=el('g',{},g);txt(L5,1200,150,'Cinco circuitos paralelos',38,WHITE,'middle',900);
  const C5=['Área motora suplementaria','Campos oculares frontales','Dorsolateral','Orbitofrontal lateral','Cingulado anterior'].map((s,i)=>{const r=el('g',{},L5);const y=230+i*95;el('rect',{x:930,y:y-36,width:540,height:72,rx:18,fill:'url(#gCard)',stroke:[ORB,SKY,FR,AMY,HIP][i],'stroke-width':2.5},r);txt(r,960,y+11,(i+1)+'. '+s,30,WHITE,'start',800);return r});
  return(lt,A)=>{
    const sh=A.i===2?ease(A.st(2)/1):0;set(g.firstChild?g:g,{});
    nodes.forEach((n,i)=>{const on=A.i===1?ease((A.st(1)-i*2.2)/.5):A.i===0?ease((A.st(0)-.5-i*.4)/.5):1;op(n,on)});
    op(ring,A.i===0?ease(A.st(0)/1):1);pl(lt,.12,A.i===0?ease((A.st(0)-2)/1):1);op(tt,A.i>=1?1:0);op(back,A.i===1?ease((A.st(1)-7)/.6):A.i>1?1:0);
    op(L5,A.i===2?1:0);C5.forEach((c,i)=>op(c,A.i===2?ease((A.st(2)-.8-i*1.4)/.5):0));
  };
}},
{name:'La red',segs:[
  'Nunca trabaja solo: sus socios principales son los ganglios basales y el tálamo,',
  'el sistema límbico y el hipotálamo, para las emociones,',
  'la corteza parietal, para la atención,',
  'y la premotora, las cortezas sensoriales y el temporal medial.'],
 build(g){
  const C=[800,410];
  const P=[['Ganglios\nbasales',[350,600],PA,0,10],['Tálamo',[350,210],HIP,0,10],['Sistema\nlímbico',[1250,190],AMY,1,6],['Hipotálamo',[1360,430],AMY,1,6],['Corteza\nparietal',[1250,660],PA,2,6],['Premotora',[800,120],ORB,3,3],['Cortezas\nsensoriales',[560,720],SKY,3,3],['Temporal\nmedial',[1010,720],SKY,3,3]];
  const items=P.map(([n,p,c,s,w])=>{
    const ln=el('path',{d:`M${C[0]} ${C[1]}L${p[0]} ${p[1]}`,stroke:c,'stroke-width':w,'stroke-dasharray':w<4?'3 10':'none','stroke-linecap':'round',opacity:.7},g);
    const back=el('path',{d:`M${p[0]} ${p[1]}L${C[0]} ${C[1]}`,fill:'none'},g);
    const po=pulses(g,ln,2,'#ffc65c',8),pi=pulses(g,back,2,'#5a6aa8',8);
    const ng=el('g',{transform:`translate(${p[0]} ${p[1]})`},g);el('circle',{r:82,fill:'url(#gCard)',stroke:c,'stroke-width':4},ng);const L=n.split('\n');L.forEach((s,i)=>txt(ng,0,(i-(L.length-1)/2)*28+9,s,24,WHITE,'middle',900));
    return{ln,po,pi,ng,s}});
  const hub=el('g',{transform:`translate(${C[0]} ${C[1]})`},g);el('circle',{r:100,fill:'#1b2a6b',stroke:FR,'stroke-width':6,filter:'url(#glow)'},hub);txt(hub,0,-4,'Corteza',30,WHITE,'middle',900);txt(hub,0,30,'frontal',30,WHITE,'middle',900);
  const lg=txt(g,800,860-30,'',1);
  return(lt,A)=>{
    items.forEach(it=>{const act=A.i===it.s,v=A.i<it.s?0:act?ease((A.st(it.s)-.2)/.6):.45;op(it.ln,v);op(it.ng,A.i<it.s?0:act?1:.6);it.po(lt,.35,act?1:0);it.pi(lt+.7,.35,act?1:0)});
    set(hub,{transform:`translate(${C[0]} ${C[1]}) scale(${f(1+.04*Math.sin(lt*3))})`});
  };
}},
{name:'Idea clave',segs:[
  'Por eso, un daño frontal rara vez es solo frontal:',
  'el síndrome depende del circuito que se interrumpe: ejecutivo, desinhibido o apático.'],
 build(g){
  const B=makeBrain(g,{x:800,y:360,s:.9});const I=inside(B);
  const [fx,fy]=B.w(-170,-90),[tx,ty]=B.w(40,-20);
  const links=[[-.3,SKY],[0,AMY],[.3,HIP]].map(([b,c])=>{const p=arc(g,[fx,fy],[tx,ty],b,{stroke:c,'stroke-width':6,'stroke-linecap':'round'});return{p,pu:pulses(g,p,3,c,9),c}});
  const cut=el('g',{},g);
  const S=[['gear','Ejecutivo',SKY,520],['mask','Desinhibido',AMY,800],['battery','Apático',HIP,1080]].map(([ic,n,c,x])=>chip(g,x,690,ic,n,c,'below'));
  const t=txt(g,800,90,'Un daño frontal rara vez es solo frontal',44,WHITE,'middle',900);
  return(lt,A)=>{
    B.all(.12);B.set('fr',.7+.2*Math.sin(lt*3));seeThrough(B,.4);op(I.g,.35);op(t,ease(lt/.6));
    links.forEach((l,i)=>{const broken=A.i===1&&((lt*.5|0)%3)===i;op(l.p,broken?.15:.85);l.pu(lt,.5,broken?0:1)});
    S.forEach((s,i)=>op(s,A.i===1?ease((A.st(1)-2-i*.9)/.5):0));
  };
}},
{name:'Conclusión',segs:[
  'En conclusión, el frontal es el director de una red de control, vulnerable a golpes y strokes,',
  'que nunca trabaja solo.'],tail:4,
 build(g){
  el('circle',{cx:430,cy:430,r:300,fill:'url(#gFr)'},g);
  const B=makeBrain(g,{x:430,y:430,s:.72});
  const t=txt(g,1120,160,'El director de una red',54,'#f2f4ff','middle',900);
  const K=[['1','Es una red de control',FR],['2','Es vulnerable',RED],['3','Nunca trabaja solo',HIP]].map(([n,s,c],i)=>{const k=el('g',{},g);const y=300+i*130;el('circle',{cx:820,cy:y,r:38,fill:c},k);txt(k,820,y+14,n,40,'#0a1030','middle',900).style.stroke='none';txt(k,885,y+14,s,40,WHITE,'start',800);return k});
  const fin=txt(g,800,770,'El lóbulo frontal',64,FR,'middle',900);
  return(lt,A)=>{
    B.all(.15);B.set('fr',.8+.2*Math.sin(lt*3));op(t,ease(lt/.8));
    K.forEach((k,i)=>op(k,i<2?ease((A.st(0)-1-i*3)/.6):A.i===1?ease(A.st(1)/.6):0));
    op(fin,ease((lt-A.d(0)-A.d(1)+.2)/1));
  };
}},
];

const SC_FRONTAL=SC_FRONTAL_ALL.filter(s=>!['Dónde está','Idea clave'].includes(s.name));
