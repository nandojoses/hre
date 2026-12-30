"use strict";
{
const $=(s,r=document)=>r.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const mezcla=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fecha=t=>new Date(t).toLocaleDateString('es-US',{day:'numeric',month:'long',year:'numeric'});
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const SEG=90, PRACT=['Lección','Práctica','Caso','En el sitio','Examen'];

/* ---------- persona y guardado ---------- */
let P=null;                       // {c,nombre,puesto,maestro,dias,firmas,pend}
const clave=c=>'hre-crew-'+c;
const diaDe=n=>(P.dias[n]??={sec:0,q:[],campo:[]});
const ped=new Map();              // un envío a la vez por día
function estado(t){$('#estado').textContent=t}
async function llamar(o){
 const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),25000);
 try{const r=await fetch(API,{method:'POST',body:JSON.stringify(o),signal:ctl.signal});if(!r.ok)throw Error('red');return await r.json()}finally{clearTimeout(tm)}
}
function juntar(a,b){             // une lo del aparato con lo de la oficina sin perder nada
 if(!a)return b;if(!b)return a;
 const q=[...a.q||[]];for(const x of b.q||[]){const i=q.findIndex(y=>y.at===x.at);if(i<0)q.push(x);else if(x.ok!=null)q[i]=x}
 q.sort((x,y)=>x.at-y.at);
 return {...a,...b,op:Math.min(a.op||Infinity,b.op||Infinity)||0,sec:Math.max(a.sec||0,b.sec||0),q,campo:[...new Set([...a.campo||[],...b.campo||[]])],j:Math.max(a.j||0,b.j||0),vid:{...a.vid,...b.vid},caso:a.caso??b.caso,lec:a.lec||b.lec,resp:(b.resp?.at||0)>=(a.resp?.at||0)?b.resp||a.resp:a.resp,pasa:!!(a.pasa||b.pasa)};
}
function guardar(n,ev){
 if(!P)return;const d=diaDe(n);d.ult=Date.now();if(ev)(P.pend[n]??=[]).push({at:Date.now(),t:ev});else P.pend[n]??=[];
 ls.set(clave(P.c),P);
 if(!API){estado('Vista previa');return}
 enviar(n);
}
async function enviar(n){
 if(!API||!P||ped.get(n))return;ped.set(n,1);const yo=P,evs=(yo.pend[n]||[]).slice();estado('Guardando…');let bien=false;
 try{const r=await llamar({a:'guardar',c:yo.c,d:n,p:yo.dias[n],e:evs});
  if(!r.ok)throw Error(r.error||'x');bien=true;
  const resto=yo.pend[n].slice(evs.length);if(r.firmas)yo.firmas=r.firmas;
  if(resto.length)yo.pend[n]=resto;else delete yo.pend[n];
  ls.set(clave(yo.c),yo);if(P===yo)estado('Guardado ✓')
 }catch(e){if(P===yo)estado('Sin señal. Se guarda en este teléfono.')}
 ped.delete(n);if(bien&&P===yo&&yo.pend[n])enviar(n);
}
const reintentar=()=>{if(P&&API)for(const n of Object.keys(P.pend))enviar(n)};
addEventListener('online',reintentar);setInterval(reintentar,45000);

async function entrar(c){
 c=c.trim().toUpperCase();const loc=ls.get(clave(c));let r;
 try{r=await llamar({a:'entrar',c})}catch(e){
  if(loc){P=loc;ls.set('hre-crew-yo',c);estado('Sin señal. Se guarda en este teléfono.');return}
  throw Error('No hay conexión. Revise su señal e intente otra vez.')}
 if(!r.ok)throw Error(r.error||'No encontramos ese código. Revíselo o llame a la oficina: '+TELEFONO);
 const dias={};for(let n=1;n<=10;n++){const x=juntar(loc?.dias?.[n],r.dias?.[n]);if(x)dias[n]=x}
 P={c,nombre:r.nombre,puesto:r.puesto,maestro:!!r.maestro,dias,firmas:r.firmas||{},pend:loc?.pend||{}};
 ls.set('hre-crew-yo',c);ls.set(clave(c),P);estado('Guardado ✓');reintentar();
}
const paso=n=>!!P?.dias[n]?.pasa, abierto=n=>!API||P?.maestro||n===1||paso(n-1);

/* ---------- lectura en voz alta ---------- */
const voz={ok:'speechSynthesis' in window,
 leer(t,b){speechSynthesis.cancel();const vs=speechSynthesis.getVoices(),v=vs.find(x=>/es[-_](US|MX|419)/i.test(x.lang))||vs.find(x=>/^es/i.test(x.lang));
  this.b=b;b.textContent='Parar';b.dataset.on=1;const fin=()=>{if(this.b===b)this.parar()};
  t.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x);u.lang=v?.lang||'es-US';if(v)u.voice=v;u.rate=.95;if(i===t.length-1)u.onend=fin;speechSynthesis.speak(u)})},
 parar(){if(!this.ok)return;speechSynthesis.cancel();if(this.b){this.b.textContent='Escuchar la lección';delete this.b.dataset.on;this.b=null}}};

