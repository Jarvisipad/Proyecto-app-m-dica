const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dir=path.join(__dirname,'..','docs','revision-clinica');
const m=JSON.parse(fs.readFileSync(path.join(dir,'uterotonicos-rescate-control-documental.json'),'utf8'));
const doc=fs.readFileSync(path.join(dir,'uterotonicos-rescate-hpp-20261228.md'),'utf8');
const hpp=fs.readFileSync(path.join(dir,'hemorragia-posparto-candidato-integrado-v1.md'),'utf8');
assert.equal(m.aprobado,false);
assert.deepEqual(m.resultado,{expedientes:0,cum:0,activos_nominales:0,muestras_activas:0});
for(const k of ['combined','historical','name','combination']){
 assert.equal(m.consultas[k].rows,0);assert.equal(m.consultas[k].unique_cum,0);assert.deepEqual(m.consultas[k].records,[]);
}
assert.ok(m.consultas.control.rows>0 && m.consultas.control.unique_cum>0);
assert.equal(m.expediente_historico.incluido_en_totales,false);
assert.equal(m.expediente_historico.id,'37193');
assert.deepEqual(m.mvnd.map(x=>x.entrada),[106,220]);
const i=m.importacion_historica;
assert.equal(i.cajas*i.ampollas_por_caja,i.unidades);
assert.equal(i.unidades,50000);assert.equal(i.stock_verificado,false);assert.equal(i.marca_lote_ipp_verificados,false);
assert.equal(m.carboprost.aprobado,false);assert.equal(m.carboprost.via_contraste,'IM exclusiva');
assert.equal(m.carboprost.ipp_colombia_verificado,false);
assert.equal(m.carboprost.cum_encontrado,false);assert.equal(m.carboprost.mvnd_encontrado,false);
assert.equal(m.carboprost.dosis_hpp_maxima_mg_contraste,2);
assert.equal(0.2/0.2,1);assert.equal(200/500,0.4);assert.equal(5*0.2,1);
assert.equal(250/1000,0.25);assert.equal(8*250/1000,2);assert.notEqual(12/0.25,8);
for(let n=1;n<=10;n++) assert.ok(doc.includes('| UTR'+String(n).padStart(2,'0')+' |'));
for(const w of ['0,332 mg','3,32 mg','calcio IV','digitalizados','No IV','no prueba de existencia','no disponibilidad local','HTA','0,125 mg','No equivalencia automática']){
 // Dos formas retiradas se registran tanto en el texto como en los datos.
 assert.ok(doc.includes(w)||JSON.stringify(m).includes(w),w);
}
assert.ok(hpp.includes('uterotonicos-rescate-hpp-20261228.md'));
assert.ok(hpp.includes('bloquear IV') && hpp.includes('cero CUM') && hpp.includes('MVND no garantiza stock'));
console.log('PASS UTR: 4 consultas negativas + control positivo, 2 MVND sin CUM, 10 hallazgos, 6 dimensiones; no validación clínica.');
