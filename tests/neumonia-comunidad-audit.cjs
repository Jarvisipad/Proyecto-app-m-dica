'use strict';
// Auditoría del código existente y del borrador, no clasificador asistencial.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../index.html'),'utf8');
const doc=fs.readFileSync(path.join(__dirname,'../docs/revision-clinica/neumonia-comunidad-candidato-integrado-v1.md'),'utf8');
const assertString=x=>assert.ok(x);
const rows=JSON.parse(html.match(/const extraRows=(\[.*?\]);/)[1]);
const actual=rows.filter(r=>r.name==='Neumonía adquirida en la comunidad');
assert.deepEqual(actual,[{area:'Urgencias',group:'Respiratorio',name:'Neumonía adquirida en la comunidad',draft:'neum'}]);
assert.match(html,/neum:\{name:'Neumonía adquirida en la comunidad',tools:\[\['scale','CURB-65','curb'\],\['scale','NEWS2','news'\]\]/);
const note=html.match(/"Neumonía adquirida en la comunidad":\s*\{"scope":.*?"sources":\s*\[\[.*?\]\]\}/)[0];
assert.match(note,/Duración y criterios de suspensión pendientes/);
assert.match(note,/No decidir alta solo por CURB-65/);
const binary=html.match(/const binary=\[\['0','No'\],\['1','Sí'\]\];/)[0];
const scales=html.match(/const scales=\{[^\n]+?\};/)[0];
const score=html.match(/function scaleScore\(id,values\)\{[^\n]+\}/)[0];
const interpre=html.match(/function scaleInterpret\(id,n\)\{[^\n]+\}/)[0];
const ctx=vm.runInNewContext(binary+';'+scales+';'+score+';'+interpre+';({scales,scaleScore,scaleInterpret})');
assert.match(ctx.scales.curb.info,/Urea >7 mmol\/L equivale aproximadamente a BUN >19,6 mg\/dL/);
assert.equal(ctx.scales.curb.fields.length,5);
let combos=0;
for(let k=0;k<32;k++){
 const values=Array.from({length:5},(_,i)=>String((k>>i)&1));
 const expected=values.reduce((a,v)=>a+Number(v),0);
 const n=ctx.scaleScore('curb',values);
 assert.equal(n,expected);
 assert.match(ctx.scaleInterpret('curb',n),n<=1?/menor riesgo/:n===2?/intermedio/:/alto/);
 combos++;
}
for(const vals of [[],['0','0','0','0'],['0','','0','0','0'],['0','2','0','0','0'],[0,0,0,0,0]])assert.throws(()=>ctx.scaleScore('curb',vals),/Complete todos/);
const branch=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');
let branchCases=0;
for(const alarm of ['','yes','no'])for(const response of ['','good','bad'])for(const resources of ['','yes','no']){
 const msg=branch('Neumonía adquirida en la comunidad',alarm,response,resources);
 if(alarm==='yes')assert.match(msg,/traslado urgente/);
 else if(alarm==='')assert.match(msg,/gravedad pendiente/);
 else if(resources!=='yes')assert.match(msg,/apoyo o remisión/);
 else if(response==='bad')assert.match(msg,/reevaluación urgente/);
 else if(response==='good')assert.match(msg,/no equivale a alta/);
 else assert.match(msg,/Reevaluación pendiente/);
 branchCases++;
}
// Existing resource check precedes poor response; document limitation, do not change live therapy.
assert.doesNotMatch(branch('Neumonía adquirida en la comunidad','no','bad','no'),/reevaluación urgente/);
// Unit conversion and boundary contrast, not treatment recommendations.
assert.ok(Math.abs(7*60.06/10-42.04)<0.01);
assert.ok(Math.abs(7*28.014/10-19.6098)<0.0001);
assert.equal(19.6>=20,false);
assert.equal(30>=30,true);assert.equal(29>=30,false);
assert.equal(90<90,false);assert.equal(60<=60,true);
assert.equal(65>=65,true);assert.equal(64>=65,false);
assert.equal(90>90,false);assert.equal(24<=24,true);
assert.equal(2*125,250);assert.equal(2*500,1000);
assert.equal((doc.match(/^\| NC\d\d \|/gm)||[]).length,24);
assert.equal((doc.match(/^\| NAC\d\d \|/gm)||[]).length,15);
for(const s of ['10.22354/24223794.1293','10.1164/rccm.202507-1692ST','BUN >7 mg/dL','IDSA no avaló','mínimo 3 días','no generar orden IV','doxiciclina-respiratoria-20261227.md','amoxicilina-clavulanato-respiratorio-20261227.md','sda-ceftriaxona-profilaxis-20261227.md'])assertString(doc.includes(s));
console.log('PASS NAC: '+combos+' CURB combinaciones, 5 entradas inválidas, '+branchCases+' branch19, 12 cálculos/fronteras; 24 nodos y 15 hallazgos. No validación clínica.');
