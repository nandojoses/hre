"use strict";   // se edita a mano
{
const $=(s,r=document)=>r.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const mezcla=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fecha=t=>new Date(t).toLocaleDateString('es-US',{day:'numeric',month:'long',year:'numeric'});
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const SEG=75, POR_EXAMEN=10, FINAL=20, MINIMO=80, VERDE=90;      // examen: segundos por pregunta, preguntas y notas

/* Idioma: lo escoge la oficina en la hoja (columna Language). La versión en inglés vive en la carpeta en/ y la hace herramientas/ingles.js */
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-l]');if(b){ls.set('hre-idioma',b.dataset.l);location.reload()}});
$('#salir').textContent='Salir';$('#avisa span').textContent='¿No entiende algo, o algo está mal?';$('#avisa button').textContent='Avisar a la oficina';$('#foto .btn').textContent='Cerrar';
const crewN=c=>({Ambos:'Ambos'})[c]||c;

/* ---------- persona y guardado ---------- */
let P=null;                       // {c,nombre,puesto,maestro,dias,firmas,pend}
const clave=c=>'hre-crew-'+c;
const diaDe=n=>(P.dias[n]??={sec:0,q:[],campo:[]});
function estado(t){$('#estado').textContent=t}
async function llamar(o){
 const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),40000);
 try{const r=await fetch(API,{method:'POST',body:JSON.stringify({l:IDIOMA,...o}),signal:ctl.signal});if(!r.ok)throw Error('red');return await r.json()}finally{clearTimeout(tm)}
}
function juntar(a,b){             // une lo del aparato con lo de la oficina sin perder nada. Las mismas reglas que join_ en google/Codigo.gs
 if(!a)return b;if(!b)return a;
 const q=[...a.q||[]],max=k=>Math.max(+a[k]||0,+b[k]||0),un=k=>[...new Set([...a[k]||[],...b[k]||[]])];for(const x of b.q||[]){const i=q.findIndex(y=>y.at===x.at);if(i<0)q.push(x);else if(x.ok!=null)q[i]=x}
 q.sort((x,y)=>x.at-y.at);const o={...a,...b,q,sec:max('sec'),op:Math.min(a.op||Infinity,b.op||Infinity)};if(o.op===Infinity)delete o.op;
 if(a.j!=null||b.j!=null)o.j=max('j');
 if(a.jp||b.jp)o.jp=[0,1].map(i=>{const x=a.jp?.[i],y=b.jp?.[i];return x==null?y??null:y==null?x:Math.max(x,y)});
 if(a.vis||b.vis)o.vis=un('vis');if(a.campo||b.campo)o.campo=un('campo');
 if(a.vio||b.vio){o.vio={...a.vio};for(const k in b.vio||{})o.vio[k]=Math.max(o.vio[k]||0,b.vio[k])}
 if(a.vid||b.vid)o.vid={...a.vid,...b.vid};
 if(a.caso!=null)o.caso=a.caso;if(a.casoOk||b.casoOk)o.casoOk=1;if(a.lec||b.lec)o.lec=true;if(a.pasa||b.pasa)o.pasa=true;
 const r=b.resp&&(b.resp.at||0)>=(a.resp?.at||0)?b.resp:a.resp;if(r)o.resp=r;return o;
}
/* Todo lo que hace la persona se anota aquí, en inglés, porque lo lee la oficina. Sale con el siguiente envío y se borra cuando la hoja contesta que ya lo tiene */
const anota=(q,d='',n=D?.n||0,mas={})=>{if(!P)return;const A=P.act??=[],at=Math.max(Date.now(),(P.ua||0)+1);P.ua=at;A.push({at,n,q,d:String(d).slice(0,300),...mas});const t=API?1500:400;if(A.length>t)P.act=A.slice(-t)};
const APARATO=(()=>{let x=ls.get('hre-aparato');if(!x){x=Math.random().toString(36).slice(2,12);ls.set('hre-aparato',x)}return x})();
let ocupado=0,reloj=0;
function guardar(n){
 if(!P)return;if(n)diaDe(n).ult=Date.now();P.pend[n]=1;ls.set(clave(P.c),P);
 if(!API){estado('Vista previa');return}
 estado('Guardando…');pide();
}
const pide=(ms=1500)=>{clearTimeout(reloj);reloj=setTimeout(manda,ms)};
const falta1=()=>Object.keys(P.pend).find(n=>+n===0||P.dias[n]&&DIAS[n-1]), paquete=(n,act)=>({a:'guardar',c:P.c,d:+n,p:+n?P.dias[n]:{},act,dv:APARATO,fot:P.fot});
async function manda(){            // un envío a la vez
 if(!API||!P||ocupado)return;const yo=P;let n=falta1();
 if(n==null)n=yo.act?.length?0:null;
 if(n==null){if(yo.certp)mandaCert(yo);return}
 ocupado=1;const act=(yo.act||[]).slice(0,300),fin=act.length?act[act.length-1].at:0;delete yo.pend[n];let bien=false;
 try{const r=await llamar(paquete(n,act));if(!r.ok)throw Error(r.error||'x');bien=true;
  const y=P?.c===yo.c?P:yo;y.act=(y.act||[]).filter(x=>x.at>fin);recibe(y,r);ls.set(clave(y.c),y);
  if(P===y&&falta1()==null&&!y.act.length)estado('Guardado ✓');
 }catch(e){const y=P?.c===yo.c?P:yo;y.pend[n]=1;ls.set(clave(y.c),y);if(P===y)estado('Sin señal. Se guarda en este teléfono.')}
 ocupado=0;if(bien&&P&&(falta1()!=null||P.act?.length||P.certp))pide(50);
}
const recibe=(y,r)=>{if(r.firmas)y.firmas=r.firmas;if(r.mas)y.mas=r.mas;if(r.enc)y.enc={...y.enc,...r.enc};for(const k in r.fot||{})(y.fot??={})[k]=Math.max(y.fot[k]||0,r.fot[k]||0)};
const reintentar=()=>{if(P&&API)manda()};
addEventListener('online',reintentar);setInterval(reintentar,45000);document.addEventListener('visibilitychange',()=>{if(document.hidden)reintentar()});

async function entrar(c){
 c=c.trim().toUpperCase();const loc=ls.get(clave(c));let r;
 try{r=await llamar({a:'entrar',c})}catch(e){
  if(loc){P=loc;ls.set('hre-crew-yo',c);estado('Sin señal. Se guarda en este teléfono.');return}
  throw Error('No hay conexión. Revise su señal e intente otra vez.')}
 if(!r.ok)throw Error(r.error||'No encontramos ese código. Revíselo o llame a la oficina: '+TELEFONO);
 const dias={};for(const n of new Set([...Object.keys(loc?.dias||{}),...Object.keys(r.dias||{})])){const x=juntar(loc?.dias?.[n],r.dias?.[n]);if(x)dias[n]=x}
 P={c,nombre:r.nombre,puesto:r.puesto,crew:r.crew,maestro:!!r.maestro,dias,firmas:r.firmas||{},pend:loc?.pend||{},act:loc?.act||[],ua:loc?.ua||0,enc:loc?.enc,fot:loc?.fot,certp:loc?.certp,certd:loc?.certd};recibe(P,r);
 if(!P.maestro&&todo()&&!P.certd)P.certp=1;
 ls.set('hre-crew-yo',c);
 if(r.lang&&r.lang!==IDIOMA&&!P.maestro){ls.set('hre-idioma',r.lang);if(ls.get('hre-idioma')===r.lang){anota('Signed in. Site changed to '+(r.lang==='en'?'English':'Spanish'));ls.set(clave(c),P);location.reload();return new Promise(()=>{})}}
 ls.set(clave(c),P);estado('Guardado ✓');reintentar();
}

const ver3=()=>!API||!!P?.maestro;
const CREWS=['Metal','Shingle','Ambos'];
const crew=()=>ver3()?ls.get('hre-crew-ver')||'Metal':CREWS.includes(P?.crew)?P.crew:'Shingle';
/* Módulos según el crew. El 10 siempre es el último */
const ORDEN={Metal:[1,2,3,4,5,6,7,14,16,15,10],Shingle:[1,2,3,4,5,6,7,8,9,10],Ambos:[1,2,3,4,5,6,7,8,9,14,16,15,10]};
const orden=()=>ORDEN[crew()], num=n=>orden().indexOf(n)+1, dia=n=>DIAS[n-1];
const NOM={14:'Standing seam',15:'TUFF-RIB con tornillos',10:'Limpieza y examen final'}, nom=n=>NOM[n]||dia(n).t;
const GRUPO=[['Seguridad','#a5301c',[2,3]],['Shingle','#7a4f2e',[8,9]],['Metal','#24606f',[14,16,15]],['Cierre','#24744a',[10]],['Techo','#2f5d7c',[4,5,6,7]],['Empiece aquí','#8a5f1c',[1]]];
const grupo=n=>GRUPO.find(g=>g[2].includes(n));
const mias=()=>orden().map(dia);
const nota=n=>{const h=(P?.dias[n]?.q||[]).filter(q=>q.ok!=null);return h.length?Math.max(...h.map(q=>Math.round(100*q.ok/q.de))):null};
const tono=(x,n)=>x==null?'':n&&x<minimo(n)?'r':x>=VERDE?'g':x>=MINIMO?'y':'r';
/* Seguridad (escaleras y arnés): 100% y 3 intentos. Si se acaban, la oficina da más */
const seguro=n=>!!dia(n).todo, minimo=n=>seguro(n)?100:MINIMO, TRES=3;
/* Repaso anual: las notas de seguridad valen un año desde la última vez que pasó. Al vencerse, vuelve a tener 3 intentos */
const ANO=365*864e5, ultimo=n=>Math.max(0,...(P?.dias[n]?.q||[]).filter(q=>q.pasa).map(q=>q.at)), vence=n=>seguro(n)&&ultimo(n)?ultimo(n)+ANO:0, repaso=n=>!!vence(n)&&Date.now()>vence(n);
const cual=n=>repaso(n)?n+'-'+new Date(vence(n)).getUTCFullYear():n;
const quedan=n=>TRES*(1+(P?.mas?.[cual(n)]||0))-(P?.dias[n]?.q||[]).filter(q=>!repaso(n)||q.at>vence(n)).length, trancado=n=>seguro(n)&&(!paso(n)||repaso(n))&&quedan(n)<=0;
const paso=n=>nota(n)!=null&&nota(n)>=minimo(n)||!!P?.dias[n]?.pasa;
const antes=n=>orden()[orden().indexOf(n)-1];
const abierto=n=>orden().includes(n)&&(ver3()||paso(n)||!antes(n)||paso(antes(n)));
const chip=(x,n)=>x==null?'<span class="chip">Sin nota</span>':`<span class="chip ${tono(x,n)}">${x}%</span>`;
const PARTES=n=>[['lec','Lección'],['jue','Práctica'],['cas','Caso real'],['exa',n===10?'Examen final':'Examen']];
/* 0 = sin empezar, 1 = empezada, 2 = completa. Una parte solo está completa cuando se hizo todo lo que trae */
const estadoDe=(n,k)=>{const x=P?.dias[n]||{},d=dia(n);
 if(k==='lec')return x.lec?2:(x.vis||[]).length?1:0;
 if(k==='jue')return x.j!=null?2:(x.jp||[]).some(v=>v!=null)?1:0;
 if(k==='cas'){const a=!!(x.casoOk||x.caso),b=!d.abierta||!!x.resp;return a&&b?2:x.caso!=null||x.resp?1:0}
 return paso(n)?2:(x.q||[]).length?1:0};
