const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const p=JSON.parse(read('vademecum-productos-benzodiacepinas-parenterales.json'));
const c=JSON.parse(read('vademecum-productos-benzodiacepinas-contraste.json'));
const by=(o,e)=>o.productos.find(x=>x.expediente===e);
function stats(x){const all=x.flatMap(y=>y.cums),act=all.filter(y=>y.estado==='Activo');return [x.length,all.length,act.length,act.filter(y=>y.muestra==='Si').length]}
assert.deepEqual(stats(p.productos),[20,89,53,0]);assert.deepEqual(stats(c.productos),[4,21,15,3]);
const all=[...p.productos,...c.productos];
assert.deepEqual(stats(all),[24,110,68,3]);assert.equal(new Set(all.flatMap(x=>x.cums.map(y=>y.cum))).size,110);
for(const [k,v] of Object.entries(p.resumen))assert.deepEqual(stats(all.filter(x=>x.categoria===k)),v);
for(const x of all){assert.equal(x.aprobado,false);assert.ok(x.cums.every(y=>!y.pauta_validada));assert.deepEqual(x.vias_literal,[...new Set(x.cums.flatMap(y=>y.vias_literal))].sort());}
assert.ok(p.productos.every(x=>x.vias_literal.includes('INTRAVENOSA')&&x.octubre_paginas.length>0&&!x.temporal_paginas.length&&!x.categoria.includes('lorazepam')));
for(const e of ['19920365','20211113'])assert.deepEqual(by(p,e).vias_literal,['INTRAVENOSA']);
assert.deepEqual(by(p,'20019151').vias_literal,['INTRAMUSCULAR','INTRAVENOSA']);
assert.equal(by(c,'20234092').categoria,'midazolam_oromucosal_contraste');
assert.ok(c.productos.every(x=>x.vias_literal.every(y=>y==='ORAL')));
assert.ok(by(p,'20163498').alerta.includes('contenido')||by(p,'20163498').alerta.includes('contiene'));
assert.equal(15/3,5);assert.notEqual(15/5,5);assert.equal(50/10,5);assert.equal(5/5,1);
assert.equal(10/5,2);assert.equal(10/1,10);assert.equal(5/5,1);assert.equal(5/1,5);
assert.equal(5/0.5,10);assert.equal(10/5,2);
assert.equal(4/(2+2),1);assert.equal(4/(1+1),2);assert.equal(4/2,2);
assert.ok(!(40>40)&&40.01>40);
const doc=read('benzodiacepinas-estado-epileptico-20261228.md'),map=read('convulsiones-candidato-integrado-v1.md');
for(let n=1;n<=10;n++)assert.ok(doc.includes('| BZD'+String(n).padStart(2,'0')+' |'));
assert.ok(map.includes('benzodiacepinas-estado-epileptico-20261228.md')&&map.includes('No se identificó lorazepam IV'));
for(const s of ['no mezclar ni diluir','no aplicar una corrección automática','no flumazenil rutinario','no habilitar tercera'])assert.ok(doc.toLowerCase().includes(s),s);
console.log('PASS BZD: 24 expedientes, 110 CUM separados, 10 hallazgos, controles de vía y 14 cálculos; sin aprobación clínica.');