/* ---------- portada ---------- */
function techo(){
 const W=1000,f=(k,x,y)=>[x+(500-x)*k*.22,y];let s='';
 for(let i=0;i<10;i++){
  const n=i+1,fila=i<5?0:1,c=i%5,y1=fila?70:215,y2=fila?209:354,h=y=>(354-y)/354;
  const px=(u,y)=>{const m=h(y)*150;return 40+m+u*(920-2*m)};
  const a=c/5+.004,b=(c+1)/5-.004,d=`M${px(a,y1)} ${y1}L${px(b,y1)} ${y1}L${px(b,y2)} ${y2}L${px(a,y2)} ${y2}Z`;
  const ok=paso(n),ab=P?abierto(n):n===1,cx=(px(a,(y1+y2)/2)+px(b,(y1+y2)/2))/2,cy=(y1+y2)/2;
  const col=ok?'#c8963e':ab&&P?'#6d675c':'#46433d',ink=ok?'#1b1a18':'#f3f0ea';
  let tab='';for(let k=1;k<4;k++){const u=a+(b-a)*k/4;tab+=`M${px(u,y1+(y2-y1)*.45)} ${y1+(y2-y1)*.45}L${px(u,y2)} ${y2}`}
  s+=`<a href="#dia-${n}" aria-label="Día ${n}: ${esc(DIAS[i].t)}${ok?', aprobado':''}"><path d="${d}" fill="${col}"/><path d="${tab}" stroke="#1e1e1c" stroke-width="3" opacity=".55" fill="none"/><text x="${cx}" y="${cy-8}" text-anchor="middle" fill="${ink}">Día ${n}</text>${ok?`<text x="${cx}" y="${cy+32}" text-anchor="middle" fill="${ink}">✓</text>`:''}</a>`;
 }
 return `<svg class="techo" viewBox="0 0 1000 560" role="group" aria-label="Su techo: un shingle por cada día"> <path d="M770 60V0h64v60" fill="#7a4a34" transform="translate(-30 20)"/><path d="M180 58H820L826 72H174Z" fill="#c8963e"/>${s}
 <rect x="26" y="354" width="948" height="16" fill="#e8e3d8"/><rect x="80" y="370" width="840" height="190" fill="#b9a88a"/><path d="M80 408H920M80 446H920M80 484H920M80 522H920" stroke="#a4937a" stroke-width="3"/>
 <rect x="455" y="410" width="90" height="150" fill="#5b3524"/><circle cx="530" cy="490" r="5" fill="#c8963e"/>
 ${[170,300,620,750].map(x=>`<rect x="${x}" y="410" width="84" height="88" fill="#fff"/><rect x="${x+7}" y="417" width="70" height="74" fill="#f6d68b"/><path d="M${x+42} 417v74M${x+7} 454h70" stroke="#fff" stroke-width="5"/>`).join('')}</svg>`;
}
function inicio(){
 const hechos=P?DIAS.filter(d=>paso(d.n)).length:0,sig=DIAS.find(d=>!paso(d.n));
 app.innerHTML=`<div class="portada"><div><div>${P?`<h1>${hechos===10?'Techo completo, ':'Hola, '}${esc(P.nombre.split(' ')[0])}</h1><p>${hechos===10?'Pasó los diez días.':`Lleva ${hechos} de 10 días. Cada día que aprueba pone un shingle en su techo.`}</p>${sig?`<p><a class="btn" style="display:inline-block;text-decoration:none" href="#dia-${sig.n}">${P.dias[sig.n]?'Seguir con':'Empezar'} el día ${sig.n}</a></p>`:''}`:
 `<h1>Entrenamiento del crew</h1><p>Diez días para aprender el trabajo: seguridad, tear-off, instalación, reparación y limpieza.</p><form class="entrar"><label for="cod">Escriba el código que le dio la oficina</label><input id="cod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" required><button class="btn">Entrar</button><p class="err" role="alert"></p></form>`}</div>${techo()}</div></div>
 <div class="centro">${[0,1].map(s=>`<h2 class="sem">Semana ${s+1}: ${s?'el oficio':'seguridad y bases'}</h2><ul class="dias">${DIAS.slice(s*5,s*5+5).map(d=>{
  const x=P?.dias[d.n],ab=P&&abierto(d.n),t=x?.pasa?(P.firmas[d.n]?'Aprobado y firmado':'Aprobado. Falta la firma del supervisor'):x?'En progreso':ab?'Listo para empezar':P?`Se abre al aprobar el día ${d.n-1}`:'',
  c=x?.pasa?'ok':'va',i=`<img src="img/${d.img}" alt="" loading="lazy"${d.pos?` style="object-position:${d.pos}"`:''}><div class="tx"><b>Día ${d.n}. ${d.t}</b><span>${d.s} · ${d.min} min</span>${t?`<span class="st ${c}">${t}</span>`:''}</div>`;
  return `<li>${ab?`<a href="#dia-${d.n}">${i}</a>`:`<div class="d ${P?'cerrado':''}">${i}</div>`}</li>`}).join('')}</ul>`).join('')}
 ${P&&DIAS.every(d=>paso(d.n)&&P.firmas[d.n])?`<div class="const"><p>Highest Roofing & Exteriors</p><h2>Constancia de entrenamiento</h2><p>${esc(P.nombre)} completó los diez días del entrenamiento del crew, con examen aprobado y firma del supervisor en cada día.</p><p>${fecha(P.dias[10].q.find(q=>q.pasa)?.at||Date.now())}</p></div><button class="btn sec fin" id="imp">Imprimir</button>`:''}
 <div class="nota"><h3>Antes de subir a un techo</h3><p>Esta página enseña, pero no reemplaza la práctica con su supervisor. No suba a ningún techo hasta que él firme los días 2 y 3.</p>${P?'<p>Aquí se guarda su nombre, el tiempo en cada lección, sus respuestas y sus resultados. La oficina los puede ver.</p>':''}</div></div>`;
 $('#salir').hidden=!P||!API;$('#imp')?.addEventListener('click',()=>print());
 $('.entrar')?.addEventListener('submit',async e=>{e.preventDefault();const b=$('.entrar .btn'),er=$('.entrar .err');b.disabled=true;b.textContent='Entrando…';er.textContent='';
  try{await entrar($('#cod').value);ruta()}catch(x){er.textContent=x.message;b.disabled=false;b.textContent='Entrar'}});
}

