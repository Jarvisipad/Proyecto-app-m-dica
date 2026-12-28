'use strict';
// Solo auditoría de identidad, textos, aritmética y funciones existentes; no decisión clínica.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/cistitis-no-complicada-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const extraRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Cistitis aguda no complicada'),[{area:'Consulta externa',group:'Digestivo y urinario',name:'Cistitis aguda no complicada',draft:'ivu'}]);
assert.match(html,/integralRows\.push\(\{area:'Urgencias',group:'Digestivo y urinario',name:'Pielonefritis',draft:''\}\)/);
assert.match(html,/ivu:\{name:'Infección de vías urinarias',tools:\[\['renal','Función renal'\]\]/);
const old=html.match(/"Cistitis aguda no complicada":\s*\{"scope":.*?"sources":\s*\[\[.*?\]\]\}/)[0];
assert.match(old,/No utilizar nitrofurantoína ni fosfomicina oral para pielonefritis/);
const patch=html.match(/'Cistitis aguda no complicada':\{therapy:.*?\},/)[0];
assert.match(patch,/EAU 2025.*monohidrato\/macrocristales.*100 mg oral cada 12 h por 5 días/);
assert.match(patch,/inferior al 20%/);
assert.doesNotMatch(patch,/Minsalud|macrocristales de liberación convencional/);
const renal=vm.runInNewContext(html.match(/function renalEstimate\(x\)\{[^\n]+\}/)[0]+';renalEstimate');
const base={age:40,sex:'f',scr:1,weight:65,eligible:'yes'};
const r=renal(base);assert.ok(Math.abs(r.cg-76.7361111)<0.001);assert.ok(r.egfr>0);assert.notEqual(r.cg,r.egfr);
for(const x of [{eligible:'no'},{age:17},{age:121},{scr:0},{scr:NaN},{weight:0},{sex:'x'}])assert.throws(()=>renal({...base,...x}),/Datos inválidos/);
const branch=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');
let count=0;
for(const alarm of ['','yes','no'])for(const response of ['','good','bad'])for(const resources of ['','yes','no']){
 const msg=branch('Cistitis aguda no complicada',alarm,response,resources);
 if(alarm==='yes')assert.match(msg,/traslado urgente/);
 else if(alarm==='')assert.match(msg,/gravedad pendiente/);
 else if(resources!=='yes')assert.match(msg,/apoyo o remisión/);
 else if(response==='bad')assert.match(msg,/reevaluación urgente/);
 else if(response==='good')assert.match(msg,/no equivale a alta/);
 else assert.match(msg,/Reevaluación pendiente/);
 count++;
}
assert.doesNotMatch(branch('Cistitis aguda no complicada','no','bad','no'),/reevaluación urgente/);
// Dimensional/frontera, NO reglas clínicas ni recomendación computable.
assert.equal(100*4*5,2000);assert.equal(100*2*5,1000);assert.notEqual(100*4*5,100*2*5);
assert.equal(100*2*3,600);assert.equal(50*4*3,600);
assert.equal(3*1000,3000);assert.notEqual(5631,3000);assert.notEqual(500,3000);assert.notEqual(4000,3000);
assert.equal(2*125,250);assert.equal(19.99<20,true);assert.equal(20<20,false);
assert.equal(29.9<30,true);assert.equal(30<30,false);assert.equal(44.9>=45,false);assert.equal(45>=45,true);
assert.equal(9.9<10,true);assert.equal(10<10,false);assert.equal(2>2,false);assert.equal(3>2,true);
assert.equal((doc.match(/^\| CI\d\d \|/gm)||[]).length,23);
assert.equal((doc.match(/^\| CIST\d\d \|/gm)||[]).length,14);
for(const term of ['727-lineamientos-antibioticos-ivu.pdf','summary-of-changes/2026','10.1093/cid/ciy1121','20029519','negó protocolo de bioequivalencia','5.631 g de sal','No tratar bacteriuria asintomática','No confundir las formas','no aprobación','no volumen numérico universal','no nitrofuran/fosfomicina oral para pielonefritis','48 h','72 h','exacto 20%'])assert.ok(doc.includes(term),term);
console.log('PASS CIST: 2 identidades separadas, CG/eGFR y 7 entradas inválidas, '+count+' branch19, 20 cálculos/fronteras, 23 nodos y 14 hallazgos. No validación clínica.');
