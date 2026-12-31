/* Certificado: se dibuja aquí mismo y se baja como PDF o foto */
const ESCUELA={nombre:'Highest Roofing Academy',curso:'Roofing Basics 101',es:'Bases de techos 101'};
const CERT=(()=>{
 const W=2200,H=1700,f=(p,s,t='Barlow Condensed')=>`${p} ${s}px '${t}','Arial Narrow',Arial,sans-serif`;
 const foto=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
 const shingles=(c,y,filas,alto)=>{const C=['#c8904b','#b98140','#d7a05e','#a87334'];for(let r=0;r<filas;r++)for(let k=-1;k<16;k++){c.fillStyle=C[(k*3+r*5+20)%4];c.fillRect(k*150+(r%2?75:0)+3,y+r*alto+3,144,alto-5)}};
 const cabe=(c,t,s,max,p='700')=>{do{c.font=f(p,s);if(c.measureText(t).width<=max)break;s-=4}while(s>40);return s};
 async function dibuja(d){
  try{await Promise.all(["700 90px 'Barlow Condensed'","500 40px Barlow","700 40px Barlow"].map(x=>document.fonts.load(x)))}catch(e){}
  const v=document.createElement('canvas');v.width=W;v.height=H;const c=v.getContext('2d'),T=(t,x,y,font,col='#1d1c1a',al='center')=>{c.font=font;c.fillStyle=col;c.textAlign=al;c.fillText(t,x,y)};
  c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#4d4842';c.fillRect(0,0,W,186);shingles(c,0,3,62);c.fillStyle='#4d4842';c.fillRect(0,H-124,W,124);shingles(c,H-124,2,62);
  c.fillStyle='#fff';c.beginPath();c.arc(W/2,214,176,0,7);c.fill();c.lineWidth=8;c.strokeStyle='#1d1c1a';c.beginPath();c.arc(W/2,214,160,0,7);c.stroke();
  try{c.drawImage(await foto('img/logomark.png'),W/2-122,86,244,244)}catch(e){}
  T(ESCUELA.nombre,W/2,470,f(700,64));T('CERTIFICADO DE FINALIZACIÓN',W/2,590,f(700,112));T('Certificate of Completion',W/2,648,f(500,42,'Barlow'),'#5b5750');
  T('Se otorga a',W/2,748,f(500,42,'Barlow'),'#5b5750');const s=cabe(c,d.nombre,170,1800);T(d.nombre,W/2,905,f(700,s),'#a5301c');
  c.fillStyle='#c8904b';c.fillRect(W/2-420,938,840,8);
  T(`por aprobar todos los exámenes de ${ESCUELA.curso}`,W/2,1024,f(700,46,'Barlow'));
  T(`${d.modulos} módulos para el crew de ${d.crew}, incluidos escaleras y protección contra caídas con 100%`,W/2,1084,f(500,38,'Barlow'),'#38352f');
  [['Fecha',d.fecha],['Promedio',d.promedio+'%'],['Número',d.numero]].forEach(([a,b],i)=>{const x=470+i*630;T(b,x,1220,f(700,cabe(c,b,64,560)));T(a,x,1264,f(500,32,'Barlow'),'#5b5750')});
  c.fillStyle='#1d1c1a';c.fillRect(250,1424,1100,4);c.fillRect(1450,1424,500,4);
  if(d.caidas){T(d.caidas.n,800,1408,f(700,50));T(d.caidas.f,1700,1408,f(700,50))}
  T('Quien le enseñó en persona la escalera y el arnés: nombre y firma',800,1470,f(500,30,'Barlow'),'#5b5750');T('Fecha',1700,1470,f(500,30,'Barlow'),'#5b5750');
  T('Highest Roofing & Exteriors · Harrisonburg, Virginia · (540) 560-9727',W/2,1540,f(500,30,'Barlow'),'#5b5750');
  if(d.muestra){c.save();c.translate(W/2,H/2);c.rotate(-.42);c.globalAlpha=.16;T('MUESTRA',0,130,f(700,520),'#a5301c');c.restore()}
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
