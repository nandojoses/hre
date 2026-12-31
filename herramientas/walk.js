/* Recorre los textos de las lecciones. Lo usa ingles.js */
const fs=require('fs'),vm=require('vm');
const N=require('path').join(__dirname,'..')+'/';
const get=(f,n)=>vm.runInNewContext(fs.readFileSync(N+f,'utf8')+';'+n,{});
const SKIP=new Set(['img','tipo','video','n','todo','final','c','campo','meta','min','id','por','dob','de','a','e','puesto','key']);
// walk with callback on every translatable string; f(str,path)->newstr
function map(o,f,path=[]){
 if(typeof o==='string'){return tr(o,path)?f(o,path):o}
 if(Array.isArray(o))return o.map((x,i)=>map(x,f,[...path,i]));
 if(o&&typeof o==='object'){const r={};for(const k in o)r[k]=(k==='a'&&Array.isArray(o[k])||k==='img'&&Array.isArray(o[k])||!SKIP.has(k))?map(o[k],f,[...path,k]):o[k];return r}
 return o}
function tr(s,p){if(/\.(jpg|png|svg)$/.test(s))return false;if(p.includes('enl')&&p[p.length-1]===0)return false;return /[A-Za-zÁ-ú]/.test(s)}
module.exports={get,map,N};
