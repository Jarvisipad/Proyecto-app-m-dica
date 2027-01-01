const a=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'manitol-iv-colombia-20270101.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-manitol-iv-colombia.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const hs=Array.from({length:20},(_,i)=>'MN'+String(i+1).padStart(2,'0'));
function contract(x,doc){
 a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activadas','motor_modificado'])a.equal(x[k],false);
 a.equal(x.padre,'0c57031ed9d091b2a2bc89d356c2ab5d29a52923');a.equal(x.base_html,'20f0fa216eacd877463931d62d762bc5723aef22');a.equal(rows.length,94);
 a.deepEqual(x.rutas,[['Urgencias','Trauma','Cráneo y cara']]);a.deepEqual(x.contrastes,[['Urgencias','Trauma','Cuello y columna'],['Urgencias','Trauma','Politrauma y evaluación inicial']]);
 for(const r of [...x.rutas,...x.contrastes])a.equal(rows.filter(z=>z.area===r[0]&&z.group===r[1]&&z.name===r[2]&&z.draft==='').length,1);
 a.deepEqual(x.conteo,{filas_busqueda:47,filas_hidratadas:249,expedientes_busqueda:7,filas_iv:9,control_atc_iv:7,objetivo_iv:[2,9,5,0],excluidos:[5,22,22],nuevos_acumulado:[2,9,5,1]});
 a.deepEqual(x.productos.map(z=>z.expediente),['29514','38819']);a.deepEqual(x.productos.map(z=>z.atc),['B05CX03','B05BC01']);a.deepEqual(x.productos.map(z=>z.registro_noviembre),[['146422',8,153],['146422',19,380]]);
 a.deepEqual(x.productos.map(z=>z.cum.length),[2,7]);a.equal(new Set(x.productos.flatMap(z=>z.cum.map(c=>c.cum))).size,9);
 for(const [i,z] of x.productos.entries()){
  a.equal(z.nominal_mg_ml,200);a.equal(z.inserto_final_local_verificado,false);a.equal(z.activacion,false);a.deepEqual(z.cum,m.productos[i].cum);a.deepEqual(z.ingrediente,m.productos[i].ingrediente);a.equal(z.cum.filter(c=>c.estado==='Activo').length,[2,3][i]);
  for(const c of z.cum){a.equal(c.via,'INTRAVENOSA');a.equal(c.muestra,'No');a.equal(c.masa_unitaria_g,c.volumen_unitario_ml*.2);a.ok(doc.includes(c.cum));}
 }
 a.deepEqual(x.productos[1].cum.filter(c=>c.estado==='Activo').map(c=>c.volumen_unitario_ml),[500,500,500]);
 a.deepEqual(x.excluidos,m.excluidos);a.equal(x.excluidos.reduce((n,z)=>n+z.cum,0),22);a.equal(x.excluidos.reduce((n,z)=>n+z.filas,0),240);a.deepEqual(x.historicos,m.historicos);a.ok(x.historicos.every(z=>z[2]===0));
 a.deepEqual(x.comparadores,m.comparadores);
 for(const k of ['local_inserto_confirmado','local_velocidad_confirmada','local_filtro_confirmado','ips_confirmada','redosis_automatica','profilaxis','mezcla_hipertonica','umbral_osmolar_universal','extrapolacion_pediatrica'])a.equal(x.comparadores[k],false);
 a.equal(Object.keys(x.fuentes).length,16);for(const [k,v] of Object.entries(x.fuentes)){a.deepEqual(v,m.fuentes[k]);a.ok(doc.includes(v.url));}a.equal(Object.keys(x.referencias).length,3);for(const [k,v] of Object.entries(x.referencias)){a.deepEqual(v,m.referencias[k]);a.ok(doc.includes(v.sha));}
 a.deepEqual(x.hallazgos.map(z=>z.id),hs);for(const h of x.hallazgos){a.equal(h.estado,'pendiente de validación');a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera));for(const k of h.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);a.equal(x.barreras[h.id],false);}a.equal(Object.keys(x.barreras).length,20);
}
contract(m,d);
const mutations=[x=>x.aprobado=true,x=>x.dosis_activadas=true,x=>x.motor_modificado=true,x=>x.rutas[0][2]='Cuello y columna',x=>x.conteo.objetivo_iv=[1,7,3,0],x=>x.productos[0].atc='B05BC01',x=>x.productos[0].nominal_mg_ml=20,x=>x.productos[1].cum[0].estado='Activo',x=>x.productos[0].cum[0].volumen_unitario_ml=500,x=>x.productos[1].cum[4].masa_unitaria_g=50,x=>x.productos[0].inserto_final_local_verificado=true,x=>x.productos[0].activacion=true,x=>x.excluidos[0].cum=0,x=>x.historicos[0][1]='vigente',x=>x.comparadores.co_ml_kg=20,x=>x.comparadores.co_g_kg=4,x=>x.comparadores.btf_historico_g_kg=[1,2],x=>x.comparadores.co_pic_gt=22,x=>x.comparadores.co_min_gt=0,x=>x.comparadores.co_redosis_min_tras_fin=0,x=>x.comparadores.usa_calor_c=50,x=>x.comparadores.usa_min=5,x=>x.comparadores.esp_calor_c=70,x=>x.referencias.R1.sha='0'.repeat(40)];
for(const k of ['local_inserto_confirmado','local_velocidad_confirmada','local_filtro_confirmado','ips_confirmada','redosis_automatica','profilaxis','mezcla_hipertonica','umbral_osmolar_universal','extrapolacion_pediatrica'])mutations.push(x=>x.comparadores[k]=true);
for(const h of hs)mutations.push(x=>x.barreras[h]=true);
for(const f of mutations){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(s=>s.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
const c=m.comparadores,checks=[20*1000/100===c.mg_ml,250*c.g_ml===50,500*c.g_ml===100,c.co_ml_kg*c.g_ml===c.co_g_kg,70*c.co_ml_kg===140,70*c.co_g_kg===28,70*.25===17.5,70*1===70,70*.25/c.g_ml===87.5,70/c.g_ml===350,.25/c.g_ml===1.25,1/c.g_ml===5,25<=c.co_pic_gt,25.01>c.co_pic_gt,5<=c.co_min_gt,5.01>c.co_min_gt,22<=c.btf_pic_gt,22.01>c.btf_pic_gt,c.co_redosis_min_tras_fin===10,c.usa_redosis_h[0]===6,c.usa_min===30,c.usa_calor_c!==c.esp_calor_c,9-5===4,2+7===9,2+3===5];checks.forEach(z=>a.equal(z,true));
console.log('PASS manitol IV: 2 exp/9 CUM/5 activos nominales, 20 hallazgos, '+(mutations.length+hs.length)+' mutaciones rechazadas, '+checks.length+' contrastes sintéticos; no aprobación clínica.');
