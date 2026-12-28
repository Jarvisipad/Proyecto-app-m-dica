'use strict';
// Auditoría sintética de escalas ya existentes y documento, no motor clínico.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/disnea-aguda-tep-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Disnea aguda'),[{area:'Urgencias',group:'Respiratorio',name:'Disnea aguda',draft:''}]);
assert.equal(rows.filter(x=>/^(TEP|Tromboembolia pulmonar|Embolia pulmonar)$/i.test(x.name)).length,0);
const line=pattern=>{const m=html.match(pattern);assert.ok(m,String(pattern));return m[0]};
const ctx=vm.createContext({});
vm.runInContext('const scales={};'+line(/const binary=[^\n]+/)+line(/const pts=[^\n]+/)+
'Object.assign(scales,{'+line(/^wellspe:[^\n]+/m)+line(/^perc:[^\n]+/m).replace(/,$/,'')+'});\n'+
line(/function scaleScore\(id,values\)\{[^\n]+/)+'\n'+line(/function scaleInterpret\(id,n\)\{[^\n]+/)+'\n'+line(/const oldInterpret=scaleInterpret;/)+'\n'+line(/scaleInterpret=function\(id,n\)\{switch[^\n]+/)+'\n'+line(/const previousScore=scaleScore;/)+'\n'+line(/scaleScore=function\(id,values\)\{[^\n]+/)+'\n'+line(/const prevInterpret=scaleInterpret;scaleInterpret=function\(id,n\)\{[^\n]+/),ctx);
const score=vm.runInContext('scaleScore',ctx),interpret=vm.runInContext('scaleInterpret',ctx);
const audit=(id,weights)=>{
 let cases=0;
 for(let mask=0;mask<2**weights.length;mask++){
  const a=weights.map((w,i)=>String((mask>>i)&1?w:0));
  const n=a.reduce((s,v)=>s+Number(v),0);
  assert.equal(score(id,a),n);
  assert.match(interpret(id,n),id==='wellspe'?(n>4?/probable según Wells/:/improbable según Wells; no excluida/):(n===0?/Solo interpretable si se confirmó previamente la elegibilidad/:/no permite descartar/));
  cases++;
 }
 return cases;
};
assert.equal(audit('wellspe',[3,3,1.5,1.5,1.5,1,1]),128);
assert.equal(audit('perc',[1,1,1,1,1,1,1,1]),256);
for(const id of ['wellspe','perc']){
 const n=id==='wellspe'?7:8;
 for(const bad of [Array(n).fill(''),Array(n).fill('99'),Array(n-1).fill('0'),Array(n+1).fill('0'),Array(n).fill(0)])assert.throws(()=>score(id,bad),/Complete/);
}
assert.match(interpret('wellspe',4),/improbable/);assert.match(interpret('wellspe',4.5),/probable/);
assert.equal((doc.match(/^\| TP\d\d \|/gm)||[]).length,26);
assert.equal((doc.match(/^\| TEP\d\d \|/gm)||[]).length,16);
for(const term of ['no alta automática','FEU no equivale numéricamente a DDU','no PERC general','No anticoagular automáticamente por dímero D positivo','D2 shock normotenso','lisis sistémica daño A–C2','no copiar dosis IAM','100 mg IV en 2 horas','solapamiento en2,5','no modificar pautas terapéuticas activas'])assert.ok(doc.toLowerCase().includes(term.toLowerCase()),term);
// Dimensiones y límites, no cálculo de elegibilidad ni administración.
assert.equal(65*10,650);assert.equal(500/1000,.5);assert.ok(499.999<500&&500>=500);assert.ok(999<1000&&1000>=1000);
assert.equal(25000/250,100);assert.equal(70*18/100,12.6);
assert.equal(100/2/1,50);assert.equal(100/2/.5,100);
assert.ok(29.99<30&&!(30<30));assert.ok(49.99<50&&50>=50&&100<=100&&100.01>100);
console.log('PASS TEP: 384 combinaciones sintéticas de escalas, 10 entradas inválidas, 26 nodos y 16 hallazgos. Sin validación clínica.');
