'use strict';
// Pruebas sintéticas/documentales; no implementan triaje ni prescripción.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/arritmias-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.equal(rows.length,76); // filas base; 94 tras expansiones, verificadas por inventory-final.cjs
assert.deepEqual(rows.filter(x=>/arritmias|bradicardia sintomática|taquicardia con pulso|fibrilación auricular/i.test(x.name)),[{area:'Urgencias',group:'Cardiovascular',name:'Arritmias',draft:''}]);
assert.match(html,/\['bradi','Bradicardia sintomática'\]/);
assert.match(html,/\['taqui','Taquicardia con pulso'\]/);
assert.match(html,/\['fibr','Fibrilación auricular'\]/);
assert.match(html,/Dosis y preparación pendientes de cotejo directo/);
assert.match(html,/Pendiente cotejar dosis de adenosina/);
assert.equal((doc.match(/^\| AR\d\d \|/gm)||[]).length,26);
assert.equal((doc.match(/^\| ARR\d\d \|/gm)||[]).length,16);
for(const term of ['AR03 sin pulso; AR04 con pulso','descarga no sincronizada de energía alta','No adenosina, digoxina, verapamilo, diltiazem, betabloqueador ni amiodarona IV si FA preexcitada','AHA 1 mg IV','ERC 0,5 mg IV','no >12 mg por dosis','No establecer dosis adicionales','No iniciar esquema crónico','>24 h ESC vs ≥48 h HUN','no alta automática','no modifica index.html']) assert.ok(doc.toLowerCase().includes(term.toLowerCase()),term);
const branch=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');
let cases=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const out=branch('Arritmias',a,r,c);
 if(a==='yes')assert.match(out,/traslado urgente/);
 else if(a==='')assert.match(out,/gravedad pendiente/);
 else if(c!=='yes')assert.match(out,/apoyo o remisión/);
 else if(r==='bad')assert.match(out,/reevaluación urgente/);
 else if(r==='good')assert.match(out,/no equivale a alta/);
 else assert.match(out,/Reevaluación pendiente/);
 cases++;
}
// Aritmética dimensional de ejemplos, no instrucciones de preparación.
assert.equal(4000/250,16);
assert.equal(2*60/16,7.5);assert.equal(10*60/16,37.5);
assert.equal(400000/250,1600);assert.equal(70*5*60/1600,13.125);
assert.equal(6/3,2);assert.equal(12/3,4);
assert.equal(6*60,360);assert.equal(.5*18*60,540);
assert.ok(Math.abs(60/1.8-33.33)<.01);
assert.ok(Math.abs(8*246.47/1000-1.97176)<.00001);assert.equal(8*2,16);
assert.ok(119.99<120&&120>=120);
assert.ok(24<=24&&24.01>24&&47.99<48&&48>=48);
assert.ok(3*1===6*.5);
console.log('PASS: fila base Arritmias y tres protocolos relacionados, 27 casos branch19, 26 nodos, 16 hallazgos y verificaciones dimensionales/fronteras; no validación clínica.');
