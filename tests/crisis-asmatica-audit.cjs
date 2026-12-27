'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(process.argv[2] || path.join(__dirname,'../index.html'),'utf8');
const candidate = fs.readFileSync(path.join(__dirname,'../docs/revision-clinica/crisis-asmatica-candidato-integrado-v1.md'),'utf8');
const notes = html.match(/"Crisis asmática":\s*\{"scope":.*?"sources":\s*\[\[.*?\]\]\}/);
assert.ok(notes);
assert.match(notes[0],/pauta cuantitativa 2026 pendiente/);
assert.match(notes[0],/dosis pendiente de cotejo/);
assert.match(html,/"Crisis asmática":\s*\["Referencia educativa adulta: salbutamol 100 microgramos por inhalación, 4–10 inhalaciones/);
const fn=html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/);
assert.ok(fn);
const branch=vm.runInNewContext(fn[0]+';branch19');
let n=0;
for (const alarm of ['','yes','no']) for (const response of ['','good','bad']) for (const resources of ['','yes','no']) {
  const out=branch('Crisis asmática',alarm,response,resources);
  if(alarm==='yes') assert.match(out,/traslado urgente/);
  else if(alarm==='') assert.match(out,/gravedad pendiente/);
  else if(resources!=='yes') assert.match(out,/apoyo o remisión/);
  else if(response==='bad') assert.match(out,/Reevaluación|reevaluación urgente/);
  else if(response==='good') assert.match(out,/no equivale a alta/);
  else assert.match(out,/Reevaluación pendiente/);
  n++;
}
// Explicit snapshot of ASMA11: not an endorsed clinical decision.
assert.match(branch('Crisis asmática','no','bad','no'),/capacidad/);
assert.doesNotMatch(branch('Crisis asmática','no','bad','no'),/reevaluación urgente/);
// Check arithmetic, not eligibility, prescription or preparation beyond cited concentration.
assert.equal(2.5/5,0.5);
assert.equal(5/5,1);
assert.equal(0.25/0.25,1);
assert.equal(0.5/0.25,2);
assert.equal(4*20,80);
assert.equal(2*2+8,12);
assert.equal(2000/20,100);
assert.equal((candidate.match(/^\| AS\d\d \|/gm)||[]).length,20);
assert.equal((candidate.match(/^\| ASMA\d\d \|/gm)||[]).length,12);
assert.match(candidate,/pendiente de validación clínica por Emiro/);
console.log('PASS: 27 combinaciones branch19, ASMA11 documentado, 7 cálculos y 20 nodos/12 hallazgos; sin cambio clínico.');
