const LOBS=[['fr','Frontal',FR,[-190,-95]],['pa','Parietal',PA,[115,-150]],['te','Temporal',SKY,[-10,85]],['oc','Occipital',OC,[290,-20]]];
const SC_INTRO=[
{name:'Presentación',chapter:'Presentación',segs:[{d:5}],tail:0,build(g){
  el('circle',{cx:800,cy:400,r:340,fill:'url(#gAll)'},g);
  const B=makeBrain(g,{x:800,y:390,s:.85});
  const t1=txt(g,800,720,'Los lóbulos del cerebro',88,'#f2f4ff','middle',900),t2=txt(g,800,785,'Frontal · Parietal · Temporal · Occipital',38,MUTE,'middle',800);
  return lt=>{op(B.g,ease(lt/1));LOBS.forEach(([k],i)=>B.set(k,ease((lt-.6-i*.4)/.8)*(.8+.2*Math.sin(lt*3+i))));op(t1,ease((lt-1)/1));op(t2,ease((lt-1.8)/1))};
}},
{name:'Cuatro lóbulos',segs:[
  'La corteza del cerebro se divide en cuatro lóbulos en cada hemisferio:',
  'el frontal, el parietal, el temporal y el occipital.',
  'Cada uno tiene funciones propias, pero ninguno trabaja solo: se conectan entre sí todo el tiempo.',
  'Recorramos el cerebro, de adelante hacia atrás.'],
 build(g){
  const B=makeBrain(g,{x:800,y:420,s:1.1});
  const LP={fr:[330,200],pa:[1000,95],te:[520,700],oc:[1330,330]};
  const labs=LOBS.map(([k,n,c,p])=>{const q=el('g',{},g),a=B.w(...p);leader(q,a,LP[k],c);txt(q,LP[k][0],LP[k][1]-14,n,46,c,'middle',900);return q});
  const pts=LOBS.map(l=>B.w(...l[3]));const links=[[0,1],[1,3],[2,3],[0,2],[1,2]].map(([a,b],i)=>{const p=arc(g,pts[a],pts[b],i%2?.25:-.25,{stroke:'#ffd98a','stroke-width':5,'stroke-linecap':'round',opacity:.8});return{p,pu:pulses(g,p,2,'#fff',8)}});
  const route=el('path',{d:'M350 470L1300 470M1270 450L1300 470L1270 490',fill:'none',stroke:WHITE,'stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  const t0=txt(g,800,90,'Cuatro lóbulos en cada hemisferio',46,WHITE,'middle',900);
  return(lt,A)=>{
    op(t0,A.i===0?ease(A.st(0)/.6):0);
    LOBS.forEach(([k],i)=>{const v=A.i===0?.25+.2*Math.sin(lt*2+i):A.i===1?(ease((A.st(1)-.3-i*.9)/.5)):A.i===3?(Math.floor(A.st(3)*1.3)%4===i?.95:.3):.65;B.set(k,v);op(labs[i],A.i===1?ease((A.st(1)-.3-i*.9)/.5):A.i===2?.5:A.i===3?.7:0)});
    links.forEach(l=>{op(l.p,A.i===2?ease(A.st(2)/1):0);l.pu(lt,.45,A.i===2?1:0)});
    op(route,A.i===3?ease(A.st(3)/.8):0);
  };
}},
];
const SC_FINAL=[
{name:'Despedida',chapter:'Conclusión',segs:[
  'Hemos recorrido los cuatro lóbulos del cerebro:',
  'el frontal, que dirige la red; el parietal, que integra lo que sentimos y el espacio;',
  'el temporal, que une escuchar, sentir y recordar; y el occipital, que nos permite ver.',
  'Juntos, y conectados, hacen posible todo lo que pensamos, sentimos y hacemos.',
  '¡Gracias por acompañarnos!'],tail:5,
 build(g){
  el('circle',{cx:800,cy:380,r:340,fill:'url(#gAll)'},g);
  const B=makeBrain(g,{x:800,y:380,s:.8});
  const C=[['Frontal','dirige la red',FR,250,200],['Parietal','integra sensaciones y espacio',PA,1350,200],['Temporal','escuchar, sentir y recordar',SKY,250,560],['Occipital','nos permite ver',OC,1350,560]].map(([n,u,c,x,y])=>card(g,x,y,400,130,n,[u],c,38,24));
  const pts=LOBS.map(l=>B.w(...l[3]));const links=[[0,1],[1,3],[2,3],[0,2],[1,2],[0,3]].map(([a,b],i)=>{const p=arc(g,pts[a],pts[b],i%2?.25:-.25,{stroke:'#ffd98a','stroke-width':5,'stroke-linecap':'round',opacity:.85});return{p,pu:pulses(g,p,2,'#fff',8)}});
  const th=txt(g,800,90,'Los cuatro lóbulos',50,WHITE,'middle',900);
  const gr=txt(g,800,760,'¡Gracias!',96,'#f2f4ff','middle',900);
  return(lt,A)=>{
    op(th,A.i<3?ease(lt/.6):0);
    LOBS.forEach(([k],i)=>B.set(k,A.i===0?.6:A.i===1?(i<2?.9:.3):A.i===2?(i>=2?.9:.3):.75+.2*Math.sin(lt*3+i)));
    C.forEach((c,i)=>op(c,A.i===1?(i<2?ease((A.st(1)-i*2.5)/.5):0):A.i===2?(i<2?.6:ease((A.st(2)-(i-2)*2.8)/.5)):A.i===3?.6:A.i>3?.3:0));
    links.forEach(l=>{op(l.p,A.i>=3?ease(A.st(3)/1):0);l.pu(lt,.45,A.i>=3?1:0)});
    op(gr,A.i===4?ease((A.st(4)-.2)/.8):0);
  };
}},
];
