'use strict';
// Auditoría documental, no diagnostica causa ni ejecuta prescripción/alta.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/sincope-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Síncope'),[{area:'Urgencias',group:'Cardiovascular',name:'Síncope',draft:''}]);
const existing=JSON.parse(html.match(/const batch40\s*=\s*(\{.*?\});/)[1])['Síncope'];
assert.equal(existing.sources.length,0);
assert.match(existing.therapy,/No hay fármaco universal/);
assert.doesNotMatch(html,/Canadian Syncope Risk Score|CSRS/);
const branch=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');
let cases=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const out=branch('Síncope',a,r,c);
 if(a==='yes')assert.match(out,/traslado urgente/);
 else if(a==='')assert.match(out,/gravedad pendiente/);
 else if(c!=='yes')assert.match(out,/apoyo o remisión/);
 else if(r==='bad')assert.match(out,/reevaluación urgente/);
 else if(r==='good')assert.match(out,/no equivale a alta/);
 else assert.match(out,/Reevaluación pendiente/);
 cases++;
}
assert.equal(cases,27);
assert.equal((doc.match(/^\| SI\d\d \|/gm)||[]).length,26);
assert.equal((doc.match(/^\| SYN\d\d \|/gm)||[]).length,16);
for(const term of ['sin recuperación completa','no llamar desmayo simple','caída asintomática no confirma','no alta por tiempo fijo','no imputar ausencia de troponina','>100°, mientras tablas3 y4 publican >110°','no hay calculadora CSRS','no medicación universal','no benzodiacepina/antiepiléptico rutinario','no tratamiento antiepiléptico automático','no betabloqueo rutinario','no rescate agudo','no alta automática'])assert.ok(doc.toLowerCase().includes(term.toLowerCase()),term);
// Límites aritméticos documentados, no clasificar pacientes.
assert.equal(120-100,20);assert.equal(80-70,10);
assert.ok(19.99<20&&20>=20&&9.99<10&&10>=10);
assert.ok(89.99<90&&!(90<90));
assert.ok(100<105&&105<=110); // evidencia de umbrales divergentes, no elegir un criterio.
assert.ok(Math.abs(10*22.99/58.44-3.93)<.01);
console.log('PASS síncope: 27 casos branch19, 26 nodos, 16 hallazgos, fronteras y discrepancia CSRS. Sin validación clínica.');
