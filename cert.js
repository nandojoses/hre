/* Certificado: se dibuja aquí mismo y se baja como PDF o foto */
const ESCUELA={nombre:'Highest Roofing Academy',curso:'Roofing Basics 101',es:'Bases de techos 101'};
const CERT=(()=>{
 const W=2200,H=1700,ORO='#c69048',NEGRO='#000',GRIS='#545454',f=(p,s)=>`${p} ${s}px Montserrat,Arial,sans-serif`;   // colores y letra de la guía de marca
 const foto=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
 const cabe=(c,t,s,max,p)=>{do{c.font=f(p,s);if(c.measureText(t).width<=max)break;s-=2}while(s>30);return s};
 async function dibuja(d){
  try{await Promise.all([500,600,700,800].map(x=>document.fonts.load(x+' 40px Montserrat')))}catch(e){}
  const v=document.createElement('canvas');v.width=W;v.height=H;const c=v.getContext('2d'),X=790,A=W-X-150;
  const T=(t,x,y,p,s,col=NEGRO,al='left',sep=0)=>{c.font=f(p,s);c.fillStyle=col;c.textAlign=al;if('letterSpacing' in c)c.letterSpacing=sep+'px';c.fillText(t,x,y);if('letterSpacing' in c)c.letterSpacing='0px'};
  const banda=(x1,x2,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x1+230,0);c.lineTo(x2+230,0);c.lineTo(x2,H);c.lineTo(x1,H);c.fill()};   // todo con la misma inclinación
  c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle=NEGRO;c.fillRect(0,0,450,H);banda(200,430,NEGRO);banda(430,462,ORO);banda(478,486,'#a6a6a6');
  try{const i=await foto('img/logomark-dark.png');c.drawImage(i,104,96,330,330*i.height/i.width)}catch(e){}
  T('Highest',110,520,800,62,'#fff');T('Roofing',110,592,800,62,'#fff');T('Academy',110,664,800,62,ORO);
  T('Número',110,1498,500,27,'#a6a6a6');T(d.numero,110,1540,700,cabe(c,d.numero,34,285,700),'#fff');
  T('CERTIFICADO',X,262,800,124,NEGRO,'left',-2);T('de finalización',X,346,600,62,ORO);T('Certificate of Completion',X,400,500,32,GRIS);
  T('Se otorga a',X,566,500,38,GRIS);const s=cabe(c,d.nombre,132,A,800);T(d.nombre,X,714,800,s,NEGRO,'left',-1);
  for(let i=0;i<3;i++){c.fillStyle=ORO;c.beginPath();const x=X+i*62;c.moveTo(x+14,762);c.lineTo(x+64,762);c.lineTo(x+50,790);c.lineTo(x,790);c.fill()}
  T(`Aprobó todos los exámenes de ${ESCUELA.curso}`,X,886,700,42);
  T(`${d.modulos} módulos para el crew de ${d.crew}.`,X,948,500,34,GRIS);T('Escaleras y protección contra caídas, aprobadas con 100%.',X,998,500,34,GRIS);
  [['Fecha',d.fecha,X,760],['Promedio',d.promedio+'%',X+830,360]].forEach(([a,b,x,m])=>{c.fillStyle='#d9d9d9';c.fillRect(x,1092,m,3);T(a,x,1146,500,28,GRIS);T(b,x,1204,700,cabe(c,b,46,m,700))});
  c.fillStyle=NEGRO;c.fillRect(X,1424,760,3);c.fillRect(X+830,1424,360,3);
  if(d.caidas){T(d.caidas.n,X,1404,700,cabe(c,d.caidas.n,42,760,700));T(d.caidas.f,X+830,1404,700,cabe(c,d.caidas.f,42,360,700))}
  T('Le enseñó en persona la escalera y el arnés',X,1468,600,26,GRIS);T('Nombre y firma',X,1504,500,24,'#737373');T('Fecha',X+830,1468,600,26,GRIS);
  T('Highest Roofing & Exteriors  |  Harrisonburg, Virginia  |  (540) 560-9727',X,1608,500,25,'#737373');
  if(d.muestra){c.save();c.translate(X+640,H/2+30);c.rotate(-.42);c.globalAlpha=.1;T('MUESTRA',0,110,800,290,NEGRO,'center');c.restore()}
  return v;
 }
 const blob=(v,t,q)=>new Promise(o=>v.toBlob(o,t,q));
 async function pdf(v){                 // un PDF tamaño carta, acostado o parado, con la foto adentro
  const j=new Uint8Array(await (await blob(v,'image/jpeg',.92)).arrayBuffer()),e=new TextEncoder(),P=[],O=[];let n=0;const w=x=>{const b=typeof x==='string'?e.encode(x):x;P.push(b);n+=b.length},ob=(i,x)=>{O[i]=n;w(`${i} 0 obj\n${x}\nendobj\n`)},[A,B]=v.width>v.height?[792,612]:[612,792],q=`q ${A} 0 0 ${B} 0 0 cm /I Do Q`;
  w('%PDF-1.4\n');ob(1,'<</Type/Catalog/Pages 2 0 R>>');ob(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');ob(3,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${A} ${B}]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>`);ob(4,`<</Length ${q.length}>>\nstream\n${q}\nendstream`);
  O[5]=n;w(`5 0 obj\n<</Type/XObject/Subtype/Image/Width ${v.width}/Height ${v.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`);w(j);w('\nendstream\nendobj\n');
  const x=n;w('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(i=>String(O[i]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(P,{type:'application/pdf'});
 }
 const numero=(c,at)=>{let h=2166136261;for(const x of c+'|'+new Date(at).toISOString().slice(0,10))h=Math.imul(h^x.charCodeAt(0),16777619)>>>0;return 'HRA-'+new Date(at).getFullYear()+'-'+h.toString(36).toUpperCase().padStart(7,'0').slice(-5)};
 return {dibuja,blob,pdf,numero};
})();
