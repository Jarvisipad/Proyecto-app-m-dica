'use strict';
const f=require('node:fs'),p=require('node:path'),a=require('node:assert/strict');
const root=p.resolve(__dirname,'../docs/revision-clinica'),read=n=>f.readFileSync(p.join(root,n),'utf8');
const m=JSON.parse(read('vademecum-cefotaxima-neonatal-conciliacion.json')),doc=read('cefotaxima-neonatal-colombia-20261230.md');
const roster={'19851':{sal:1050,cnt:[1,10,4,0],reg:'INVIMA 2022M-004298-R3',page:3,row:40,active:['1','6','8','9'],alert:'Acta21_2016_propuesta_1000mL_no_concepto_final_preparacion'},'20197824':{sal:1138,cnt:[1,2,2,0],reg:'INVIMA 2021M-0020201',page:368,row:7715,active:['1','2'],alert:'temporal_junio_2026_vs_vigente_noviembre_web_1.138g_sal'}};
const nulls=['agua_reconstitucion_mL','concentracion_final_mg_mL','estabilidad_min','tiempo_IV_min'];
function contract(v,s){
 a.equal(v.aprobado,false);a.equal(v.raw_filas,24);a.equal(v.hydrate_filas,24);a.deepEqual(v.total_objetivo,[2,12,6,0]);a.equal(v.productos.length,2);a.equal(v.historicos.length,38);a.deepEqual(v.consulta_adicional_variantes.expedientes,[]);a.equal(v.consulta_adicional_variantes.filas,0);
 const es=new Set(),cs=new Set(),hist={};
 for(const x of v.productos){const y=roster[x.expediente];a.ok(y);a.ok(!es.has(x.expediente));es.add(x.expediente);a.equal(x.registro,y.reg);a.equal(x.sal_mg_literal,y.sal);a.equal(x.mg_base_nominal,1000);a.deepEqual(x.literal.slice(0,2),['1','g']);a.deepEqual(x.vias,['INTRAMUSCULAR','INTRAVENOSA']);a.equal(x.alerta,y.alert);a.equal(x.activacion,false);a.equal(x.ipp_final_vigente_verificado,false);a.equal(x.excipientes_neonatales_verificados,false);for(const k of nulls)a.equal(x[k],null);
 a.equal(x.registro_noviembre.id,146422);a.equal(x.registro_noviembre.pagina,y.page);a.equal(x.registro_noviembre.fila,y.row);
 for(const c of x.cum){a.ok(c.id.startsWith(x.expediente+'-'));a.ok(!cs.has(c.id));cs.add(c.id);a.ok(['Activo','Inactivo'].includes(c.estado));a.equal(c.muestra,'No');}
 a.deepEqual(x.cum.filter(c=>c.estado==='Activo').map(c=>c.id.split('-')[1]),y.active);a.deepEqual(x.conteo,y.cnt);a.equal(x.cum.length,y.cnt[1]);}
 a.equal(cs.size,12);
 for(const x of v.historicos){a.ok(!es.has(x.expediente));es.add(x.expediente);a.ok([146416,146418,146421].includes(x.id));a.equal(x.cum_directo,0);a.equal(x.activacion,false);a.ok(x.linea.includes(x.expediente));hist[x.id]=(hist[x.id]||0)+1;}
 a.deepEqual(hist,{146416:2,146418:3,146421:33});a.equal(es.size,40);for(const e of ['44611','44613','44614','58082','211698'])a.equal(v.historicos.find(x=>x.expediente===e).id,146421);
 a.equal((s.match(/^\| CNP\d\d \|/gm)||[]).length,15);
 for(const [id,phrase] of Object.entries({CNP01:'No atribuir el texto inicial de trámite',CNP02:'No convertir 1000 mL propuesto',CNP03:'No fusionar q6 con q8',CNP04:'No extrapolar esquema a prematuros',CNP05:'No convertir 180 mg/kg/día',CNP06:'No usar cefotaxima como monoterapia empírica universal',CNP07:'No sustituir cefotaxima por ceftriaxona',CNP08:'No aplicar Cockcroft-Gault',CNP09:'No administrar bolo IV rápido',CNP10:'No usar lidocaína como diluyente neonatal',CNP11:'No mezclar cefotaxima y aminoglucósido',CNP12:'No ignorar alergias',CNP13:'No calcular dosis por gramos de sal',CNP14:'No mostrar vial 500mg/2g/250mg',CNP15:'No imponer ≥21d a todo caso'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
}
contract(m,doc);
for(const mut of [v=>v.aprobado=true,v=>v.productos[0].activacion=true,v=>v.productos[0].ipp_final_vigente_verificado=true,v=>v.productos[0].excipientes_neonatales_verificados=true,v=>v.productos[0].agua_reconstitucion_mL=1000,v=>v.productos[0].concentracion_final_mg_mL=50,v=>v.productos[0].estabilidad_min=1440,v=>v.productos[0].tiempo_IV_min=0.5,v=>v.productos[1].mg_base_nominal=1138,v=>v.productos[1].sal_mg_literal=1160,v=>v.productos[1].registro_noviembre.id=146420,v=>v.historicos.find(x=>x.expediente==='44611').activacion=true,v=>v.historicos[0].cum_directo=1,v=>v.productos[0].cum[0].estado='Inactivo']){const c=JSON.parse(JSON.stringify(m));mut(c);a.throws(()=>contract(c,doc),a.AssertionError);}
for(const phrase of ['No convertir 1000 mL propuesto','No fusionar q6 con q8','No extrapolar esquema a prematuros','No convertir 180 mg/kg/día','No sustituir cefotaxima por ceftriaxona','No administrar bolo IV rápido','No usar lidocaína como diluyente neonatal','No mezclar cefotaxima y aminoglucósido'])a.throws(()=>contract(m,doc.replace(phrase,phrase.replace('No ',''))),a.AssertionError);
// Pruebas abstractas de unidades y frontera PMA, no cálculo asistencial.
for(const [x,y,z] of [[50,2,100],[50,3,150],[50,4,200],[180,4,720],[180,6,1080],[1050,1,1050],[1138,1,1138]])a.equal(x*y,z);
for(const [x,y,z] of [[1000,10,100],[500,10,50],[1000,4,250],[1000,1000,1]])a.equal(x/y,z);
const pm=(weeksdays,d)=>d<=7?'q12':weeksdays<=31*7+6?'q8':'q6';
for(const [p,d,w] of [[223,7,'q12'],[223,8,'q8'],[224,7,'q12'],[224,8,'q6']])a.equal(pm(p,d),w);
console.log('PASS cefotaxima neonatal: 2 expedientes/12 CUM, 38 históricos, 15 hallazgos, 22 mutaciones, 15 comprobaciones abstractas. Sin validación clínica.');
