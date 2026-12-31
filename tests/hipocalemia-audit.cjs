const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica'),doc=fs.readFileSync(path.join(dir,'hipocalemia-candidato-integrado-v1.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'hipocalemia-candidato-matriz-v1.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const edges={HK01:['HK02','HK21'],HK02:['HK03','HK04'],HK03:['HK05','FIN_REANIMACION'],HK04:['HK06','HK20'],HK05:['FIN_REANIMACION'],HK06:['HK07','HK19'],HK07:['HK08','HK09','HK10','HK11'],HK08:['HK12','HK09','HK20'],HK09:['HK13','HK20'],HK10:['HK20'],HK11:['HK20'],HK12:['HK14','HK20'],HK13:['HK15','HK20'],HK14:['HK16'],HK15:['HK16','HK20'],HK16:['HK17'],HK17:['HK18','HK20'],HK18:['HK22','HK20'],HK19:['FIN_OTRA_RUTA'],HK20:['FIN_TRASLADO'],HK21:['FIN_OTRA_RUTA'],HK22:['FIN_EGRESO']};
const ids=Array.from({length:20},(_,i)=>'HKA'+String(i+1).padStart(2,'0')),near=(x,y)=>a.ok(Math.abs(x-y)<1e-6);
function contract(x,d){
 a.equal(x.solo_documental,true);for(const key of ['aprobado','dosis_activada','motor_modificado','nueva_ruta_inventario'])a.equal(x[key],false,key);
 a.deepEqual(x.ruta_existente,['Urgencias','Endocrino y metabólico','Hipocalemia']);a.equal(rows.length,94);a.equal(rows.filter(r=>r.area===x.ruta_existente[0]&&r.group===x.ruta_existente[1]&&r.name===x.ruta_existente[2]).length,1);
 a.equal(x.base_kcl,'0e624674ee866c117c9447fdb4ffc1de0b14db82');a.equal(x.base_mag,'fbf1a2d1c56c0d9d4dd7715f8cc6b07a65cd84a2');a.equal(x.nodos.length,22);a.deepEqual(Object.fromEntries(x.nodos.map(v=>[v.id,v.destinos])),edges);
 for(const q of x.nodos){const l=d.split('\n').find(l=>l.startsWith('| '+q.id+' |'));a.ok(l?.includes(q.accion)&&l?.includes(q.decision),q.id);}
 function reachable(i){const seen=new Set(),walk=j=>{if(seen.has(j))return;seen.add(j);for(const k of edges[j]||[])walk(k);};walk(i);return seen;}
 a.equal(reachable('HK01').size,26);for(const id of Object.keys(edges))a.ok([...reachable(id)].some(j=>j.startsWith('FIN_')),id);
 for(const id of ['HK03','HK05','HK10','HK11','HK19','HK20','HK21'])a.ok(!reachable(id).has('FIN_EGRESO'),id);
 const c=x.contraste;
 a.deepEqual(c.erc,{year:2025,mild:[3,3.4],moderate:[2.5,2.9],severe_lt:2.5,symptomatic_severe:true,ecg_lt:3,target:4,mg_lt:.6,k_mmol:40,saline_ml:1000,usual_mmol_h:10,hdu_icu_max_mmol_h:20,peri_arrest_mmol:[20,10],peri_arrest_min:[10,10],arrest_mmol:[20,10],arrest_min:[[2,3],2],mg_g:2,mg_standard_h:4,mg_emergency_min:[10,15],mg_arrest_min:2});
 a.deepEqual(c.sps,{updated:'2026-12-22',peripheral_max_mmol_l:40,normal_max_mmol_h:10,monitor_above_mmol_h:20,mild_oral_mmol:24,mild_times:[2,3],moderate_oral_mmol:[24,36],moderate_times:[3,4],severe_daily_mmol_kg:[2,3]});
 a.deepEqual(c.dailymed,{usual_if_gt:2.5,usual_max_mmol_h:10,usual_max_mmol_l:40,usual_max_mmol_day:200,critical_if_lt:2,critical_max_mmol_h:40,critical_max_mmol_day:400,critical_ecg_or_paralysis:true,oral_daily_mmol:[40,100],oral_max_per_dose_formulation_A:40,oral_max_per_dose_formulation_B:20});
 a.deepEqual(c.colombia_historical,{peripheral_mEq_h:[2,5],central_max_mEq_h:20,increment_literal_nmol_l:.25,increment_after_mEq:20,glucose_or_saline:true,periodic_paralysis_oral_mEq:[60,120]});
 a.deepEqual(c.local,{kcl_expedientes:4,kcl_cum:12,kcl_active:10,mg_expedientes:3,mg_cum:8,mg_active:6,kcl_amp_mEq_ml:2,kcl_amp_ml:10,bag_mEq:20,bag_ml:100,mg_g:2,mg_ml:10,new_cum:0,oral_confirmed:false,final_inserts_verified:false});
 a.deepEqual(c.dka,{low_lt:3.5,start_k_mmol_h_text:10,insulin_when_gt:3.5,target:[4,5],replacement_below:5,figure_low_literal_mmol_l_h:[10,20],routine_text_mmol_l:[20,30],figure_normal_mmol_l:[10,20],potassium_recheck_after_insulin_h:2,routine_recheck_h:4});
 a.equal(Object.keys(x.barreras).length,22);for(const [k,v] of Object.entries(x.barreras))a.equal(v,false,k);
 a.deepEqual(x.hallazgos,ids);for(const id of ids){a.equal(x.guardas[id],m.guardas[id]);a.ok(d.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(m.guardas[id]),id);}
 for(const f of ['Borrador no ejecutable','pendiente de validación clínica por Emiro','No transferir volúmenes','no aplicar pauta de paro con pulso','0,25 nmol/L','20 mEq/100 mL = 200 mEq/L','no constituye','No usar el gráfico para calcular flujo','no órdenes activadas'])a.ok(d.toLowerCase().includes(f.toLowerCase()) || (f==='no constituye'&&d.includes('no constituyen')),f);
}
contract(m,doc);
const muts=[x=>x.aprobado=true,x=>x.dosis_activada=true,x=>x.motor_modificado=true,x=>x.nueva_ruta_inventario=true,x=>x.contraste.erc.severe_lt=3,x=>x.contraste.erc.usual_mmol_h=20,x=>x.contraste.erc.hdu_icu_max_mmol_h=40,x=>x.contraste.erc.arrest_min=[[10,10],10],x=>x.contraste.erc.peri_arrest_min=[2,2],x=>x.contraste.sps.peripheral_max_mmol_l=200,x=>x.contraste.dailymed.oral_max_per_dose_formulation_B=40,x=>x.contraste.local.oral_confirmed=true,x=>x.contraste.local.final_inserts_verified=true,x=>x.contraste.local.bag_ml=1000,x=>x.contraste.dka.insulin_when_gt=2.5,x=>x.contraste.dka.figure_low_literal_mmol_l_h=[10,10]];
for(const k of Object.keys(m.barreras))muts.push(x=>x.barreras[k]=true);
for(const id of ['HK03','HK04','HK05','HK09','HK10','HK11','HK13','HK17','HK20','HK21'])muts.push(x=>x.nodos.find(q=>q.id===id).destinos=['HK22']);
for(const f of muts){const x=structuredClone(m);f(x);a.throws(()=>contract(x,doc),a.AssertionError)}
for(const id of ids){const l=doc.split('\n').find(l=>l.startsWith('| '+id+' |'));a.throws(()=>contract(m,doc.replace(l,l.replace(m.guardas[id],'[eliminada]'))),a.AssertionError);}
near(40/1,40);near(40/1.02,39.2156862745);near(40*.25,10);near(200*.25,50);a.equal(2*10,20);a.equal(20/.1,200);a.equal(2000/10,200);a.equal(500/200,2.5);a.equal(2.49<2.5,true);a.equal(2.5<2.5,false);a.equal(2.5<=2.5,true);a.equal(3<3,false);a.equal(3.5>3.5,false);a.equal(3.51>3.5,true);a.equal(3.49<3.5,true);a.equal(40/10,4);a.equal(10*24,240);a.equal(200<240,true);
console.log('PASS hipocalemia: 22 nodos, 20 hallazgos, '+(muts.length+ids.length)+' mutaciones rechazadas y 18 contrastes; borrador no validado.');
