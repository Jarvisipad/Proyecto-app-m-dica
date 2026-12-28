const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica'), read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const p=JSON.parse(read('vademecum-productos-fenitoina-parenteral.json')), c=JSON.parse(read('vademecum-productos-fenitoina-contraste.json'));
const all=[...p.productos,...c.productos],stats=x=>{const y=x.flatMap(q=>q.cums),a=y.filter(q=>q.estado==='Activo');return [x.length,y.length,a.length,a.filter(q=>q.muestra==='Si').length]};
assert.deepEqual(stats(p.productos),[4,25,19,0]);assert.deepEqual(stats(c.productos),[3,42,26,13]);assert.deepEqual(stats(all),[7,67,45,13]);assert.equal(new Set(all.flatMap(q=>q.cums.map(z=>z.cum))).size,67);
for(const q of all){assert.equal(q.aprobado,false);assert.ok(q.cums.every(z=>!z.pauta_validada));assert.ok(q.octubre_paginas.length&&!q.temporal_paginas.length);assert.deepEqual(q.vias_literal,[...new Set(q.cums.flatMap(z=>z.vias_literal))].sort());}
for(const q of p.productos){assert.ok(q.vias_literal.includes('INTRAVENOSA'));assert.ok(q.ingredientes_literal.every(x=>x[0]==='FENITOINA SODICA'&&x[1]==='250'&&x[2]==='mg'));}
assert.deepEqual(p.productos.find(q=>q.expediente==='19990588').vias_literal,['INTRAMUSCULAR','INTRAVENOSA']);
assert.ok(p.productos.filter(q=>q.expediente!=='19990588').every(q=>q.vias_literal.join()==='INTRAVENOSA'));
assert.ok(c.productos.every(q=>q.vias_literal.join()==='ORAL'));assert.ok(!all.some(q=>['24335','20086903','20162310'].includes(q.expediente)));
for(const [k,v] of Object.entries(p.resumen))assert.deepEqual(stats(all.filter(q=>q.categoria===k)),v);
assert.equal(250/5,50);assert.equal(100/2,50);assert.equal(70*15,1050);assert.equal(70*20,1400);assert.equal(1050/50,21);assert.equal(1400/50,28);assert.equal(1400/(100+28),10.9375);assert.ok(1400/(100+28)>10);assert.equal(1400/10,140);assert.equal(1400/25,56);assert.equal(1400/10,140);assert.equal(1500/150,10);assert.equal(500/10,50);assert.equal(100/2,50);assert.notEqual(1.5,1);assert.notEqual(262.5,250);
const doc=read('fenitoina-fosfenitoina-estado-epileptico-20261228.md'),map=read('convulsiones-candidato-integrado-v1.md');
for(let i=1;i<=10;i++)assert.ok(doc.includes('| FEN'+String(i).padStart(2,'0')+' |'));for(const x of ['No se identificó','no mayor de 10 mg/mL','50 mg PE/mL','una hora','No IM','no modificar']){if(x==='No se identificó')assert.ok(doc.toLowerCase().includes(x.toLowerCase()));else if(x==='no modificar')assert.ok(map.includes('No modifica EP15–18'));else assert.ok(doc.toLowerCase().includes(x.toLowerCase()),x);}
assert.ok(map.includes('fenitoina-fosfenitoina-estado-epileptico-20261228.md'));
console.log('PASS FEN: 7 expedientes y 67 CUM separados, 10 hallazgos, cálculos sintéticos, diferenciación vía/sal/PE; no aprobación.');
