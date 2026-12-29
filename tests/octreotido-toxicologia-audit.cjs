'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const dir=path.resolve(__dirname,'../docs/revision-clinica'),read=n=>fs.readFileSync(path.join(dir,n),'utf8'),d=JSON.parse(read('vademecum-octreotido-toxicologia.json')),sda=JSON.parse(read(d.origen)),doc=read('octreotido-toxicologia-revision-parcial.md'),hi=read('hipoglucemia-candidato-integrado-v1.md');
function check(x){
 a.deepEqual(x.ruta,['Urgencias','Endocrino y metabólico','Hipoglucemia']);a.deepEqual(x.nodos,['HG18','HG21']);
 a.equal(x.origen,'vademecum-productos-vasoactivos-variceales.json');
 a.deepEqual(x.cum_accion_corta_compartidos,['20007947-1','20007947-2']);a.equal(x.cum_adicionales,0);
 const matched=sda.productos.filter(y=>x.cum_accion_corta_compartidos.includes(y.expediente+'-'+y.consecutivocum));
 a.equal(matched.length,2);a.equal(matched.reduce((n,y)=>n+y.filas_origen,0),12);
 a.deepEqual(x.vias_nominales,['INTRAVENOSA','SUBCUTANEA']);a.equal(x.concentracion_base_microgramos_ml,100);
 for(const p of matched){a.equal(p.cantidad,'0.1');a.equal(p.unidadmedida,'mg');a.deepEqual(p.vias_cum,x.vias_nominales);}
 a.deepEqual(x.excluidos,{'228254-1':'LAR','228256-2':'LAR','20215015-1':'diagnostico'});
 a.equal(sda.exclusiones.reduce((n,y)=>n+(Object.hasOwn(x.excluidos,y.expediente+'-'+y.consecutivocum)?y.filas_origen:0),0),8);
 a.equal(x.filas_cum,20);a.equal(x.cum_unicos,5);a.equal(x.expedientes_cum,4);
 a.deepEqual(Object.keys(x.registros_temporales_sin_cum).sort(),['19928405','20192710']);a.equal(x.registros_temporales_sin_cum['20192710'].liberacion,'prolongada');
 a.equal(x.unirs.fecha_version,'2026-06-25');a.equal(x.unirs.filas_hoja,1182);a.deepEqual(x.unirs.coincidencias,[{fila:852,principio:'NIFEDIPINO',contexto:'neonatal hiperinsulinemica'}]);
 for(const val of [x.unirs.indicacion_toxicologia_localizada,x.unirs.version_posterior_confirmada,x.ipp_final_colombia_verificado,x.indicacion_toxicologia_colombia_confirmada,x.uso_asistencial_aprobado])a.equal(val,false);
 a.equal(x.stock_ips,null);
}
function checkDoc(s,h){
 a.equal((s.match(/^\| OCT\d\d \|/gm)||[]).length,13);
 for(const phrase of ['No usar LAR ni Tektrotyd para intoxicación aguda','No mezclar rangos, vías o duración de secciones','No usar 12 h como alta automática','no generar bolo IV ni receta de dilución','No presentar como aprobado','no utilizar octreótido como rescate único'.replace('utilizar','emplear')])a.ok(s.includes(phrase),phrase);
 a.match(h,/OCT01–13/);a.match(h,/HG18\/HG21: solamente acción corta SC\/IV/);
 a.match(h,/HG19: no octreótido rutinario en sobredosis aislada de insulina/);
}
check(d);checkDoc(doc,hi);
for(const m of [x=>x.cum_accion_corta_compartidos[1]='228256-2',x=>x.cum_adicionales=2,x=>x.vias_nominales[0]='INTRAMUSCULAR',x=>x.concentracion_base_microgramos_ml=0.1,x=>x.excluidos['228254-1']='accion_corta',x=>x.registros_temporales_sin_cum['20192710'].liberacion='inmediata',x=>x.unirs.coincidencias[0].principio='OCTREOTIDA',x=>x.unirs.indicacion_toxicologia_localizada=true,x=>x.ipp_final_colombia_verificado=true,x=>x.uso_asistencial_aprobado=true]){let c=JSON.parse(JSON.stringify(d));m(c);a.throws(()=>check(c));}
a.throws(()=>checkDoc(doc.replace('No usar LAR ni Tektrotyd para intoxicación aguda','Usar LAR para intoxicación aguda'),hi));
a.throws(()=>checkDoc(doc,hi.replace('HG19: no octreótido rutinario en sobredosis aislada de insulina','HG19: octreótido rutinario')));
a.equal(.1*1000,100);a.equal(20*1000,20000);a.equal(30*1000,30000);
console.log('PASS octreótido: 2 CUM reutilizados, 0 adicionales, 3 excluidos, 2 expedientes temporales, 13 hallazgos, 12 mutaciones y 3 conversiones nominales.');
