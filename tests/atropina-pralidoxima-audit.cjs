'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const dir=path.join(__dirname,'../docs/revision-clinica'),read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const d=JSON.parse(read('vademecum-atropina-pralidoxima.json')),doc=read('atropina-pralidoxima-conciliacion-colombia-20261229.md'),flow=read('intoxicacion-colinergica-candidato-integrado-v1.md');
function check(x){
 a.deepEqual(x.ruta,['Urgencias','Intoxicaciones y exposiciones','Intoxicación aguda']);a.deepEqual(x.nodos,['OC13','OC16','OC18','OC19']);
 const ds=x.dataset;for(const [k,v] of Object.entries({filas_iniciales:203,cum_iniciales:49,expedientes_iniciales:12,filas_hidratadas:143,cum_hidratados:25,filas_objetivo:111,cum_objetivo:15,activos_nominales_objetivo:7,muestras_objetivo:0,expedientes_objetivo:3,filas_oftalmicas:8,cum_oftalmicos:4,filas_combinacion:24,cum_combinacion:6,filas_somatropina_excluidas:72,cum_somatropina_excluidos:24,pralidoxima_cum_localizados:0,obidoxima_cum_localizados:0}))a.equal(ds[k],v,k);
 const actual={},products=x.productos;
 a.deepEqual(Object.keys(products).sort(),['19930287','19940877','20002218','20028845','20240762','94321'].sort());
 for(const [e,p] of Object.entries(products)){
  a.equal(p.ipp_final_verificado,false);a.equal(p.registro_noviembre.estado,'Vigente');
  for(const r of p.presentaciones){a.ok(!actual[r.cum]);a.ok(r.cum.startsWith(e+'-'));actual[r.cum]=r;
   if(['19930287','19940877','20028845'].includes(e)){
    a.equal(p.clasificacion,'inyectable_objetivo');a.equal(r.atc,'A03BA01');a.equal(r.formafarmaceutica,'SOLUCION INYECTABLE');a.equal(r.cantidad,'1');a.equal(r.unidadmedida,'mg');a.equal(r.muestramedica,'No');a.deepEqual(r.vias_nominales,['INTRAMUSCULAR','INTRAVENOSA','SUBCUTANEA']);
   }else a.equal(p.clasificacion,e==='20002218'?'excluido_combinacion_oral':'excluido_oftalmico');
  }
 }
 a.equal(Object.keys(actual).length,25);
 a.equal(Object.values(actual).reduce((s,r)=>s+r.filas,0),143);
 const exact={'19930287':[100,100],'19940877':[25,100,10],'20028845':[1,3,5,10,15,20,25,50,100,100]};
 for(const [e,counts] of Object.entries(exact))a.deepEqual(products[e].presentaciones.map(r=>+r.cantidadcum),counts);
 const target=Object.values(actual).filter(r=>r.atc==='A03BA01');
 a.equal(target.reduce((s,r)=>s+r.filas,0),111);a.equal(target.length,15);
 a.deepEqual(target.filter(r=>r.estadocum==='Activo').map(r=>r.cum).sort(),['19930287-1','19930287-2','19940877-1','19940877-2','19940877-3','20028845-4','20028845-9']);
 for(const k of ['20028845-4','20028845-9'])a.equal(actual[k].fechainactivo,'08/24/2023');
 a.equal(actual['20028845-10'].estadocum,'Inactivo');a.equal(actual['20028845-10'].fechainactivo,null);
 const t=x.registro_temporal_sin_cum;a.equal(t.expediente,'19937803');a.equal(t.estado,'Temp. no comerc - Vigente');a.equal(t.concentracion_local_mg_ml,null);a.equal(t.ipp_final_verificado,false);a.equal(t.documento_noviembre,146420);a.equal(t.pagina,10);a.equal(t.fila,197);a.match(t.acta_2014_literal,/3\.225mg/);
 const f=x.contraste_francia,u=x.contraste_eeuu;a.equal(f.sal,'metilsulfato');a.equal(u.sal,'cloruro');a.equal(f.sal_mg_vial_derivado,322.5);a.equal(f.pralidoxima_mg_vial_derivado,200);a.equal(f.concentracion_pralidoxima_mg_ml,20);a.equal(f.mantenimiento_mg_h_max,400);a.equal(f.uso_inmediato,true);a.equal(f.mezclar_con_otros_medicamentos,false);a.equal(u.mg_ml_reconstituido,50);a.equal(u.no_bolo_aha,true);
 a.deepEqual(x.suministro_atropina.sanderson_umd,[0,0,90650,90650]);a.deepEqual(x.suministro_atropina.biosano_umd,[414000,361000,331000,301000]);a.equal(x.suministro_atropina.estado,'En monitorización');a.equal(x.mvnd_atropina_excluido.fila,28);
 for(const k of ['pralidoxima_mvnd_localizada','equivalencia_sal_base_local_confirmada','intercambio_automatico','uso_asistencial_aprobado'])a.equal(x[k],false,k);a.equal(x.stock_ips,null);
}
function checkText(s,f){a.equal((s.match(/^\| AP\d\d \|/gm)||[]).length,13);for(const p of ['No inyectar atropina oftálmica ni usar combinación oral como antídoto','No corregir de oficio la unidad','No pasar pauta de cloruro a metilsulfato','No habilitar dosis/infusión francesa','No copiar tope de bradicardia a intoxicación colinérgica'])a.ok(s.includes(p),p);a.match(f,/OC13\/OC16\/OC18\/OC19/);a.ok(f.includes('no convertir automáticamente cloruro/metilsulfato ni usar presentación extranjera como opción local confirmada'));}
check(d);checkText(doc,flow);
const mutants=[x=>x.dataset.cum_objetivo=111,x=>x.productos['20002218'].clasificacion='inyectable_objetivo',x=>x.productos['94321'].clasificacion='inyectable_objetivo',x=>x.productos['20028845'].presentaciones[3].fechainactivo=null,x=>x.productos['20028845'].presentaciones[9].estadocum='Activo',x=>x.productos['19930287'].presentaciones[0].cantidadcum='1',x=>x.registro_temporal_sin_cum.estado='Vigente',x=>x.registro_temporal_sin_cum.concentracion_local_mg_ml=20,x=>x.contraste_francia.sal_mg_vial_derivado=3.225,x=>x.contraste_francia.mantenimiento_mg_h_max=1000,x=>x.contraste_francia.mezclar_con_otros_medicamentos=true,x=>x.contraste_eeuu.mg_ml_reconstituido=20,x=>x.equivalencia_sal_base_local_confirmada=true,x=>x.stock_ips=361000,x=>x.intercambio_automatico=true,x=>x.uso_asistencial_aprobado=true];
for(const m of mutants){let c=structuredClone(d);m(c);a.throws(()=>check(c),a.AssertionError);}
a.throws(()=>checkText(doc.replace('No pasar pauta de cloruro a metilsulfato','Pasar pauta de cloruro a metilsulfato'),flow),a.AssertionError);
a.throws(()=>checkText(doc,flow.replace('no convertir automáticamente cloruro/metilsulfato','convertir automáticamente cloruro/metilsulfato')),a.AssertionError);
a.equal(3.225*1000/100*10,322.5);a.equal(2*1000/100*10,200);a.equal(200/10,20);a.equal(1000/20,50);a.equal(50/20,2.5);a.equal(2/1,2);
console.log('PASS atropina/pralidoxima: 15 CUM objetivo, 7 activos nominales, 13 hallazgos, 18 mutaciones y 6 conversiones nominales. Sin validación clínica.');
