const SC_PARIETAL=[
titleScene('El lóbulo parietal','Integración sensorial y espacial','pa',PA,'gPa','El lóbulo parietal'),
{name:'Qué es',segs:[
  'El lóbulo parietal es el centro de integración sensorial y espacial del cerebro humano.',
  'Está situado detrás del surco central, o de Rolando, y por encima del surco lateral, o de Silvio.',
  'Actúa como un puente que transforma la información sensorial pura en una representación coherente de nuestro cuerpo y del entorno que nos rodea.'],
 build(g){
  const H=makeHead(g,{x:470,y:450,s:.98});
  const sc=sulcus(H.brain,SURCO_CENTRAL,HIP),sl=sulcus(H.brain,SURCO_LATERAL,SKY);
  const lab=el('g',{},g);const [px,py]=bw(H,115,-150);leader(lab,[px+10,py-20],[760,120],PA);txt(lab,770,110,'Lóbulo parietal',46,PA,'start',900);
  const s1=el('g',{},g);const [cx,cy]=bw(H,10,-180);leader(s1,[cx,cy],[cx-60,95],HIP);txt(s1,cx-60,80,'Surco central (de Rolando)',32,HIP,'middle',900);
  const s2=el('g',{},g);const [lx,ly]=bw(H,-60,15);leader(s2,[lx,ly],[lx-40,ly+260],SKY);txt(s2,lx-40,ly+300,'Surco lateral (de Silvio)',32,SKY,'middle',900);
  const IN=[['hand','Tacto',HIP,220],['eye','Vista',OC,380],['joint','Posición',SKY,540]].map(([ic,n,c,y])=>chip(g,1000,y,ic,n,c,'below',26));
  const arr=IN.map((_,i)=>el('path',{d:`M1065 ${220+i*160}C1140 ${220+i*160} 1150 380 1210 380`,fill:'none',stroke:PA,'stroke-width':4,'stroke-dasharray':'3 9','stroke-linecap':'round'},g));
  const map=el('g',{},g);el('rect',{x:1220,y:240,width:300,height:290,rx:24,fill:'url(#gCard)',stroke:PA,'stroke-width':3},map);
  for(let i=0;i<6;i++){el('line',{x1:1240,y1:270+i*44,x2:1500,y2:270+i*44,stroke:'#2a3a6a','stroke-width':2},map);el('line',{x1:1250+i*48,y1:255,x2:1250+i*48,y2:515,stroke:'#2a3a6a','stroke-width':2},map)}
  el('circle',{cx:1330,cy:330,r:18,fill:PA},map);el('path',{d:'M1330 350V420M1300 375H1360M1330 420L1308 470M1330 420L1352 470',stroke:PA,'stroke-width':9,'stroke-linecap':'round'},map);
  el('rect',{x:1420,y:430,width:46,height:46,rx:8,fill:'none',stroke:HIP,'stroke-width':5},map);el('circle',{cx:1440,cy:300,r:20,fill:'none',stroke:SKY,'stroke-width':5},map);
  txt(map,1370,580,'cuerpo y entorno',30,PA,'middle',900);
  return(lt,A)=>{
    H.brain.all(.12);const pul=.8+.2*Math.sin(lt*3);H.brain.set('pa',A.i===0?ease(A.st(0)/1)*pul:.8);
    op(lab,A.i===0?ease((A.st(0)-.8)/.6):A.i===1?0:.0);
    sc(A.i===1?ease(A.st(1)/1.2):0);sl(A.i===1?ease((A.st(1)-2.2)/1.2):0);op(s1,A.i===1?ease((A.st(1)-.6)/.5):0);op(s2,A.i===1?ease((A.st(1)-2.8)/.5):0);
    H.brain.set('fr',A.i===1?.25:0);H.brain.set('te',A.i===1?.25:0);
    IN.forEach((c,i)=>op(c,A.i===2?ease((A.st(2)-.3-i*.5)/.5):0));arr.forEach((a,i)=>op(a,A.i===2?ease((A.st(2)-1.6-i*.3)/.5):0));op(map,A.i===2?ease((A.st(2)-3)/.7):0);
  };
}},
{name:'Sensaciones',segs:[
  'Primero, procesa las sensaciones del cuerpo:',
  'en la circunvolución poscentral recibe el tacto, la presión, la temperatura, el dolor y la propiocepción.'],
 build(g){
  el('circle',{cx:540,cy:420,r:330,fill:'url(#gPa)'},g);
  const B=makeBrain(g,{x:540,y:420,s:.98});const rP=region(B,FRZ.post);
  const t=txt(g,540,110,'Procesamiento somatosensorial',46,WHITE,'middle',900);
  const lp=el('g',{},g);const [qx,qy]=B.w(40,-200);leader(lp,[qx,qy],[qx+40,qy-40],HIP);txt(lp,qx+30,qy-50,'Circunvolución poscentral',32,HIP,'start',900);
  const S=[['hand','Tacto fino',PA],['press','Presión',SKY],['thermo','Temperatura',ORB],['bolt','Dolor',RED],['joint','Propiocepción',HIP]].map(([ic,n,c],i)=>chip(g,1160,150+i*125,ic,n,c,'right',34));
  return(lt,A)=>{
    B.all(.12);const pul=.8+.2*Math.sin(lt*3);op(t,ease(lt/.6));
    B.set('pa',A.i===0?pul:.35);rP(A.i===1?pul:0,HIP);op(lp,A.i===1?ease(A.st(1)/.5):0);
    S.forEach((c,i)=>op(c,A.i===1?ease((A.st(1)-1.2-i*1)/.5):0));
  };
}},
{name:'Espacio y atención',segs:[
  'Segundo, integra el espacio y la atención:',
  'su parte posterior une la información visual y la propioceptiva para crear mapas espaciales.',
  'Así calcula distancias, orienta la atención y guía movimientos, como alcanzar un objeto.'],
 build(g){
  const B=makeBrain(g,{x:400,y:400,s:.8});const rPP=region(B,'M70 -400L260 -400L246 -176L175 -45L130 -20L60 -60Z');
  const t=txt(g,800,95,'Integración visuoespacial y atención',46,WHITE,'middle',900);
  const [ox,oy]=B.w(290,-20),[sx,sy]=B.w(40,-170),[px,py]=B.w(150,-120);
  const inV=draw(g,`M${ox} ${oy}Q${ox} ${py} ${px} ${py}`,OC,7),inP=draw(g,`M${sx} ${sy}Q${px} ${sy} ${px} ${py}`,HIP,7);
  const lV=txt(g,ox+20,oy+70,'visual',30,OC,'middle',900),lP=txt(g,sx-30,sy-40,'propioceptiva',30,HIP,'middle',900);
  const hubP=el('circle',{cx:px,cy:py,r:16,fill:PA,filter:'url(#glow)'},g);
  const M=el('g',{},g);
  const m1=el('g',{transform:'translate(1020 420)'},M);el('rect',{x:-170,y:-160,width:340,height:320,rx:24,fill:'url(#gCard)',stroke:PA,'stroke-width':3},m1);txt(m1,0,-110,'Egocéntrico',34,PA,'middle',900);txt(m1,0,-75,'desde mi cuerpo',24,MUTE,'middle',700);
  [50,90].forEach(r=>el('circle',{cx:0,cy:40,r,fill:'none',stroke:'#2f4a7a','stroke-width':3},m1));el('circle',{cx:0,cy:40,r:14,fill:PA},m1);
  [[-80,-10],[70,90],[90,0]].forEach(([x,y],i)=>{el('path',{d:`M0 40L${x} ${y}`,stroke:PA,'stroke-width':3,'stroke-dasharray':'3 7'},m1);el('rect',{x:x-12,y:y-12,width:24,height:24,rx:5,fill:[HIP,SKY,AMY][i]},m1)});
  const m2=el('g',{transform:'translate(1390 420)'},M);el('rect',{x:-170,y:-160,width:340,height:320,rx:24,fill:'url(#gCard)',stroke:SKY,'stroke-width':3},m2);txt(m2,0,-110,'Alocéntrico',34,SKY,'middle',900);txt(m2,0,-75,'entre los objetos',24,MUTE,'middle',700);
  const OB=[[-80,-10],[70,90],[90,0],[-40,100]];OB.forEach(([x,y],i)=>OB.forEach(([x2,y2],j)=>{if(j>i)el('path',{d:`M${x} ${y}L${x2} ${y2}`,stroke:SKY,'stroke-width':2.5,'stroke-dasharray':'3 7'},m2)}));OB.forEach(([x,y],i)=>el('rect',{x:x-12,y:y-12,width:24,height:24,rx:5,fill:[HIP,SKY,AMY,PA][i]},m2));
  const R=el('g',{},g);
  const spot=el('circle',{cx:1330,cy:380,r:90,fill:'url(#gGold)'},R);
  const cup=el('g',{transform:'translate(1330 400)'},R);el('path',{d:'M-34 -40H34L26 40H-26Z',fill:'#0d1436',stroke:HIP,'stroke-width':5,'stroke-linejoin':'round'},cup);el('path',{d:'M34 -20Q58 -20 56 4Q54 24 30 22',fill:'none',stroke:HIP,'stroke-width':5},cup);
  const arm=el('path',{fill:'none',stroke:'#cfd6f5','stroke-width':26,'stroke-linecap':'round'},R);const hand=el('g',{},R);const hg=el('g',{transform:'scale(1.3) rotate(90)'},hand);IC.hand(hg,'#cfd6f5');
  const dist=el('path',{fill:'none',stroke:PA,'stroke-width':4,'stroke-dasharray':'4 8'},R);const dl=txt(R,0,0,'',30,PA,'middle',900);
  const rl=[['target','Calcular distancias',PA],['eye','Orientar la atención',HIP],['hand','Guiar movimientos',SKY]].map(([ic,n,c],i)=>chip(R,900,220+i*170,ic,n,c,'below',26));
  return(lt,A)=>{
    B.all(.1);const pul=.8+.2*Math.sin(lt*3);op(t,ease(lt/.6));B.set('pa',.3);rPP(A.i>=1?pul:ease(A.st(0)/1)*.7,PA);
    const k1=A.i===1?ease((A.st(1)-.3)/1.4):A.i>1?1:0;inV.set(k1,A.i===2?.4:1);inP.set(k1,A.i===2?.4:1);op(lV,k1*(A.i===2?.4:1));op(lP,k1*(A.i===2?.4:1));op(hubP,k1);set(hubP,{r:f(12+6*Math.abs(Math.sin(lt*4)))});
    op(M,A.i===1?ease((A.st(1)-3.5)/.6):0);op(m2,A.i===1?ease((A.st(1)-5.5)/.6):0);
    op(R,A.i===2?ease(A.st(2)/.6):0);
    rl.forEach((c,i)=>op(c,A.i===2?ease((A.st(2)-.3-i*1)/.5):0));
    const r=A.i===2?ease((A.st(2)-3)/2.2):0,hx=lerp(1080,1270,r),hy=lerp(640,420,r);
    set(arm,{d:`M1010 720Q${f(hx-80)} ${f(hy+150)} ${f(hx)} ${f(hy+10)}`});set(hand,{transform:`translate(${f(hx)} ${f(hy)})`});
    set(dist,{d:`M${f(hx+30)} ${f(hy-60)}L1300 330`});op(dist,1-r);dl.textContent=Math.round(lerp(40,0,r))+' cm';set(dl,{x:f((hx+1330)/2+30),y:f((hy+300)/2-30)});op(dl,1-r);
    op(spot,.6+.4*Math.sin(lt*3));
  };
}},
{name:'Daño parietal',segs:[
  'Cuando el lóbulo parietal se daña, aparecen síndromes muy característicos.',
  'El síndrome de Gerstmann implica agnosia digital, acalculia, desorientación derecha-izquierda y agrafia; se asocia con lesiones del giro angular izquierdo.',
  'La heminegligencia espacial es el trastorno neuropsicológico más frecuente tras daño del hemisferio derecho.',
  'En pacientes con ictus, las lesiones coincidieron con las áreas ventrales de reorientación atencional.'],
 build(g){
  const G1=el('g',{},g);const B=makeBrain(G1,{x:430,y:400,s:.85});
  const [ax,ay]=B.w(165,-55);const ang=el('circle',{cx:ax,cy:ay,r:26,fill:RED,filter:'url(#glow)'},G1);
  const la=el('g',{},G1);leader(la,[ax+10,ay+24],[ax+40,ay+250],RED);txt(la,ax+40,ay+290,'Giro angular izquierdo',32,RED,'middle',900);
  const t1=txt(G1,1150,110,'Síndrome de Gerstmann',46,RED,'middle',900);
  const GS=[['hand','Agnosia digital',960,250],['calc','Acalculia',1310,250],['lr','Derecha-izquierda',960,500],['pen','Agrafia',1310,500]].map(([ic,n,x,y])=>chip(G1,x,y,ic,n,PA,'below',28));
  const G2=el('g',{},g);const K=makeBack(G2,{x:430,y:350,s:.8,reg:'all',base:0});
  txt(G2,280,150,'Izquierdo',30,WHITE,'middle',900);txt(G2,580,150,'Derecho',30,WHITE,'middle',900);
  const t2=txt(G2,1150,110,'Heminegligencia espacial',46,RED,'middle',900);
  const clk=el('g',{transform:'translate(1150 400)'},G2);el('circle',{r:190,fill:'url(#gCard)',stroke:WHITE,'stroke-width':5},clk);
  for(let h=1;h<=12;h++){const a=(h/12)*6.283-Math.PI/2;if(h<=6||h===12)txt(clk,Math.cos(a)*145,Math.sin(a)*145+14,String(h),38,WHITE,'middle',900)}
  el('path',{d:'M0 0L0 -100M0 0L70 30',stroke:HIP,'stroke-width':8,'stroke-linecap':'round'},clk);
  const shade=el('path',{d:'M0 -200A200 200 0 0 0 0 200Z',fill:'#050818',opacity:.75},clk);
  txt(G2,1150,650,'ignora la mitad izquierda del espacio',30,MUTE,'middle',700);
  const vent=el('g',{},G2);txt(vent,430,640,'áreas ventrales de reorientación',30,HIP,'middle',900);txt(vent,430,675,'atencional (hemisferio derecho)',26,WHITE,'middle',700);
  return(lt,A)=>{
    const pul=.7+.3*Math.abs(Math.sin(lt*4));
    op(G1,A.i<=1?1:0);op(G2,A.i>=2?ease(A.st(2)/.6):0);
    B.all(.1);B.set('pa',A.i===0?pul:.5,A.i===0?RED:PA);
    op(ang,A.i===1?pul:0);op(la,A.i===1?ease((A.st(1)-5)/.6):0);op(t1,A.i===1?ease(A.st(1)/.5):0);
    GS.forEach((c,i)=>op(c,A.i===1?ease((A.st(1)-.8-i*1.1)/.5):0));
    K.set(-1,.15,PA);K.set(1,A.i===3?pul:.75,RED);op(t2,1);op(vent,A.i===3?ease(A.st(3)/.6):0);
  };
}},
{name:'Otros daños',segs:[
  'El síndrome de Balint-Holmes suele asociarse con daño parietal y occipital bilateral.',
  'La apraxia ideomotora predomina tras lesiones izquierdas, y la heminegligencia, tras lesiones derechas.',
  'Los trastornos de dibujo y construcción, o apraxia constructiva, indican daño parietal posterior de cualquiera de los dos hemisferios.'],
 build(g){
  const KW=el('g',{style:'isolation:isolate'},g),K1=makeBack(KW,{x:800,y:330,s:.82,reg:'pa',base:0}),K2=makeBack(KW,{x:800,y:330,s:.82,reg:'oc',base:0,noImg:1});
  const lI=txt(g,640,120,'Izquierdo',30,WHITE,'middle',900),lD=txt(g,960,120,'Derecho',30,WHITE,'middle',900);
  const c0=card(g,800,640,620,130,'Síndrome de Balint-Holmes',['parietal y occipital, en ambos lados'],RED,36,26);
  const cL=card(g,250,330,400,160,'Apraxia ideomotora',['lesiones izquierdas'],ORB,32,26),cR=card(g,1350,330,400,160,'Heminegligencia',['lesiones derechas'],AMY,32,26);
  const C3=el('g',{},g);txt(C3,800,575,'Apraxia constructiva',40,HIP,'middle',900);
  const m=el('g',{transform:'translate(560 650) scale(1.1)'},C3);IC.cube(m,WHITE);txt(C3,560,730,'modelo',24,MUTE,'middle',700);
  const pc=el('g',{transform:'translate(1040 650) scale(1.1)'},C3);el('path',{d:'M-30 -6L-2 -28L24 -12V18L-6 30Z M-30 -6L4 10 M10 4V36',fill:'none',stroke:HIP,'stroke-width':5,'stroke-linejoin':'round'},pc);txt(C3,1040,730,'copia',24,MUTE,'middle',700);
  const arw=el('path',{d:'M660 650H930M910 636L930 650L910 664',fill:'none',stroke:MUTE,'stroke-width':4},C3);
  return(lt,A)=>{
    op(lI,ease(lt/.6));op(lD,ease(lt/.6));const pul=.7+.3*Math.abs(Math.sin(lt*4));
    const b=A.i===0||A.i===2?pul:.3;K1.set(-1,A.i===1?pul:b,A.i===1?ORB:RED);K1.set(1,A.i===1?pul:b,A.i===1?AMY:RED);
    K2.set(-1,A.i===0?pul:A.i===2?.2:.1,RED);K2.set(1,A.i===0?pul:A.i===2?.2:.1,RED);
    op(c0,A.i===0?ease((A.st(0)-.4)/.6):0);op(cL,A.i===1?ease(A.st(1)/.5):0);op(cR,A.i===1?ease((A.st(1)-1.8)/.5):0);
    op(C3,A.i===2?ease(A.st(2)/.6):0);
  };
}},
{name:'Cuerpo calloso',segs:[
  'En el centro está el cuerpo calloso, la mayor estructura de sustancia blanca,',
  'que une los dos hemisferios para que trabajen coordinados,',
  'con entre 200 y 300 millones de axones.'],
 build(g){
  const K=makeBack(g,{x:800,y:380,s:1.05,reg:'all',base:0});
  const F=el('g',{},g),paths=[];
  for(let i=0;i<9;i++){const y=330+i*9,dip=60+i*4;const p=el('path',{d:`M${560+i*6} ${y+50}C${650} ${y-dip} ${950} ${y-dip} ${1040-i*6} ${y+50}`,fill:'none',stroke:i%2?'#e9e4ff':'#c9c2ff','stroke-width':5,'stroke-linecap':'round',opacity:.9},F);paths.push(p)}
  const band=el('path',{d:'M600 330C700 260 900 260 1000 330',fill:'none',stroke:CC,'stroke-width':40,opacity:.25,filter:'url(#glow)'},F);
  const P1=pulses(F,paths[2],3,'#ffd98a',7),P2=pulses(F,paths[6],3,SKY,7);
  const t=txt(g,800,95,'Cuerpo calloso',52,CC,'middle',900);
  const lI=txt(g,400,390,'Izquierdo',34,WHITE,'middle',900),lD=txt(g,1200,390,'Derecho',34,WHITE,'middle',900);
  const n=el('g',{},g);const num=txt(n,800,660,'',64,HIP,'middle',900);txt(n,800,705,'de axones',30,WHITE,'middle',800);
  return(lt,A)=>{
    op(t,ease(lt/.6));K.set(-1,A.i===1?.55+.3*Math.sin(lt*3):.15,A.i===1?FR:PA);K.set(1,A.i===1?.55+.3*Math.sin(lt*3+3):.15,A.i===1?FR:PA);
    if(K.img)K.img.setAttribute('opacity',f(1-.45*ease(A.i===0?A.st(0)/1:1)));
    op(F,A.i===0?ease((A.st(0)-.8)/1):1);P1(lt,.4,A.i>=1?1:0);P2(lt+.5,-.4+1,A.i>=1?1:0);op(lI,A.i>=1?1:0);op(lD,A.i>=1?1:0);
    op(n,A.i===2?ease((A.st(2)-.3)/.6):0);const k=A.i===2?ease((A.st(2)-.3)/2.4):0;num.textContent=k<.99?Math.round(200*k)+' millones':'200–300 millones';
  };
}},
{name:'Fascículos',segs:[
  'Los fascículos cerebrales, también llamados tractos de sustancia blanca, son conjuntos de axones neuronales mielinizados',
  'que conectan distintas regiones del cerebro y del sistema nervioso central para transmitir información.',
  'Actúan como las «autopistas» que permiten que distintas áreas trabajen en red en lugar de forma aislada.'],
 build(g){
  const G1=el('g',{},g);const ax=[];
  for(let i=0;i<7;i++){const y=380+i*22;const d=`M330 ${y}C600 ${y-120} 1000 ${y-120} 1270 ${y}`;el('path',{d,fill:'none',stroke:'#6f7fc0','stroke-width':4},G1);ax.push(el('path',{d,fill:'none',stroke:'#f3f0ff','stroke-width':12,'stroke-dasharray':'46 10','stroke-linecap':'round',opacity:.9},G1))}
  const nA=node(G1,250,440,'Región\nA','',FR,80),nB=node(G1,1350,440,'Región\nB','',PA,80);
  const lm=el('g',{},G1);leader(lm,[800,300],[800,200],WHITE);txt(lm,800,185,'axones con mielina',32,WHITE,'middle',900);
  const pp=pulses(G1,ax[3],4,'#ffd98a',9);
  const G2=el('g',{},g);const B=makeBrain(G2,{x:800,y:420,s:1});
  const pts=['fr','pa','te','oc'].map(k=>B.w(...PT[k]));const links=[[0,1],[1,3],[0,2],[2,3],[1,2],[0,3]].map(([a,b],i)=>{const p=arc(G2,pts[a],pts[b],i%2?.25:-.25,{stroke:'#ffd98a','stroke-width':6,'stroke-linecap':'round',opacity:.85});return pulses(G2,p,2,'#fff',8)});
  const t2=txt(G2,800,95,'«Autopistas» del cerebro: trabajo en red',44,WHITE,'middle',900);
  const t=txt(G1,800,95,'Fascículos cerebrales',52,WHITE,'middle',900);
  return(lt,A)=>{
    op(G1,A.i<2?1:0);op(t,ease(lt/.6));op(lm,A.i===0?ease((A.st(0)-2)/.6):0);
    ax.forEach((a,i)=>op(a,A.i===0?ease((A.st(0)-.5-i*.25)/.5):1));pp(lt,.35,A.i===1?1:0);op(nA,A.i===1?1:.35);op(nB,A.i===1?1:.35);
    op(G2,A.i===2?ease(A.st(2)/.6):0);B.all(.55);links.forEach((l,i)=>l(lt+i*.3,.4,1));
  };
}},
{name:'Tractos',segs:[
  'Varios tractos unen el parietal con el frontal.',
  'El fascículo longitudinal superior es el más voluminoso,',
  'con tres ramas: atención espacial, planificación motora e integración visuomotora.',
  'El fascículo arqueado une Wernicke y Broca, para el lenguaje.',
  'El fronto-occipital superior pasa bajo el cuerpo calloso.',
  'Y el cíngulo lo rodea, hasta el precúneo y el temporal medial.'],
 build(g){
  const B=makeBrain(g,{x:800,y:440,s:1.12});const I=inside(B);
  const sl=[0,1,2].map(i=>draw(B.inner,`M${-250+i*10} ${-150+i*45}C${-120} ${-205+i*45} ${60} ${-200+i*45} ${170-i*10} ${-130+i*45}`,['#9df0c8','#6ad6a5','#3fb985'][i],14-i*2));
  const arq=draw(B.inner,'M135 12C205 -20 185 -95 105 -92C20 -88 -90 -60 -205 -12',WER,14);
  const ffo=draw(B.inner,'M250 -60C170 -30 20 -20 -90 -40C-150 -52 -190 -75 -225 -100','#a7b8ff',12);
  const cing=draw(B.inner,CINGD+'C120 70 60 75 20 70','#ffd98a',14);
  const wer=el('circle',{cx:135,cy:12,r:16,fill:WER,filter:'url(#glow)'},B.inner),bro=el('circle',{cx:-205,cy:-12,r:16,fill:BROCA,filter:'url(#glow)'},B.inner);
  const lw=el('g',{},g),[wx,wy]=B.w(135,12),[bx,by]=B.w(-205,-12);txt(lw,wx+40,wy+110,'Wernicke',34,WER,'start',900);leader(lw,[wx+8,wy+18],[wx+40,wy+80],WER);txt(lw,bx-20,by+110,'Broca',34,BROCA,'end',900);leader(lw,[bx-6,by+18],[bx-30,by+80],BROCA);
  const T=[['Fascículo longitudinal superior','el más voluminoso: parietal ↔ frontal','#6ad6a5'],['Ramas FLS I, II y III','atención espacial · planificación motora · integración visuomotora','#9df0c8'],['Fascículo arqueado','Wernicke ↔ Broca: lenguaje',WER],['Fascículo fronto-occipital superior','bajo el cuerpo calloso: parietal y occipital ↔ frontal dorsolateral','#a7b8ff'],['Cíngulo','rodea el cuerpo calloso: frontal medial ↔ precúneo y temporal medial','#ffd98a']].map(([a,b,c])=>{const q=el('g',{},g);txt(q,800,80,a,44,c,'middle',900);txt(q,800,122,b,28,WHITE,'middle',700);return q});
  const bl=el('g',{},g);[['I',-150],['II',-105],['III',-60]].forEach(([n,y],i)=>{const p=B.w(175-i*10,y+20);txt(bl,p[0]+40,p[1]+10,'FLS '+n,30,['#9df0c8','#6ad6a5','#3fb985'][i],'start',900)});
  const t0=txt(g,800,90,'Tractos entre el parietal y el frontal',46,WHITE,'middle',900);
  return(lt,A)=>{
    B.all(.12);const see=ease(lt/1.2);seeThrough(B,see);op(I.g,.6);op(I.cing,0);op(I.cc,A.i===4||A.i===5?1:.45);op(I.fib,A.i===4||A.i===5?1:.3);
    B.set('fr',A.i===0?.7:.2);B.set('pa',A.i===0?.7:.2);op(t0,A.i===0?1:0);
    sl.forEach((s,i)=>s.set(A.i===1?ease((A.st(1)-.4)/2):A.i===2?1:A.i>2?1:0,A.i===1||A.i===2?(A.i===2?(.4+.6*(Math.floor(A.st(2)/1.6)%3===i?1:0)):1):.25));
    arq.set(A.i===3?ease((A.st(3)-.4)/2):A.i>3?1:0,A.i===3?1:.25);op(wer,A.i===3?1:A.i>3?.3:0);op(bro,A.i===3?1:A.i>3?.3:0);op(lw,A.i===3?ease((A.st(3)-1)/.5):0);
    ffo.set(A.i===4?ease((A.st(4)-.6)/2.2):A.i>4?1:0,A.i===4?1:.25);cing.set(A.i===5?ease((A.st(5)-.4)/2.6):0);
    op(T[0],A.i===1?ease(A.st(1)/.5):0);op(T[1],A.i===2?ease(A.st(2)/.5):0);
    T.slice(2).forEach((q,i)=>op(q,A.i===i+3?ease(A.st(i+3)/.5):0));op(bl,A.i===2?ease(A.st(2)/.6):0);
  };
}},
{name:'En suma',segs:[
  'En suma, el parietal transforma lo que sentimos en un mapa de nuestro cuerpo y del entorno que nos rodea.'],tail:5.5,
 build(g){
  el('circle',{cx:800,cy:430,r:320,fill:'url(#gPa)'},g);
  const B=makeBrain(g,{x:800,y:420,s:.72});
  const ic=[[420,300,'hand',HIP],[420,520,'eye',OC],[1180,300,'joint',SKY],[1180,520,'target',PA]].map(([x,y,i,c])=>chip(g,x,y,i,'',c));
  const t1=txt(g,800,770,'El lóbulo parietal',72,'#eafff4','middle',900);
  return(lt,A)=>{B.all(.15);B.set('pa',.8+.2*Math.sin(lt*3));ic.forEach((c,i)=>op(c,ease((lt-.5-i*.6)/.6)));op(t1,ease((lt-A.d(0)-.3)/1))};
}},
];
