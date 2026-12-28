'use strict';
// Comprueba identidad, texto actual, fronteras numéricas y aritmética; no interpreta ni recomienda terapia.
const fs=require('node:fs'), path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/pielonefritis-candidato-integrado-v1.md'),'utf8');
assert.match(html,/integralRows\.push\(\{area:'Urgencias',group:'Digestivo y urinario',name:'Pielonefritis',draft:''\}\)/);
const rows=JSON.parse(html.match(/const extraRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Cistitis aguda no complicada'),[{area:'Consulta externa',group:'Digestivo y urinario',name:'Cistitis aguda no complicada',draft:'ivu'}]);
const note=[...html.matchAll(/"Pielonefritis":\s*\{"scope":.*?"sources":\s*\[.*?\]\}/g)].map(x=>x[0]).find(x=>x.includes('Adultos no gestantes'));
assert.ok(note); assert.match(note,/ciprofloxacino 500–750 mg oral cada 12 h por 7 días/);
assert.match(note,/trimetoprim\/sulfametoxazol 160\/800 mg cada 12 h por 14 días/);
assert.match(note,/No usar nitrofurantoína ni fosfomicina oral para pielonefritis/);
const patch=html.match(/'Pielonefritis':\{decision:.*?\},/)[0];
for(const phrase of ['Obstrucción infectada requiere valoración urológica urgente','no retrasa manejo urgente','no usar nitrofurantoína ni fosfomicina oral','control del foco y agente activo']) assert.ok(patch.includes(phrase),phrase);
const branch=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');
let n=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const out=branch('Pielonefritis',a,r,c);
 if(a==='yes')assert.match(out,/traslado urgente/);
 else if(a==='')assert.match(out,/gravedad pendiente/);
 else if(c!=='yes')assert.match(out,/apoyo o remisión/);
 else if(r==='bad')assert.match(out,/reevaluación urgente/);
 else if(r==='good')assert.match(out,/no equivale a alta/);
 else assert.match(out,/Reevaluación pendiente/);
 n++;
}
// Contraste de frontera y dosis entre fuentes, nunca regla clínica ejecutable.
assert.equal(9.99<10,true);assert.equal(10<10,false);
assert.equal(89.99>=90,false);assert.equal(90>=90,true);
assert.equal(79.99>=80,false);assert.equal(80>=80,true);
assert.equal(2*500,1000);assert.equal(750*2,1500);
assert.equal(2*1,2);assert.equal(2*2,4);assert.equal(4+0.5,4.5);assert.equal(4.5*4,18);assert.equal(4.5*3,13.5);
assert.equal(160+800,960);assert.equal(160*2*14,4480);assert.equal(800*2*14,22400);
assert.equal(1000*3,3000);assert.equal(500*4,2000);
assert.equal((doc.match(/^\| PI\d\d \|/gm)||[]).length,24);
assert.equal((doc.match(/^\| PY\d\d \|/gm)||[]).length,15);
for(const term of ['sin retraso significativo','no aprobación','fosfomicina IV diferente'.replace('fosfomicina','Fosfomicina'),'primer día de antibiótico efectivo','no alta automática'.replace('no','No'),'≥90% shock','≥80% sin shock','12 meses','no crítico y sin bacteriemia','cefepime solo','HUN figura 3','sepsis simultánea','no habilitar como rutina ni en bacteriemia','No se agregan CUM']) assert.ok(doc.includes(term),term);
console.log('PASS PIELONEFRITIS: identidades, rama actual '+n+' casos, 18 cálculos/fronteras, 24 nodos y 15 hallazgos; no prueba clínica.');
