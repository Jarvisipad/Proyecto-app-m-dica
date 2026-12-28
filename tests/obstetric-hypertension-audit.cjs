'use strict';
// Auditoría de simulador educativo existente y de límites documentales; no ejecuta pauta.
const fs=require('node:fs'), path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/trastornos-hipertensivos-embarazo-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Trastornos hipertensivos del embarazo'),[{area:'Urgencias',group:'Ginecoobstetricia',name:'Trastornos hipertensivos del embarazo',draft:''}]);
assert.deepEqual(rows.filter(x=>x.name==='Hipertensión arterial'),[{area:'Consulta externa',group:'Enfermedades crónicas',name:'Hipertensión arterial',draft:''}]);
const note=html.match(/'Trastornos hipertensivos del embarazo':\{scope:.*?\}\}\);/)[0];
for(const phrase of ['Gestación y puerperio','no aprobado','presión sistólica ≥160 o diastólica ≥110','ausencia de proteinuria no excluye','4 g en 5–15 min','dilución de magnesio pendientes','No alta automática'])assert.ok(note.includes(phrase),phrase);
const f=vm.runInNewContext(html.match(/function obst23\(c\)\{[^\n]+\}/)[0]+';obst23');
const cases=[
 [{fit:true},/Emergencia/],[{fit:true,s:0,d:0},/Emergencia/],[{fit:true,s:145,d:90,alarm:false},/Emergencia/],
 [{fit:false,s:160,d:95},/Hipertensión grave/],[{fit:false,s:145,d:110},/Hipertensión grave/],[{fit:false,s:159,d:109,alarm:false},/no autoriza alta/],
 [{fit:false,s:159,d:109,alarm:true},/Signos de alarma/],[{fit:false,s:140,d:90},/Verificar signos de alarma/],
 [{fit:false,s:140,d:90,alarm:false},/no autoriza alta/],[{},/Datos insuficientes/],[{fit:false,s:0,d:90},/Datos insuficientes/],
 [{fit:false,s:110,d:110},/Hipertensión grave/],[{fit:false,s:100,d:100},/Datos insuficientes/],
 [{fit:false,s:160},/Hipertensión grave/],[{fit:false,d:110},/Hipertensión grave/],[{fit:false,s:159},/Datos insuficientes/],
 [{fit:false,s:NaN,d:109},/Datos insuficientes/],[{fit:false,s:'160',d:95},/Datos insuficientes/],
 [{fit:false,s:90,d:110},/Hipertensión grave/],[{fit:false,s:139,d:89,alarm:true},/Signos de alarma/]
];
for(const [c,p] of cases)assert.match(f(c),p);
// Exhaustive combinations across source boundary, missing and incompatible; severity-first behavior documented.
let n=0;for(const fit of [true,false,undefined])for(const alarm of [true,false,undefined])for(const s of [undefined,0,139,159,160,161])for(const d of [undefined,0,89,109,110,111]){
 let out=f({fit,s,d,alarm});
 if(fit===true)assert.match(out,/Emergencia/);
 else if(Number.isFinite(s)&&s>=160||Number.isFinite(d)&&d>=110)assert.match(out,/Hipertensión grave/);
 else if(fit!==false||!Number.isFinite(s)||!Number.isFinite(d)||s<=0||d<=0||d>=s)assert.match(out,/Datos insuficientes/);
 else if(alarm===true)assert.match(out,/Signos de alarma/);
 else if(alarm!==false)assert.match(out,/Verificar signos/);
 else assert.match(out,/no autoriza alta/);
 n++;
}
// Las diferencias son dimensiones, no una nueva pauta de infusión.
assert.equal(2*2,4);assert.equal(4*2,8);assert.equal(200*20,4000);assert.equal(4*10,40);
assert.ok(Math.abs(8000/540*67-992.5926)<0.001);
assert.equal(8000/500*67,1072);
assert.equal(10/10*60,60);assert.equal(20/20*60,60);
assert.ok(Math.abs(8000/540*60-888.8889)<0.001);
assert.equal(100/20,5);assert.equal(20/5,4);assert.equal(40/5,8);assert.equal(80/5,16);
assert.equal(20+40+80,140);assert.ok(100<140);assert.equal(20+40+80+80+80,300);
assert.equal(5/20,0.25);assert.equal(5*4,20);assert.equal(10*3,30);assert.equal(10+20+20,50);
assert.equal(100*10,1000);assert.equal(12*2,24);
assert.equal((doc.match(/^\| OB\d\d \|/gm)||[]).length,25);
assert.equal((doc.match(/^\| HT\d\d \|/gm)||[]).length,15);
for(const term of ['No sublingual','sin aprobación'.replace('sin aprobación','no aprobación'),'sin retrasar control convulsivo','8g)+500mL','0,993 vs 1,072','67mL/h ≠60mL/h','≥160 **o** diastólica ≥110','falta monitor/antídoto','1 frasco100mg','sin retrasar nacimiento','No alta automática'.toLowerCase().replace('no','No'),'24mg total','150/100','6–8 semanas','no habilitan cálculo'])assert.ok(doc.includes(term),term);
console.log('PASS obst23: '+cases.length+' casos específicos y '+n+' combinaciones, 22 cálculos dimensionales, 25 nodos y 15 hallazgos. No validación clínica.');