const hecha=(n,k)=>estadoDe(n,k)===2, faltan=n=>PARTES(n).filter(p=>p[0]!=='exa'&&!hecha(n,p[0]));
const avance=n=>{const p=PARTES(n);return Math.round(100*p.reduce((a,x)=>a+estadoDe(n,x[0]),0)/(2*p.length))};
const sigue=()=>{const n=orden().find(n=>PARTES(n).some(p=>!hecha(n,p[0])));return n?[n,PARTES(n).find(p=>!hecha(n,p[0]))]:null};

/* ---------- lectura en voz alta ---------- */
const voz={ok:'speechSynthesis' in window,
 leer(t,b){speechSynthesis.cancel();const vs=speechSynthesis.getVoices(),v=vs.find(x=>/es[-_](US|MX|419)/i.test(x.lang))||vs.find(x=>/^es/i.test(x.lang));
  this.b=b;b.textContent='Parar';b.dataset.on=1;const fin=()=>{if(this.b===b)this.parar()};
  t.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x);u.lang=v?.lang||'es-US';if(v)u.voice=v;u.rate=AJ().voz;if(i===t.length-1)u.onend=fin;speechSynthesis.speak(u)})},
 parar(){if(!this.ok)return;speechSynthesis.cancel();if(this.b){this.b.textContent='Escuchar';delete this.b.dataset.on;this.b=null}}};


