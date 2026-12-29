'use strict';
// Procedencia farmacológica y aritmética nominal; no administración.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'docs/revision-clinica'),data=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-productos-dextrosa-rescate.json'),'utf8')),doc=fs.readFileSync(path.join(dir,'dextrosa-rescate-revision-parcial.md'),'utf8'),hipo=fs.readFileSync(path.join(dir,'hipoglucemia-candidato-integrado-v1.md'),'utf8');
const expected={
 '1982214':[10,3,3,0,'hidratada_literal','10'],
 '19947844':[10,11,11,2,'hidratada_literal','10'],
 '19983524':[10,2,2,0,'equivalente_anhidra_literal','0.1'],
 '20023188':[10,5,5,0,'hidratada_literal','10'],
 '20103166':[10,4,2,0,'equivalente_anhidra_literal','10'],
 '29517':[50,2,1,0,'anhidra_explicita_45_5','45.5'],
 '19947845':[50,10,10,2,'hidratada_literal','50'],
 '20025907':[50,2,1,0,'hidratada_literal','50'],
 '211533':[50,7,3,0,'equivalente_anhidra_literal','50']
};
function contract(d){
 assert.equal(d.filas_consulta_amplia,2637);assert.equal(d.cum_amplios,1520);assert.equal(d.expedientes_amplios,109);
 assert.equal(d.filas_objetivo,50);assert.equal(d.cum_objetivo,46);assert.equal(d.activos_nominales,38);assert.equal(d.muestras_activas,4);
 assert.equal(d.productos.length,9);assert.equal(d.expedientes_objetivo,9);
 assert.deepEqual(d.registro_temporal_sin_cum.map(x=>x.expediente),['20189991','19989105']);
 assert.equal(d.formulaciones_20_25_cum_localizadas,false);assert.equal(d.no_equivalencia_automatica,true);assert.equal(d.uso_asistencial_aprobado,false);
 const cum=new Set();
 for(const p of d.productos){
  assert.equal(p.via,'INTRAVENOSA');assert.equal(p.ipp_final_colombia_verificada,false);assert.equal(p.stock_ips,null);
  assert.deepEqual([p.nominal_pct,p.cum.length,p.cum.filter(c=>c.estado==='Activo').length,p.cum.filter(c=>c.estado==='Activo'&&c.muestra).length,p.base_declarada,p.cantidad_literal],expected[p.expediente]);
  for(const c of p.cum){assert(!cum.has(c.cum));cum.add(c.cum);assert(c.cum.startsWith(p.expediente+'-'))}
 }
 assert.equal(cum.size,46);assert.equal(d.productos.flatMap(p=>p.cum).reduce((s,c)=>s+c.filas,0),50);
 const b=d.productos.find(p=>p.expediente==='29517'),m=d.productos.find(p=>p.expediente==='211533');
 assert.match(b.principio_activo_literal,/50 G EQUIVALENTE ADEXTROSA ANHIDRA/);assert.notEqual(b.base_declarada,m.base_declarada);
 assert.match(b.cum[0].descripcion,/500 ML/);
}
function docContract(s,h){
 assert.equal((s.match(/^\| DEX\d\d \|/gm)||[]).length,14);
 for(const phrase of ['No normalizar automáticamente','ni convertir todos D50 en 0,455 g/mL','no preparar improvisadamente D20/D25','no afirmar que toda D10 es periférica','No se ha confirmado inserto colombiano final','no infundir toda bolsa','No simultáneo con sangre','No sustituir cálculo por etiqueta nominal'])assert.ok(s.toLowerCase().includes(phrase.toLowerCase()),phrase);
 assert.match(h,/DEX01–14/);assert.match(h,/no generar cálculo de dosis ni intercambiar volumen, concentración, etiqueta o acceso automáticamente/);
}
contract(data);docContract(doc,hipo);
for(const mutate of [
 d=>d.productos.find(x=>x.expediente==='29517').cantidad_literal='50',
 d=>d.productos.find(x=>x.expediente==='211533').base_declarada='hidratada_literal',
 d=>d.productos[0].stock_ips=true,
 d=>d.productos[0].via='ORAL',
 d=>d.productos[1].cum[10].muestra=false,
 d=>d.formulaciones_20_25_cum_localizadas=true,
 d=>d.registro_temporal_sin_cum[0].expediente='29517',
 d=>d.uso_asistencial_aprobado=true
]){const x=JSON.parse(JSON.stringify(data));mutate(x);assert.throws(()=>contract(x),assert.AssertionError);}
assert.throws(()=>docContract(doc.replace('No normalizar automáticamente','Normalizar automáticamente'),hipo),assert.AssertionError);
assert.throws(()=>docContract(doc,hipo.replace('no generar cálculo de dosis ni intercambiar volumen, concentración, etiqueta o acceso automáticamente','generar cálculo automático')),assert.AssertionError);
// Comprobaciones químicas / unidades, no selección de dosis.
assert.ok(Math.abs(180.16/198.17-.9091)<.0001);
assert.equal(40*.5,20);assert.equal(40*.455,18.2);assert.notEqual(40*.5,40*.455);assert.equal(200*.1,20);
assert.ok(Math.abs(200*.1*180.16/198.17-18.182)<.01);
console.log('PASS dextrosa: 9 expedientes/46 CUM/38 activos (4 muestras), 2 registros temporales sin CUM, 14 hallazgos, 10 mutaciones rechazadas, 6 comprobaciones aritméticas; no equivalencia asistencial.');
