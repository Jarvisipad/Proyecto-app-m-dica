'use strict';
// Contrato documental y aritmética sintética, no motor de administración.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/hipoglucemia-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8');
const prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
assert.equal(rows.length,94);
assert.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Endocrino y metabólico'&&r.name==='Hipoglucemia').length,1);
for(const n of ['Cetoacidosis diabética','Intoxicación aguda','Paro cardiorrespiratorio'])assert.equal(rows.filter(r=>r.name===n).length,1,n);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| HG\d\d \|/.test(l)).map(l=>{const a=l.split('|').slice(1,-1).map(x=>x.trim());return [a[0],a[2].match(/\bHG\d\d\b/g)||[]];}));}
function contract(s){
 const e=parse(s);assert.equal(e.size,25);
 const exact={HG01:['HG02'],HG02:['HG03','HG04','HG05'],HG03:[],HG04:['HG06','HG05','HG07'],HG05:['HG09','HG04','HG24'],HG06:['HG08','HG09'],HG07:['HG04','HG24'],HG08:['HG11'],HG09:['HG10','HG12','HG24'],HG10:['HG11'],HG11:['HG13','HG14','HG07','HG05'],HG12:['HG11','HG24'],HG13:['HG08','HG09','HG15'],HG14:['HG16','HG17','HG07'],HG15:['HG18','HG19','HG24'],HG16:['HG20'],HG17:['HG20','HG24'],HG18:['HG21','HG24'],HG19:['HG20','HG24'],HG20:['HG15','HG22','HG24'],HG21:['HG24','HG20'],HG22:['HG23','HG15','HG24'],HG23:['HG25'],HG24:[],HG25:[]};
 for(const [id,next] of Object.entries(exact))assert.deepEqual(e.get(id),next,id);
 assert.equal((s.match(/^\| HYP\d\d \|/gm)||[]).length,16);
 for(const phrase of ['No introducir gel, líquido ni comida en boca si conciencia/reflejos/deglución no seguros','no esperar tres ciclos','no prescribir por ese cuadro','no asumir DAD20/50 periférica','no repetición automática','No perfusión de GlucaGen','No usar octreótido LAR ni esquema IV variceal','no octreótido rutinario','No retirar toda insulina basal en tipo1','no alta automática por tiempo'])assert.ok(s.toLowerCase().includes(phrase.toLowerCase()),phrase);
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [a,b] of [
 ['HG08 si alerta, cooperador y deglución segura; HG09 si no puede o no es seguro administrar oral.','HG09 si alerta, cooperador y deglución segura; HG08 si no puede o no es seguro administrar oral.'],
 ['HG10 si vía IV segura; HG12 si no hay acceso; HG24 si recursos insuficientes','HG12 si vía IV segura; HG10 si no hay acceso; HG24 si recursos insuficientes'],
 ['HG13 si hipoglucemia persiste; HG14 si glucosa corregida y mejoría; HG07 si glucosa corregida sin recuperación; HG05 si resultado no comprobado.','HG13 si hipoglucemia persiste; HG14 si glucosa corregida y mejoría; HG07 si glucosa corregida sin recuperación; HG23 si resultado no comprobado.'],
 ['HG18 si sulfonilurea posible; HG19 si insulina prolongada/otra causa; HG24 si recursos insuficientes.','HG19 si sulfonilurea posible; HG18 si insulina prolongada/otra causa; HG24 si recursos insuficientes.'],
 ['HG23 si todos criterios verificados; HG15 si riesgo persistente; HG24 si falta requisito o hay duda.','HG24 si todos criterios verificados; HG15 si riesgo persistente; HG23 si falta requisito o hay duda.']
]){const x=doc.replace(a,b);assert.notEqual(x,doc);assert.equal(count(x),count(doc));assert.throws(()=>contract(x),assert.AssertionError);}
// Aritmética nominal por concentración, no equivalencia farmacológica.
assert.equal(200*.1,20);assert.equal(100*.2,20);assert.equal(80*.25,20);assert.equal(40*.5,20);assert.equal(200/(15/60),800);assert.equal(100/(15/60),400);assert.equal(100*.1,10);assert.equal(45.5/100*40,18.2);assert.notEqual(45.5/100*40,20);
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Hipoglucemia',a,r,c);
 if(a==='yes')assert.match(x,/traslado urgente/);else if(a!=='no')assert.match(x,/gravedad pendiente/);else if(c!=='yes')assert.match(x,/apoyo o remisión/);else if(r==='bad')assert.match(x,/reevaluación urgente/);else if(r==='good')assert.match(x,/no equivale a alta/);else assert.match(x,/Reevaluación pendiente/);n++;
}
assert.equal(n,27);
console.log('PASS hipoglucemia: 25 nodos, 16 hallazgos, 5 mutaciones con mismo recuento, 27 casos sintéticos branch19 y 9 comprobaciones nominales; no validación clínica.');