/* ---------- marco ---------- */
const AJ=()=>({letra:1,voz:.95,...ls.get('hre-ajustes')}), poner=()=>{app.style.zoom=AJ().letra};
const sigla=()=>P.nombre.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const NAV=[['','Inicio','M3 11l9-8 9 8v10h-6v-6H9v6H3z'],['modulos','Módulos','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],['notas','Notas','M5 3h14v18H5zM8 8h8M8 12h8M8 16h5'],['glosario','Glosario','M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 15l6 6']];
function menu(){
 const N=[['cuenta','Cuenta',''],...NAV,...(P&&ver3()?[['guia','Guía','M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z']]:[]),...(!API?[['oficina','Oficina','M3 4h18v16H3zM3 9h18M9 9v11']]:[])],h=location.hash.slice(1),a=h.startsWith('m-')?'modulos':h==='fotos'?'glosario':h.startsWith('semana-')?'':h;
 $('#menu').innerHTML=P?N.map(([k,t,d])=>`<a href="#${k}"${k===a?' aria-current="page"':''}>${d?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`:`<i class="avatar">${esc(sigla())}</i>`}<span>${t}</span></a>`).join(''):'';
 const I=$('#idi')||$('.arriba').appendChild(Object.assign(el('div'),{id:'idi'}));I.hidden=!P||!ver3();   // el idioma, abajo en la barra: solo oficina y vista previa
 if(!I.hidden)I.innerHTML=`<span>Idioma</span><div role="group" aria-label="Idioma">${[['es','ES','Español'],['en','EN','English']].map(([l,t,n])=>`<button data-l="${l}" lang="${l}" aria-label="${n}" title="${n}" aria-pressed="${l===IDIOMA}">${t}</button>`).join('')}</div>`;
 document.body.classList.toggle('fuera',!P);$('#avisa').hidden=!P;
}
const escoge=()=>ver3()?`<div class="ver" role="group" aria-label="Crew"><span>Vista previa del crew:</span>${CREWS.map(c=>`<button data-c="${c}" aria-pressed="${c===crew()}">${crewN(c)}</button>`).join('')}</div><div class="ver enfono" role="group" aria-label="Idioma"><span>Idioma:</span>${[['es','Español'],['en','English']].map(([l,t])=>`<button data-l="${l}" lang="${l}" aria-pressed="${l===IDIOMA}">${t}</button>`).join('')}</div>`:'';
const conEscoge=f=>app.querySelectorAll('.ver [data-c]').forEach(b=>b.onclick=()=>{ls.set('hre-crew-ver',b.dataset.c);f()});

/* ---------- inicio ---------- */
/* Arriba de Inicio: foto real del crew (guía de marca: fotos auténticas, nada de dibujos ni de catálogo) y una barra por módulo */
const FOTO={trabajo:['img/obra-arnes.jpg','Un compañero del crew, con arnés, pone underlayment en un techo'],Metal:['img/metal-casa.jpg','Techo de standing seam terminado'],Shingle:['img/casa2.jpg','Techo de shingles terminado']};
const portadaF=k=>{const [f,t]=FOTO[k]||FOTO.Metal;return `<div class="foto"><img src="${f}" alt="${t}"></div>`};
const barras=()=>{const s=sigue()?.[0];return `<ol class="barras" aria-label="Sus módulos">${orden().map(n=>{const ok=paso(n),t=`Módulo ${num(n)}: ${nom(n)}. ${ok?'Aprobado':abierto(n)?'Abierto':'Todavía cerrado'}`,c=ok?'si':n===s?'va':'';return `<li>${abierto(n)?`<a href="#m-${n}" class="${c}" aria-label="${t}" title="${nom(n)}"><b>${num(n)}</b></a>`:`<span role="img" aria-label="${t}" title="${nom(n)}"><b>${num(n)}</b></span>`}</li>`}).join('')}</ol>`};
const foto=n=>`img/${dia(n).img}`;
function inicio(){
 if(!P)return entrada();
 const M=orden(),ok=M.filter(paso).length,s=sigue(),fin=ok===M.length;
 app.innerHTML=`<section class="cielo"><div class="ancho"><div class="hola"><h1>${fin?'Terminó, ':'Hola, '}${esc(P.nombre.split(' ')[0])}</h1><p>${fin?'Aprobó todos los módulos. Aquí está su certificado.':`Lleva ${ok} de ${M.length} módulos. Cada uno que aprueba llena una barra.`}</p>${s&&!fin?`<a class="btn" href="#m-${s[0]}/${s[1][0]}">${ok||s[1][0]!=='lec'?'Seguir':'Empezar'}: ${s[1][1].toLowerCase()} del módulo ${num(s[0])}</a>`:''}${barras()}</div></div>${portadaF(fin?crew():'trabajo')}</section>
 <div class="ancho">${escoge()}${avisoRepaso()}${fin?certificado():''}${bienvenida()}<div class="panel"><div>${fin?semana1():''}<h2 class="tit">Sus módulos</h2><ul class="tarjetas">${M.map(n=>{const a=abierto(n),v=avance(n),x=nota(n);return `<li class="${a?'':'cerrado'}" style="--c:${grupo(n)[1]}">${a?`<a href="#m-${n}">`:'<div>'}<span class="im"><img src="${foto(n)}" alt="" loading="lazy"></span><span class="tx"><small>${grupo(n)[0]}</small><b>${num(n)}. ${nom(n)}</b><span class="pie">${a?`<span class="barrita" role="img" aria-label="${v}% hecho"><i style="width:${v}%"></i></span>${x!=null?chip(x,n):`<span class="pct">${v}%</span>`}`:`<span class="pct">Se abre al aprobar el módulo ${num(antes(n))}</span>`}</span></span>${a?'</a>':'</div>'}</li>`}).join('')}</ul>${!fin&&!API?semana1():''}</div>${lateral()}</div>
 <aside class="aviso"><h3>Antes de subir a un techo</h3><p>Esta página no reemplaza a una persona. No suba a ningún techo hasta que alguien con experiencia le enseñe en persona la escalera y el arnés.</p><p>La oficina ve lo que hace aquí: sus lecciones, sus respuestas, sus notas y el tiempo en cada parte.</p></aside></div>`;
 conEscoge(inicio);
 $('#verb')?.addEventListener('click',e=>{const d=el('div','yt');d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${BIENVENIDA.id}?autoplay=1&rel=0&playsinline=1" title="Video de bienvenida" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;e.target.closest('.bien').replaceChildren(d);anota('Played welcome video')});
}
function lateral(){
 const T=orden().filter(abierto).flatMap(n=>PARTES(n).filter(p=>!hecha(n,p[0])).map(p=>[n,p])).slice(0,4),
  R=orden().flatMap(n=>(P.dias[n]?.q||[]).filter(q=>q.ok!=null).map(q=>[n,q])).sort((a,b)=>b[1].at-a[1].at).slice(0,4);
 return `<aside class="lat"><h2>Por hacer</h2>${T.length?`<ul>${T.map(([n,[k,t]])=>`<li><a href="#m-${n}/${k}"><svg class="di" viewBox="0 0 24 24" aria-hidden="true"><path d="${DIB[k]}"/></svg><span><b>${t}</b><small>Módulo ${num(n)}: ${nom(n)}</small></span></a></li>`).join('')}</ul>`:'<p>Nada pendiente. Ya terminó todo.</p>'}<h2>Notas recientes</h2>${R.length?`<ul>${R.map(([n,q])=>`<li><a href="#m-${n}/exa"><span><b>${n===10?'Examen final':'Examen'}</b><small>Módulo ${num(n)}: ${nom(n)}</small></span>${chip(Math.round(100*q.ok/q.de),n)}</a></li>`).join('')}</ul><p><a href="#notas">Ver todas las notas</a></p>`:'<p>Aquí van a salir sus notas cuando tome un examen.</p>'}</aside>`;
}
function cuenta(){
 const M=orden(),min=Math.round(Object.values(P.dias).reduce((a,d)=>a+(d.sec||0),0)/60),ini=Object.values(P.dias).map(d=>d.op).filter(Boolean),A=AJ(),
  op=(k,t,d,L)=>`<div class="aju"><div><h3>${t}</h3><p>${d}</p></div><div class="ver" role="group" aria-label="${t}">${L.map(([v,x])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${A[k]===v}">${x}</button>`).join('')}</div></div>`;
 app.innerHTML=`<div class="ancho"><div class="tope perfil"><i class="avatar grande">${esc(sigla())}</i><div><h1>${esc(P.nombre)}</h1><p>${P.puesto?esc(P.puesto)+'. ':''}Crew: ${crewN(crew())}</p></div></div>
 <div class="res3"><div><b>${M.filter(paso).length} de ${M.length}</b><span>Módulos aprobados</span></div><div><b>${min<60?min+' min':Math.floor(min/60)+' h '+min%60+' min'}</b><span>Tiempo en las lecciones</span></div><div><b>${ini.length?new Date(Math.min(...ini)).toLocaleDateString('es-US',{day:'numeric',month:'short'}):'–'}</b><span>Empezó</span></div></div>
 <h2 class="tit">Ajustes</h2>${op('letra','Tamaño de letra','Para leer más fácil en el teléfono.',[[1,'Normal'],[1.12,'Grande'],[1.25,'Más grande']])}${op('voz','Velocidad de la voz','Para cuando toca “Escuchar” en una lección.',[[.75,'Lenta'],[.95,'Normal'],[1.15,'Rápida']])}${voz.ok?'<p><button class="btn sec" id="oir">Probar la voz</button></p>':''}
 <h2 class="tit">Su información</h2><dl class="datos"><div><dt>Nombre</dt><dd>${esc(P.nombre)}</dd></div><div><dt>Puesto</dt><dd>${esc(P.puesto||'Sin puesto')}</dd></div><div><dt>Crew</dt><dd>${crewN(crew())}</dd></div><div><dt>Idioma</dt><dd>Español</dd></div><div><dt>Certificado</dt><dd>${todo()?'<a href="#certificado">Ver y bajar</a>':ver3()?'<a href="#certificado">Ver una muestra</a>':'Sale al aprobar todos los módulos'}</dd></div>${orden().filter(vence).map(n=>`<div><dt>${n===2?'Repaso de escaleras':'Repaso de arnés'}</dt><dd>${repaso(n)?`<a href="#m-${n}/exa">Le toca ahora</a>`:fecha(vence(n))}</dd></div>`).join('')}<div><dt>Oficina</dt><dd><a href="tel:+15405609727">${TELEFONO}</a></dd></div></dl><p class="cont">Si algo está mal, llame a la oficina para que lo cambie.</p>
 <p class="sal">${API?'<button class="btn sec" id="sal2">Salir de esta cuenta</button>':'<button class="btn sec" id="cero">Solo en esta vista previa: borrar mi progreso</button>'}</p></div>`;
 app.querySelectorAll('.aju button').forEach(b=>b.onclick=()=>{ls.set('hre-ajustes',{...A,[b.dataset.k]:+b.dataset.v});anota('Changed setting',b.dataset.k==='letra'?'Text size':'Voice speed');poner();cuenta()});
 const o=$('#oir');if(o)o.onclick=()=>{speechSynthesis.cancel();voz.leer(['Así se va a oír la lección. Primero la seguridad, después el techo.'],o)};
 $('#sal2')?.addEventListener('click',()=>$('#salir').click());
 $('#cero')?.addEventListener('click',()=>{ls.del(clave(P.c));P={c:P.c,nombre:P.nombre,puesto:'',dias:{},firmas:{},pend:{}};location.hash=''});
}
const todo=()=>orden().every(paso);
const certificado=()=>`<div class="lista"><img src="img/logomark.png" alt="" width="72" height="72"><div><h2>Su certificado está listo</h2><p>${ESCUELA.curso}, de ${ESCUELA.nombre}.</p></div><a class="btn" href="#certificado">Ver mi certificado</a></div>`;
const datosCert=()=>{const ok=todo(),M=orden(),X=M.map(nota).filter(x=>x!=null),at=P.dias[10]?.q?.find(q=>q.pasa)?.at||Date.now();return {nombre:P.nombre,crew:{Metal:'metal',Shingle:'shingle',Ambos:'metal y shingle'}[crew()],modulos:M.length,promedio:X.length?Math.round(X.reduce((a,b)=>a+b)/X.length):95,fecha:fecha(at),numero:CERT.numero(P.c,at),caidas:P.firmas.caidas,muestra:!ok}};
const b64=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.onerror=no;f.readAsDataURL(b)});
async function mandaCert(yo){      // la copia de la oficina: sale sola al aprobar todo, cuando la hoja ya tiene las notas
 ocupado=1;try{const d=datosCert();if(d.muestra){delete yo.certp}else{const r=await llamar({a:'cert',c:yo.c,num:d.numero,pdf:await b64(await CERT.pdf(await CERT.dibuja(d)))});if(!r.ok)throw Error(r.error);delete yo.certp;yo.certd=d.numero}ls.set(clave(yo.c),yo)}catch(e){}ocupado=0;
}
async function verCert(){
 const ok=todo(),d=datosCert(),arch='Certificado '+P.nombre.replace(/[^\p{L}\d ]/gu,'').trim();
 app.innerHTML=`<div class="ancho"><div class="tope"><h1>Certificado</h1><p>${ok?'Es suyo. Guárdelo en su teléfono.':'Así se va a ver cuando apruebe todos los módulos.'}</p></div><div class="hojac"><p class="cont">Dibujando el certificado…</p></div><div class="acc" hidden><button class="btn" id="bpdf">Bajar en PDF</button><button class="btn sec" id="bimg">Guardar como foto</button><button class="btn sec" id="bman" hidden>Mandar a mi teléfono o WhatsApp</button></div>
 <form class="correo"><label for="cor"><b>Mandármelo por correo</b></label><div><input id="cor" type="email" autocomplete="email" placeholder="nombre@gmail.com" required><button class="btn sec">Mandar</button></div><p role="status"></p></form><p class="aviso2">La oficina recibe una copia sola, en cuanto usted aprueba el examen final.</p></div>`;
 const v=await CERT.dibuja(d);if(!$('.hojac'))return;
 const png=await CERT.blob(v,'image/png'),pdf=await CERT.pdf(v),u=URL.createObjectURL(png),im=el('img');im.src=u;im.alt=`Certificado de ${P.nombre}`;$('.hojac').replaceChildren(im);$('.acc').hidden=false;
 const baja=(b,n)=>{const a=el('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();anota('Downloaded certificate',n)};
 $('#bpdf').onclick=()=>baja(pdf,arch+'.pdf');$('#bimg').onclick=()=>baja(png,arch+'.png');
 const F=[new File([pdf],arch+'.pdf',{type:'application/pdf'})];
 if(navigator.canShare?.({files:F})){$('#bman').hidden=false;$('#bman').onclick=()=>navigator.share({files:F,title:'Certificado'}).then(()=>anota('Shared certificate'),()=>{})}
 $('.correo').onsubmit=async e=>{e.preventDefault();const t=$('.correo [role=status]'),b=$('.correo .btn');if(!API){t.textContent='En la vista previa no se manda. En la página real le llega el PDF.';return}
  if(!ok&&!P.maestro){t.textContent='Primero apruebe todos los módulos.';return}b.disabled=true;t.textContent='Mandando…';try{const r=await llamar({a:'cert',c:P.c,num:d.numero,correo:$('#cor').value.trim(),pdf:await b64(pdf)});t.textContent=r.ok?'Listo. Revise su correo, también en “spam”.':r.error}catch(x){t.textContent='No hay conexión. Intente otra vez.'}b.disabled=false};
}
function entrada(){
 app.innerHTML=`<section class="cielo"><div class="ancho"><div class="hola"><h1>${ESCUELA.curso}</h1><p>${ESCUELA.nombre}. Lecciones cortas, fotos de nuestros trabajos y exámenes antes de salir al campo.</p><form class="entrar"><label for="cod">Escriba el código que le dio la oficina</label><input id="cod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" required><button class="btn">Entrar</button><p class="err" role="alert"></p></form><button class="otroi" data-l="en" lang="en">English</button></div></div>${portadaF('trabajo')}</section>`;
 $('.entrar').addEventListener('submit',async e=>{e.preventDefault();const b=$('.entrar .btn'),er=$('.entrar .err');b.disabled=true;b.textContent='Entrando…';er.textContent='';
  try{await entrar($('#cod').value);anota('Signed in');ruta()}catch(x){er.textContent=x.message;b.disabled=false;b.textContent='Entrar'}});
}

/* ---------- módulos ---------- */
const DIB={lec:'M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5z',jue:'M8 11V5a2 2 0 0 1 4 0v5l5 1c2 0 3 2 2 4l-1 6h-8l-5-6c1-2 2-2 3-1z',cas:'M4 4h16v12h-9l-5 5v-5H4z',tal:'M14 6a4 4 0 0 1 5-3l-2 3 2 2 3-2a4 4 0 0 1-5 5l-9 9-3-3 9-9z',exa:'M5 3h14v18H5zM8 9l2 2 4-4M8 16h8'};
const DET={lec:n=>`${dia(n).leccion.length} partes`,jue:n=>'Ponga a prueba lo que leyó',cas:n=>dia(n).abierta?'2 preguntas: una para escoger y una para escribir':'¿Qué haría usted?',exa:n=>`${n===10?FINAL:POR_EXAMEN} preguntas. Pasa con ${minimo(n)}%`};
const fila=(n,[k,t],aq)=>{const e=estadoDe(n,k),x=k==='exa'?nota(n):null;return `<li><a href="#m-${n}/${k}"${aq===k?' aria-current="page"':''}><svg class="di" viewBox="0 0 24 24" aria-hidden="true"><path d="${DIB[k]}"/></svg><span><b>${t}</b><small>${DET[k](n)}</small></span>${x!=null?chip(x,n):`<span class="pal ${['','medio','ok'][e]}" role="img" aria-label="${['Sin empezar','Empezado, falta terminar','Completo'][e]}"></span>`}</a></li>`};
function modulos(){
 const s=sigue()?.[0];
 app.innerHTML=`<div class="ancho"><div class="tope"><h1>Módulos</h1><p>Ábralos en orden. Cada uno se abre cuando aprueba el anterior.</p></div>${escoge()}<div class="acor">${orden().map(n=>{const a=abierto(n),x=nota(n);return `<details style="--c:${grupo(n)[1]}" ${n===s?'open':''} class="${a?'':'cerrado'}"><summary><span class="nu">${num(n)}</span><span class="ti"><b>${nom(n)}</b><small>${a?dia(n).s:`Se abre al aprobar el módulo ${num(antes(n))}`}</small></span>${x!=null?chip(x,n):a?`<span class="pct">${avance(n)}%</span>`:''}</summary>${a?`<ul>${PARTES(n).map(p=>fila(n,p)).join('')}</ul>`:''}</details>`}).join('')}</div></div>`;
 conEscoge(modulos);
}
function notas(){
 const M=orden(),X=M.map(nota).filter(x=>x!=null),pro=X.length?Math.round(X.reduce((a,b)=>a+b)/X.length):null;
 app.innerHTML=`<div class="ancho"><div class="tope"><h1>Notas</h1><p>Necesita ${MINIMO}% para pasar. En escaleras y arnés necesita 100%, porque es seguridad.</p></div><div class="res3"><div><b>${pro==null?'–':pro+'%'}</b><span>Promedio</span></div><div><b>${M.filter(paso).length} de ${M.length}</b><span>Módulos aprobados</span></div><div><b>${M.reduce((a,n)=>a+(P.dias[n]?.q||[]).filter(q=>q.ok!=null).length,0)}</b><span>Exámenes tomados</span></div></div>
 <table class="tn"><thead><tr><th>Módulo</th><th>Mejor nota</th><th>Intentos</th></tr></thead><tbody>${M.map(n=>{const h=(P.dias[n]?.q||[]).filter(q=>q.ok!=null);return `<tr><td>${abierto(n)?`<a href="#m-${n}">${num(n)}. ${nom(n)}</a>`:`${num(n)}. ${nom(n)}`}</td><td>${chip(nota(n),n)}</td><td>${h.length?h.map(q=>`<span class="mini ${tono(Math.round(100*q.ok/q.de),n)}">${Math.round(100*q.ok/q.de)}</span>`).join(''):'–'}</td></tr>`}).join('')}</tbody></table>
 <p class="clave"><span class="chip g">90 a 100%</span><span class="chip y">80 a 89%</span><span class="chip r">No pasó: repetir</span></p></div>`;
}

/* ---------- dentro de un módulo ---------- */
let D=null,X=null,K='',enExamen=null,tic=0,LI=0;
const marcas=()=>{const u=$('.lado ul');if(u&&D)u.innerHTML=PARTES(D.n).map(p=>fila(D.n,p,K)).join('');pinPie()};
function verModulo(n,k){
 D=dia(n);X=diaDe(n);X.campo??=[];X.q??=[];
 const P1=PARTES(n);if(!k||!P1.some(p=>p[0]===k))k=(P1.find(p=>!hecha(n,p[0]))||P1[0])[0];K=k;
 if(!X.op){X.op=Date.now();guardar(n)}anota('Opened',{lec:'Lesson',jue:'Practice',cas:'Case',exa:'Exam'}[k]);
 app.innerHTML=`<div class="mcab" style="--c:${grupo(n)[1]}">${/svg$/.test(foto(n))?'':`<img src="${foto(n)}" alt="">`}<div class="ancho"><a href="#modulos">Módulos</a><h1>${num(n)}. ${nom(n)}</h1><p>${D.s}</p></div></div><div class="ancho mod"><nav class="lado" aria-label="Partes del módulo"><ul></ul></nav><div class="hoja" id="hoja"></div></div>`;
 marcas();const h=$('#hoja');({lec:verLec,jue:verJuego,cas:verCaso,exa:verExamen})[k](h);
}
const irA=(n,k)=>{location.hash=`m-${n}/${k}`};
const siguiente=k=>{const p=PARTES(D.n),i=p.findIndex(x=>x[0]===k);return p[i+1]};
/* El botón de seguir se prende cuando la parte está completa, y dice qué falta */
const FALTA={jue:()=>{const N=[D.juego,D.juego2].filter(Boolean).length,m=N-(X.jp||[]).filter(v=>v!=null).length;return N>1&&m<N?'Falta terminar la otra práctica.':'Falta terminar la práctica.'},
 cas:()=>{const a=!(X.casoOk||X.caso),b=D.abierta&&!X.resp;return a&&b?'Faltan las dos preguntas.':a?'Falta escoger la respuesta correcta de arriba.':'Falta contestar “Con sus palabras” y mandarla.'}};
function pieFin(h,k){const s=siguiente(k);if(!s)return;const f=el('div','pieb'),b=el('button','btn','Seguir: '+s[1].toLowerCase());f.dataset.k=k;b.onclick=()=>irA(D.n,s[0]);f.append(el('span','fal'),b);h.append(f);pinPie()}
function pinPie(){const f=$('.pieb[data-k]');if(!f||!D)return;const ok=hecha(D.n,f.dataset.k);$('.btn',f).disabled=!ok;$('.fal',f).textContent=ok?'':FALTA[f.dataset.k]()}

/* lección: una parte a la vez */
const extra=b=>!!b.enl||(b.video&&!['arnes','pistola','dripmetal','wuko','seamer','ridgecap','hipcap'].includes(b.video));
const fig=([f,t],c='')=>`<figure class="${c}"><button data-f="${f}" data-t="${esc(t)}" aria-label="Ver foto grande: ${esc(t)}"><img src="img/${f}" alt="${esc(t)}"></button><figcaption>${t}</figcaption></figure>`;
const entera=f=>/partes|capas|abc|letrero|boot|svg|paneles|chimenea/.test(f)?'entera':'';
const cabeza=t=>{const m=t.match(/^([^:.(]{2,34}):\s*(.+)$/);return m?`<b>${m[1]}</b> ${m[2].charAt(0).toUpperCase()+m[2].slice(1)}`:t};
function bloque(b){
 const dib=ILUS[b.k||b.h],med=(dib?`<figure class="dib">${dib}</figure>`:'')+(b.img?fig(b.img,entera(b.img[0])):'')+(b.imgs?`<div class="gal g${b.imgs.length}">${b.imgs.map(i=>fig(i,entera(i[0]))).join('')}</div>`:'');
 let t='';
 if(b.nums)t+=`<div class="nums">${b.nums.map(n=>`<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div>`;
 if(b.p)t+=b.p.map((x,i)=>`<p${i||!b.p[1]&&(b.ul||b.ol||b.tabla)?'':' class="ent"'}>${x}</p>`).join('');
 if(b.ol)t+=`<ol class="camino">${b.ol.map(x=>`<li>${x}</li>`).join('')}</ol>`;
 if(b.ul)t+=`<ul class="puntos">${b.ul.map((x,i)=>`<li>${icono(b.ic?b.ic[i]:x)}<span>${cabeza(x)}</span></li>`).join('')}</ul>`;
 if(b.tabla)t+=`<dl class="fichas">${b.tabla.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`;
 if(b.si)t+=`<div class="sino"><div class="s"><h3>Así sí</h3><ul>${b.si.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="n"><h3>Así no</h3><ul>${b.no.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`;
 if(b.alto)t+=`<p class="alto">${b.alto}</p>`;
 if(b.ej)t+=`<p class="ej"><img src="img/logomark.png" alt="" width="44" height="44"><span>${b.ej}</span></p>`;
 if(b.video)t+=`<div class="video" data-v="${b.video}"></div>`;
 if(b.enl)t+=b.enl.map(v=>`<div class="enl"><a href="https://www.facebook.com/share/r/${v[0]}/" target="_blank" rel="noopener">${v[1]}</a><p>${v[2]}</p><details><summary>${v[3]}</summary><p>${v[4]}</p></details></div>`).join('')+'<p class="cont">Los videos se abren en Facebook y están en inglés.</p>';
 return `<h2 tabindex="-1">${b.h}</h2>${med}${t}`;
}
const texto=b=>[b.h+'.',...(b.nums||[]).map(n=>n[0].replace(' : ',' a ')+': '+n[1]+'.'),...(b.p||[]),...(b.ul||[]),...(b.ol||[]).map((x,i)=>(i+1)+'. '+x),...(b.tabla||[]).map(t=>t[0]+': '+t[1]+'.'),...(b.si?['Así sí: '+b.si.join('. '),'Así no: '+b.no.join('. ')]:[]),...(b.enl||[]).map(v=>v[1]+'. '+v[2]),...(b.alto?[b.alto]:[]),...(b.ej?[b.ej]:[])].map(x=>x.replace(/<[^>]+>/g,''));
function verLec(h){
 const L=D.leccion,N=L.length;LI=X.lec?0:Math.min(X.pag||0,N-1);let t0=Date.now();
 h.innerHTML=`<div class="puntitos" role="group" aria-label="Partes de la lección">${L.map((b,i)=>`<button data-i="${i}" aria-label="Parte ${i+1}: ${esc(b.h)}" title="${esc(b.h)}"></button>`).join('')}</div><div class="linea"><span id="cual"></span>${voz.ok?'<button class="oir" id="oir">Escuchar</button>':''}</div><article class="lamina"></article><div class="pieb"><button class="btn sec" id="atras">Atrás</button><button class="btn" id="ade"></button></div>`;
 const a=$('.lamina',h),pin=mueve=>{voz.parar();apagar();X.vis=[...new Set([...X.vis||[],LI])];X.pag=LI;const b=L[LI];a.innerHTML=(extra(b)?'<span class="opc">Opcional</span>':'')+bloque(b);a.querySelectorAll('.video').forEach(v=>verVideo(v,v.dataset.v));
  $('#cual',h).textContent=`Parte ${LI+1} de ${N}`;h.querySelectorAll('.puntitos button').forEach((q,i)=>{q.className=X.vis.includes(i)?'visto':'';i===LI?q.setAttribute('aria-current','step'):q.removeAttribute('aria-current')});
  $('#atras',h).disabled=!LI;$('#ade',h).textContent=LI<N-1?'Siguiente':X.vis.length<N?'Ver lo que falta':'Terminar la lección';
  marcas();if(mueve){a.classList.remove('entra');void a.offsetWidth;a.classList.add('entra');$('h2',a).focus({preventScroll:true});const y=h.getBoundingClientRect().top+scrollY-($('.arriba')?.offsetHeight||0)-12;if(scrollY>y)scrollTo(0,y)}};
 const deja=()=>{anota('Read page',`${LI+1}/${N} ${L[LI].h} (${Math.round((Date.now()-t0)/1000)} s)`);t0=Date.now()};
 h.querySelectorAll('.puntitos button').forEach(q=>q.onclick=()=>{deja();LI=+q.dataset.i;pin(1)});
 $('#atras',h).onclick=()=>{deja();LI--;pin(1)};
 $('#ade',h).onclick=()=>{deja();if(LI<N-1){LI++;pin(1);guardar(D.n)}else{const f=L.findIndex((_,i)=>!X.vis.includes(i));if(f>=0){LI=f;pin(1);guardar(D.n);return}X.lec=true;anota('Finished lesson');guardar(D.n);irA(D.n,'jue')}};
 const o=$('#oir',h);if(o)o.onclick=()=>o.dataset.on?voz.parar():(anota('Listened',L[LI].h),voz.leer(texto(L[LI]),o));
 pin();
}
document.addEventListener('click',e=>{const b=e.target.closest('figure button');if(!b)return;const d=$('#foto');$('img',d).src='img/'+b.dataset.f;$('img',d).alt=b.dataset.t;$('p',d).textContent=b.dataset.t;d.showModal();anota('Enlarged photo',b.dataset.t)});
$('#foto').addEventListener('click',e=>{if(e.target.tagName!=='IMG')$('#foto').close()});

/* ---------- videos con paradas ---------- */
let yt=null,vivos=[];                    // reproductores abiertos en esta pantalla
const apagar=()=>{vivos.forEach(v=>v());vivos=[]};
const cargarYT=()=>yt||(yt=new Promise((ok,no)=>{const mal=()=>{yt=null;no()};if(window.YT?.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=el('script');s.src='https://www.youtube.com/iframe_api';s.onerror=mal;document.head.append(s);setTimeout(()=>window.YT?.Player||mal(),9000)}));
const GEAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10.2 2h3.6l.5 2.6 1.7.7 2.2-1.5 2.5 2.5-1.5 2.2.7 1.7 2.6.5v3.6l-2.6.5-.7 1.7 1.5 2.2-2.5 2.5-2.2-1.5-1.7.7-.5 2.6h-3.6l-.5-2.6-1.7-.7-2.2 1.5-2.5-2.5 1.5-2.2-.7-1.7L0 13.8v-3.6l2.6-.5.7-1.7-1.5-2.2 2.5-2.5L6.500 4.800l1.700-.700zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/></svg>';
const RUTA_ES=`<ol class="ruta"><li><span class="yb">${GEAR}</span><b>Toque el engrane</b><small>Está en una orilla del video. Si no lo ve, toque el video una vez.</small></li><li><span class="yb"><i>Audio track</i><em>English ›</em></span><b>Toque “Audio track”</b><small>En español dice “Pista de audio”.</small></li><li><span class="yb sel"><i>✓ Spanish</i></span><b>Escoja “Spanish”</b><small>Puede decir “Spanish (US)” o “Español”.</small></li></ol>`;
function pasosEs(){const d=el('div','espa');d.innerHTML='<h3>Este video viene en inglés. Póngalo en español</h3><p>Primero abra el video. Después haga estos 3 pasos:</p>'+RUTA_ES;return d}
function verVideo(c,k){
 const v=VIDEOS[k],dia=D.n,mio=X,N=v.p.length,min=Math.max(1,Math.round((v.a-v.de)/60)),url=`https://www.youtube.com/watch?v=${v.id}&t=${v.de}s`;
 const g=()=>mio.vid?.[k];
 function portada(){
  c.innerHTML='';c.append(el('b','vt',v.t),el('p','cont',`${v.por} · ${min} min · se detiene ${N} veces para preguntarle`));
  if(g()?.f)c.append(el('p','st ok',`Ya lo vio: ${g().b} de ${N} bien a la primera`));
  if(v.dob)c.append(pasosEs());else c.append(el('p','dob','Este video no tiene explicación hablada. Solo mire.'));
  const b=el('button','btn',g()?.f?'Ver otra vez':'Ver el video');b.onclick=abrir;c.append(b);
 }
 async function abrir(){
  anota('Opened video',v.t);
  voz.parar();apagar();c.innerHTML='';const caja=el('div','yt'),hueco=el('div'),q=el('div','vq');caja.append(hueco);c.append(el('b','vt',v.t),caja);if(v.dob)c.append(avisoEs());c.append(q);q.append(el('p','cont','Abriendo el video…'));
  function avisoEs(){                    // no se quita hasta que diga que ya lo oye en español
   const a=el('div','espa');const lleno=()=>{a.className='espa';a.innerHTML='<h3>¿Lo oye en inglés? Cámbielo ahora</h3>'+RUTA_ES+'<button class="btn">Ya lo oigo en español</button>';$('.btn',a).onclick=()=>{anota('Switched video to Spanish',v.t);chico();if(pl?.seekTo&&!i){pl.seekTo(v.de,true);pl.playVideo()}}},
    chico=()=>{a.className='espa chica';a.innerHTML='<button>¿Se oye en inglés? Ver cómo cambiarlo</button>';$('button',a).onclick=lleno};lleno();return a}
  let i=0,bien=0,pl=null,iv=0,alto=false,muerto=false;const cerrar=()=>{if(muerto)return;muerto=true;clearInterval(iv);try{pl?.destroy()}catch(e){}};
  vivos.push(()=>{cerrar();if(c.isConnected)portada()});
  const cuenta=()=>{q.innerHTML='';q.append(el('p','cont',i<N?`Pregunta ${i+1} de ${N} más adelante. Ponga atención.`:'Ya contestó todo. Vea el final.'))};
  const listo=()=>{cerrar();const antes=g();(mio.vid??={})[k]={b:Math.max(bien,antes?.b||0),f:1};anota('Watched video',`Video “${v.t}”: ${bien} de ${N} bien a la primera`,dia);guardar(dia);portada()};
  function parada(luego){
   const [t,x,ops,w]=v.p[i],o=mezcla(ops),ok=o.indexOf(ops[0]);let pr=true;alto=true;q.innerHTML='';q.append(el('p','cont',`Pregunta ${i+1} de ${N}`),el('p','preg',x));const z=el('div','ops'),m=el('div');q.append(z,m);
   o.forEach((s,j)=>{const b=el('button','op',s);b.onclick=()=>{m.innerHTML='';const si=j===ok;if(pr)anota('Video question',(si?'Right':'Wrong')+': '+x);b.classList.add(si?'ok':'no');b.disabled=true;aviso(m,si,si?w:'Intente otra vez.',si?'Correcto.':'Todavía no.');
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

const aviso=(c,ok,t,b)=>{const r=el('div','res '+(ok?'ok':'no'));r.setAttribute('role','status');r.append(el('b',null,b||(ok?'Correcto.':'No.')),document.createTextNode(t));c.append(r);return r};
function cierre(c,ok,de,otra,fin){c.innerHTML='';c.append(el('div','nota-g',ok+' / '+de),el('p',null,ok===de?'Todo correcto.':'Repita la práctica para fijar lo que falló.'));const b=el('button','btn sec','Repetir la práctica');b.onclick=otra;c.append(b);fin(Math.round(100*ok/de))}
function serie(c,items,pinta,fin){          // una pregunta a la vez con respuesta inmediata
 let i=0,ok=0;const go=()=>{c.innerHTML='';if(i>=items.length)return cierre(c,ok,items.length,()=>serie(c,items,pinta,fin),fin);
  const n=el('div','cont');n.append(el('span',null,(i+1)+' de '+items.length));c.append(n);
  pinta(c,items[i],(bien,t)=>{if(bien)ok++;aviso(c,bien,t);anota('Practice answer',(bien?'Right':'Wrong')+': '+(typeof items[i][0]==='string'?items[i][0]:'item '+(i+1)));const b=el('button','btn',i+1<items.length?'Siguiente':'Ver resultado');b.onclick=()=>{i++;go()};c.append(b);b.focus({preventScroll:true})})};go();
}
function opciones(c,ops,bien,cb,cls=''){const o=el('div','ops '+cls),bs=ops.map((t,i)=>{const b=el('button','op',t);b.onclick=()=>{bs.forEach(x=>x.disabled=true);bs[bien].classList.add('ok');if(i!==bien)b.classList.add('no');cb(i)};o.append(b);return b});c.append(o)}
const JUEGOS={
 'ordenar-si'(c,j,fin){serie(c,mezcla(j.items),(c,it,cb)=>{c.append(el('p','preg',it[0]));opciones(c,['Sí','No'],it[1]?0:1,i=>cb((i===0)===!!it[1],it[2]),'dos')},fin)},
 juzgar(c,j,fin){serie(c,j.items,(c,it,cb)=>{const im=el('img');im.src='img/'+it[0];im.alt=it[1];im.style.cssText='width:min(100%,320px);border-radius:12px;display:block;margin:10px 0';c.append(im);opciones(c,it[2],it[3],i=>cb(i===it[3],it[4]))},fin)},
 orden(c,j,fin){                // arrastrar para ordenar: mouse, dedo, flechas del teclado, o tocar uno y luego su lugar
  let L,rev=0,sel=null,listo=0;do L=mezcla(j.pasos);while(L.every((p,i)=>p===j.pasos[i]));
  c.innerHTML='';const o=el('ol','mueve'),r=el('div'),b=el('button','btn','Revisar'),dice=el('p','sr');dice.setAttribute('role','status');
  const filas=()=>[...o.children],limpia=()=>{r.innerHTML='';filas().forEach(f=>f.classList.remove('bien','mal'))},
   lleva=(f,k)=>{limpia();const T=filas().filter(x=>x!==f);o.insertBefore(f,T[k]||null);dice.textContent=`${f.p}: lugar ${filas().indexOf(f)+1}`},
   suelta=()=>{sel?.classList.remove('sel');sel=null};
  L.forEach(p=>{const f=el('li'),t=el('div','pz');f.p=p;t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label',p+'. Use las flechas para moverlo');t.append(el('span',null,p));t.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h.01M8 12h.01M8 19h.01M16 5h.01M16 12h.01M16 19h.01"/></svg>');f.append(t);o.append(f);
   t.onkeydown=e=>{const d={ArrowUp:-1,ArrowDown:1}[e.key];if(!d||listo)return;e.preventDefault();const k=filas().indexOf(f)+d;if(k>=0&&k<L.length){lleva(f,k);t.focus()}};
   t.onpointerdown=e=>{
    if(listo||e.button)return;const F=filas(),de=F.indexOf(f),z=AJ().letra||1,y0=e.clientY+scrollY,C=F.map(x=>{const q=x.getBoundingClientRect();return q.top+scrollY+q.height/2}),paso1=F.length>1?C[1]-C[0]:0,alto=f.getBoundingClientRect().height+(F[1].getBoundingClientRect().top-F[0].getBoundingClientRect().bottom);let a=de,va=0,cy=e.clientY,rf=0;
    const pinta=()=>{const d=cy+scrollY-y0,m=C[de]+d;t.style.transform=`translateY(${d/z}px)`;a=C.filter((x,i)=>i!==de&&(i<de?x<m:x<m)).length;F.forEach((x,i)=>{if(i!==de)x.firstChild.style.transform=`translateY(${(i>de&&i<=a?-alto:i<de&&i>=a?alto:0)/z}px)`})},
     corre=()=>{const m=innerWidth<=700,v=cy<(m?125:50)?-8:cy>innerHeight-(m?130:50)?8:0;if(v){scrollBy(0,v);pinta()}rf=requestAnimationFrame(corre)},
     mueve=ev=>{if(ev.pointerId!==e.pointerId)return;cy=ev.clientY;if(!va){if(Math.abs(cy+scrollY-y0)<6)return;va=1;suelta();limpia();o.classList.add('va');f.classList.add('yo');corre()}pinta()},
     fin2=ev=>{if(ev.pointerId!==e.pointerId)return;removeEventListener('pointermove',mueve);removeEventListener('pointerup',fin2);removeEventListener('pointercancel',fin2);cancelAnimationFrame(rf);
      if(va){o.classList.remove('va');f.classList.remove('yo');F.forEach(x=>x.firstChild.style.transform='');if(ev.type==='pointerup'&&a!==de)lleva(f,a)}
      else if(ev.type==='pointerup'){if(!sel){sel=f;f.classList.add('sel')}else{const g=sel;suelta();if(g!==f)lleva(g,filas().indexOf(f))}}};
    addEventListener('pointermove',mueve);addEventListener('pointerup',fin2);addEventListener('pointercancel',fin2)}});
  b.onclick=()=>{suelta();limpia();const F=filas(),ok=F.filter((f,i)=>{const s=f.p===j.pasos[i];f.classList.add(s?'bien':'mal');return s}).length;rev++;anota('Practice answer',`Put in order, try ${rev}: ${ok} of ${F.length} in place`);
   if(ok<F.length){const k=F.findIndex((f,i)=>f.p!==j.pasos[i]);aviso(r,false,`${ok} de ${F.length} en su lugar. Mueva los rojos.${rev>1?` En el ${k+1} va “${j.pasos[k]}”.`:''}`,'Todavía no.');return}
   listo=1;o.classList.add('listo');b.remove();aviso(r,true,rev===1?'Orden perfecto a la primera.':`Lo logró en ${rev} intentos.`);const x=el('button','btn sec','Repetir');x.onclick=()=>JUEGOS.orden(c,j,fin);c.append(x);fin(Math.max(40,100-15*(rev-1)))};
  c.append(el('p','cont','Mantenga y arrastre. También puede tocar uno y luego su lugar.'),o,r,b,dice);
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

/* ---------- práctica y caso ---------- */
function verJuego(h){
 const js=[D.juego,D.juego2].filter(Boolean),r=X.jp??=[];
 js.forEach((j,i)=>{const s=el('section');s.innerHTML=`<h2>${j.t}</h2><p>${j.i}</p>${r[i]!=null||X.j!=null?`<p class="listo">Ya la hizo: ${r[i]??X.j}%. Puede repetirla.</p>`:''}`;const c=el('div','caja');s.append(c);h.append(s);
  JUEGOS[j.tipo](c,j,p=>{r[i]=Math.max(r[i]||0,p);anota('Finished practice',`${j.t}: ${p}%`);if(r.filter(x=>x!=null).length===js.length)X.j=Math.max(X.j||0,Math.round(r.reduce((a,b)=>a+b)/js.length));guardar(D.n);marcas()})});
 pieFin(h,'jue');
}
function verCaso(h){
 const s=el('section'),k=D.caso;s.innerHTML=`<h2>${k.t}</h2><p class="caso">${k.x}</p>`;const c=el('div');s.append(c);h.append(s);
 const o=el('div','ops'),m=el('div');c.append(o,m);const ya=X.casoOk||X.caso;
 mezcla(k.o).forEach(([t,ok,w])=>{const b=el('button','op',t);b.onclick=()=>{m.innerHTML='';b.classList.add(ok?'ok':'no');b.disabled=true;aviso(m,ok,w,ok?'Buena decisión.':'Piénselo otra vez.');anota('Case answer',(ok?'Right':'Wrong')+': '+t);if(X.caso==null)X.caso=ok;if(ok)X.casoOk=1;guardar(D.n);marcas();if(ok)o.querySelectorAll('button').forEach(x=>x.disabled=true)};if(ya){b.disabled=true;if(ok){b.classList.add('ok');aviso(m,true,w,'Ya la contestó bien.')}}o.append(b)});
 if(D.abierta){const a=el('section');a.innerHTML=`<h2>Con sus palabras</h2><label class="preg" for="resp">${D.abierta}</label><p class="cont">Puede usar el micrófono de su teclado. La oficina lee su respuesta.</p><textarea id="resp" rows="6" maxlength="1200"></textarea>`;
  const t=$('textarea',a),b=el('button','btn sec'),m=el('div');t.value=X.resp?.t||ls.get('hre-borr-'+P.c+D.n)||'';const pin=()=>{b.textContent=X.resp?'Guardar cambios':'Mandar respuesta';b.disabled=t.value.trim().length<15||t.value.trim()===X.resp?.t};pin();
  t.oninput=()=>{ls.set('hre-borr-'+P.c+D.n,t.value);pin()};b.onclick=()=>{X.resp={t:t.value.trim(),at:Date.now()};ls.del('hre-borr-'+P.c+D.n);anota('Sent written answer');guardar(D.n);m.innerHTML='';aviso(m,true,'La oficina la va a leer.','Respuesta guardada.');pin();marcas()};if(X.resp)aviso(m,true,'Puede cambiarla si quiere.','Ya la mandó.');a.append(b,m);h.append(a)}
 pieFin(h,'cas');
}
/* ---------- examen ---------- */
/* Todas las preguntas de un módulo. Al repetir salen primero las que no ha visto */
const pozo=n=>[...dia(n).quiz.map((q,i)=>({...q,id:n+'.'+i})),...(BANCO[n]||[]).map((q,i)=>({q:q[0],a:q.slice(1,5),c:0,w:q[5],id:n+'.b'+i}))].filter((q,i,L)=>L.findIndex(x=>x.q===q.q)===i);
function preguntas(){
 const v=X.vio||{},frescas=l=>mezcla(l).sort((a,b)=>(v[a.id]||0)-(v[b.id]||0));
 if(!D.final)return mezcla(frescas(pozo(D.n)).slice(0,POR_EXAMEN));
 const r=[...frescas(pozo(10)).slice(0,3)],o=mezcla(orden().filter(n=>n!==10)),L=o.map(n=>frescas(pozo(n)).map(q=>({...q,m:num(n)})));
 for(let i=0;r.length<FINAL;i++)r.push(L[i%L.length][Math.floor(i/L.length)]);return mezcla(r);
}
let abreYa=false;
function verExamen(h){
 const de=D.final?FINAL:POR_EXAMEN,H=X.q.filter(q=>q.ok!=null),x=nota(D.n),n=D.n,seg=seguro(n),q=quedan(n),rp=repaso(n);
 const fa=paso(n)||H.length?[]:faltan(n);
 if(fa.length&&!abreYa){h.innerHTML=`<h2>${D.final?'Examen final':'Examen'}</h2><p class="ent">Se abre cuando termine esto:</p><ul class="puntos">${fa.map(([k,t])=>`<li><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${DIB[k]}"/></svg><span><b><a href="#m-${n}/${k}">${t}</a></b>${estadoDe(n,k)===1?'Empezado, falta terminar':'Sin empezar'}</span></li>`).join('')}</ul>${API?'':'<p><button class="btn sec" id="abre">Solo en esta vista previa: abrir el examen</button></p>'}`;$('#abre')?.addEventListener('click',()=>{abreYa=true;verExamen(h);abreYa=false});return}
 if(trancado(n))return sinIntentos(h);
 h.innerHTML=`<h2>${rp?'Repaso de cada año':D.final?'Examen final':'Examen'}</h2>${rp?`<p class="ent">Pasó este examen el ${fecha(ultimo(n))}. La seguridad se repasa cada año. Si no se acuerda bien, <a href="#m-${n}/lec">lea la lección otra vez</a> primero.</p>`:''}<div class="caja ex"><dl><div><dt>${de}</dt><dd>preguntas</dd></div><div><dt>${minimo(n)}%</dt><dd>para pasar</dd></div><div><dt>${mmss(de*SEG)}</dt><dd>minutos</dd></div></dl><ul class="puntos"><li>${icono('persona')}<span>Conteste usted solo, sin salir de esta página.</span></li><li>${icono('hoja')}<span>${seg?'Cada intento trae otras preguntas. Si empieza el examen y se sale, cuenta como un intento.':`Si saca menos de ${MINIMO}%, lo repite con preguntas nuevas hasta pasar.`}</span></li></ul>${seg&&(!paso(n)||rp)?`<p class="alto">Es seguridad: tiene que contestar todas bien. ${q===1?'Este es su último intento.':`Tiene ${q} intentos.`}</p>`:''}${H.length?`<p>Su mejor nota: ${chip(x,n)}</p>`:''}${seg&&paso(n)&&!rp?`<p>Ya lo pasó. ${vence(n)?`Le toca repasarlo el ${fecha(vence(n))}.`:''}</p>`:''}<button class="btn" id="ya">${rp?'Empezar el repaso':H.length?'Tomar otro examen':'Empezar el examen'}</button>${!API&&seg&&vence(n)&&!rp?'<button class="btn sec" id="ano">Solo en esta vista previa: adelantar un año</button>':''}</div>`;
 $('#ano')?.addEventListener('click',()=>{X.q.forEach(q=>q.at-=ANO+864e5);guardar(n);verExamen(h)});
 if(seg&&paso(n)&&!rp)$('#ya').remove();else $('#ya').onclick=()=>examen(h);
}
function sinIntentos(h){
 h.innerHTML=`<h2>Se acabaron los intentos</h2><p class="alto">Este examen es de seguridad y ya usó todos sus intentos. No suba a un techo ni a una escalera todavía.</p><ol class="camino"><li>Llame a la oficina: <a href="tel:+15405609727" style="white-space:nowrap">${TELEFONO}</a>.</li><li>Repase con alguien del crew, en persona, lo que falló.</li><li>La oficina le da 3 intentos más.</li></ol><div class="pieb"><button class="btn sec" id="rep">Repasar la lección</button>${API?'<button class="btn" id="ya3">Ya me dieron más intentos</button>':'<button class="btn" id="mas">Solo en esta vista previa: dar 3 intentos más</button>'}</div><p role="status" class="fal" id="ya3t"></p>`;
 if($('#ya3'))$('#ya3').onclick=async()=>{const b=$('#ya3'),t=$('#ya3t');b.disabled=true;t.textContent='Revisando…';const n=D.n;let m='';try{await manda();const r=await llamar({a:'entrar',c:P.c});if(!r.ok)throw Error(r.error);recibe(P,r);ls.set(clave(P.c),P)}catch(e){m='No hay conexión. Intente otra vez.'}if(!D||D.n!==n||K!=='exa')return;if(!trancado(n))return verExamen(h);b.disabled=false;t.textContent=m||'Todavía no. Llame a la oficina.'};
 $('#rep').onclick=()=>{X.pag=0;irA(D.n,'lec')};if($('#mas'))$('#mas').onclick=()=>{const k=cual(D.n);(P.mas??={})[k]=(P.mas[k]||0)+1;anota('Office gave 3 more tries');guardar(D.n);verExamen(h)};
}
function examen(h){
 const Q=preguntas(),t0=Date.now(),lim=Q.length*SEG,at={at:t0,de:Q.length,leyo:X.sec||0,fuera:0,fallo:[]};let i=0,ok=0,tq=t0;const vd=X,dn=D.n,ult=D.final,anual=repaso(D.n);
 vd.vio??={};X.q.push(at);anota(anual?'Started yearly safety refresher':'Started exam','Try '+vd.q.length);guardar(dn);enExamen=at;
 const vis=()=>{if(document.hidden&&!at.fin){at.fuera++;anota('Left the page during exam')}};document.addEventListener('visibilitychange',vis);
 const parar=()=>{clearInterval(at.iv);document.removeEventListener('visibilitychange',vis)};at.parar=parar;
 const iv=setInterval(()=>{const r=lim-(Date.now()-t0)/1000,k=$('.reloj',h);if(k)k.textContent=mmss(r);if(r<=0)fin(true)},500);Object.defineProperty(at,'iv',{value:iv,enumerable:false});Object.defineProperty(at,'parar',{enumerable:false});
 const subir=()=>{const y=h.getBoundingClientRect().top+scrollY-($('.arriba')?.offsetHeight||0)-12;if(scrollY>y)scrollTo(0,y)};
 function ver(){
  const q=Q[i],o=mezcla(q.a.map((_,k)=>k));vd.vio[q.id]=Date.now();tq=Date.now();
  h.innerHTML=`<div class="cont"><span>Pregunta ${i+1} de ${Q.length}</span><span class="reloj">${mmss(lim-(Date.now()-t0)/1000)}</span></div><div class="avex"><i style="width:${100*i/Q.length}%"></i></div><h2 class="preg" tabindex="-1">${q.q}</h2>`;
  const z=el('div','ops');let s=null;const bs=o.map(k=>{const b=el('button','op',q.a[k]);b.onclick=()=>{s=k;bs.forEach(x=>x.classList.toggle('sel',x===b));c.disabled=false};z.append(b);return b}),c=el('button','btn','Contestar');c.disabled=true;h.append(z,c);
  c.onclick=()=>{const b=s===q.c,pr=(P.pre??={})[q.id]??={q:q.q,n:dn===10?+q.id.split('.')[0]:dn,v:0,m:0,c:{}};pr.v++;if(!b){pr.m++;pr.c[q.a[s]]=(pr.c[q.a[s]]||0)+1}if(b)ok++;else at.fallo.push((q.m?`Módulo ${q.m}: `:'')+q.q);anota('Exam answer',`${b?'Right':'Wrong'} (${Math.round((Date.now()-tq)/1000)} s): ${q.q}${b?'':' | Chose: '+q.a[s]}`,dn,{id:q.id+(IDIOMA==='en'?'-en':''),m:pr.n,qt:q.q,b:b?1:0,s:b?'':q.a[s]});bs.forEach((x,k)=>{x.disabled=true;x.classList.remove('sel');if(o[k]===q.c)x.classList.add('ok');else if(o[k]===s)x.classList.add('no')});c.remove();aviso(h,b,q.w);const n=el('button','btn',i+1<Q.length?'Siguiente pregunta':'Ver mi nota');n.onclick=()=>{i++;i<Q.length?ver():fin()};h.append(n);n.scrollIntoView({block:'nearest'})};
  subir();
 }
 function fin(tiempo){
  if(at.fin)return;parar();at.fin=1;at.ok=ok;at.dur=Math.round((Date.now()-t0)/1000);const x=Math.round(100*ok/Q.length);at.nota=x;at.pasa=x>=minimo(dn);const tr=!at.pasa&&trancado(dn),qd=quedan(dn);if(tiempo)at.tiempo=1;if(at.pasa)vd.pasa=true;
  anota(at.pasa?'PASSED exam':'Did not pass exam',`${x}% (${ok}/${Q.length})`);if(tr)anota('OUT OF TRIES on safety exam','Needs the office');if(API&&at.pasa&&!P.maestro&&!P.certd&&todo())P.certp=1;guardar(dn);enExamen=null;marcas();
  const s=anual?orden().find(repaso):orden()[orden().indexOf(dn)+1];
  h.innerHTML=`<section class="notaf ${tono(x,dn)}"><div class="nota-g">${x}%</div><h2>${at.pasa?x>=VERDE?'Excelente':'Pasó':tiempo?'Se acabó el tiempo':'Todavía no'}</h2><p>${ok} de ${Q.length} bien. ${at.pasa?(anual?`Listo hasta el ${fecha(vence(dn))}.`:ult?'Terminó el entrenamiento.':s?'Ya puede abrir el siguiente módulo.':'Bien hecho.'):tr?'Ya no le quedan intentos. Llame a la oficina.':`Necesita ${minimo(dn)}%. ${seguro(dn)?`Le ${qd===1?'queda 1 intento':`quedan ${qd} intentos`}. `:''}Repase lo de abajo. El siguiente examen trae otras preguntas.`}</p></section>`;
  if(at.fallo.length){const s=el('section');s.append(el('h3',null,'Repase esto'));const u=el('ul','rep');at.fallo.forEach(t=>u.append(el('li',null,t)));s.append(u);h.append(s)}
  const f=el('div','pieb'),b=el('button','btn'+(at.pasa?' sec':''),at.pasa?'Tomar otro examen':tr?'Qué hago ahora':'Repetir con preguntas nuevas'),a=el('button','btn'+(at.pasa?'':' sec'),at.pasa?(s?`Ir al módulo ${num(s)}`:anual?'Volver al inicio':'Ver mi certificado'):'Volver a la lección');
  b.onclick=()=>tr?verExamen(h):examen(h);if(at.pasa&&seguro(dn))b.hidden=true;a.onclick=()=>at.pasa?location.hash=s?'m-'+s+(anual?'/exa':''):todo()&&!anual?'certificado':'':(vd.pag=0,irA(dn,'lec'));f.append(at.pasa?b:a,at.pasa?a:b);h.append(f);subir();
 }
 ver();
}


/* ---------- video de bienvenida, repaso anual y primera semana ---------- */
const bienvenida=()=>BIENVENIDA.id?`<div class="bien"><button id="verb"><img src="https://i.ytimg.com/vi/${BIENVENIDA.id}/hqdefault.jpg" alt=""><span><b>Bienvenido al crew</b>Un mensaje de ${BIENVENIDA.quien}</span></button></div>`:API?'':'<div class="bien vacia"><p><b>Aquí va su video de bienvenida.</b> Este cuadro solo se ve en la vista previa. En la página real no sale nada hasta que haya un video.</p></div>';
const avisoRepaso=()=>{const L=orden().filter(repaso);return L.length?`<div class="lista rojo"><div><h2>Le toca su repaso de seguridad</h2><p>${L.length>1?'Ya pasó un año. Son dos exámenes: escaleras y arnés.':`Ya pasó un año. Es el examen de ${L[0]===2?'escaleras':'arnés'}.`}</p></div><a class="btn" href="#m-${L[0]}/exa">Empezar el repaso</a></div>`:''};
const semana1=()=>`<h2 class="tit">Su primera semana</h2><p>Tres encuestas cortas, para saber cómo le va en el campo.</p><ul class="s1">${[1,3,5].map(d=>{const y=P.enc?.[d];return `<li><a href="#semana-${d}"><b>Día ${d}</b><span>${ENCUESTA[d].t}</span><small>${y?'Mandada':'5 preguntas'}</small></a></li>`}).join('')}</ul>`;
const guardaP=()=>guardar(0);
function encuesta(d){
 const E=ENCUESTA[d],ya=P.enc?.[d];
 if(ya){app.innerHTML=`<div class="ancho enc"><div class="tope"><h1>Gracias, ${esc(P.nombre.split(' ')[0])}</h1><p>La oficina ya puede leer lo que contestó.</p></div>${ya.bad?`<p class="alto">Dijo que algo no va bien. Antes de volver a subir, llame a la oficina: <a href="tel:+15405609727">${TELEFONO}</a>.</p>`:''}<p><a class="btn" href="#">Volver al inicio</a> ${API?'':'<button class="btn sec" id="otra">Solo en esta vista previa: contestar otra vez</button>'}</p></div>`;$('#otra')?.addEventListener('click',()=>{delete P.enc[d];guardaP();encuesta(d)});return}
 app.innerHTML=`<div class="ancho enc"><div class="tope"><h1>${E.t}</h1><p>Son 5 preguntas. La oficina lee sus respuestas con su nombre, para poder ayudarle.</p></div><form>${E.p.map(([k,q,,o],i)=>o?`<fieldset><legend>${i+1}. ${q}</legend><div class="esc">${o.map(([t],j)=>`<label><input type="radio" name="${k}" value="${j}" required><span>${t}</span></label>`).join('')}</div></fieldset>`:`<div class="pt"><label for="e-${k}">${i+1}. ${q}</label><textarea id="e-${k}" name="${k}" rows="3" maxlength="800"></textarea></div>`).join('')}<button class="btn">Mandar</button></form></div>`;
 $('.enc form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),r={},reds=[];let bad=0;for(const [k,,,o] of E.p){const v=f.get(k);if(o){r[k]=o[v][1];if(o[v][2]){bad=1;reds.push(k)}}else r[k]=(v||'').trim()}
  (P.enc??={})[d]={at:Date.now(),r,...(bad?{bad}:{})};anota(`Sent week-1 survey, day ${d}`,bad?'NEEDS A CALL':'',0,{enc:{d,r,bad,reds}});guardaP();encuesta(d);scrollTo(0,0)};
}

/* ---------- glosario y juego de fotos ---------- */
const pestanas=a=>`<nav class="pest" aria-label="Glosario">${[['glosario','Palabras'],['fotos','Juego de fotos']].map(([k,t])=>`<a href="#${k}"${k===a?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const imgG=k=>DIBG[k]||`<img src="${({clip:'img/metal-seam.svg',tuff:'img/metal-tuffrib.svg',zbar:'img/metal-zbar.svg'})[k]||`img/g/${k}.jpg`}" alt="" loading="lazy">`;
const decir=t=>{if(!voz.ok)return;voz.parar();const u=new SpeechSynthesisUtterance(t.replace(/&/g,'and').replace(' / ',', ')),v=speechSynthesis.getVoices().find(x=>/en[-_]US/i.test(x.lang));u.lang='en-US';if(v)u.voice=v;u.rate=.8;speechSynthesis.speak(u)};
function glosario(){
 const mio=crew()==='Shingle'?GLOS.filter(g=>g[3]!=='Metal'&&g[4]!=='t-snips'&&g[5]!==16):GLOS,GR=['Todas',...new Set(mio.map(g=>g[3]))];let gr='Todas';
 app.innerHTML=`<div class="ancho"><div class="tope"><h1>Glosario</h1><p>Las palabras que va a oír en el techo. Toque la bocina para oírla en inglés.</p></div>${pestanas('glosario')}<div class="busca"><label for="bus">Buscar una palabra</label><input id="bus" type="search" autocomplete="off" placeholder="chimenea, drip edge, clavo…"></div><div class="ver" role="group" aria-label="Grupo">${GR.map(g=>`<button aria-pressed="${g===gr}">${g}</button>`).join('')}</div><p class="cont" role="status"></p><ul class="glo"></ul></div>`;
 const pin=()=>{const b=llano($('#bus').value.trim()),L=mio.filter(g=>(gr==='Todas'||g[3]===gr)&&(!b||llano(g[0]+' '+g[2]+' '+g[1]).includes(b)));
  $('.ancho>.cont').textContent=L.length?`${L.length} ${L.length===1?'palabra':'palabras'}`:'No está esa palabra. Avise a la oficina con el botón de abajo y la agregamos.';
  $('.glo').innerHTML=L.map(g=>`<li><div class="gi">${imgG(g[4])}</div><div class="gt"><h2>${g[0]}</h2><p class="son">Se oye: ${g[1]}</p><p>${g[2]}</p>${orden().includes(g[5])?`<a href="#m-${g[5]}/lec">Módulo ${num(g[5])}</a>`:''}</div>${voz.ok?`<button class="boc" data-w="${esc(g[0])}" aria-label="Oír ${esc(g[0])} en inglés"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9zM17 8.500a5 5 0 0 1 0 7M19.500 6a8.500 8.500 0 0 1 0 12"/></svg></button>`:''}</li>`).join('')};
 pin();let tb;$('#bus').oninput=()=>{pin();clearTimeout(tb);tb=setTimeout(()=>{if($('#bus')?.value.trim())anota('Searched glossary',$('#bus').value.trim(),0)},1200)};
 app.querySelectorAll('.ver button').forEach(b=>b.onclick=()=>{gr=b.textContent;app.querySelectorAll('.ver button').forEach(x=>x.setAttribute('aria-pressed',x===b));pin()});
 $('.glo').onclick=e=>{const b=e.target.closest('.boc');if(b){decir(b.dataset.w);anota('Heard a word',b.dataset.w,0)}};
}
const dentro=(z,x,y,r)=>Array.isArray(z[0])?z.reduce((s,[a,b],i)=>{const [c,d]=z[(i||z.length)-1];return (b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a?!s:s},false):Math.hypot(x-z[0],(y-z[1])*r)<=z[2];
function fotos(){
 const J=[['que','¿Qué es qué?','Le decimos una parte y usted la toca en la foto.'],['mal','¿Qué está mal?','Toque el error o el peligro en la foto.']];
 const n=k=>rondas(k).length;
 app.innerHTML=`<div class="ancho"><div class="tope"><h1>Juego de fotos</h1><p>Son fotos reales. Juegue las veces que quiera, no cuenta para su nota.</p></div>${pestanas('fotos')}<div id="fj"><ul class="s1 dosj">${J.map(([k,t,d])=>`<li><button data-k="${k}"><b>${t}</b><span>${d}</span><small>${n(k)} fotos${P.fot?.[k]!=null?`. Su mejor: ${P.fot[k]}%`:''}</small></button></li>`).join('')}</ul></div></div>`;
 app.querySelectorAll('#fj button').forEach(b=>b.onclick=()=>jugar(b.dataset.k,J.find(j=>j[0]===b.dataset.k)[1]));
}
const rondas=k=>FOTOS[k].filter(f=>!f[2]||crew()!=='Shingle').flatMap(f=>f[1].map(q=>[f[0],...q]));
function jugar(k,t){
 const c=$('#fj');c.innerHTML=`<h2>${t}</h2><div class="caja"></div><p><button class="btn sec" id="cam">Escoger otro juego</button></p>`;$('#cam').onclick=fotos;const caja=$('.caja',c);
 serie(caja,mezcla(rondas(k)),(c,[f,q,Z,w],cb)=>{
  const pre=k==='que'?'Toque '+q:q;c.append(el('p','preg',pre+'.'));const m=el('div','mapa toca'),im=el('img');im.src='img/'+f;im.alt='Foto de un trabajo de techo';m.append(im);c.append(m);const no=el('button','btn sec','No sé, enséñeme');c.append(no);let ya=0;
  const fin=(ok,x,y)=>{if(ya)return;ya=1;no.remove();m.classList.remove('toca');const r=im.getBoundingClientRect(),R=r.height/r.width,s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',`0 0 100 ${100*R}`);s.setAttribute('class','zona');s.setAttribute('aria-hidden','true');
   s.innerHTML=Z.map(z=>Array.isArray(z[0])?`<polygon points="${z.map(p=>p[0]+','+p[1]*R).join(' ')}"/>`:`<circle cx="${z[0]}" cy="${z[1]*R}" r="${z[2]}"/>`).join('')+(x!=null?`<g class="${ok?'bi':'ma'}"><circle cx="${x}" cy="${y*R}" r="2.200"/></g>`:'');m.append(s);
   anota('Photo game',`${ok?'Right':'Wrong'}: ${pre} (${f})`,0);cb(ok,w)};
  no.onclick=()=>fin(false);m.onclick=e=>{const r=im.getBoundingClientRect(),x=100*(e.clientX-r.left)/r.width,y=100*(e.clientY-r.top)/r.height;fin(Z.some(z=>dentro(z,x,y,r.height/r.width)),x,y)};
 },p=>{(P.fot??={})[k]=Math.max(P.fot[k]||0,p);anota('Finished photo game',`${k==='que'?'What is what':'Spot the mistake'}: ${p}%`,0);guardaP()});
}

/* ---------- avisar a la oficina: sale abajo en todas las páginas ---------- */
const TIPOS=[['No entiendo algo','Does not understand'],['Algo está mal escrito o equivocado','Something is wrong'],['Algo no funciona','Something is broken'],['Tengo una idea','Has an idea']];
$('#avisa button').onclick=()=>{
 const d=$('#rep'),don=[D?`Module ${num(D.n)}: ${nom(D.n)}`:({'':'Home',modulos:'Modules',notas:'Grades',glosario:'Glossary',fotos:'Photo game',cuenta:'Account',certificado:'Certificate'})[location.hash.slice(1)]||location.hash.slice(1),D?{lec:'Lesson, page '+(LI+1),jue:'Practice',cas:'Case',exa:'Exam'}[K]:'',($('.preg',app)||$('.lamina h2',app))?.textContent||''].filter(Boolean).join(' | ');
 d.innerHTML=`<form><h2>Avisar a la oficina</h2><p>Le mandamos también en qué página está.</p><div class="esc">${TIPOS.map(([t],i)=>`<label><input type="radio" name="t" value="${i}" required><span>${t}</span></label>`).join('')}</div><label for="rtx"><b>Cuéntenos</b></label><textarea id="rtx" name="x" rows="4" maxlength="1000" required></textarea><div class="acc"><button class="btn">Mandar</button><button type="button" class="btn sec" id="rno">Cancelar</button></div></form>`;
 $('#rno').onclick=()=>d.close();
 $('form',d).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),k=TIPOS[f.get('t')][1],x=f.get('x').trim();if(!x)return;if(!API)(P.rep??=[]).push({at:Date.now(),k,x,don});anota('REPORT TO OFFICE',`${k}: ${x}`,D?.n||0,{rep:{k,x,don}});guardaP();
  d.innerHTML=`<h2>Gracias</h2><p>${API?'La oficina lo va a leer.':'En la página real le llega a la oficina.'} Si es urgente o es de seguridad, llame: <a href="tel:+15405609727">${TELEFONO}</a>.</p><button class="btn">Cerrar</button>`;$('.btn',d).onclick=()=>d.close();$('.btn',d).focus()};
 d.showModal();
};

/* ---------- guía ---------- */
function verGuia(){
 const G=[{h:'Cómo funciona',ul:["Es un día en la oficina, cada persona en su teléfono o computadora. No hace falta un entrenador.","Una parte se marca completa solo cuando se hizo todo. El examen se abre al terminar lo demás.","Escaleras y arnés piden 100%, con 3 intentos. Después se bloquea hasta que la oficina dé más.","Si alguien necesita ayuda, llama a la oficina."]},
  {h:'Al día siguiente, antes de que suba',p:["Aquí aprende las reglas, pero no ha tocado una escalera ni un arnés. OSHA pide que alguien que conozca el tema le enseñe las dos cosas en persona antes de usarlas."],ol:["En el piso: revise la escalera con él y que él la ponga 4 a 1 y la amarre.","Que suba y baje con 3 puntos de contacto mientras usted mira.","Que se ponga el arnés solo. Revise costuras, piernas, pecho y el anillo de la espalda.","Que se conecte al ancla y jale la línea para probar.","Anote en la hoja quién le enseñó y la fecha. Esa persona firma el certificado impreso."],alto:"Hasta que alguien haga esto con él, trabaja en el piso: proteger, limpiar y acercar material."},
  ...GUIA.filter(b=>/Quién puede|metal que compramos/.test(b.h))];
 app.innerHTML=`<div class="ancho"><div class="tope"><h1>Guía de la oficina</h1><p>Esto solo lo ve usted.</p></div>${G.map(b=>`<div class="lamina">${bloque(b)}</div>`).join('')}</div>`;
}
/* ---------- SOLO EN LA VISTA PREVIA: cómo se vería la hoja de Google ---------- */
function verOficina(){
 const M=orden(),yo=M.map(nota),ej=[['Example: Luis','Metal',[100,90,90,80,100,90,80,70,null,null],'12 min ago'],['Example: Ana','Shingle',[90,100,90,null,null,null,null,null,null,null],'Yesterday']];
 const F=[[`${P.nombre} (you, in this preview)`,crew(),yo,'Now'],...ej],cel=(x,i)=>`<td class="c ${tono(x,i===1?2:i===2?3:0)}">${x==null?'':x+'%'}</td>`,W=Math.max(10,M.length);
 const act=(P.act||[]).slice(-40).reverse(),hora=t=>new Date(t).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}),
  tb=(H,R,no)=>R.length?`<div class="rueda"><table class="hj an"><thead><tr>${H.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr>${r.map(x=>Array.isArray(x)?`<td class="c ${x[1]}">${esc(x[0])}</td>`:`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<p>${no}</p>`,
  fall=Object.values(P.pre||{}).filter(p=>p.m).sort((x,y)=>y.m/y.v-x.m/x.v||y.m-x.m).slice(0,15),
  enc=[1,3,5].filter(d=>P.enc?.[d]).flatMap(d=>ENCUESTA[d].p.map(([k,,en,o])=>['Day '+d,en,o?.find(z=>z[1]===P.enc[d].r[k])?.[2]?[P.enc[d].r[k],'r']:P.enc[d].r[k]||'(left blank)'])),
  rs=orden().filter(seguro).map(n=>[P.nombre,n===2?'Ladders':'Harness',ultimo(n)?new Date(ultimo(n)).toLocaleDateString('en-US'):'Not passed yet',!vence(n)?'':repaso(n)?['Due now','r']:[new Date(vence(n)).toLocaleDateString('en-US'),'g']]);
 app.innerHTML=`<div class="ancho" lang="en"><div class="tope"><h1>Office sheet</h1><p>A preview of the Google Sheet in English. It fills in from what you click in this preview. The two example rows are made up.</p></div><h2 class="tit">Workers</h2><div class="rueda"><table class="hj"><thead><tr><th>Name</th><th>Crew</th><th>Passed</th>${Array.from({length:W},(_,i)=>`<th>${i===W-1?'Final':'Module '+(i+1)}</th>`).join('')}<th>Last seen</th></tr></thead><tbody>${F.map(([a,c,x,t])=>`<tr><td>${esc(a)}</td><td>${c}</td><td>${x.filter((v,i)=>v!=null&&v>=(i===1||i===2?100:MINIMO)).length}</td>${Array.from({length:W},(_,i)=>cel(x[i]??null,i)).join('')}<td>${t}</td></tr>`).join('')}</tbody></table></div><p class="clave"><span class="chip g">90% and up</span><span class="chip y">80 to 89%</span><span class="chip r">Did not pass, must retake</span></p><p>Modules 2 and 3 are safety, so anything under 100% is red. After 3 tries the exam locks until you allow more.</p>
 <h2 class="tit">Reports from workers</h2>${tb(['When','Type','What they said','Where they were'],(P.rep||[]).slice().reverse().map(r=>[hora(r.at),r.k,r.x,r.don]),'Nothing yet. Use the “Avisar a la oficina” button at the bottom of any page.')}
 <h2 class="tit">First-week survey</h2>${tb(['Survey','Question','Answer'],enc,'Nothing yet. The three surveys are on the home page. Red answers mean call that person.')}
 <h2 class="tit">Most-missed questions</h2>${tb(['Module','Question','Missed','Wrong answer picked most'],fall.map(p=>[num(p.n)+'',p.q,[`${p.m} of ${p.v}`,p.m/p.v>=.5?'r':'y'],Object.entries(p.c).sort((x,y)=>y[1]-x[1])[0][0]]),'Nothing yet. Miss a question on an exam and it shows up here.')}<p>With the whole crew, a question most people miss is either taught badly or worded badly. Fix the lesson or the question.</p>
 <h2 class="tit">Yearly safety refresher</h2>${tb(['Name','Exam','Last passed','Next due'],rs,'')}
  <h2 class="tit">Activity log</h2>${act.length?`<div class="rueda"><table class="hj"><thead><tr><th>Time</th><th>Module</th><th>What they did</th><th>Detail</th></tr></thead><tbody>${act.map(a=>`<tr><td>${new Date(a.at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit'})}</td><td>${num(a.n)||''}</td><td>${esc(a.q)}</td><td>${esc(a.d)}</td></tr>`).join('')}</tbody></table></div>`:'<p>Nothing yet. Open a module, read a page or take an exam, then come back here.</p>'}</div>`;
}

/* ---------- tiempo y rutas ---------- */
setInterval(()=>{if(!D||!X||document.hidden||!P)return;X.sec=(X.sec||0)+5;if(++tic%12===0)guardar(D.n)},5000);
addEventListener('pagehide',()=>{if(!P)return;ls.set(clave(P.c),P);if(!API)return;const n=falta1(),A=P.act||[];if(n!=null||A.length)try{navigator.sendBeacon(API,JSON.stringify(paquete(n??0,A.slice(-120))))}catch(e){}});
function ruta(){
 voz.parar();apagar();if(enExamen){enExamen.parar();anota('Left exam unfinished');enExamen=null}if(D&&P)guardar(D.n);D=X=null;
 const h=location.hash.slice(1),m=h.match(/^m-(\d+)(?:\/(\w+))?$/),n=m&&+m[1];menu();
 poner();
 if(!P)entrada();else if(n&&abierto(n))verModulo(n,m[2]);else if(h==='modulos'||n)modulos();else if(h==='notas')notas();else if(h==='glosario')glosario();else if(h==='fotos')fotos();else if(/^semana-[135]$/.test(h))encuesta(+h.slice(7));else if(h==='cuenta')cuenta();else if(h==='certificado'&&(todo()||ver3()))verCert();else if(h==='guia'&&ver3())verGuia();else if(h==='oficina'&&!API)verOficina();else inicio();
 scrollTo(0,0);
}
addEventListener('hashchange',()=>/^#c=/i.test(location.hash)?location.reload():ruta());
$('#salir').onclick=()=>{ls.del('hre-crew-yo');P=null;estado('');location.hash='';ruta()};
(async()=>{
 if(!API){P=ls.get(clave('PREVIA2'))||{c:'PREVIA2',nombre:'Fernando',puesto:'',dias:{},firmas:{},pend:{}};estado('Vista previa')}
 else{
  const qr=location.hash.match(/^#c=([\w-]{4,16})$/i);if(qr)history.replaceState(null,'',location.pathname);   // viene del QR de la hoja de bienvenida
  const c=qr?qr[1].toUpperCase():ls.get('hre-crew-yo');let mal='';if(c)try{await entrar(c);if(qr)anota('Signed in with the QR code')}catch(e){if(qr)mal=e.message}
  ruta();if(mal&&!P){$('#cod').value=c;$('.entrar .err').textContent=mal}return}
 ruta();
})();
}
