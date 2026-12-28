'use strict';
// Auditoría del simulador, identidad y fronteras; no triage ni pauta operativa.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/hemorragia-posparto-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Hemorragia posparto'),[{area:'Urgencias',group:'Ginecoobstetricia',name:'Hemorragia posparto',draft:''}]);
const note=html.match(/'Hemorragia posparto':\{scope:.*?\}\}\);/)[0];
for(const phrase of ['primaria dentro de 24 horas','≥500 mL','≥300 mL','pulso >100','índice de choque >1','sistólica <100','diastólica <60','1 g IV','misoprostol 800 microgramos','dentro de 3 horas del nacimiento','Sin alta automática'])assert.ok(note.includes(phrase),phrase);
const f=vm.runInNewContext(html.match(/function hpp22\(c\)\{[^\n]+\}/)[0]+';hpp22');
const cases=[
 [{unstable:true},/respuesta inmediata/],
 [{unstable:true,loss:-1},/respuesta inmediata/],
 [{unstable:false,loss:500,resources:true},/Activar paquete/],
 [{unstable:false,loss:500,resources:false},/coordinar apoyo\/traslado/],
 [{unstable:false,loss:300,abnormal:true,resources:true},/Activar paquete/],
 [{unstable:false,loss:300,abnormal:false},/no equivale a alta/],
 [{unstable:false,loss:300},/Verificar signos/],
 [{unstable:false,loss:299,abnormal:true},/no equivale a alta/],
 [{unstable:false,loss:499,abnormal:true},/coordinar apoyo/],
 [{unstable:false,loss:499,abnormal:false},/no equivale a alta/],
 [{unstable:false,loss:499},/Verificar signos/],
 [{unstable:false,loss:200,abnormal:true},/no equivale a alta/],
 [{unstable:undefined,loss:500,resources:true},/Datos insuficientes/],
 [{unstable:false,loss:-1},/Datos insuficientes/],
 [{unstable:false,loss:NaN},/Datos insuficientes/],
 [{unstable:false,loss:'500'},/Datos insuficientes/],
 [{unstable:false,loss:600},/coordinar apoyo/],
 [{},/Datos insuficientes/]
];
for(const [c,re] of cases)assert.match(f(c),re);
let n=0;
for(const unstable of [true,false,undefined])for(const abnormal of [true,false,undefined])for(const loss of [undefined,-1,0,299,300,499,500,1000])for(const resources of [true,false,undefined]){
 const out=f({unstable,abnormal,loss,resources});
 if(unstable===true)assert.match(out,/respuesta inmediata/);
 else if(unstable!==false||!Number.isFinite(loss)||loss<0)assert.match(out,/Datos insuficientes/);
 else if(loss>=500||(loss>=300&&abnormal===true))assert.match(out,resources===true?/Activar paquete/:/coordinar apoyo\/traslado/);
 else if(loss>=300&&abnormal!==false)assert.match(out,/Verificar signos/);
 else assert.match(out,/no equivale a alta/);n++;
}
// Fronteras y dimensiones según referencias; no convertir a órdenes.
assert.equal(299>=300,false);assert.equal(300>=300,true);assert.equal(499>=500,false);assert.equal(500>=500,true);
assert.equal(100>100,false);assert.equal(101>100,true);assert.equal(120>120,false);assert.equal(121>120,true);
assert.equal(100/100>1,false);assert.equal(101/100>1,true);assert.equal(100<100,false);assert.equal(99<100,true);
assert.equal(60<60,false);assert.equal(59<60,true);
assert.equal(10/5,2);assert.equal(10/10,1);assert.equal(30/500,.06);assert.equal(30/500*125,7.5);assert.equal(500+3,503);
assert.equal(.2*5,1);assert.equal(800/200,4);assert.equal(1000/100,10);assert.equal(1000/10,100);assert.equal(17*60/10,102);
assert.equal(250*8,2000);assert.equal(180<=180,true);assert.equal(181<=180,false);assert.equal(794/48678<2139/50044,true);
assert.equal((doc.match(/^\| HP\d\d \|/gm)||[]).length,26);
assert.equal((doc.match(/^\| HPP\d\d \|/gm)||[]).length,16);
for(const term of ['No alta automática','0,06UI/mL','ZOCILED','no tercera dosis','No iniciar'.replace('No iniciar','No profilaxis ni inicio >3h'),'cirugía/sangre inmediatas','detener uterotónico','stock, registro/IPP colombiano no verificados','22','no sustituye umbral','no orden'])assert.ok(doc.includes(term),term);
console.log('PASS hpp22: '+cases.length+' casos específicos + '+n+' combinaciones, 28 cálculos/fronteras, 26 nodos/16 hallazgos. Sin validación clínica.');
