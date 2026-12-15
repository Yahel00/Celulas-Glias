const SC_TEMPORAL=[
{name:'Título',para:-1,segs:[{d:5}],tail:0,build(g){
  el('circle',{cx:400,cy:430,r:310,fill:'url(#gSky)'},g);
  const B=makeBrain(g,{x:400,y:420,s:.7,seed:4}),t1=txt(g,710,430,'El lóbulo temporal',86,'#e9f8ff','start',900),t2=txt(g,714,500,'Escuchar, sentir y recordar',46,SKY,'start',800);
  return lt=>{B.all(.18*ease(lt/1.5));B.set('te',ease((lt-.6)/1.6)*(.85+.15*Math.sin(lt*3)));op(B.g,ease(lt/1));op(t1,ease((lt-1)/1));op(t2,ease((lt-1.6)/1))};
}},
{name:'Dónde está',para:0,segs:[
  'El lóbulo temporal se ubica a ambos lados del cerebro,',
  'justo detrás de las sienes y a la altura de los oídos.'],
 build(g){
  const H=makeHead(g,{x:610,y:450,s:1.02,seed:6});
  const sienP=H.w(-185,-25),oidoP=H.w(105,45);
  const sien=el('g',{},g);el('circle',{cx:sienP[0],cy:sienP[1],r:16,fill:'none',stroke:HIP,'stroke-width':4},sien);txt(sien,sienP[0]-90,sienP[1]-60,'Sien',40,HIP,'middle',900);leader(sien,[sienP[0]-12,sienP[1]-14],[sienP[0]-70,sienP[1]-48],HIP);
  const oido=el('g',{},g);el('circle',{cx:oidoP[0],cy:oidoP[1],r:70,fill:'none',stroke:HIP,'stroke-width':4,'stroke-dasharray':'3 10','stroke-linecap':'round'},oido);txt(oido,oidoP[0]+40,oidoP[1]+120,'Oído',40,HIP,'start',900);
  const tc=H.w(-60,0),lbl=el('g',{},g);leader(lbl,tc,[880,690],SKY);txt(lbl,890,705,'Lóbulo temporal',42,SKY,'start',900);
  const BK=makeBack(g,{x:1300,y:330,s:.62}),bt=txt(g,1300,180,'Visto desde atrás',30,MUTE,'middle',800);
  const lL=txt(g,1150,520,'Izquierdo',30,SKY,'middle',800),lR=txt(g,1450,520,'Derecho',30,SKY,'middle',800);
  return(lt,A)=>{
    op(H.g,ease(lt/.8));H.brain.all(.12);
    const pul=.75+.25*Math.sin(lt*3.2);
    H.brain.set('te',ease((lt-.8)/1.2)*pul);op(lbl,ease((lt-1.2)/.8));
    const bv=ease((A.st(0)-1.6)/.8)*(A.i===0?1:1);op(BK.g,bv);op(bt,bv);op(lL,bv);op(lR,bv);
    BK.set(-1,ease((A.st(0)-2.2)/.8)*pul);BK.set(1,ease((A.st(0)-2.2)/.8)*pul);
    op(sien,from(A,1));op(oido,A.i<1?0:ease((A.st(1)-1.2)/.6));
  };
}},
{name:'Dos lados',para:0,segs:[
  'Aunque está presente en los dos hemisferios, cada lado tiene funciones propias:',
  'el izquierdo procesa el lenguaje, el habla y la memoria verbal,',
  'mientras que el derecho reconoce rostros, interpreta la música o el tono emocional y guarda recuerdos visuales;',
  'ambos comparten la audición básica y las emociones.'],
 build(g){
  const BK=makeBack(g,{x:800,y:330,s:1.05});
  const hL=txt(g,610,110,'Izquierdo',44,WHITE,'middle',900),hR=txt(g,990,110,'Derecho',44,WHITE,'middle',900),vb=txt(g,800,60,'(visto desde atrás)',26,MUTE,'middle',700);
  const L=[chip(g,150,250,'bubble','Lenguaje',SKY),chip(g,150,380,'mouth','Habla',SKY),chip(g,150,510,'book','Memoria\nverbal',SKY)];
  const R=[chip(g,1450,190,'face','Rostros',OC,'left'),chip(g,1450,310,'note','Música',OC,'left'),chip(g,1450,430,'tone','Tono\nemocional',OC,'left'),chip(g,1450,550,'photo','Recuerdos\nvisuales',OC,'left')];
  const S=[chip(g,690,640,'ear','Audición',HIP,'below'),chip(g,910,640,'heart','Emociones',AMY,'below')];
  const linkL=el('path',{d:'M330 380Q450 420 560 440',stroke:SKY,'stroke-width':4,'stroke-dasharray':'3 10',fill:'none','stroke-linecap':'round'},g);
  const linkR=el('path',{d:'M1270 380Q1150 420 1040 440',stroke:OC,'stroke-width':4,'stroke-dasharray':'3 10',fill:'none','stroke-linecap':'round'},g);
  return(lt,A)=>{
    op(hL,ease(lt/.8));op(hR,ease(lt/.8));op(vb,ease(lt/.8));
    const pul=.8+.2*Math.sin(lt*3);
    const vl=A.i===0?.45*ease(A.st(0)/1):A.i===1?pul:A.i===2?.35:pul;
    const vr=A.i===0?.45*ease(A.st(0)/1):A.i===2?pul:A.i===1?.35:pul;
    BK.set(-1,vl,SKY);BK.set(1,vr,A.i===2||A.i===3?mix(SKY,OC,A.i===2?.6:.3):SKY);
    L.forEach((c,i)=>op(c,A.i<1?0:(A.i===1?ease((A.st(1)-.3-i*.9)/.5):A.i===2?.4:.9)));
    R.forEach((c,i)=>op(c,A.i<2?0:(A.i===2?ease((A.st(2)-.3-i*1.3)/.5):.9)));
    op(linkL,A.i===1?ease(A.st(1)/.6):A.i===3?.5:0);op(linkR,A.i===2?ease(A.st(2)/.6):A.i===3?.5:0);
    S.forEach((c,i)=>op(c,A.i<3?0:ease((A.st(3)-.6-i*.9)/.5)));
  };
}},
{name:'Tres centros',para:0,segs:[
  'En su interior alberga tres centros clave:',
  'el área de Wernicke, que descifra el significado de las palabras;',
  'el hipocampo, que consolida recuerdos duraderos;',
  'y la amígdala, que genera respuestas de alerta emocional.'],
 build(g){
  const B=makeBrain(g,{x:740,y:380,s:1.02,seed:9});
  const [wx,wy]=B.w(150,-10),[hx2,hy]=B.w(40,85),[ax,ay]=B.w(-160,70);
  const gW=el('g',{},g);leader(gW,[wx+20,wy-20],[1130,190],WER);txt(gW,1140,180,'Área de Wernicke',44,WER,'start',900);txt(gW,1140,226,'descifra el significado',30,WHITE,'start',700);txt(gW,1140,262,'de las palabras',30,WHITE,'start',700);
  const word=el('g',{},g);txt(word,1290,350,'«casa»',36,WER,'middle',900);const hs=el('g',{transform:'translate(1290 420)'},word);el('path',{d:'M-34 0L0 -30L34 0V34H-34Z M-10 34V12H10V34',fill:'none',stroke:WER,'stroke-width':5,'stroke-linejoin':'round'},hs);
  const gH=el('g',{},g);leader(gH,[hx2,hy+20],[hx2+150,680],HIP);txt(gH,hx2+160,690,'Hipocampo',44,HIP,'start',900);txt(gH,hx2+160,732,'consolida recuerdos duraderos',30,WHITE,'start',700);
  const photos=[...Array(3)].map((_,i)=>{const pg=el('g',{},g);IC.photo(pg,HIP);return pg});
  const gA=el('g',{},g);leader(gA,[ax-10,ay+16],[ax-120,640],AMY);txt(gA,ax-130,680,'Amígdala',44,AMY,'middle',900);txt(gA,ax-130,722,'alerta emocional',30,WHITE,'middle',700);
  const glowA=el('circle',{cx:ax,cy:ay,r:80,fill:'url(#gRed)'},g);
  const t0=txt(g,800,90,'Tres centros clave',48,WHITE,'middle',900);
  return(lt,A)=>{
    B.all(.12);
    const see=A.i===0?ease(A.st(0)/1.2):1;
    B.set('te',.55);B.img.setAttribute('opacity',f(1-.35*see));
    op(t0,ease(lt/.8));
    op(B.wer,A.i<1?0:(A.i===1?.55+.35*Math.sin(lt*4):.6));op(gW,from(A,1));op(word,A.i===1?ease((A.st(1)-1.5)/.6):0);
    B.hipDraw(A.i<2?0:A.i===2?ease(A.st(2)/1.6):1);op(gH,from(A,2));
    photos.forEach((p,i)=>{const k=A.i===2?clamp((A.st(2)-.8-i*.7)/1.6):0;set(p,{transform:`translate(${f(lerp(1450-i*40,hx2,ease(k)))} ${f(lerp(430+i*90,hy,ease(k)))}) scale(${f(.8-.6*k)})`});op(p,A.i===2?Math.min(ease(k*4),1-ease((k-.8)/.2)):0)});
    const ap=A.i===3?.6+.4*Math.abs(Math.sin(lt*5)):A.i>3?.6:0;
    op(B.amy,A.i<3?0:ap);op(glowA,A.i===3?.5+.5*Math.abs(Math.sin(lt*5)):0);op(gA,from(A,3));
  };
}},
{name:'Cuando falla',para:1,segs:[
  'Cuando esta zona falla, los síntomas dependen del área afectada.',
  'Un daño en el hemisferio izquierdo suele causar afasia de Wernicke, afectando la comprensión del habla;',
  'si se lesiona el lado derecho o ambos, puede aparecer prosopagnosia, impidiendo reconocer rostros.'],
 build(g){
  const BK=makeBack(g,{x:800,y:300,s:.78});
  const hL=txt(g,640,120,'Izquierdo',34,WHITE,'middle',900),hR=txt(g,960,120,'Derecho',34,WHITE,'middle',900);
  const gA=el('g',{},g);
  txt(gA,300,200,'Afasia de Wernicke',44,RED,'middle',900);
  const bub=el('g',{transform:'translate(300 370) scale(3.6)'},gA);el('path',{d:'M-34 -26H34Q42 -26 42 -18V12Q42 20 34 20H-6L-22 34L-18 20H-34Q-42 20 -42 12V-18Q-42 -26 -34 -26Z',fill:'#0d1436',stroke:SKY,'stroke-width':2.2},bub);
  const words=['mesa','¿azul?','corre','sol','¿...?'].map((w,i)=>txt(gA,0,0,w,30,WHITE,'middle',800));
  txt(gA,300,545,'oye las palabras,',30,MUTE,'middle',700);txt(gA,300,582,'pero no las comprende',30,MUTE,'middle',700);
  const gP=el('g',{},g);
  txt(gP,1300,200,'Prosopagnosia',44,RED,'middle',900);
  const fb=[0,1,2].map(i=>{const fl=el('filter',{id:'fb'+i,x:'-30%',y:'-30%',width:'160%',height:'160%'},gP);return el('feGaussianBlur',{stdDeviation:0},fl)});
  const faces=[0,1,2].map(i=>{const fg=el('g',{transform:`translate(${1185+i*115} 350) scale(.2)`,filter:`url(#fb${i})`},gP);el('path',{d:'M40 -300C-150 -300 -270 -190 -280 -40L-298 10C-304 30 -300 40 -295 52L-338 118L-300 140L-305 168L-294 188L-305 205L-285 230C-280 270 -250 290 -200 290C-150 290 -100 282 -82 320L-66 420L150 420L160 300C250 250 310 150 310 0C310 -180 200 -300 40 -300Z',fill:'url(#gHead)'},fg);el('image',{href:IMG.head,x:-360,y:-320,width:700,height:760},fg);el('ellipse',{cx:-235,cy:-20,rx:16,ry:8,fill:'#cfe6ff',opacity:.8},fg);return fg});
  const qm=txt(gP,1300,470,'¿Quién es?',36,WHITE,'middle',900);
  txt(gP,1300,545,'no reconoce rostros,',30,MUTE,'middle',700);txt(gP,1300,582,'ni siquiera los conocidos',30,MUTE,'middle',700);
  const warn=txt(g,800,640,'los síntomas dependen del área afectada',34,HIP,'middle',800);
  return(lt,A)=>{
    op(hL,ease(lt/.8));op(hR,ease(lt/.8));
    const fl=.6+.4*Math.abs(Math.sin(lt*4));
    BK.set(-1,A.i===0?.5:A.i===1?fl:.55,A.i===1||A.i===2?RED:SKY);
    BK.set(1,A.i===0?.5:A.i===2?fl:.5,A.i===2?RED:SKY);
    op(warn,A.i===0?ease((A.st(0)-.8)/.6):0);
    op(gA,A.i<1?0:A.i===1?ease(A.st(1)/.6):.35);
    const SL=[[-85,-40],[70,-40],[-75,22],[80,22],[0,-8]];words.forEach((w,i)=>{const a=lt*1.1+i*1.7;set(w,{x:f(300+SL[i][0]+Math.cos(a)*7),y:f(380+SL[i][1]+Math.sin(a*1.3)*6)});op(w,A.i===1?.5+.5*Math.sin(lt*2+i):A.i>1?.4:0)});
    op(gP,from(A,2));
    const fade=A.i===2?ease((A.st(2)-1.2)/1.8):0;faces.forEach((x,i)=>{op(x,1-.35*fade);fb[i].setAttribute('stdDeviation',f(fade*45))});op(qm,A.i===2?ease((A.st(2)-2.6)/.6):0);
  };
}},
{name:'Alzheimer y epilepsia',para:1,segs:[
  'Además, el desgaste de su región interna se asocia con el Alzheimer temprano,',
  'y las alteraciones en cualquiera de los dos lados pueden provocar epilepsia temporal.'],
 build(g){
  const gl=el('g',{},g);
  const B=makeBrain(gl,{x:430,y:380,s:.72,seed:12});
  txt(gl,430,140,'Alzheimer temprano',44,HIP,'middle',900);
  const [hx2,hy]=B.w(20,60);
  const mems=[...Array(5)].map((_,i)=>{const pg=el('g',{transform:`translate(${hx2-200+i*100} ${hy+190}) scale(.7)`},gl);IC.photo(pg,HIP);return pg});
  const lab=txt(gl,430,700,'el hipocampo se desgasta y los recuerdos se borran',28,MUTE,'middle',700);
  const gr=el('g',{},g);
  const BK=makeBack(gr,{x:1180,y:330,s:.66});
  txt(gr,1180,140,'Epilepsia temporal',44,RED,'middle',900);
  const bolts=[[-1,-170],[1,170]].map(([s,dx])=>{const bg=el('g',{transform:`translate(${1180+dx} 420) scale(1.1)`},gr);return IC.bolt(bg,'#ffe066')});
  const eeg=el('path',{fill:'none',stroke:'#ffe066','stroke-width':4,'stroke-linejoin':'round'},gr);
  txt(gr,1180,700,'descargas eléctricas descontroladas',28,MUTE,'middle',700);
  return(lt,A)=>{
    B.all(.12);B.set('te',.45);
    const wear=A.i===0?ease((A.st(0)-1)/3):1;
    B.hipDraw(1,16-9*wear,mix(HIP,GRAY,wear));
    op(gl,A.i===0?ease(A.st(0)/.6):.4);
    mems.forEach((m,i)=>op(m,1-ease((wear*5-i*.8)/1.2)));op(lab,wear);
    op(gr,A.i<1?0:ease(A.st(1)/.6));
    const sp=Math.abs(Math.sin(lt*7)),sp2=Math.abs(Math.sin(lt*5.3+1));
    BK.set(-1,.4+.6*sp,RED);BK.set(1,.4+.6*sp2,RED);
    bolts.forEach((b,i)=>op(b,(i?sp2:sp)>.6?1:0));
    let d='';for(let x=0;x<=440;x+=5){const u=lt*3+x*.06,y=Math.sin(u)*8+(Math.sin(u*3.1)>0.75?-60*Math.sin(u*9):0)+Math.sin(u*7)*10;d+=(x?'L':'M')+f(960+x)+' '+f(590+y)}eeg.setAttribute('d',d);
  };
}},
{name:'Conexiones',para:2,segs:[
  'Para funcionar, el lóbulo temporal se conecta constantemente con el resto del cerebro:',
  'con el lóbulo frontal para producir el habla y enlazar emociones con decisiones;',
  'con el occipital para identificar caras;',
  'con el parietal para ubicar el origen de los sonidos,',
  'y de forma interna hacia el hipocampo para memorizar.'],
 build(g){
  const B=makeBrain(g,{x:800,y:400,s:1.05,seed:21});
  const T=B.w(...PT.te);
  const K=[['fr',FR,-.35,[330,150],'Frontal','habla y decisiones','end'],['oc',OC,.3,[1320,300],'Occipital','identificar caras','start'],['pa',PA,-.35,[1180,110],'Parietal','origen de los sonidos','start'],['hip',HIP,.6,[1080,700],'Hipocampo','memorizar','start']];
  const items=K.map(([k,c,bend,lp,n,u,anc])=>{
    const tgt=B.w(...PT[k]),pa=arc(g,T,tgt,bend,{stroke:c,'stroke-width':7,'stroke-linecap':'round',opacity:.9});
    const pu=pulses(g,pa,3,c,9),lg=el('g',{},g);txt(lg,lp[0],lp[1],n,44,c,anc,900);txt(lg,lp[0],lp[1]+40,u,30,WHITE,anc,700);
    return{k,c,pa,pu,lg};
  });
  const hub=el('circle',{cx:T[0],cy:T[1],r:20,fill:SKY,stroke:'#fff','stroke-width':3},g);
  return(lt,A)=>{
    B.set('te',.85+.15*Math.sin(lt*3));
    items.forEach((it,i)=>{
      const act=A.i===i+1,seen=A.i>i;
      if(it.k!=='hip')B.set(it.k,act?.85:A.i===0?.3+.2*Math.sin(lt*3+i):seen?.4:.18);
      const v=A.i===0?ease((A.st(0)-.8-i*.5)/.5)*.6:act?ease(A.st(i+1)/.5):seen?.35:0;
      op(it.pa,v);it.pu(lt,.55,act?1:A.i===0?.6*v:0);op(it.lg,act?ease(A.st(i+1)/.5):seen?.55:0);
    });
    B.hipDraw(A.i>=4?1:0,14);
  };
}},
{name:'Ondas',para:2,segs:[
  'Esta comunicación ocurre mediante ondas eléctricas:',
  'theta, de cuatro a ocho hercios, en la memoria;',
  'alfa, de ocho a doce, en la atención auditiva;',
  'beta, de trece a treinta, al procesar el lenguaje;',
  'y gamma, de treinta a cien hercios, para sincronizar rápidamente distintos lóbulos.'],
 build(g){
  const W=[['Theta','4–8 Hz','memoria',HIP,6,42],['Alfa','8–12 Hz','atención auditiva',SKY,10,34],['Beta','13–30 Hz','lenguaje',WER,20,24],['Gamma','30–100 Hz','sincroniza lóbulos',AMY,42,16]];
  const t0=txt(g,800,90,'Ondas eléctricas del cerebro',48,WHITE,'middle',900);
  const rows=W.map(([n,hz,u,c,fq,amp],i)=>{
    const y=200+i*140,rg=el('g',{},g);
    el('line',{x1:380,y1:y,x2:1180,y2:y,stroke:'#26305e','stroke-width':2},rg);
    txt(rg,110,y-4,n,46,c,'start',900);txt(rg,110,y+36,hz,30,MUTE,'start',800);
    const pth=el('path',{fill:'none',stroke:c,'stroke-width':5,'stroke-linejoin':'round','stroke-linecap':'round'},rg);
    const ul=txt(rg,1220,y+12,u,32,WHITE,'start',800);
    return{rg,pth,fq,amp,ul};
  });
  return(lt,A)=>{
    op(t0,ease(lt/.8));
    rows.forEach((r,i)=>{
      const act=A.i===i+1,v=A.i===0?ease((A.st(0)-.4-i*.4)/.5)*.7:act?1:A.i>i+1?.4:.25;
      op(r.rg,v);op(r.ul,act||A.i>i+1?1:0);
      let d='';const cyc=r.fq*.8;for(let x=0;x<=800;x+=3){const y=Math.sin((x/800*cyc-lt*r.fq*.12)*6.283)*r.amp*(act?1.15:1);d+=(x?'L':'M')+(380+x)+' '+f(200+i*140+y)}
      set(r.pth,{d,'stroke-width':act?6:4});
    });
  };
}},
{name:'Con el cuerpo',para:3,segs:[
  'Por último, su conexión con el cuerpo es directa:',
  'recibe señales del oído interno por el nervio auditivo,',
  'acelera el ritmo cardíaco y la respiración mediante la amígdala ante una emoción,',
  'y se coordina con el lóbulo frontal para mover la boca y hablar.'],
 build(g){
  const H=makeHead(g,{x:520,y:430,s:.98,seed:8});
  const bi=H.brain.inner;
  const coch=el('path',{fill:'none',stroke:HIP,'stroke-width':4,'stroke-linecap':'round'},H.g);
  {let d='';for(let k=0;k<=60;k++){const a=k*.3,r=16-k*.24;d+=(k?'L':'M')+f(58+Math.cos(a)*r)+' '+f(42+Math.sin(a)*r)}coch.setAttribute('d',d)}
  const nerve=el('path',{d:'M58 42C40 30 30 20 8 4',fill:'none',stroke:HIP,'stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'4 8'},H.g);
  const np=pulses(H.g,nerve,3,'#fff3c4',5);
  const ff=arc(bi,PT.te,PT.fr,-.3,{stroke:FR,'stroke-width':9,'stroke-linecap':'round'}),fp=pulses(bi,ff,3,'#fff',10);
  const neck=el('path',{d:'M420 408C640 600 900 560 1040 400',fill:'none',stroke:AMY,'stroke-width':5,'stroke-dasharray':'3 12','stroke-linecap':'round'},g);
  const npk=pulses(g,neck,3,AMY,8);
  const lab1=txt(g,120,170,'Nervio auditivo',38,HIP,'start',900),lab1b=txt(g,120,210,'oído interno → lóbulo temporal',28,WHITE,'start',700);
  const hg=el('g',{transform:'translate(1110 290)'},g),heart=el('g',{},hg);drawHeart(heart);
  const bpm=txt(g,1110,470,'',40,WHITE,'middle',900);
  const lg=el('g',{transform:'translate(1380 330)'},g),lungs=el('g',{},lg);
  drawLungs(lungs);
  const rr=txt(g,1380,470,'',32,WHITE,'middle',800);
  const lab2=txt(g,1245,135,'Amígdala → corazón y respiración',32,AMY,'middle',900);
  const lab3=txt(g,1100,640,'Temporal + frontal: mover la boca y hablar',34,FR,'middle',900);
  const hd=txt(g,800,90,'Conexión directa con el cuerpo',48,WHITE,'middle',900);
  return(lt,A)=>{
    H.brain.all(.15);
    H.brain.set('te',.85);
    op(hd,A.i===0?ease(A.st(0)/.6):0);
    const s1=A.i===1;op(coch,from(A,1));op(nerve,s1?1:A.i>1?.4:0);np(lt,.7,s1?1:0);op(lab1,s1?ease(A.st(1)/.5):0);op(lab1b,s1?ease((A.st(1)-.4)/.5):0);
    const s2=A.i===2,e2=s2?ease((A.st(2)-.6)/1.5):A.i>2?.6:0;
    op(H.brain.amy,A.i>=2?(s2?.6+.4*Math.abs(Math.sin(lt*5)):.6):0);
    op(neck,s2?1:0);npk(lt,.8,s2?1:0);op(lab2,s2?ease(A.st(2)/.5):0);
    const hr=70+45*e2,ph=lt*hr/60;const beat=Math.pow(Math.abs(Math.sin(ph*Math.PI)),8);
    set(heart,{transform:`scale(${(.95+.1*beat).toFixed(3)})`});op(hg,A.i<1?.35:A.i===2?1:.6);bpm.textContent=Math.round(hr)+' lpm';op(bpm,s2?1:A.i>2?.5:0);
    const br=14+10*e2;set(lungs,{transform:`scale(${(1+.08*Math.sin(lt*br/60*6.283)).toFixed(3)})`});op(lg,A.i<1?.35:s2?1:.6);rr.textContent=Math.round(br)+' resp/min';op(rr,s2?1:A.i>2?.5:0);
    const s3=A.i===3;H.brain.set('fr',s3?.85:.15);op(ff,s3?ease(A.st(3)/.5):0);fp(lt,.8,s3?1:0);op(lab3,s3?ease(A.st(3)/.5):0);
    set(H.mouth,{ry:f(s3?2+9*Math.abs(Math.sin(lt*8)):2)});
  };
}},
{name:'El puente',para:3,segs:['En suma, es el puente esencial entre escuchar, sentir y recordar.'],tail:5,
 build(g){
  el('circle',{cx:800,cy:500,r:300,fill:'url(#gSky)'},g);
  const B=makeBrain(g,{x:800,y:520,s:.6,seed:4});
  const bridge=el('path',{d:'M380 560Q800 -60 1220 560',fill:'none',stroke:SKY,'stroke-width':10,'stroke-linecap':'round'},g),bl=bridge.getTotalLength();
  const ic=[[380,560,'ear','Escuchar',HIP],[800,250,'heart','Sentir',AMY],[1220,560,'photo','Recordar',HIP]].map(([x,y,i,n,c])=>{const cg=el('g',{},g);chip(cg,x,y,i,'',c);txt(cg,x,i==='heart'?y-66:y+90,n,40,c,'middle',900);return cg});
  const t1=txt(g,800,770,'El lóbulo temporal',72,'#e9f8ff','middle',900);
  return(lt,A)=>{
    B.all(.15);B.set('te',.8+.2*Math.sin(lt*3));
    const k=ease(lt/3.5);set(bridge,{'stroke-dasharray':`${f(bl*k)} ${f(bl)}`});
    ic.forEach((c,i)=>op(c,ease((lt-.6-i*1)/.6)));
    op(t1,ease((lt-A.d(0)-.3)/1));
  };
}},
];


{const V=[3.612, 3.169, 5.552, 4.753, 7.029, 3.719, 2.532, 4.198, 3.201, 3.612, 4.305, 7.22, 6.678, 5.199, 5.026, 5.643, 5.329, 2.594, 3.101, 4.171, 3.616, 3.313, 3.883, 4.279, 5.546, 3.483, 4.471, 6.005, 4.246, 4.356];let k=0;SC_TEMPORAL.forEach(sc=>{const n=sc.segs.filter(x=>typeof x==='string').length;if(n)sc.voz=V.slice(k,k+n);k+=n});SC_TEMPORAL[0].chapter='El lóbulo temporal';}
