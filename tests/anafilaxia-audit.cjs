'use strict';
// Pruebas de identidad, transiciones y aritmética documental, no tratamiento real.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/anafilaxia-candidato-integrado-v1.md'),'utf8');
// Reutilizar la reconstrucción de catálogo de la prueba de inventario.
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8');
const prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const finalRows=new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname);
assert.equal(finalRows.length,94);
const rows=JSON.parse(JSON.stringify(finalRows));
assert.equal(rows.filter(r=>/anafilaxia/i.test(r.name)).length,0);
for(const [group,name] of [['Respiratorio','Disnea aguda'],['Intoxicaciones y exposiciones','Intoxicación aguda']]){
 assert.equal(rows.filter(r=>r.area==='Urgencias'&&r.group===group&&r.name===name).length,1);
}
assert.equal(rows.filter(r=>r.name==='Paro cardiorrespiratorio').length,1);
const parse=s=>new Map(s.split('\n').filter(l=>/^\| AN\d\d \|/.test(l)).map(l=>{const a=l.split('|').slice(1,-1).map(x=>x.trim());return [a[0],a[2].match(/\bAN\d\d\b/g)||[]];}));
function contract(s){
 const e=parse(s);assert.equal(e.size,25);
 for(const [id,next] of Object.entries({AN02:['AN03','AN04','AN06'],AN03:[],AN04:['AN07','AN05','AN06'],AN06:['AN07','AN02','AN23'],AN08:['AN09','AN10'],AN13:['AN03','AN14','AN15','AN18','AN06'],AN15:['AN16','AN17'],AN16:['AN20','AN18','AN03','AN23'],AN17:['AN13','AN23'],AN22:['AN23','AN24'],AN23:[],AN24:['AN25','AN22','AN23'],AN25:[]}))
  assert.deepEqual(e.get(id),next,id);
 for(const word of ['0,5 mg (0,5 mL =500 microgramos)','no dosis IV en bolo de rutina','Si no puede administrar infusión de forma segura','mínimo12h','2 autoinyectores vigentes','No se confirmó una GPC nacional','cerrar devuelve a la decisión','no exigir urticaria','no alta automática','no corticoide rutinario','No demorar adrenalina'])assert.ok(s.toLowerCase().includes(word.toLowerCase()),word);
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((sum,a)=>sum+a.length,0);
for(const [a,b] of [
 ['AN16 si bomba, monitor continuo, vía dedicada y experto disponibles; AN17 si falta algún requisito o se desconoce.','AN17 si bomba, monitor continuo, vía dedicada y experto disponibles; AN16 si falta algún requisito o se desconoce.'],
 ['AN18 si resolución comprobada; AN06 si respuesta no verificada.','AN18 si resolución comprobada; AN25 si respuesta no verificada.'],
 ['AN23 si alto riesgo/recursos insuficientes o situación incierta; AN24 si cumple observación individual y criterios.','AN24 si alto riesgo/recursos insuficientes o situación incierta; AN23 si cumple observación individual y criterios.']
]){const z=doc.replace(a,b);assert.notEqual(z,doc);assert.equal(count(z),count(doc));assert.throws(()=>contract(z),assert.AssertionError);}
assert.equal((doc.match(/^\| ANA\d\d \|/gm)||[]).length,16);
// Reference arithmetic only, not dose selection.
assert.equal(.5/1,.5);assert.equal(1*1000/100,10);assert.equal(.5*70,35);assert.equal(1*70,70);
assert.ok(Math.abs(35*10/60-5.833333)<.00001);assert.ok(Math.abs(70*10/60-11.666667)<.00001);assert.equal(1/10,.1);assert.equal(5*1,5);
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const a of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Disnea aguda',a,r,c);
 if(a==='yes')assert.match(x,/traslado urgente/);else if(a!=='no')assert.match(x,/gravedad pendiente/);else if(c!=='yes')assert.match(x,/apoyo o remisión/);else if(r==='bad')assert.match(x,/reevaluación urgente/);else if(r==='good')assert.match(x,/no equivale a alta/);else assert.match(x,/Reevaluación pendiente/);n++;
}
assert.equal(n,27);
console.log('PASS anafilaxia: 25 nodos, 16 hallazgos, 3 mutaciones de igual número de aristas rechazadas, 27 casos sintéticos, 8 cálculos; sin nueva identidad ni validación clínica.');
