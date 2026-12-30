'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),p=path.join(root,'docs/revision-clinica'),raw=fs.readFileSync(path.join(p,'vademecum-aciclovir-neonatal-conciliacion.json'),'utf8'),doc=fs.readFileSync(path.join(p,'aciclovir-neonatal-colombia-20261230.md'),'utf8'),m=JSON.parse(raw);
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Pediatría'&&r.name==='Fiebre en niños').length,1);
a.ok(fs.readFileSync(path.join(p,'meningitis-neonatal-candidato-integrado-v1.md'),'utf8').includes('MN16'));
const expect={'19945134':{v:'IV',nom:250,sal:274.41,active:['1','5','8','9'],samples:[],n:11},'51862':{v:'oral',nom:20,active:['1','2'],samples:[],n:2},'19940740':{v:'oral',nom:40,active:['2'],samples:[],n:2},'20252992':{v:'oral',nom:40,active:['1','2','3','4'],samples:['3','4'],n:4}};
function contract(x,s){
 a.deepEqual(x.ruta,['Urgencias','Pediatría','Fiebre en niños']);a.equal(x.aprobado,false);a.equal(x.contraste.solo_documental,true);
 a.deepEqual(x.consulta,{filas:617,expedientes:64,cums_unicos:539,vias:{'TÓPICA OCULAR':4,ORAL:455,VAGINAL:3,'TOPICA (EXTERNA)':66,INTRAVENOSA:11},excluidos:520,consulta_historicos_cums:0});
 a.equal(x.grupos.length,4);let t=0,act=0,sam=0;const seen=new Set();
 for(const g of x.grupos){const e=expect[g.expediente];a.ok(e);a.equal(g.via,e.v);a.equal(g.cums.length,e.n);a.equal(g.nominal_base_mg_vial,e.v==='IV'?e.nom:null);a.equal(g.nominal_oral_mg_ml,e.v==='oral'?e.nom:null);a.equal(g.sal_mg_vial,e.sal??null);
  for(const k of ['ipp_vigente_verificado','stock_verificado','dosis_activada','aprobado'])a.equal(g[k],false);
  for(const k of ['concentracion_final_iv_mg_ml','dilucion','velocidad','intervalo_neonatal'])a.equal(g[k],null);
  const active=g.cums.filter(v=>v.estadocum==='Activo'),sample=active.filter(v=>v.muestramedica==='Si');
  a.deepEqual(active.map(v=>v.consecutivocum),e.active);a.deepEqual(sample.map(v=>v.consecutivocum),e.samples);
  for(const c of g.cums){const k=g.expediente+'-'+c.consecutivocum;a.ok(!seen.has(k));seen.add(k);a.equal(c.viaadministracion,e.v==='IV'?'INTRAVENOSA':'ORAL');}
  t+=g.cums.length;act+=active.length;sam+=sample.length;
 }
 a.deepEqual(x.total,{expedientes:4,cums:t,activos_nominales:act,muestras_activas:sam});a.equal(t,19);a.equal(act,11);a.equal(sam,2);
 a.equal(x.historicos.length,10);a.deepEqual(x.historicos.map(v=>v.expediente),['28855','20225192','19618','46741','49064','224907','224995','224996','19936621','19970364']);a.equal(x.historicos[0].estado,'suspendido');a.equal(x.historicos[1].estado,'negado');a.ok(x.historicos.slice(2).every(z=>z.estado==='vencido'));
 const c=x.contraste;a.deepEqual(c.acta_2025_neonatal,{mg_kg_dosis:10,intervalo_h:8,dias:10,dosis_altas_no_conciliadas:[15,20]});a.deepEqual(c.cdc_2021,{mg_kg_dosis:20,intervalo_h:8,dias_sem:14,dias_snc_diseminado:21});a.deepEqual(c.dailymed_2024,{pma_frontera_semanas:34,antes_h:12,desde_h:8,dias:21});a.deepEqual(c.neomedq_2024,{pma_frontera_semanas:30,antes_h:12,desde_h:8});a.deepEqual(c.oral_ensayo_2011,{mg_m2_dosis:300,tomas_dia:3,meses:6});
 a.equal((s.match(/^\| ACN\d\d \|/gm)||[]).length,16);a.equal(x.hallazgos.length,16);
 for(const [id,phrase] of Object.entries({ACN01:'No convertir concepto en registro concedido',ACN02:'No fusionar dosis y duración',ACN03:'No fusionar fronteras 30 y 34 semanas',ACN04:'No extrapolar tabla renal adulta',ACN05:'ni excluir HSV por PCR aislada negativa',ACN06:'No suspender automáticamente el día 21',ACN07:'No confundir sal con base',ACN08:'No usar 25 mg/mL periférico',ACN09:'No guardar sobrantes',ACN10:'No sumar carga de líquidos fija',ACN11:'No confundir neurotoxicidad',ACN12:'No asumir compatibilidad de mezcla',ACN13:'No sustituir curso IV por suspensión oral',ACN14:'no emplear misma cantidad de mL',ACN15:'No contar muestras como inventario comercial',ACN16:'No trasladar profilaxis materna'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
 a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(m,doc);
let n=0;
for(const mutate of [x=>x.aprobado=true,x=>x.grupos[0].dosis_activada=true,x=>x.grupos[0].ipp_vigente_verificado=true,x=>x.grupos[0].stock_verificado=true,x=>x.grupos[0].nominal_base_mg_vial=274.41,x=>x.grupos[0].concentracion_final_iv_mg_ml=25,x=>x.grupos[0].velocidad=60,x=>x.grupos[0].dilucion=10,x=>x.grupos[0].intervalo_neonatal=8,x=>x.grupos[0].cums[1].estadocum='Activo',x=>x.grupos[1].nominal_oral_mg_ml=40,x=>x.grupos[3].cums[2].muestramedica='No',x=>x.historicos[0].estado='vigente',x=>x.historicos[1].estado='vigente',x=>x.contraste.acta_2025_neonatal.dias=21,x=>x.contraste.cdc_2021.mg_kg_dosis=10,x=>x.contraste.dailymed_2024.pma_frontera_semanas=30,x=>x.contraste.neomedq_2024.pma_frontera_semanas=34,x=>x.contraste.oral_ensayo_2011.mg_kg_dosis=300,x=>x.consulta.cums_unicos=617,x=>x.ruta[1]='Infecciones']){const x=structuredClone(m);mutate(x);a.throws(()=>contract(x,doc),a.AssertionError);n++;}
for(const phrase of ['No fusionar dosis y duración','No fusionar fronteras 30 y 34 semanas','No extrapolar tabla renal adulta','No suspender automáticamente el día 21','No usar 25 mg/mL periférico','No sustituir curso IV por suspensión oral','no emplear misma cantidad de mL']){a.throws(()=>contract(m,doc.replace(phrase,'[barrera eliminada]')),a.AssertionError);n++;}
a.equal(10*3,30);a.equal(20*3,60);a.equal(20*2,40);a.equal(21-10,11);a.equal(14-10,4);a.equal(250/10,25);a.equal(100/20,5);a.equal(40/5,8);a.equal(40/20,2);a.equal(100/20,5);a.equal(200/5,40);a.equal(100/5,20);a.equal(274.41-250>24,true);a.equal(60*21,1260);
for(const [w,d,neoq,us] of [[29,6,12,12],[30,0,8,12],[33,6,8,12],[34,0,8,8]]){const dd=w*7+d;a.equal(dd<30*7?12:8,neoq);a.equal(dd<34*7?12:8,us);}
console.log('PASS aciclovir neonatal: 4 expedientes/19 CUM/11 activos/2 muestras, 10 históricos, 16 hallazgos, '+n+' mutaciones rechazadas, 22 comprobaciones abstractas. Sin validación clínica.');
