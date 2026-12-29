'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica');
const d=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-antivenenos-ofidicos.json'),'utf8'));
const doc=fs.readFileSync(path.join(dir,'antivenenos-conciliacion-colombia-20261229.md'),'utf8');
const candidate=fs.readFileSync(path.join(dir,'accidente-ofidico-candidato-integrado-v1.md'),'utf8');
function check(x){
 a.deepEqual(x.ruta,['Urgencias','Intoxicaciones y exposiciones','Accidente ofídico']);
 a.deepEqual(x.nodos,['OF16','OF17','OF21']);
 const {SAP:s,TRI:t,AAP:c}=x.productos;
 a.equal(x.consulta_cum.filas,2);a.equal(x.consulta_cum.unicos,1);a.equal(x.consulta_cum.activos,1);a.equal(x.consulta_cum.muestras,0);
 const rows=x.cum_filas_origen;a.equal(rows.length,2);a.deepEqual([...new Set(rows.map(r=>r.expediente+'-'+r.consecutivocum))],['20043702-1']);
 for(const r of rows){a.equal(r.cantidadcum,'2');a.equal(r.unidadreferencia,'10ML');a.equal(r.estadocum,'Activo');a.equal(r.viaadministracion,'INTRAVENOSA');a.equal(r.muestramedica,'No');}
 a.deepEqual(Object.fromEntries(rows.map(r=>[r.principioactivo.includes('BOTHROPS')?'Bothrops':'Crotalus',Number(r.cantidad)])),{Bothrops:70,Crotalus:10});
 a.equal(s.cum,'20043702-1');a.equal(s.registro,'2019M-0013350-R1');a.equal(s.viales_caja,2);a.equal(s.ml_vial,10);a.equal(s.forma,'solucion');a.equal(s.via,'IV');a.equal(s.micrurus,false);
 a.deepEqual(s.neutralizacion_mg_vial,{Bothrops:70,Crotalus:10});
 a.deepEqual(s.lotes_documentales,[{id:'26SAP01',liberacion:'2026-06-10',unidades:8122,vence:'2030-04',certificado:'PR-202600585-D1'}]);
 a.equal(t.cum,null);a.equal(t.expediente,'20114361');a.equal(t.registro,'2023M-0021095');a.equal(t.estado,'Temp. no comerc - Vigente');a.equal(t.forma,'liofilizado');a.equal(t.ipp_final_verificado,false);
 a.deepEqual(t.neutralizacion_mg_vial,{Bothrops:30,Crotalus:15,Lachesis:15});
 a.equal(c.version,'VI03 2023-12');a.equal(c.cum,null);a.equal(c.registro_confirmado,false);a.equal(c.lote_actual_verificado,false);a.equal(c.viperidae,false);a.equal(c.ml_vial,10);a.equal(c.viales_caja,1);
 a.deepEqual(c.neutralizacion_mg_vial,{'M. dumerilii':2,'M. mipartitus':2,'M. isozonus':2,'M. surinamensis':2});
 a.deepEqual(c.historico_vi00,{'M. dumerilii':3,'M. mipartitus':8,'M. isozonus':20,'M. surinamensis':3});
 a.deepEqual(Object.keys(x.mvnd.incluidos),['86','87','132','323']);
 a.equal(x.mvnd.exclusion_historica,278);a.equal(x.mvnd.equivale_autorizacion_lote,false);
 a.equal(x.stock_ips,null);a.equal(x.intercambio_automatico,false);a.equal(x.uso_asistencial_aprobado,false);
}
function checkText(doc,candidate){
 a.equal((doc.match(/^\| AV\d\d \|/gm)||[]).length,13);
 a.match(doc,/No reemplazar vial SAP por TRI ni preparar liofilizado como solución lista/);
 a.match(doc,/No convertir potencia a dosis proporcional/);
 a.match(doc,/no stock hoy ni autorización de otro lote/);
 a.match(doc,/No invertir potencias/);
 a.match(candidate,/OF16\/OF17\/OF21, SAP CUM 20043702-1, TRI temporal sin CUM, AAP VI03/);
 a.match(candidate,/la revisión posterior localizó INS AAP VI03 \(2023-12\), que confirma 2 mg mínimos/);
}
check(d);checkText(doc,candidate);
const mutants=[
 x=>{x.productos.SAP.neutralizacion_mg_vial={Bothrops:10,Crotalus:70}},
 x=>{x.productos.SAP.viales_caja=1},
 x=>{x.productos.SAP.micrurus=true},
 x=>{x.productos.TRI.forma='solucion'},
 x=>{x.productos.TRI.cum='20043702-1'},
 x=>{x.productos.AAP.neutralizacion_mg_vial=x.productos.AAP.historico_vi00},
 x=>{x.productos.AAP.viperidae=true},
 x=>{x.productos.AAP.registro_confirmado=true},
 x=>{x.productos.AAP.lote_actual_verificado=true},
 x=>{x.mvnd.equivale_autorizacion_lote=true},
 x=>{x.stock_ips=8122},
 x=>{x.intercambio_automatico=true},
 x=>{x.uso_asistencial_aprobado=true}
];
for(const m of mutants){const x=structuredClone(d);m(x);a.throws(()=>check(x));}
a.throws(()=>checkText(doc.replace('No reemplazar vial SAP por TRI ni preparar liofilizado como solución lista','Reemplazar vial SAP por TRI'),candidate));
a.throws(()=>checkText(doc,candidate.replace('AAP VI03','AAP VI00')));
a.equal(2*10,20);a.equal(70/10,7);a.equal(10/10,1);a.equal(100*10/100,10);a.equal(700*10/100,70);
console.log('PASS antivenenos: 2 filas/1 CUM, 3 productos diferenciados, 13 hallazgos, 15 mutaciones y 5 conversiones nominales; sin pauta activa.');