/* ---------- lección ---------- */
const fig=([f,t],c='')=>`<figure class="${c}"><button data-f="${f}" data-t="${esc(t)}" aria-label="Ver foto grande: ${esc(t)}"><img src="img/${f}" alt="${esc(t)}"></button><figcaption>${t}</figcaption></figure>`;
const lista=(t,a)=>`<${t}>${a.map(x=>`<li>${x}</li>`).join('')}</${t}>`;
const entera=f=>/partes|capas|abc|letrero|boot/.test(f)?'entera':'';
function bloque(b){
 let h=`<section><h2>${b.h}</h2>`;
 if(b.nums)h+=`<div class="nums">${b.nums.map(n=>`<div><b>${n[0]}</b>${n[1]}</div>`).join('')}</div>`;
 if(b.img)h+=fig(b.img,entera(b.img[0]));if(b.imgs)h+=`<div class="gal">${b.imgs.map(i=>fig(i)).join('')}</div>`;
 if(b.p)h+=b.p.map(x=>`<p>${x}</p>`).join('');if(b.ul)h+=lista('ul',b.ul);if(b.ol)h+=lista('ol',b.ol);
 if(b.tabla)h+=`<dl>${b.tabla.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join('')}</dl>`;
 if(b.si)h+=`<div class="sino"><div class="s"><b>Sí</b>${lista('ul',b.si)}</div><div class="n"><b>No</b>${lista('ul',b.no)}</div></div>`;
 if(b.alto)h+=`<p class="alto">${b.alto}</p>`;if(b.ej)h+=`<p class="ej"><b>En nuestro trabajo:</b> ${b.ej}</p>`;
 if(b.video)h+=`<div class="video" data-v="${b.video}"></div>`;
 if(b.enl)h+=b.enl.map(v=>`<div class="enl"><a href="https://www.facebook.com/share/r/${v[0]}/" target="_blank" rel="noopener">${v[1]}</a><p>${v[2]}</p><details><summary>${v[3]}</summary><p>${v[4]}</p></details></div>`).join('')+'<p class="cont">Los videos se abren en Facebook y están en inglés. Si le pide entrar a una cuenta, cierre esa ventana y siga viendo.</p>';
 return h+'</section>';
}
const texto=d=>[`Día ${d.n}. ${d.t}. ${d.meta}`,...d.leccion.flatMap(b=>[b.h.replace(/<[^>]+>/g,'')+'.',...(b.nums||[]).map(n=>n[0].replace(' : ',' a ')+': '+n[1]+'.'),...(b.p||[]),...(b.ul||[]),...(b.ol||[]).map((x,i)=>(i+1)+'. '+x),...(b.tabla||[]).map(t=>t[0]+': '+t[1]+'.'),...(b.si?['Sí: '+b.si.join('. '),'No: '+b.no.join('. ')]:[]),...(b.enl||[]).map(v=>v[1]+'. '+v[2]),...(b.alto?[b.alto]:[]),...(b.ej?[b.ej]:[])])];

