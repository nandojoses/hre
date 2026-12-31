/* Hace la carpeta en/ (la versión en inglés) a partir de los archivos en español.
   Si cambia algo en español: node herramientas/ingles.js   Dice qué falta traducir y no escribe nada hasta que esté todo.
   *.en = "número|inglés", en el orden en que salen los textos. *.pairs = texto¦¦inglés para el código y los dibujos. */
const fs=require('fs'),{get,map,N}=require('./walk.js'),H=__dirname+'/';
let malo=0;const queja=(...x)=>{malo++;console.log(...x)},out={};
const lee=f=>Object.fromEntries(fs.readFileSync(H+f,'utf8').split('\n').filter(Boolean).map(l=>{const i=l.indexOf('|');return [l.slice(0,i),l.slice(i+1)]}));
const ESP=/[áéíóúñ¿¡]|\b(el|la|los|las|de|del|con|para|que|una?|se|por|su|al|en|y|no hay|sin)\b/i;
function traduce(o,f){const D=lee(f),L=[],S=new Map(),same=[];const r=map(o,s=>{if(!S.has(s)){S.set(s,L.length);L.push(s)}const k=S.get(s);if(D[k]==null){if(ESP.test(s))queja(f,'falta',k,s);else if(!same.includes(s))same.push(s);return s}return D[k]});for(const k in D)if(+k>=L.length)queja(f,'sobra',k);console.log(f,L.length,'textos. Igual en los dos:',same.join(' · ').slice(0,900));return r}
const fijos=o=>JSON.stringify(o).replace(/"(img)":\s*"([\w-]+)\.svg"/g,'"$1":"en/$2.svg"').replace(/"((?:capas|metal-[\w]+))\.svg"/g,'"en/$1.svg"').replace(/"en\/en\//g,'"en/');
const {ILUS,ICO}=get('ilus.js','({ILUS,ICO})');
const es=get('dias.js','DIAS').filter(d=>![11,12,13].includes(d.n)),en=traduce(es.map(d=>({...d,caso:0})),'dias.en');en.forEach(d=>{d.caso=require('./casos.js')[d.n].en});   // los casos ya vienen en los dos idiomas

es.forEach((d,i)=>{delete en[i].campo;delete en[i].campoM;delete en[i].meta;d.leccion.forEach((b,j)=>{const e=en[i].leccion[j];if(ILUS[b.h])e.k=b.h;if(b.ul)e.ic=b.ul.map(x=>ICO.findIndex(z=>z[0].test(x)))})});
const all=[];en.forEach(d=>all[d.n-1]=d);for(let i=0;i<all.length;i++)all[i]=all[i]||null;
out['dias.js']='const DIAS='+fijos(all)+';\n';
out['banco.js']='const BANCO='+JSON.stringify(traduce(Object.fromEntries(Object.entries(get('banco.js','BANCO')).filter(([k])=>!['11','12','13'].includes(k))),'banco.en'))+';\n';
const v=get('videos.js','({VIDEOS,BIENVENIDA})');out['videos.js']='const VIDEOS='+JSON.stringify(traduce(v.VIDEOS,'videos.en'))+';\nconst BIENVENIDA='+JSON.stringify(v.BIENVENIDA)+';\n';
const g=get('glosario.js','({GLOS,DIBG,FOTOS,ENCUESTA})');
out['glosario.js']='const GLOS='+JSON.stringify(traduce(g.GLOS.map(x=>[x[0],'',...x.slice(2)]),'glos.en'))+';\nconst DIBG='+JSON.stringify(g.DIBG).replace(/10 pies/g,'10 feet')+';\nconst FOTOS='+fijos(traduce(g.FOTOS,'fotos.en'))+';\nconst ENCUESTA='+JSON.stringify(traduce(g.ENCUESTA,'enc.en'))+';\n';
out['semana.js']=fs.readFileSync(H+'guia.js','utf8');
const pares=(txt,f,q)=>{for(const l of fs.readFileSync(H+f,'utf8').split('\n').filter(Boolean)){const [a,b]=l.split('¦¦');if(!txt.includes(a)){if(!q)queja(f,'no está:',a.slice(0,110));continue}if(q)q.add(a);txt=txt.split(a).join(b||'')}return txt};
for(const f of ['app','ilus','cert'])out[f+'.js']=pares(fs.readFileSync(N+f+'.js','utf8'),f+'.pairs');
const usados=new Set();for(const f of fs.readdirSync(N+'img').filter(f=>f.endsWith('.svg')))out['../img/en/'+f]=pares(fs.readFileSync(N+'img/'+f,'utf8'),'svg.pairs',usados);
if(malo){console.log('\nFALTAN',malo);process.exitCode=1}else{fs.mkdirSync(N+'en',{recursive:true});fs.mkdirSync(N+'img/en',{recursive:true});for(const f in out)fs.writeFileSync(N+'en/'+f,out[f]);console.log('Listo:',Object.keys(out).length,'archivos')}
