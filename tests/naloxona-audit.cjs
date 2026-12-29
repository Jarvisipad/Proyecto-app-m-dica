'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica'),read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const d=JSON.parse(read('vademecum-naloxona.json')),doc=read('naloxona-conciliacion-colombia-20261229.md'),opio=read('intoxicacion-opioides-candidato-integrado-v1.md');
function check(x){
 a.deepEqual(x.ruta,['Urgencias','Intoxicaciones y exposiciones','Intoxicación aguda']);
 a.deepEqual(x.nodos,['OP13','OP14','OP19','OP20']);
 a.equal(x.dataset.filas,9);a.equal(x.dataset.cum_unicos,2);a.equal(x.dataset.activos_nominales,2);a.equal(x.dataset.muestras,0);
 a.equal(x.dataset.actualizacion_filas_utc,'2026-12-16T12:15:04Z');
 const rows=x.filas_origen;a.equal(rows.length,9);
 a.deepEqual([...new Set(rows.map(r=>r.expediente+'-'+r.consecutivocum))].sort(),['19960975-1','20069787-1']);
 for(const r of rows){a.equal(r.atc,'V03AB15');a.equal(r.principioactivo,'NALOXONA CLORHIDRATO');a.equal(r.cantidad,'0.4');a.equal(r.unidadmedida,'mg');a.equal(r.estadocum,'Activo');a.equal(r.muestramedica,'No');}
 a.deepEqual(Object.keys(x.productos),['19960975','20069787']);
 for(const [id,p] of Object.entries(x.productos)){
  a.equal(p.cum,id+'-1');a.equal(p.principio,'NALOXONA CLORHIDRATO');a.equal(p.mg_ml,.4);a.equal(p.ml_ampolla,1);a.equal(p.ampollas_descripcion_caja,10);
  a.deepEqual(p.vias_nominales,['INTRAMUSCULAR','INTRAVENOSA','SUBCUTANEA']);a.equal(p.ipp_final_verificado,false);
  a.equal(p.filas_origen,rows.filter(r=>r.expediente===id).length);
 }
 const f=x.productos['19960975'],r=x.productos['20069787'];a.equal(f.registro,'INVIMA 2022M-0005304-R2');a.equal(f.cantidadcum,'10');a.equal(f.unidadcum,'ml');a.equal(f.fecha_inactivo_cum,'07/26/2022');a.equal(f.filas_origen,6);
 a.equal(r.registro,'INVIMA 2020M-0015563-R1');a.equal(r.cantidadcum,'1');a.equal(r.unidadcum,'U');a.equal(r.fecha_inactivo_cum,null);a.equal(r.filas_origen,3);
 a.deepEqual(x.registro_temporal_sin_cum,{expediente:'20138479',registro:'2019M-0019124',titular:'CALIER FARMACEUTICA DE COLOMBIA S.A.',estado:'Temp. no comerc - Vigente',ipp_final_verificado:false});
 a.deepEqual(x.contraste_atc,{filas:12,cum_unicos:4,excluidos:['20189657-1','20327080-1'],atc_excluido:'V03AB17',principio_excluido:'AZUL DE METILENO',combinaciones_cum_localizadas:0});
 a.deepEqual(x.negados,['20010336','20019592','20027611']);a.deepEqual(x.vencidos,['24284','98182','205247']);
 a.deepEqual(x.concentraciones_contraste,{ampolla_microgramos_ml:400,rcem_bolo_microgramos_ml:40,rcem_infusion_microgramos_ml:100,dailymed_infusion_microgramos_ml:4,nyxoid_mg_base_01ml:1.8,narcan_mg_clorhidrato_01ml:4});
 for(const v of [x.nasal_cum_localizado,x.autoinyector10_mg_mvnd_confirmado,x.equivalencia_sal_base_confirmada,x.intercambio_automatico,x.uso_asistencial_aprobado])a.equal(v,false);
 a.equal(x.stock_ips,null);
}
function checkText(s,o){a.equal((s.match(/^\| NL\d\d \|/gm)||[]).length,13);
 for(const phrase of ['No inyectar spray ni improvisar atomización de ampollas','No trasladar velocidad mL/h entre concentraciones','No aplicar una conversión sal/base supuesta','No usar 2,5 mL del vial sin diluir como si fuera diluido','No confundir expediente Ryan negado con NALOXIV vigente','Financiación no es indicación, registro, ni stock IPS'])a.ok(s.includes(phrase),phrase);
 a.match(o,/OP13\/OP14\/OP19\/OP20, dos CUM inyectables nominales 0,4 mg\/mL/);
 a.match(o,/No usar formulación nasal, dosis ni estabilidad extranjera como opción local confirmada/);
}
check(d);checkText(doc,opio);
const mutants=[x=>x.dataset.cum_unicos=9,x=>x.productos['19960975'].fecha_inactivo_cum=null,x=>x.productos['20069787'].cantidadcum='10',x=>x.productos['19960975'].mg_ml=4,x=>x.productos['19960975'].vias_nominales[2]='INTRANASAL',x=>x.productos['20069787'].ipp_final_verificado=true,x=>x.registro_temporal_sin_cum.estado='Vigente',x=>x.contraste_atc.excluidos[0]='19960975-1',x=>x.nasal_cum_localizado=true,x=>x.equivalencia_sal_base_confirmada=true,x=>x.concentraciones_contraste.rcem_infusion_microgramos_ml=4,x=>x.stock_ips=10,x=>x.intercambio_automatico=true,x=>x.uso_asistencial_aprobado=true];
for(const m of mutants){let c=structuredClone(d);m(c);a.throws(()=>check(c),a.AssertionError);}
a.throws(()=>checkText(doc.replace('No inyectar spray ni improvisar atomización de ampollas','Inyectar spray'),opio),a.AssertionError);
a.throws(()=>checkText(doc,opio.replace('No usar formulación nasal, dosis ni estabilidad extranjera como opción local confirmada','Usar formulación nasal')),a.AssertionError);
a.equal(.4*1000,400);a.equal(400/10,40);a.equal(100/40,2.5);a.equal(200/40,5);a.equal(4*1000/40,100);a.equal(2*1000/500,4);a.equal(100/4,25);a.equal(240/100,2.4);a.equal(240/4,60);
console.log('PASS naloxona: 9 filas/2 CUM, 13 hallazgos, 16 mutaciones, 9 conversiones; no validación clínica.');
