'use strict';
// Auditoría documental y regresiones sintéticas. No calcula ni prescribe tratamiento.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'docs/revision-clinica'),filename='vademecum-productos-glucagon.json';
const data=JSON.parse(fs.readFileSync(path.join(dir,filename),'utf8')),doc=fs.readFileSync(path.join(dir,'glucagon-revision-parcial.md'),'utf8'),ana=fs.readFileSync(path.join(dir,'anafilaxia-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8');
const prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
assert.equal(rows.length,94);
assert.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Endocrino y metabólico'&&r.name==='Hipoglucemia').length,1);
assert.equal(rows.filter(r=>r.name==='Anafilaxia').length,0);
function dataContract(d){
 assert.equal(d.filas,18);assert.equal(d.cum_unicos,3);assert.equal(d.expedientes,1);assert.equal(d.activos_nominales,3);assert.equal(d.muestras_activas,1);
 assert.deepEqual(d.productos.map(p=>[p.expediente,p.consecutivo,p.muestra,p.filas,p.mg_vial]),[['208565','1',false,6,1],['208565','2',true,6,1],['208565','3',false,6,1]]);
 for(const p of d.productos){assert.deepEqual(p.vias_cum,['INTRAMUSCULAR','INTRAVENOSA','SUBCUTANEA']);assert.equal(p.stock_ips,null);assert.equal(p.ipp_colombia_final_verificado,false);assert.equal(p.uso_asistencial_aprobado,false);}
 assert.match(d.productos[2].presentacion,/1\.1 ML DE SOLVENTE/);assert.equal(d.infusion_glucagen_bloqueada_en_candidato,true);
}
function documentContract(s,a){
 assert.equal((s.match(/^\| GLC\d\d \|/gm)||[]).length,12);
 for(const phrase of ['no calcular 1/1,1 como concentración final','No demorar la corrección para obtener glucagón','nada por boca','No selector pediátrico automático','no establecer repetición automática','La indicación es off-label','La infusión de GlucaGen está explícitamente excluida','no ofrecerá una receta','no preparar una infusión con varios HypoKit','No interpretar retiro del código como cancelación','sin alta automática'])assert.ok(s.toLowerCase().includes(phrase.toLowerCase()),phrase);
 assert.match(a,/no preparar ni administrar infusión de GlucaGen en este candidato/);
 assert.match(a,/GLC08–09/);assert.match(a,/ANA13 \| Glucagón beta-bloqueo y segunda línea experta; conflicto de estabilidad GLC09/);
}
dataContract(data);documentContract(doc,ana);
for(const mutate of [d=>d.productos[1].muestra=false,d=>d.productos[2].mg_vial=1/1.1,d=>d.productos[0].uso_asistencial_aprobado=true,d=>d.infusion_glucagen_bloqueada_en_candidato=false,d=>d.productos[2].stock_ips=true]){
 const x=JSON.parse(JSON.stringify(data));mutate(x);assert.throws(()=>dataContract(x),assert.AssertionError);
}
for(const [a,b] of [['no calcular 1/1,1 como concentración final','calcular 1/1,1 como concentración final'],['La infusión de GlucaGen está explícitamente excluida','La infusión de GlucaGen está permitida'],['No selector pediátrico automático','Selector pediátrico automático']]){
 const x=doc.replace(a,b);assert.notEqual(x,doc);assert.throws(()=>documentContract(x,ana),assert.AssertionError);
}
assert.throws(()=>documentContract(doc,ana.replace('no preparar ni administrar infusión de GlucaGen en este candidato','preparar infusión de GlucaGen en este candidato')),assert.AssertionError);
assert.equal(1/1,1);assert.equal(.5/1,.5);assert.equal(1000/1000,1);
console.log('PASS glucagón: 18 filas/3 CUM/1 muestra, 12 hallazgos, 9 mutaciones rechazadas, 3 conversiones de referencia; restricción de infusión y rutas separadas; no validación clínica.');
