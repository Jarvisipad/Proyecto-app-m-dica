'use strict';
// Trazabilidad documental y pruebas sintéticas: no calcula prescripciones.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'../docs/revision-clinica');
const doc=fs.readFileSync(path.join(base,'antimalaricos-orales-g6pd-20261228.md'),'utf8');
const d=JSON.parse(fs.readFileSync(path.join(base,'antimalaricos-orales-cum-20261228.json'),'utf8'));
const candidate=fs.readFileSync(path.join(base,'malaria-candidato-integrado-v1.md'),'utf8');
function verify(x){
 assert.equal(x.aprobado,false);assert.equal(x.disponibilidadIPS,'no confirmada');
 assert.equal(x.datos.length,12);assert.equal(new Set(x.datos.map(i=>i.expediente+'-'+i.cum)).size,12);
 assert.equal(x.datos.reduce((s,i)=>s+i.filas,0),16);assert.equal(x.filasBrutas-x.filasExcluidasHidroxicloroquina,16);assert.equal(x.cumBrutos-x.cumExcluidos,12);
 assert.deepEqual([...new Set(x.datos.map(i=>i.expediente))],['19943341','19973372']);
 for(const i of x.datos){
  assert.equal(i.via,'ORAL');assert.equal(i.estadoCUM,'Activo');assert.equal(i.muestra,'No');assert.equal(i.estadoRegistro,'Vigente');
  assert.equal(i.mgBase,i.expediente==='19943341'?15:150);assert.equal(i.mgSal,i.expediente==='19943341'?27.2:250);
 }
 assert.deepEqual(x.registroSinCUM.map(i=>i.expediente),['20305885','20134036','20175128','20239141']);
 assert(x.registroSinCUM.slice(1).every(i=>i.estado==='Temp. no comerc - Vigente'));
}
verify(d);
for(const change of [x=>x.datos[0].mgBase=27.2,x=>x.datos[8].mgBase=250,x=>x.registroSinCUM[2].estado='Vigente y comercializado',x=>x.aprobado=true]){
 const b=structuredClone(d);change(b);assert.throws(()=>verify(b),assert.AssertionError);
}
function verifyDoc(s){
 assert.match(s,/\*\*Tafenoquina:\*\* solo con cloroquina para vivax, no mixta con TCA/);
 assert.match(s,/No usar dosis altas ni tafenoquina cuando no hay prueba\./);
 for(const term of ['>6,1 UI/g Hb','4,1–6,0 UI/g Hb','<4,0 UI/g Hb','límites 4,0 y 6,1 quedan sin etiqueta literal','Normal del lector en hombre no equivale a >70%','no iniciar altas dosis/TQ','No usar dosis altas ni tafenoquina cuando no hay prueba','no mixta con TCA','No combinar PQ+TQ','no usar OR','No retrasar fase sanguínea','No alta en intermedia automática','300 mg única','No triplicar','0,25 mg base/kg/día x14d','1 mg/kg/día x7d solo con observación directa diaria','21 establecimientos en 8 departamentos','sin CUM en consulta','no usar Hb del analizador'])assert.ok(s.toLowerCase().includes(term.toLowerCase()),term);
}
verifyDoc(doc);
for(const [a,b] of [['Normal del lector en hombre no equivale a >70%','Normal del lector en hombre equivale a >70%'],['no mixta con TCA','sí mixta con TCA'],['No usar dosis altas ni tafenoquina cuando no hay prueba','Usar tafenoquina cuando no hay prueba']]){
 const z=doc.replace(a,b);assert.notEqual(z,doc);assert.throws(()=>verifyDoc(z),assert.AssertionError);
}
assert.equal((doc.match(/^\| AOR\d\d \|/gm)||[]).length,16);
assert.match(candidate,/antimalaricos-orales-g6pd-20261228.md/);
// Comparaciones matemáticas de fuentes, no decisiones reales.
assert.equal(.25*14,3.5);assert.equal(.5*7,3.5);assert.equal(.5*14,7);assert.equal(1*7,7);assert.equal(.75*8,6);
assert.equal(150*(4+4+2),1500);assert.equal(25*3,75);assert.equal(150*2,300);assert.equal(50*2,100);assert.equal(50*4,200);
console.log('PASS oral: 12 CUM, 4 expedientes sin CUM, 16 hallazgos, 7 mutaciones y 10 cálculos. No evaluación clínica.');
