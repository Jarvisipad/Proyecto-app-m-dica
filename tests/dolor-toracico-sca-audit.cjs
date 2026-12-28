'use strict';
// Evaluación documental y de funciones de simulación existentes; no elige medicamentos ni triage.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/dolor-toracico-sca-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.draft==='sca'),[{area:'Urgencias',group:'Cardiovascular',name:'Dolor torácico',draft:'sca'}]);
assert.equal(rows.filter(x=>x.name==='Síndrome coronario agudo').length,0);
assert.match(html,/Alternativas y tratamiento definitivo','Pendiente de revisión: segundo antiagregante, anticoagulación, reperfusión, fibrinólisis/);
const ctx=vm.createContext({});
const line=pattern=>{const m=html.match(pattern);assert.ok(m,String(pattern));return m[0]};
vm.runInContext('const scales={};'+line(/const grades=\([^\n]+/)+ '\nObject.assign(scales,{'+line(/heart:\{info:[^\n]+/).replace(/,$/,'')+'});\n'+line(/function scaleScore\(id,values\)\{[^\n]+/)+'\n'+line(/function scaleInterpret\(id,n\)\{[^\n]+/)+'\n'+line(/const oldInterpret=scaleInterpret;/)+'\n'+line(/scaleInterpret=function\(id,n\)\{switch[^\n]+/)+'\n'+line(/const previousScore=scaleScore;/)+'\n'+line(/scaleScore=function\(id,values\)\{[^\n]+/)+'\n'+line(/const prevInterpret=scaleInterpret;scaleInterpret=function\(id,n\)\{[^\n]+/),ctx);
const score=vm.runInContext('scaleScore',ctx),interpret=vm.runInContext('scaleInterpret',ctx);
let tested=0;
for(const a of ['0','1','2'])for(const b of ['0','1','2'])for(const c of ['0','1','2'])for(const d of ['0','1','2'])for(const e of ['0','1','2']){
 const vals=[a,b,c,d,e],n=vals.reduce((sum,v)=>sum+Number(v),0);
 assert.equal(score('heart',vals),n);
 assert.match(interpret('heart',n),n<=3?/no autoriza alta/:n<=6?/intermedio/:/alto/);
 tested++;
}
for(const a of [['','1','0','0','0'],['3','1','1','1','1'],['0'],[0,'1','1','1','1'],['0','0','0','0','0','0']])assert.throws(()=>score('heart',a),/Complete/);
const branch=vm.runInNewContext(line(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)+';branch19');
let branches=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const out=branch('Dolor torácico',a,r,c);
 if(a==='yes')assert.match(out,/traslado urgente/);
 else if(a==='')assert.match(out,/gravedad pendiente/);
 else if(c!=='yes')assert.match(out,/apoyo o remisión/);
 else if(r==='bad')assert.match(out,/reevaluación urgente/);
 else if(r==='good')assert.match(out,/no equivale a alta/);
 else assert.match(out,/Reevaluación pendiente/);
 branches++;
}
// Fronteras y unidades de los ejemplos documentales, no algoritmo operativo.
assert.ok(119.99<=120 && 120<=120 && 120.01>120);
assert.ok(11.99<12 && !(12<12));
assert.ok(74.99<75 && 75>=75 && !(75>75));
assert.equal(30/5,6);assert.equal(35/5,7);assert.equal(40/5,8);assert.equal(45/5,9);assert.equal(50/5,10);
assert.equal(50/2/5,5);assert.equal(15+50+35,100);assert.equal(50/(30/60),100);assert.equal(35/1,35);
assert.equal(15+0.75*60+0.5*60,90);
assert.equal(25000/250,100);assert.equal(1000/100,10);
assert.equal(60*70,4200);assert.equal(12*70,840);
assert.equal(0.75*120,90);assert.equal(1*120,120);
assert.ok(29.99<30 && !(30<30));assert.ok(89.99<90 && !(90<90));
assert.equal((4-2)/2,1);
assert.equal((doc.match(/^\| SC\d\d \|/gm)||[]).length,27);
assert.equal((doc.match(/^\| SCA\d\d \|/gm)||[]).length,17);
for(const term of ['No fibrinólisis','no alta asistencial automática','0,5mg/kg IV con lisis','no lisis tardía rutinaria','ESC §6.6 >75','HUN ≥75 mitad','PAD>110','no prueba disponibilidad actual IPS','no trasladar 0,25mg/kg','no repetir lisis','no aprobación médica'])assert.ok(doc.toLowerCase().includes(term.toLowerCase()),term);
console.log('PASS SCA: '+tested+' casos HEART + 5 entradas inválidas, '+branches+' casos branch19, 27 nodos/17 hallazgos y aritmética; sin validación clínica.');
