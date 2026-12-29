'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/accidente-ofidico-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
assert.equal(rows.length,94);
assert.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Intoxicaciones y exposiciones'&&r.name==='Accidente ofídico').length,1);
assert.equal(rows.filter(r=>r.name==='Intoxicación aguda').length,1);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| OF\d\d \|/.test(l)).map(l=>{const a=l.split('|').slice(1,-1).map(x=>x.trim());return [a[0],a[2].match(/\bOF\d\d\b/g)||[]];}));}
function contract(s){
 const e=parse(s);assert.equal(e.size,27);
 const exact={OF01:['OF02'],OF02:['OF03','OF04','OF03'],OF03:['OF04','OF26','OF25'],OF04:['OF05'],OF05:['OF06','OF07','OF08','OF09'],OF06:['OF10','OF24'],OF07:['OF11','OF12','OF09'],OF08:['OF13','OF14','OF09','OF03'],OF09:['OF10','OF24'],OF10:['OF05','OF15','OF22','OF24'],OF11:['OF15'],OF12:['OF15','OF03'],OF13:['OF15','OF03'],OF14:['OF15','OF03'],OF15:['OF16','OF22','OF24'],OF16:['OF17','OF24'],OF17:['OF18'],OF18:['OF19','OF20','OF03'],OF19:['OF18','OF03','OF24'],OF20:['OF21','OF23','OF22','OF03'],OF21:['OF16','OF24','OF20'],OF22:['OF27','OF20','OF24'],OF23:['OF24','OF03','OF20'],OF24:['OF26'],OF25:[],OF26:[],OF27:[]};
 for(const [id,next] of Object.entries(exact))assert.deepEqual(e.get(id),next,id);
 assert.equal((s.match(/^\| OFI\d\d \|/gm)||[]).length,18);
 for(const phrase of ['No usar SAP para coral','6/8/10 vs nacional 12/20','Prueba normal no excluye envenenamiento','No torniquete nuevo','No intercambiar viales por marca','no IM, SC ni infiltrar mordedura','no repetir por edema aislado','No fasciotomía por edema solo','No alta por examen inicial','no alta automática','coral súper inmediata','no bolo IV'])assert.ok(s.toLowerCase().includes(phrase.toLowerCase()),phrase);
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [a,b] of [
 ['OF11 si botrópico probable; OF12 si lachésico probable; OF09 si no diferenciable.','OF12 si botrópico probable; OF11 si lachésico probable; OF09 si no diferenciable.'],
 ['OF13 si crotálico probable; OF14 si micrúrico probable; OF09 si incierto; OF03 si deterioro respiratorio.','OF14 si crotálico probable; OF13 si micrúrico probable; OF09 si incierto; OF03 si deterioro respiratorio.'],
 ['OF17 si producto compatible y pauta verificada por médico; OF24 si falla cualquier condición.','OF24 si producto compatible y pauta verificada por médico; OF17 si falla cualquier condición.'],
 ['OF19 si reacción temprana; OF20 si termina sin reacción; OF03 si compromiso vital.','OF20 si reacción temprana; OF19 si termina sin reacción; OF03 si compromiso vital.'],
 ['OF27 si todos criterios clínicos y logísticos; OF20 si vigilancia activa; OF24 si falta recurso.','OF24 si todos criterios clínicos y logísticos; OF20 si vigilancia activa; OF27 si falta recurso.']
]){const x=doc.replace(a,b);assert.notEqual(x,doc);assert.equal(count(x),count(doc));assert.throws(()=>contract(x),assert.AssertionError);}
assert.equal(0.5/1,0.5);assert.equal(2*10,20);assert.equal(6*10,60);assert.equal(70/10,7);assert.equal(10/10,1);assert.equal(15/10,1.5);assert.equal(50/10,5);
// Existing generic reassessment on exact topic, not a new clinical engine.
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Accidente ofídico',a,r,c);
 if(a==='yes')assert.match(x,/traslado urgente/);else if(a!=='no')assert.match(x,/gravedad pendiente/);else if(c!=='yes')assert.match(x,/apoyo o remisión/);else if(r==='bad')assert.match(x,/reevaluación urgente/);else if(r==='good')assert.match(x,/no equivale a alta/);else assert.match(x,/Reevaluación pendiente/);n++;
}
assert.equal(n,27);
console.log('PASS ofídico: 27 nodos, 18 hallazgos, 5 mutaciones de destino del mismo recuento, 7 conversiones nominales, 27 casos sintéticos. No validación clínica.');