/* ---------- día ---------- */
let D=null,X=null,enExamen=null,tic=0;
function verDia(n){
 D=DIAS[n-1];X=diaDe(n);if(!X.op){X.op=Date.now();guardar(n,'Abrió el día '+n)}
 app.innerHTML=`<div class="dcab"><div><a href="#">← Todos los días</a><h1>Día ${n}. ${D.t}</h1><p>${D.s}</p></div></div><nav class="pasos" aria-label="Partes del día"><div>${PRACT.map((p,i)=>`<button data-p="${i}">${p}</button>`).join('')}</div></nav><div class="hoja"></div>`;
 app.querySelectorAll('.pasos button').forEach(b=>b.onclick=()=>{if(enExamen&&!enExamen.fin)return;ir(+b.dataset.p)});
 ir(X.pasa?0:X.campo.length||X.caso!=null?3:X.j!=null?2:X.lec?1:0,true);
}
function marcas(k){const h=[X.lec,X.j!=null,X.caso!=null&&(!D.abierta||!!X.resp),X.campo.length===D.campo.length,X.pasa];app.querySelectorAll('.pasos button').forEach((b,i)=>{b.classList.toggle('hecho',!!h[i]);i===k?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')})}
function ir(k,prim){
 voz.parar();apagar();const h=$('.hoja');h.innerHTML='';[verLec,verJuego,verCaso,verCampo,verExamen][k](h);marcas(k);
 if(!prim)scrollTo(0,$('.dcab').offsetHeight+$('.barra').offsetHeight);
}
const seguir=(h,k,t)=>{const f=el('div','fin'),b=el('button','btn',t||'Seguir: '+PRACT[k]);b.onclick=()=>ir(k);f.append(b);h.append(f);return b};
function verLec(h){
 h.innerHTML=`<div class="meta"><b>Al final de hoy va a:</b> ${D.meta.charAt(0).toLowerCase()+D.meta.slice(1)}</div>${voz.ok?'<p><button class="btn sec" id="oir">Escuchar la lección</button></p>':''}${D.leccion.map(bloque).join('')}`;
 h.querySelectorAll('.video').forEach(v=>verVideo(v,v.dataset.v));
 const o=$('#oir');if(o)o.onclick=()=>o.dataset.on?voz.parar():voz.leer(texto(D),o);
 const b=seguir(h,1,'Ya la leí. Ir a la práctica');b.addEventListener('click',()=>{if(!X.lec){X.lec=true;guardar(D.n);marcas(1)}},true);
}
document.addEventListener('click',e=>{const b=e.target.closest('figure button');if(!b)return;const d=$('#foto');$('img',d).src='img/'+b.dataset.f;$('img',d).alt=b.dataset.t;$('p',d).textContent=b.dataset.t;d.showModal()});
$('#foto').addEventListener('click',e=>{if(e.target.tagName!=='IMG')$('#foto').close()});

/* ---------- videos con paradas ---------- */
let yt=null,vivos=[];                    // reproductores abiertos en esta pantalla
const apagar=()=>{vivos.forEach(v=>v());vivos=[]};
const cargarYT=()=>yt||(yt=new Promise((ok,no)=>{const mal=()=>{yt=null;no()};if(window.YT?.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=el('script');s.src='https://www.youtube.com/iframe_api';s.onerror=mal;document.head.append(s);setTimeout(()=>window.YT?.Player||mal(),9000)}));
function verVideo(c,k){
 const v=VIDEOS[k],dia=D.n,mio=X,N=v.p.length,min=Math.max(1,Math.round((v.a-v.de)/60)),url=`https://www.youtube.com/watch?v=${v.id}&t=${v.de}s`;
 const g=()=>mio.vid?.[k];
 function portada(){
  c.innerHTML='';c.append(el('b','vt',v.t),el('p','cont',`${v.por} · ${min} min · se detiene ${N} veces para preguntarle`));
  if(g()?.f)c.append(el('p','st ok',`Ya lo vio: ${g().b} de ${N} bien a la primera`));
  if(v.dob){const p=el('p','dob');p.innerHTML='Para oírlo en español, toque el engrane del video, después <b>Pista de audio</b> y <b>Español (US)</b>. Normalmente solo lo hace la primera vez.';c.append(p)}else c.append(el('p','dob','Este video no tiene voz. Solo mire.'));
  const b=el('button','btn',g()?.f?'Ver otra vez':'Ver el video');b.onclick=abrir;c.append(b);
 }
 async function abrir(){
  voz.parar();apagar();c.innerHTML='';const caja=el('div','yt'),hueco=el('div'),q=el('div','vq');caja.append(hueco);c.append(el('b','vt',v.t),caja,q);q.append(el('p','cont','Abriendo el video…'));
  let i=0,bien=0,pl=null,iv=0,alto=false,muerto=false;const cerrar=()=>{if(muerto)return;muerto=true;clearInterval(iv);try{pl?.destroy()}catch(e){}};
  vivos.push(()=>{cerrar();if(c.isConnected)portada()});
  const cuenta=()=>{q.innerHTML='';q.append(el('p','cont',i<N?`Pregunta ${i+1} de ${N} más adelante. Ponga atención.`:'Ya contestó todo. Vea el final.'))};
  const listo=()=>{cerrar();const antes=g();(mio.vid??={})[k]={b:Math.max(bien,antes?.b||0),f:1};guardar(dia,`Video “${v.t}”: ${bien} de ${N} bien a la primera`);portada()};
  function parada(luego){
   const [t,x,ops,w]=v.p[i],o=mezcla(ops),ok=o.indexOf(ops[0]);let pr=true;alto=true;q.innerHTML='';q.append(el('p','cont',`Pregunta ${i+1} de ${N}`),el('p','preg',x));const z=el('div','ops'),m=el('div');q.append(z,m);
   o.forEach((s,j)=>{const b=el('button','op',s);b.onclick=()=>{m.innerHTML='';const si=j===ok;b.classList.add(si?'ok':'no');b.disabled=true;aviso(m,si,si?w:'Intente otra vez.',si?'Correcto.':'Todavía no.');
    if(si){if(pr)bien++;z.querySelectorAll('button').forEach(y=>y.disabled=true);i++;const n=el('button','btn',luego&&i>=N?'Terminar':'Seguir');n.onclick=()=>{alto=false;luego?luego():(cuenta(),pl.playVideo())};m.append(n);n.scrollIntoView({block:'nearest'})}pr=false};z.append(b)});
   if(!luego){const r=el('button','btn sec','Ver otra vez esta parte');r.onclick=()=>{alto=false;const d=i?v.p[i-1][0]:v.de;q.innerHTML='';q.append(el('p','cont','Repitiendo esta parte…'));pl.seekTo(Math.max(d,t-45),true);pl.playVideo()};q.append(r)}
   q.scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  function sinVideo(){                   // sin reproductor: enlace y las mismas preguntas
   if(muerto)return;cerrar();caja.remove();c.querySelector('.vq').before(Object.assign(el('p'),{innerHTML:`El video no se pudo abrir aquí. <a href="${url}" target="_blank" rel="noopener">Ábralo en YouTube</a>, véalo hasta el minuto ${mmss(v.a)} y conteste abajo.`}));
   const sig=()=>i<N?parada(sig):listo();sig();
  }
  try{await cargarYT()}catch(e){return sinVideo()}
  if(muerto||!c.isConnected)return;
  pl=new YT.Player(hueco,{videoId:v.id,width:'100%',height:'100%',playerVars:{hl:'es-US',cc_lang_pref:'es',playsinline:1,rel:0,fs:0,start:v.de},events:{onReady:()=>{cuenta();pl.playVideo()},onError:sinVideo}});
  iv=setInterval(()=>{
   if(muerto||!pl.getCurrentTime)return;const t=pl.getCurrentTime(),anda=pl.getPlayerState?.()===1;
   if(alto){if(anda)pl.pauseVideo();return}
   if(i<N&&t>=v.p[i][0]){pl.pauseVideo();if(t>v.p[i][0]+3)pl.seekTo(v.p[i][0],true);parada();return}
   if(i>=N&&(t>=v.a||pl.getPlayerState?.()===0)){pl.pauseVideo?.();listo()}
  },400);
 }
 portada();
}

/* ---------- juegos ---------- */
function verJuego(h){
 const js=[D.juego,D.juego2].filter(Boolean),r=[];
 js.forEach((j,i)=>{const s=el('section');s.innerHTML=`<h2>${j.t}</h2><p>${j.i}</p>`;const c=el('div','caja');s.append(c);h.append(s);
  JUEGOS[j.tipo](c,j,p=>{r[i]=p;if(r.filter(x=>x!=null).length===js.length){X.j=Math.max(X.j||0,Math.round(r.reduce((a,b)=>a+b)/js.length));guardar(D.n,'Práctica: '+X.j+'%');marcas(1)}})});
 seguir(h,2);
}
const aviso=(c,ok,t,b)=>{const r=el('div','res '+(ok?'ok':'no'));r.setAttribute('role','status');r.append(el('b',null,b||(ok?'Correcto.':'No.')),document.createTextNode(t));c.append(r);return r};
function cierre(c,ok,de,otra,fin){c.innerHTML='';c.append(el('div','nota-g',ok+' / '+de),el('p',null,ok===de?'Todo correcto.':'Repita la práctica para fijar lo que falló.'));const b=el('button','btn sec','Repetir la práctica');b.onclick=otra;c.append(b);fin(Math.round(100*ok/de))}
function serie(c,items,pinta,fin){          // una pregunta a la vez con respuesta inmediata
 let i=0,ok=0;const go=()=>{c.innerHTML='';if(i>=items.length)return cierre(c,ok,items.length,()=>serie(c,items,pinta,fin),fin);
  const n=el('div','cont');n.append(el('span',null,(i+1)+' de '+items.length));c.append(n);
  pinta(c,items[i],(bien,t)=>{if(bien)ok++;aviso(c,bien,t);const b=el('button','btn',i+1<items.length?'Siguiente':'Ver resultado');b.onclick=()=>{i++;go()};c.append(b);b.focus({preventScroll:true})})};go();
}
function opciones(c,ops,bien,cb,cls=''){const o=el('div','ops '+cls),bs=ops.map((t,i)=>{const b=el('button','op',t);b.onclick=()=>{bs.forEach(x=>x.disabled=true);bs[bien].classList.add('ok');if(i!==bien)b.classList.add('no');cb(i)};o.append(b);return b});c.append(o)}
const JUEGOS={
 'ordenar-si'(c,j,fin){serie(c,mezcla(j.items),(c,it,cb)=>{c.append(el('p','preg',it[0]));opciones(c,['Sí','No'],it[1]?0:1,i=>cb((i===0)===!!it[1],it[2]),'dos')},fin)},
 juzgar(c,j,fin){serie(c,j.items,(c,it,cb)=>{const im=el('img');im.src='img/'+it[0];im.alt=it[1];im.style.cssText='width:min(100%,320px);border-radius:12px;display:block;margin:10px 0';c.append(im);opciones(c,it[2],it[3],i=>cb(i===it[3],it[4]))},fin)},
 orden(c,j,fin){
  let k=0,err=0;c.innerHTML='';const ya=el('ol'),o=el('div','ops'),m=el('div');c.append(ya,o,m);
  mezcla(j.pasos).forEach(p=>{const b=el('button','op',p);b.onclick=()=>{m.innerHTML='';if(p===j.pasos[k]){k++;ya.append(el('li',null,p));b.remove();if(k===j.pasos.length)cierre2()}else{err++;aviso(m,false,k?`Después de “${j.pasos[k-1]}” va otro paso.`:'Hay un paso antes de ese.','Todavía no.')}};o.append(b)});
  function cierre2(){const p=Math.max(0,Math.round(100*(1-err/j.pasos.length)));aviso(c,true,err?`Terminó con ${err} ${err===1?'error':'errores'}.`:'Orden perfecto.');const b=el('button','btn sec','Repetir');b.onclick=()=>JUEGOS.orden(c,j,fin);c.append(b);fin(p)}
 },
 puntos(c,j,fin){serie(c,mezcla(j.pts),(c,it,cb)=>{c.append(el('p','preg',`Toque: ${it[3]}`));const m=el('div','mapa');const im=el('img');im.src='img/'+j.img;im.alt=j.alt;m.append(im);
  const bs=j.pts.map(p=>{const b=el('button',null,p[0]);b.style.left=p[1]+'%';b.style.top=p[2]+'%';b.onclick=()=>{bs.forEach(x=>x.disabled=true);const ok=p===it;b.style.background=ok?'#2f9e5c':'#d8442c';cb(ok,(ok?'':`Era la ${it[0]}. `)+it[3]+': '+it[4])};m.append(b);return b});c.append(m)},fin)},
 fotoerror(c,j,fin){
  c.innerHTML='';const m=el('div','mapa toca'),im=el('img'),s=el('p','cont'),r=el('div');im.src='img/'+j.img;im.alt=j.alt;m.append(im);const ya=new Set();let mal=0;const cta=()=>s.textContent=`Encontró ${ya.size} de ${j.pts.length}`;cta();
  const hallar=(i,ver)=>{if(ya.has(i))return;ya.add(i);const p=j.pts[i],b=el('button','hit',i+1);b.tabIndex=-1;b.style.left=p[0]+'%';b.style.top=p[1]+'%';m.append(b);aviso(r,!ver,p[4],(i+1)+'. '+p[3]);cta();if(ya.size===j.pts.length&&!ver)fin(Math.max(40,100-mal*10))};
  m.onclick=e=>{const q=im.getBoundingClientRect(),x=100*(e.clientX-q.left)/q.width,y=100*(e.clientY-q.top)/q.height;const hit=j.pts.map((p,i)=>[i,Math.hypot(x-p[0],(y-p[1])*q.height/q.width),p[2]]).filter(a=>a[1]<=a[2]&&!ya.has(a[0])).sort((a,b)=>a[1]-b[1])[0];if(hit)hallar(hit[0]);else{mal++;s.textContent=`Ahí no. Encontró ${ya.size} de ${j.pts.length}`}};
  const v=el('button','btn sec','Mostrar los que faltan');v.onclick=()=>{const n=ya.size;j.pts.forEach((_,i)=>hallar(i,true));if(n<j.pts.length)fin(Math.round(100*n/j.pts.length));v.remove()};c.append(m,s,r,v);
 },
 angulo(c,j,fin){serie(c,[[12,'casa de un piso'],[20,'casa de dos pisos'],[24,'casa alta']],(c,[L,t],cb)=>{
   c.append(el('p','preg',`Para una ${t}, la escalera trabaja a ${L} pies de largo. ¿Dónde va la base?`));const v=el('div');c.append(v);
   const lab=el('label'),sl=el('input');lab.htmlFor='base';sl.id='base';sl.type='range';sl.min=1;sl.max=12;sl.step=.5;sl.value=L===12?9:1.5;const pin=()=>{const b=+sl.value,k=11,H=Math.sqrt(L*L-b*b),x=330,y=300;
    v.innerHTML=`<svg viewBox="0 0 600 320" role="img" aria-label="Escalera con la base a ${b} pies de la pared"><rect y="300" width="600" height="20" fill="#7c8f5c"/><rect x="${x}" y="${y-H*k}" width="230" height="${H*k}" fill="#c9b897"/><path d="M${x-16} ${y-H*k}L${x+115} ${y-H*k-40}L${x+246} ${y-H*k}Z" fill="#46433d"/><g stroke="#b5661a" stroke-width="7" stroke-linecap="round"><path d="M${x-b*k} ${y}L${x+b*k*3/H*1} ${y-H*k-33}"/></g><path d="M${x-b*k} 312H${x}" stroke="#a32b18" stroke-width="4"/><text x="${x-b*k/2}" y="290" text-anchor="middle" font-size="22" font-weight="700" fill="#1b1a18">${b}</text></svg>`;lab.textContent=`Distancia de la base a la pared: ${b} pies`};pin();sl.oninput=pin;c.append(lab,sl);
   const b=el('button','btn','Revisar');b.onclick=()=>{b.remove();sl.disabled=true;const ok=Math.abs(sl.value-L/4)<=.5;cb(ok,`${L} dividido entre 4 son ${L/4} pies. ${ok?'La escalera queda firme.':+sl.value<L/4?'Muy cerca de la pared se va para atrás.':'Muy lejos de la pared se resbala.'}`)};c.append(b)},fin)},
 clavos(c,j,fin){
  const N=['Está bien','Hundido','Levantado','Chueco','Muy alto','Muy bajo'],W=['Derecho, al ras y en la zona marcada.','La cabeza rompió el shingle. Baje la presión.','La cabeza quedó arriba y va a romper el shingle de encima. Suba la presión o termínelo con martillo.','La cabeza entró de lado y corta el shingle. Ponga la pistola plana.','Quedó arriba de la zona. No agarra las dos capas.','Quedó en la parte que se ve. Ahí entra el agua.'];
  serie(c,mezcla([0,1,2,3,4,5,0]),(c,k,cb)=>{const y={4:52,5:176}[k]||112,dy={1:14,2:-16}[k]||0,rot=k===3?24:0;
   const v=el('div');v.innerHTML=`<svg viewBox="0 0 620 250" role="img" aria-label="Un clavo visto de frente y de lado"><rect width="620" height="250" fill="#e9e4da"/><rect x="16" y="30" width="330" height="190" fill="#4a463f"/><rect x="16" y="94" width="330" height="36" fill="#6d675c"/><path d="M16 94H346M16 130H346" stroke="#f3d28e" stroke-width="3" stroke-dasharray="10 6"/><path d="M98 148V220M181 148V220M264 148V220" stroke="#2c2a26" stroke-width="5"/><circle cx="181" cy="${y}" r="11" fill="#dfe3e6" stroke="#222" stroke-width="2"/><text x="24" y="88" fill="#f3d28e" font-size="22">Zona de clavos</text>
   <text x="380" y="26" font-size="22" fill="#1b1a18">De lado</text><rect x="370" y="112" width="234" height="22" fill="#4a463f"/><rect x="370" y="134" width="234" height="60" fill="#d3a868"/><text x="380" y="186" font-size="22" fill="#1b1a18">Madera</text>${k===1?'<path d="M466 112l6 16h30l6-16z" fill="#e9e4da"/>':''}<g transform="translate(487 ${112+dy}) rotate(${rot})"><rect x="-18" y="-7" width="36" height="7" fill="#8b949a" stroke="#222"/><rect x="-3.5" y="0" width="7" height="70" fill="#8b949a" stroke="#222"/></g></svg>`;c.append(v);opciones(c,N,k,i=>cb(i===k,(i===k?'':N[k]+'. ')+W[k]))},fin)}
};
function verCaso(h){
 const s=el('section'),k=D.caso;s.innerHTML=`<h2>${k.t}</h2><p class="preg">${k.x}</p>`;const c=el('div');s.append(c);h.append(s);
 const o=el('div','ops'),m=el('div');c.append(o,m);let pr=true;
 mezcla(k.o).forEach(([t,ok,w])=>{const b=el('button','op',t);b.onclick=()=>{m.innerHTML='';b.classList.add(ok?'ok':'no');b.disabled=true;aviso(m,ok,w,ok?'Buena decisión.':'Piénselo otra vez.');if(pr){pr=false;if(X.caso==null){X.caso=ok;guardar(D.n,'Caso: '+(ok?'bien a la primera':'eligió “'+t+'”'));marcas(2)}}if(ok)o.querySelectorAll('button').forEach(x=>x.disabled=true)};o.append(b)});
 if(D.abierta){const a=el('section');a.innerHTML=`<h2>Con sus palabras</h2><label class="preg" for="resp">${D.abierta}</label><p class="cont">Puede usar el micrófono de su teclado. No hay calificación automática: la oficina lee su respuesta.</p><textarea id="resp" rows="6" maxlength="1200"></textarea>`;
  const t=$('textarea',a),b=el('button','btn'),m=el('div');t.value=X.resp?.t||ls.get('hre-borr-'+P.c+D.n)||'';const pin=()=>{b.textContent=X.resp?'Guardar cambios':'Mandar respuesta';b.disabled=t.value.trim().length<15||t.value.trim()===X.resp?.t};pin();
  t.oninput=()=>{ls.set('hre-borr-'+P.c+D.n,t.value);pin()};b.onclick=()=>{X.resp={t:t.value.trim(),at:Date.now()};ls.del('hre-borr-'+P.c+D.n);guardar(D.n,'Contestó la pregunta abierta');m.innerHTML='';aviso(m,true,'La oficina la va a leer.','Respuesta guardada.');pin();marcas(2)};a.append(b,m);h.append(a)}
 seguir(h,3);
}
function verCampo(h){
 h.innerHTML=`<section><h2>Hoy en el sitio</h2><p>Haga esto con su líder. Marque lo que ya hizo. Él lo revisa y la oficina lo firma.</p><div class="campo">${D.campo.map((t,i)=>`<label><input type="checkbox" value="${i}" ${X.campo.includes(i)?'checked':''}><span>${t}</span></label>`).join('')}</div><div class="firma ${P.firmas[D.n]?'ok':''}">${P.firmas[D.n]?'<b>Firmado por el supervisor.</b> Buen trabajo.':'<b>Falta la firma del supervisor.</b> Puede tomar el examen mientras tanto.'}</div></section>`;
 h.querySelectorAll('input').forEach(i=>i.onchange=()=>{X.campo=[...h.querySelectorAll('input:checked')].map(x=>+x.value);const t=X.campo.length===D.campo.length;guardar(D.n,t?'Marcó toda la práctica en el sitio. Falta su firma':null);marcas(3)});
 seguir(h,4);
}

/* ---------- examen ---------- */
function preguntas(){const p=mezcla(D.quiz);if(!D.final)return p;const r=mezcla(DIAS.slice(0,9).flatMap(d=>d.quiz.map(q=>({...q,d:d.n}))));return mezcla([...p,...r.slice(0,14)])}
function verExamen(h){
 if(D.abierta&&!X.resp&&!P.maestro){h.innerHTML='<section><h2>Falta una respuesta</h2><p>Antes del examen, conteste la pregunta “Con sus palabras”.</p></section>';seguir(h,2,'Ir a la pregunta');return}
 const de=D.final?20:D.quiz.length,min=D.todo?de:Math.ceil(de*.8),u=X.q[X.q.length-1];
 h.innerHTML=`<section><h2>${D.final?'Examen final':'Examen del día'}</h2><div class="caja"><ul><li>${de} preguntas, ${mmss(de*SEG)} minutos.</li><li>${D.todo?'Hay que contestar todas bien. Es seguridad.':`Pasa con ${min} de ${de}.`}</li><li>Puede repetirlo las veces que necesite. La oficina ve cada intento.</li><li>Conteste usted solo, sin salir de esta página.</li></ul>${X.pasa?`<div class="res ok"><b>Ya aprobó este examen.</b>${fecha(X.q.find(q=>q.pasa).at)}</div>`:u?.ok!=null?`<div class="res no"><b>Último intento: ${u.ok} de ${u.de}.</b>Repase la lección y pruebe otra vez.</div>`:''}<button class="btn" id="ya">${X.q.length?'Tomar otra vez':'Empezar el examen'}</button></div></section>`;
 $('#ya').onclick=()=>examen(h,min);
}
function examen(h,min){
 const Q=preguntas(),t0=Date.now(),lim=Q.length*SEG,at={at:t0,de:Q.length,leyo:X.sec||0,fuera:0,fallo:[]};let i=0,ok=0;const vd=X,dia=D.n;
 X.q.push(at);guardar(dia,'Empezó el examen');enExamen=at;
 const vis=()=>{if(document.hidden&&!at.fin)at.fuera++};document.addEventListener('visibilitychange',vis);
 const parar=()=>{clearInterval(at.iv);document.removeEventListener('visibilitychange',vis)};at.parar=parar;
 const iv=setInterval(()=>{const r=lim-(Date.now()-t0)/1000,k=$('.reloj',h);if(k)k.textContent=mmss(r);if(r<=0)fin(true)},500);Object.defineProperty(at,'iv',{value:iv,enumerable:false});Object.defineProperty(at,'parar',{enumerable:false});
 function ver(){
  const q=Q[i],o=mezcla(q.a.map((_,k)=>k));h.innerHTML=`<div class="cont"><span>Pregunta ${i+1} de ${Q.length}</span><span class="reloj">${mmss(lim-(Date.now()-t0)/1000)}</span></div><h2 class="preg" tabindex="-1" style="font-family:inherit;margin-top:14px">${q.q}</h2>`;
  const z=el('div','ops');let s=null;const bs=o.map(k=>{const b=el('button','op',q.a[k]);b.onclick=()=>{s=k;bs.forEach(x=>x.classList.toggle('sel',x===b));c.disabled=false};z.append(b);return b}),c=el('button','btn','Contestar');c.disabled=true;h.append(z,c);
  c.onclick=()=>{const b=s===q.c;if(b)ok++;else at.fallo.push((q.d&&D.final?'Día '+q.d+': ':'')+q.q);bs.forEach((x,k)=>{x.disabled=true;x.classList.remove('sel');if(o[k]===q.c)x.classList.add('ok');else if(o[k]===s)x.classList.add('no')});c.remove();aviso(h,b,q.w);const n=el('button','btn',i+1<Q.length?'Siguiente pregunta':'Ver mi resultado');n.onclick=()=>{i++;i<Q.length?ver():fin()};h.append(n);n.scrollIntoView({block:'nearest'})};
  scrollTo(0,$('.dcab').offsetHeight+$('.barra').offsetHeight);
 }
 function fin(tiempo){
  if(at.fin)return;parar();at.fin=1;at.ok=ok;at.dur=Math.round((Date.now()-t0)/1000);at.pasa=ok>=min;if(tiempo)at.tiempo=1;const antes=vd.pasa;if(at.pasa)vd.pasa=true;
  guardar(dia,at.pasa?(antes?'Repitió y pasó':'PASÓ')+` el examen: ${ok} de ${Q.length}`:`No pasó el examen: ${ok} de ${Q.length}`);enExamen=null;marcas(4);
  h.innerHTML=`<section><div class="nota-g">${ok} / ${Q.length}</div><h2>${at.pasa?(D.final?'Terminó el entrenamiento':'Día aprobado'):tiempo?'Se acabó el tiempo':'Todavía no'}</h2><p>${at.pasa?(P.firmas[dia]?'Ya tiene la firma del supervisor.':'Ya puso otro shingle. Falta la firma del supervisor en la práctica.'):`Necesita ${min} de ${Q.length}. Repase la lección y pruebe otra vez.`}</p></section>`;
  if(at.fallo.length){const s=el('section');s.append(el('h3',null,'Repase esto'));const u=el('ul');at.fallo.forEach(t=>u.append(el('li',null,t)));s.append(u);h.append(s)}
  const f=el('div','fin'),a=el('button','btn',at.pasa?'Ver mi techo':'Volver a la lección'),b=el('button','btn sec','Tomar el examen otra vez');a.onclick=()=>at.pasa?location.hash='':ir(0);b.onclick=()=>ir(4);f.append(a,b);h.append(f);
 }
 ver();
}

/* ---------- tiempo y rutas ---------- */
setInterval(()=>{if(!D||!X||document.hidden||!P)return;X.sec=(X.sec||0)+5;if(++tic%12===0)guardar(D.n)},5000);
addEventListener('pagehide',()=>{if(D&&P)ls.set(clave(P.c),P)});
function ruta(){
 voz.parar();apagar();if(enExamen){enExamen.parar();enExamen=null}if(D&&P)guardar(D.n);D=X=null;
 const n=+(location.hash.match(/^#dia-(\d+)$/)||[])[1];
 if(P&&n>=1&&n<=10&&abierto(n)){verDia(n);$('#salir').hidden=true}else inicio();scrollTo(0,0);
}
addEventListener('hashchange',ruta);
$('#salir').onclick=()=>{ls.del('hre-crew-yo');P=null;estado('');location.hash='';inicio()};
(async()=>{
 if(!API){P=ls.get(clave('PREVIA'))||{c:'PREVIA',nombre:'Equipo',puesto:'',dias:{},firmas:{},pend:{}};estado('Vista previa')}
 else{const c=ls.get('hre-crew-yo');if(c)try{await entrar(c)}catch(e){}}
 ruta();
})();
}
