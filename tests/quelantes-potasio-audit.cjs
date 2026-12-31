const a=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'quelantes-potasio-revision-20261231.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-productos-quelantes-potasio.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:20},(_,i)=>'Q'+String(i+1).padStart(2,'0')),near=(x,y)=>a.ok(Math.abs(x-y)<1e-7);
function contract(x,doc){
 a.equal(x.solo_documental,true);for(const k of ['dosis_activada','aprobado','motor_modificado'])a.equal(x[k],false);
 a.equal(x.base_hipercalemia,'c388734901f8da971b47b1608a1a17aa46351a08');a.deepEqual(x.ruta,['Urgencias','Endocrino y metabólico','Hipercalemia']);a.equal(rows.length,94);a.equal(rows.filter(r=>r.area===x.ruta[0]&&r.group===x.ruta[1]&&r.name===x.ruta[2]).length,1);
 a.deepEqual(x.conteos,{filas:26,expedientes:3,cum:11,activos:11,muestras:3,no_muestras:8,grupos_nuevos:2,patiromer_cum:0,resina_sodica_cum:0,temporales_sin_cum:1,insertos_finales:0});
 a.deepEqual(x.productos.map(y=>[y.expediente,y.registro,y.cantidad_g,y.pagina_vigentes,y.cum.length]),[['20052492','INVIMA 2023M-0014049-R2',99,211,7],['20176758','INVIMA 2021M-0020486',10,347,2],['20178017','INVIMA 2021M-0020557',5,349,2]]);
 let all=x.productos.flatMap(y=>y.cum);a.equal(new Set(all.map(y=>y.codigo)).size,11);a.equal(all.reduce((n,y)=>n+y.filas,0),26);a.equal(all.filter(y=>y.estado==='Activo').length,11);a.deepEqual(all.filter(y=>y.muestra==='Si').map(y=>y.codigo),['20052492-4','20176758-2','20178017-2']);a.ok(all.every(y=>y.via==='ORAL'));for(const y of x.productos){a.equal(y.inserto_final_verificado,false);a.equal(y.stock_ips,false);}
 a.deepEqual(x.temporal_sin_cum,{expediente:'56622',producto:'RESINCALCIO',registro:'INVIMA 2023M-006014-R3',estado:'Temp. no comerc - Vigente',pagina:5,cum:0});
 const c=x.contraste;
 a.deepEqual(c.szc_colombia,{correccion_g:10,frecuencia_dia:3,control_h:48,extension_h:24,max_h:72,mantenimiento_inicio_g:5,mantenimiento_max_g:10,mantenimiento_min_g:5,mantenimiento_min_intervalo_h:48,hd_inicio_g:5,hd_max_g:15,hd_intervalo_ajuste_dias:7,agua_ml:45,hd_solo_no_dialisis:true,rescate_amenazante:false});
 a.deepEqual(c.szc_us,{correccion_h:48,mantenimiento_inicio_g:10,mantenimiento_max_g:15,hd_inicio_mayor_6_5_g:10,sodio_mg_5g:400,separacion_h:2,rescate_amenazante:false});
 a.deepEqual(c.patiromer_us,{adulto_inicio_g:8.4,adulto_incremento_g:8.4,max_g:25.2,intervalo_dias_min:7,separacion_h:3,ped_edad_min:12,ped_inicio_g:4,ped_incremento_g:4,min_agua_45ml_hasta_g:4,rescate_amenazante:false});
 a.deepEqual(c.resina_calcio_uk,{concentracion_g_100g:99.934,oral_g:15,oral_veces_dia:[3,4],agua_ml_g:[3,4],separacion_h:3,gastroparesia_h:6,rectal_g:30,rectal_ml:150,retencion_h:9,suspender_k:5,calcio_control_dias:7});
 a.deepEqual(c.resina_local,{cum_g_100g:99,norma_g_100g:99.75,presentacion_sobre_g:15,cuchara_g:5,via_rectal_confirmada:false});
 a.deepEqual(c.ukka,{szc_grave_desde:6.5,szc_moderada:[6,6.4],szc_h:72,patiromer_grave_desde:6.5,resina_rutina_aguda:false,szc_cronico_web_desde:5.5,szc_cronico_pdf_tabla_desde:6,patiromer_cronico_web_desde:5.5,patiromer_nice_desde:6,szc_nice_desde:5.5,nice_excluye_dialisis_cronico:true});
 a.deepEqual(c.energize,{n:70,szc:33,placebo:37,primario_h:4,dif_4h:-.13,ic_4h:[-.44,.17],dif_2h:-.35,ic_2h:[-.68,-.02]});
 a.deepEqual(c.platinum,{n_analizado:111,patiromer:53,placebo:58,primario_h:6,ncb:[-.6,-.4],p:.44,terminado_antes:true,sin_superioridad_demostrada:true,no_equivalencia_demostrada:true});
 a.equal(Object.keys(x.barreras).length,18);for(const [k,v] of Object.entries(x.barreras))a.equal(v,false,k);a.deepEqual(x.hallazgos.map(y=>y.id),ids);
 for(const h of x.hallazgos){a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera),h.id);}
 for(const t of ['No ejecutable','no sustituye','no se transfiere a Kelassens','no cantidad absorbida','sin superioridad demostrada','no demuestra equivalencia','pendiente de validación clínica por Emiro','no se encontró inserto final'])a.ok(doc.toLowerCase().includes(t.toLowerCase()),t);
}
contract(m,d);
const mut=[x=>x.aprobado=true,x=>x.dosis_activada=true,x=>x.motor_modificado=true,x=>x.conteos.patiromer_cum=1,x=>x.temporal_sin_cum.cum=1,x=>x.productos[0].stock_ips=true,x=>x.productos[0].inserto_final_verificado=true,x=>x.productos[0].cum[0].via='RECTAL',x=>x.productos[0].cum[3].muestra='No',x=>x.contraste.szc_colombia.mantenimiento_max_g=15,x=>x.contraste.szc_colombia.max_h=96,x=>x.contraste.szc_colombia.hd_solo_no_dialisis=false,x=>x.contraste.szc_us.rescate_amenazante=true,x=>x.contraste.patiromer_us.ped_edad_min=6,x=>x.contraste.resina_local.via_rectal_confirmada=true,x=>x.contraste.resina_local.cum_g_100g=99.75,x=>x.contraste.ukka.patiromer_nice_desde=5.5,x=>x.contraste.ukka.resina_rutina_aguda=true,x=>x.contraste.energize.ic_4h[1]=-.17,x=>x.contraste.platinum.no_equivalencia_demostrada=false];
for(const k of Object.keys(m.barreras))mut.push(x=>x.barreras[k]=true);
for(const f of mut){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(l=>l.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
near(15*.99,14.85);near(15*.9975,14.9625);near(15*.99934,14.9901);a.equal(10/5,2);a.equal(10*3,30);a.equal(30/5*400,2400);a.equal(48+24,72);near(8.4*3,25.2);near(8.4*2,16.8);a.equal(15*3,45);a.equal(15*4,60);a.equal(30/150,.2);a.equal(53+58,111);a.equal(33+37,70);a.equal(-.44<0&&.17>0,true);a.equal(-.68<0&&-.02<0,true);a.equal(5.5>=5.5,true);a.equal(5.5>=6,false);
console.log('PASS quelantes de potasio: 3 expedientes, 11 CUM, 20 hallazgos, '+(mut.length+ids.length)+' mutaciones rechazadas, 18 contrastes; no validación clínica.');
