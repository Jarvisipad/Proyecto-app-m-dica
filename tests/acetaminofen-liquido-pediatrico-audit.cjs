'use strict';
const f=require('node:fs'),p=require('node:path'),a=require('node:assert/strict'),crypto=require('node:crypto');
const root=p.resolve(__dirname,'../docs/revision-clinica'),read=n=>f.readFileSync(p.join(root,n),'utf8');
const oldtext=read('vademecum-antipireticos-orales.json'),old=JSON.parse(oldtext),m=JSON.parse(read('vademecum-acetaminofen-liquido-pediatrico-conciliacion.json')),doc=read('acetaminofen-liquido-pediatrico-colombia-20261230.md');
const hash=crypto.createHash('sha1').update('blob '+Buffer.byteLength(oldtext)+'\0').update(oldtext).digest('hex');
const groups={'30':[19,129,89,5],'32':[9,38,34,15],'50':[5,7,7,1],'100':[8,22,16,3],discordante:[1,8,0,0]};
const alerts={'20155037':'literal_250g_5mL_no_corregir','19908973':'Acta23_2014_10mg_mL_vs_CUM_100mg_mL','20122539':'PI_historica_30mg_mL_no_atribuir_a_32mg_mL'};
function contract(v,s){
 a.equal(v.aprobado,false);a.equal(v.matriz_anterior_blob,hash);a.equal(v.hydrate_sha256,old.hydrate_sha256);
 a.deepEqual(v.total_reclasificado,[42,204,146,24]);a.deepEqual(v.nuevos_para_acumulado,[0,0,0,0]);a.equal(v.productos.length,42);
 a.deepEqual(v.contraste_excluido,{expediente:'33644',principio:'dipirona',conteo:[1,5,2,1],activacion:false});
 const ref=old.contraste.filter(x=>x[2]==='oral_liquido'&&x[0]!=='33644'),ids=new Set(),cum=new Set(),g={};
 for(const x of v.productos){
  const y=ref.find(z=>z[0]===x.expediente);a.ok(y);a.ok(!ids.has(x.expediente));ids.add(x.expediente);
  a.equal(x.producto,y[1]);a.deepEqual(x.literal,y.slice(8,11));a.equal(x.forma,y[7]);a.equal(x.registro_noviembre.id,146422);a.ok(x.registro_noviembre.pagina>0&&x.registro_noviembre.fila>0);
  a.equal(x.alerta,alerts[x.expediente]||null);a.equal(x.activacion,false);a.equal(x.ipp_final_vigente_verificado,false);a.equal(x.gotas_por_mL,null);
  const k=x.expediente==='20155037'?'discordante':({'3':'30','3.2':'32','3200':'32','5':'50','100':'100','10':'100'}[y[8]]);
  a.equal(x.grupo,k);a.equal(x.mg_mL_nominal,k==='discordante'?null:Number(k));
  for(const c of x.cum){a.ok(c.id.startsWith(x.expediente+'-'));a.ok(!cum.has(c.id));cum.add(c.id);a.ok(['Activo','Inactivo'].includes(c.estado));a.ok(['Si','No'].includes(c.muestra));a.ok(c.presentacion.length>0);}
  const cnt=[1,x.cum.length,x.cum.filter(c=>c.estado==='Activo').length,x.cum.filter(c=>c.estado==='Activo'&&c.muestra==='Si').length];
  a.deepEqual(cnt,[1,...y.slice(4,7)]);a.deepEqual(x.conteo,cnt);g[k]=(g[k]||[0,0,0,0]).map((z,i)=>z+cnt[i]);
 }
 a.equal(cum.size,204);a.deepEqual(g,groups);a.deepEqual(v.resumen,groups);
 a.equal((s.match(/^\| ALP\d\d \|/gm)||[]).length,15);
 for(const [id,phrase] of Object.entries({ALP01:'No corregir 250 g a 250 mg por inferencia',ALP02:'No resolver diferencia de diez veces',ALP03:'No atribuir PI de 30 mg/mL',ALP04:'No intercambiar mL',ALP05:'No asumir gotas por mL',ALP06:'No universalizar 15 mg/kg',ALP07:'No aplicar 500 mg renal de adulto',ALP08:'No retrasar evaluación/remisión',ALP09:'No alternar automáticamente con AINE',ALP10:'No omitir combinaciones',ALP11:'No fijar duración de 3 días',ALP12:'No agregar agua por rutina',ALP13:'No usar registro/CUM para confirmar disponibilidad real',ALP14:'No copiar tabla histórica',ALP15:'No redondear sin resolución'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
}
contract(m,doc);
for(const mut of [v=>v.aprobado=true,v=>v.nuevos_para_acumulado[0]=42,v=>v.productos[0].activacion=true,v=>v.productos[0].ipp_final_vigente_verificado=true,v=>v.productos[0].gotas_por_mL=20,v=>v.productos.find(x=>x.expediente==='20155037').mg_mL_nominal=50,v=>v.productos.find(x=>x.expediente==='19908973').mg_mL_nominal=10,v=>v.productos.find(x=>x.expediente==='19908973').alerta=null,v=>v.productos.find(x=>x.expediente==='20122539').mg_mL_nominal=30,v=>v.productos[0].cum[0].id=v.productos[1].cum[0].id,v=>v.contraste_excluido.activacion=true,v=>v.productos[0].registro_noviembre.id=146420,v=>v.productos[0].cum[0].estado='otro']){const c=JSON.parse(JSON.stringify(m));mut(c);a.throws(()=>contract(c,doc),a.AssertionError);}
for(const phrase of ['No corregir 250 g a 250 mg por inferencia','No intercambiar mL','No asumir gotas por mL','No universalizar 15 mg/kg','No retrasar evaluación/remisión','No alternar automáticamente con AINE','No omitir combinaciones','No agregar agua por rutina'])a.throws(()=>contract(m,doc.replace(phrase,phrase.replace('No ',''))),a.AssertionError);
// Cantidades abstractas, no órdenes: exactitud de conversiones nominales y guardas de 24 h.
for(const [mg,vols] of [[120,[4,3.75,2.4,1.2]],[150,[5,4.6875,3,1.5]]])for(let i=0;i<4;i++){const c=[30,32,50,100][i];a.equal(mg/c,vols[i]);a.equal(vols[i]*c,mg);}
a.equal(250*1000/5,50000);a.equal(50000/50,1000);a.equal(100/10,10);a.equal(160/5,32);
for(const [dose,n,cap,ok] of [[15,6,6,false],[15,4,4,true],[10,6,4,false],[10,6,6,true],[15,5,5,false],[15,3,4,true]])a.equal(dose*n<=60&&n<=cap,ok);
console.log('PASS acetaminofén líquido: 42 expedientes/204 CUM reclasificados, 0 nuevos; 15 hallazgos, 21 mutaciones, 26 comprobaciones aritméticas/guardas sintéticas. Sin validación clínica.');
