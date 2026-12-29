'use strict';
// Prueba sintética de identidad y contratos documentales: no diagnostica ni prescribe.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/dengue-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Dengue'),[
 {area:'Urgencias',group:'Infecciones',name:'Dengue',draft:''},
 {area:'Consulta externa',group:'Infecciones y exposiciones',name:'Dengue',draft:''},
 {area:'Salud territorial',group:'Vectores',name:'Dengue',draft:''}
]);
assert.equal((doc.match(/^\| DG\d\d \|/gm)||[]).length,27);
assert.equal((doc.match(/^\| DEN\d\d \|/gm)||[]).length,17);
const getEdges=d=>new Map(d.split('\n').filter(l=>/^\| DG\d\d \|/.test(l)).map(l=>{let a=l.split('|').slice(1,-1).map(x=>x.trim());return [a[0],new Set(a[2].match(/\bDG\d\d\b/g)||[])];}));
function contract(d){
 const e=getEdges(d);
 assert.deepEqual([...e.get('DG06')],['DG07','DG08','DG21']);
 assert.deepEqual([...e.get('DG08')],['DG09','DG10','DG21']);
 assert.deepEqual([...e.get('DG21')],['DG02','DG24']);
 assert.deepEqual([...e.get('DG25')],['DG26']);
 assert.deepEqual([...e.get('DG26')],['DG27']);
 assert.equal(e.get('DG27').size,0);
 assert.match(d,/no iniciar DG01 en Salud territorial/);
}
contract(doc);
// Dos negativos conservan el número de enlaces pero cambian destino clínico/territorial.
const bad1=doc.replace('DG09 si todos confirmados; DG10 si riesgo, intolerancia o acceso inadecuado; DG21 si no es posible verificar estabilidad.','DG09 si todos confirmados; DG10 si riesgo, intolerancia o acceso inadecuado; DG23 si no es posible verificar estabilidad.');
const bad2=doc.replace('DG26. |','DG11. |');
for(const bad of [bad1,bad2]){
 const count=d=>[...getEdges(d).values()].reduce((s,v)=>s+v.size,0);
 assert.equal(count(bad),count(doc));assert.throws(()=>contract(bad),assert.AssertionError);
}
for(const term of ['sin evaluación no equivale a A','no clasificar como A por ausencia de medición','sin demorar hidratación','no transfundir por hematocrito aislado','sin sangrado activo','2–4mL/kg/h','10mL/kg en 1h','5mL/kg/1h','20mL/kg en15–30min','no coloide rutina','ins 2024 días5/6','no automatizar aviso externo'])assert.ok(doc.toLowerCase().includes(term.toLowerCase()),term);
const branch=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');
let cases=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const out=branch('Dengue',a,r,c);
 if(a==='yes')assert.match(out,/traslado urgente/);
 else if(a==='')assert.match(out,/gravedad pendiente/);
 else if(c!=='yes')assert.match(out,/apoyo o remisión/);
 else if(r==='bad')assert.match(out,/reevaluación urgente/);
 else if(r==='good')assert.match(out,/no equivale a alta/);
 else assert.match(out,/Reevaluación pendiente/);
 cases++;
}
assert.equal(cases,27);
// Aritmética, no instrucciones para administrar dosis.
assert.equal(500*4,2000);assert.equal(70*10,700);assert.equal(70*5,350);
assert.equal(70*20,1400);assert.equal(15/60,.25);assert.equal(30/60,.5);
assert.ok(5<=5&&6>=6);assert.ok(20<=20&&20.01>20);
console.log('PASS dengue: tres identidades, dos mutaciones de destino de igual recuento rechazadas, 27 casos branch19, 27 nodos y 17 hallazgos. Sin validación médica.');
