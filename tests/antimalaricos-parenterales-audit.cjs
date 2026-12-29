'use strict';
// Conciliación documental y aritmética sintética, no motor de prescripción.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),base=path.join(root,'docs/revision-clinica');
const doc=fs.readFileSync(path.join(base,'antimalaricos-parenterales-20261228.md'),'utf8');
const data=JSON.parse(fs.readFileSync(path.join(base,'antimalaricos-parenterales-cum-20261228.json'),'utf8'));
function contract(x){
 assert.equal(x.aprobado,false);assert.equal(x.disponibilidadIPS,'no confirmada');assert.equal(x.cumParenterales,0);
 assert.equal(x.datos.length,9);assert.equal(new Set(x.datos.map(d=>d.expediente+'-'+d.cum)).size,9);
 assert.equal(x.datos.reduce((n,d)=>n+d.filas,0),36);
 const e=new Set(x.datos.map(d=>d.expediente));assert.deepEqual([...e],['20005913','20012776']);
 for(const d of x.datos){
   assert.equal(d.via,'ORAL');assert.equal(d.uso,'solo-contraste-oral');
   assert.equal(d.estadoRegistro,'Vigente');assert.equal(d.estadoCUM,'Activo');assert.equal(d.muestra,'No');
   assert.equal(d.atc,'P01BE52');
   assert.deepEqual(d.componentes.map(c=>[c.nombre,c.cantidad,c.unidad]),[['ARTEMETERO','20','mg'],[d.expediente==='20005913'?'LUMEFANTRINA':'LUMENFANTRINA','120','mg']]);
 }
}
contract(data);
for(const mutate of [x=>x.datos[0].via='INTRAMUSCULAR',x=>x.datos[0].uso='alternativa-parenteral',x=>x.datos[0].componentes[0].cantidad='80',x=>x.aprobado=true]){
 const bad=structuredClone(data);mutate(bad);assert.throws(()=>contract(bad),assert.AssertionError);
}
assert.equal((doc.match(/^\| AMP\d\d \|/gm)||[]).length,12);
for(const term of ['IV 10mg/mL; IM 20mg/mL','IV e IM 20mg/mL','IV exclusivamente','No IV, no diluir con SSN','No IV directo ni bolo','300 mg/1mL','1Q102380','1Q102381','IRUDERM CREMA','no activar alternativa parenteral','no se confirmó cuál','no se añaden CUM orales'])assert(doc.toLowerCase().includes(term.toLowerCase()),term);
// Validación de relación concentración/dilución y diferencia de volumen: datos ficticios.
assert.equal(60/(1+5),10);assert.equal(60/(1+2),20);assert.equal(60/3,20);assert.equal(110/11,10);
assert.equal(50*2.4,120);assert.equal(120/10,12);assert.equal(120/20,6);
assert.equal(600/2,300);assert.equal(20/4,5);assert.equal(10*.8,8);assert.equal(3.2/80,.04);assert.equal(1.6/80,.02);
assert(Math.abs((164/731-107/730)*100-7.8)<.2);assert(Math.abs((1-(107/730)/(164/731))*100-34.7)<.2);
console.log('PASS: 9 CUM orales de contraste, 0 parenterales, 12 hallazgos, 4 mutaciones y 14 comprobaciones aritméticas. No validación clínica.');
