'use strict';
const f=require('node:fs'),p=require('node:path'),a=require('node:assert/strict'),crypto=require('node:crypto');
const root=p.resolve(__dirname,'../docs/revision-clinica'),read=n=>f.readFileSync(p.join(root,n),'utf8');
const oldtext=read('vademecum-azitromicina-ampicilina-leptospirosis.json'),old=JSON.parse(oldtext),m=JSON.parse(read('vademecum-ampicilina-neonatal-conciliacion.json')),doc=read('ampicilina-neonatal-colombia-20261230.md');
const hash=crypto.createHash('sha1').update('blob '+Buffer.byteLength(oldtext)+'\0').update(oldtext).digest('hex');
const alerts={'218002':'masa_sal_531.453mg_base_500mg','220025':'masa_sal_1.091g_base_1g','20102511':'CUM_reconstituir_a_5mL_no_definir_agua_o_concentracion_sin_IPP','19942486':'web_titular_2015M-0003788-R1_vs_corte_2020M-0003788-R2'};
const nulls=['agua_reconstitucion_mL','volumen_final_mL','concentracion_reconstituida_mg_mL','estabilidad_min','velocidad_IV_min'];
function contract(v,s){
 a.equal(v.aprobado,false);a.equal(v.matriz_anterior_blob,hash);a.deepEqual(v.total_reclasificado,[6,38,16,0]);a.deepEqual(v.nuevos_para_acumulado,[0,0,0,0]);
 const ref=old.objetivo.filter(x=>x.grupo==='ampi_iv'),ids=new Set(),cum=new Set(),g={};
 a.equal(v.productos.length,6);a.deepEqual(v.productos.map(x=>x.expediente),ref.map(x=>x.expediente));
 for(const x of v.productos){const y=ref.find(z=>z.expediente===x.expediente);a.ok(y);a.ok(!ids.has(x.expediente));ids.add(x.expediente);
 for(const k of ['producto','registro','titular','ingredientes','forma','vias','registro_noviembre','cum'])a.deepEqual(x[k],y[k]);
 a.equal(x.activacion,false);a.equal(x.ipp_final_vigente_verificado,false);a.equal(x.excipientes_neonatales_verificados,false);for(const k of nulls)a.equal(x[k],null);
 a.equal(x.alerta,alerts[x.expediente]||null);
 a.equal(x.web_titular_registro,({'19942486':'INVIMA 2015M-0003788-R1','20102511':'INVIMA 2016M-0017244'})[x.expediente]||null);
 a.equal(x.registro_noviembre.id,'146422');a.deepEqual(x.vias,['INTRAMUSCULAR','INTRAVENOSA']);
 const [_,n,u]=y.ingredientes[0],mg=Number(n)*(u==='g'?1000:1);a.ok([500,1000].includes(mg));a.equal(x.mg_base_nominal,mg);
 for(const c of x.cum){const id=x.expediente+'-'+c.consecutivo;a.ok(!cum.has(id));cum.add(id);}
 const cnt=[1,x.cum.length,x.cum.filter(c=>c.estado==='Activo').length,x.cum.filter(c=>c.estado==='Activo'&&c.muestra==='Si').length];a.deepEqual(cnt,x.conteo);g[mg]=(g[mg]||[0,0,0,0]).map((z,i)=>z+cnt[i]);}
 a.equal(cum.size,38);a.deepEqual(g,{'500':[3,15,8,0],'1000':[3,23,8,0]});a.deepEqual(v.resumen,g);
 a.equal((s.match(/^\| ANP\d\d \|/gm)||[]).length,15);
 for(const [id,phrase] of Object.entries({ANP01:'No interpretar el texto ambiguo como mg/kg/dosis',ANP02:'No usar régimen de referencia imposible',ANP03:'No fusionar ambas dosis',ANP04:'No sustituir ampicilina por amoxicilina',ANP05:'No decidir 50 vs100',ANP06:'No interpretar mg/kg/día como mg/kg/dosis',ANP07:'No dosificar por masa de sal',ANP08:'No presentar página del titular',ANP09:'No aplicar receta de dilución internacional',ANP10:'No confundir concentraciones 200 y250 mg/mL',ANP11:'No usar agua bacteriostática',ANP12:'No mezclar aminoglucósido y ampicilina',ANP13:'No fijar contenido de sodio',ANP14:'No imponer duración fija',ANP15:'No deducir autorización neonatal'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
}
contract(m,doc);
for(const mut of [v=>v.aprobado=true,v=>v.nuevos_para_acumulado[0]=6,v=>v.productos[0].activacion=true,v=>v.productos[0].ipp_final_vigente_verificado=true,v=>v.productos[0].excipientes_neonatales_verificados=true,v=>v.productos[0].agua_reconstitucion_mL=4.7,v=>v.productos.find(x=>x.expediente==='20102511').volumen_final_mL=5,v=>v.productos.find(x=>x.expediente==='20102511').concentracion_reconstituida_mg_mL=200,v=>v.productos[0].estabilidad_min=60,v=>v.productos[0].velocidad_IV_min=3,v=>v.productos.find(x=>x.expediente==='218002').mg_base_nominal=531.453,v=>v.productos.find(x=>x.expediente==='220025').mg_base_nominal=1091,v=>v.productos.find(x=>x.expediente==='19942486').web_titular_registro='INVIMA 2020M-0003788-R2',v=>v.productos[0].cum[0].estado='Inactivo']){const c=JSON.parse(JSON.stringify(m));mut(c);a.throws(()=>contract(c,doc),a.AssertionError);}
for(const phrase of ['No interpretar el texto ambiguo como mg/kg/dosis','No fusionar ambas dosis','No dosificar por masa de sal','No aplicar receta de dilución internacional','No usar agua bacteriostática','No mezclar aminoglucósido y ampicilina','No imponer duración fija'])a.throws(()=>contract(m,doc.replace(phrase,phrase.replace('No ',''))),a.AssertionError);
// Cálculos abstractos para detectar confusiones, no prescripción.
for(const [x,y,z] of [[200,4,800],[300,4,1200],[50,2,100],[50,3,150],[100,2,200],[100,3,300],[100,4,400]])a.equal(x*y,z);
for(const [x,y,z] of [[500,5,100],[1000,10,100],[500,20,25],[1000,40,25],[500,2,250],[1000,4,250],[500,2.5,200]])a.equal(x/y,z);
a.equal(200*.6,120);a.equal(120/2,60);a.equal((1000/5.76).toFixed(1),'173.6');a.equal(150/2,75);a.equal((2.86/2).toFixed(2),'1.43');
console.log('PASS ampicilina neonatal: 6 expedientes/38 CUM reclasificados, 0 nuevos; 15 hallazgos, 21 mutaciones, 19 comprobaciones abstractas. Sin validación clínica.');
