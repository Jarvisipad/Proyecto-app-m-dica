const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica'),doc=fs.readFileSync(path.join(dir,'hipoglucemia-neonatal-candidato-integrado-v1.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'hipoglucemia-neonatal-candidato-matriz-v1.json'),'utf8'));
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status=")),rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);const ids=Array.from({length:20},(_,i)=>'HNE'+String(i+1).padStart(2,'0')),near=(x,y)=>a.ok(Math.abs(x-y)<1e-7);
const edges={HN01:['HN02'],HN02:['HN03','HN04'],HN03:['HN05'],HN04:['HN06','HN07','HN05'],HN05:['HN10','HN08','HN13','HN22'],HN06:['HN08'],HN07:['HN26','HN05'],HN08:['HN09','HN16'],HN09:['HN10','HN11','HN15'],HN10:['HN12','HN22'],HN11:['HN14'],HN12:['HN14'],HN13:['HN22','HN15'],HN14:['HN10','HN17','HN15','HN16'],HN15:['HN16','HN18','HN19'],HN16:['HN20'],HN17:['HN14','HN16','HN22'],HN18:['HN14','HN19','HN16'],HN19:['HN23','HN16','HN22'],HN20:['HN21'],HN21:['HN22','HN15'],HN22:['HN25'],HN23:['HN24'],HN24:['HN26'],HN25:['FIN_TRASLADO'],HN26:['FIN_CUIDADOS']};
function contract(x,d){
 a.equal(x.solo_documental,true);
 for(const k of ['aprobado','dosis_activada','motor_modificado','nueva_ruta_inventario'])a.equal(x[k],false,k);
 a.deepEqual(x.ruta_existente,['Urgencias','Endocrino y metabólico','Hipoglucemia']);let [ar,g,n]=x.ruta_existente;a.equal(rows.filter(r=>r.area===ar&&r.group===g&&r.name===n).length,1);
 a.equal(x.base_adulto,'945bf04e6677046d21b86b36ed17a8e11d7f37b9');a.equal(x.base_dextrosa,'f5b0d8f3ecc97908e6cab5e60e1092d8e0c15d71');a.equal(x.base_glucagon,'6305ba14562758c7dcf66b4204a0fc13c8df8a92');a.equal(x.base_diazoxido,'0a199d3c32fea83695ae2a037ec9bbdf67e3ab26');
 a.equal(x.nodos.length,26);a.deepEqual(Object.fromEntries(x.nodos.map(v=>[v.id,v.destinos])),edges);
 for(const q of x.nodos){const line=d.split('\n').find(l=>l.startsWith('| '+q.id+' |'));a.ok(line?.includes(q.accion)&&line?.includes(q.decision),q.id)}
 const seen=new Set(),visit=(i)=>{if(seen.has(i))return;seen.add(i);for(const p of edges[i]||[])visit(p)};visit('HN01');a.equal(seen.size,28);a.ok(seen.has('FIN_TRASLADO')&&seen.has('FIN_CUIDADOS'));
 for(const i of Object.keys(edges)){const set=new Set(),walk=(j)=>{if(set.has(j))return;set.add(j);for(const k of edges[j]||[])walk(k)};walk(i);a.ok(set.has('FIN_CUIDADOS')||set.has('FIN_TRASLADO'),i)}
 a.deepEqual(x.gel,{cum_filas:0,alias_filas:0,control_exp:'1982214',control_filas:3,nuevos_cum:0,ipp_colombiano_verificado:false,stock_ips:false});
 const c=x.contraste;
 a.deepEqual(c.colombia,{id_horas:[2,4],lab_horas:12,evaluacion_horas:8,rcui_lab_horas:12,egreso_sano_h:24,egreso_riesgo_h:48});
 a.deepEqual(c.cps,{actualizado:'2025-03-28',transicion_h:72,umbral_mmol_l:2.6,suplemento_desde:1.8,suplemento_hasta_excl:2.6,control_min:30,tamizaje_h:2,intervalo_h:[3,6],id_lga_fin_h:12,sga_preterm_fin_h:24,sga_pct:10,lga_pct:90,d10_bolo_ml_kg:2,d10_ml_kg_d:80,gir_consulta_mayor:10,muestra_texto_menor:2.8,muestra_recomendacion_menor_igual:2.8,meta_persistente_mmol_l:3.3,ayuno_supervisado_h:[5,6]});
 a.deepEqual(c.bapm,{version:'2024-01; corrección 2024-09-16',ga_min_sem:37,fgr_pct:2,grave_mmol_l:1,sintomas_mmol_l:2.5,repetido_mmol_l:2,episodios_mayor:2,d10_bolo_ml_kg:2.5,d10_ml_kg_d:60,gir_incremento:2,gir_consulta_mayor:8,gel_mg_kg:200,gel_ml_kg:.5,gel_max_episodio:2,gel_intervalo_min:30,gel_max_48h:6,gir_divisor_ml_kg_d:144,meta_hi_antes48:3,meta_hi_despues48:3.5,glucagon_im_mcg_kg:200,glucagon_max_mg:1});
 a.deepEqual(c.pes,{meta_antes48_mg_dl:50,meta_despues48_mg_dl:60,meta_trastorno_mg_dl:70,investigacion_h:48});
 a.deepEqual(c.evidencia,{sugar_n:237,falla:[16,29],grupos:[118,119],rr:.57,hypoexit_n:689,umbrales_mg_dl:[36,47],seguimiento_meses:18,hpod_2026_n:[532,535],neuro_pct:[59,57],ard:3,ci:[-3,9],p:.36,exploratorio_emocional_pct:[24,18],exploratorio_psicosocial_pct:[17,12],meta_2026_rct:8,meta_2026_n:4368,profilaxis_rutina:false});
 a.equal(Object.keys(x.barreras).length,27);for(const [k,v] of Object.entries(x.barreras))a.equal(v,false,k);a.deepEqual(x.hallazgos,ids);
 for(const i of ids){a.equal(x.guardas[i],m.guardas[i]);a.ok(d.split('\n').find(l=>l.startsWith('| '+i+' |'))?.includes(m.guardas[i]),i)}
 for(const t of ['Borrador no ejecutable','pendiente de validación clínica por Emiro','no en la pantalla de manejo','no copiar ambos tiempos','sin demorar rescate','no aplicar a toda forma','80×10/144=5,5556','No usar divisor14,4','1,5mL=600mg','no indicarla fuera de recursos','no justifica profilaxis rutinaria','no alta por una medición'])a.ok(d.toLowerCase().includes(t.toLowerCase()),t);
}
contract(m,doc);
const muts=[x=>x.aprobado=true,x=>x.dosis_activada=true,x=>x.motor_modificado=true,x=>x.nueva_ruta_inventario=true,x=>x.gel.stock_ips=true,x=>x.gel.cum_filas=1,x=>x.contraste.colombia.egreso_riesgo_h=24,x=>x.contraste.cps.d10_bolo_ml_kg=2.5,x=>x.contraste.cps.transicion_h=48,x=>x.contraste.cps.umbral_mmol_l=2,x=>x.contraste.bapm.ga_min_sem=35,x=>x.contraste.bapm.d10_bolo_ml_kg=2,x=>x.contraste.bapm.gir_divisor_ml_kg_d=14.4,x=>x.contraste.bapm.gel_max_episodio=6,x=>x.contraste.pes.meta_trastorno_mg_dl=60,x=>x.contraste.evidencia.profilaxis_rutina=true];
for(const k of Object.keys(m.barreras))muts.push(x=>x.barreras[k]=true);
for(const i of ['HN02','HN05','HN08','HN09','HN10','HN14','HN16','HN19','HN21','HN22'])muts.push(x=>x.nodos.find(q=>q.id===i).destinos=['HN23']);
for(const f of muts){const x=structuredClone(m);f(x);a.throws(()=>contract(x,doc),a.AssertionError)}
for(const i of ids){const l=doc.split('\n').find(l=>l.startsWith('| '+i+' |'));a.throws(()=>contract(m,doc.replace(l,l.replace(m.guardas[i],'[eliminada]'))),a.AssertionError)}
const gir=(pct,mlkgd)=>pct*mlkgd/144;near(gir(10,80),5.55555556);near(gir(10,60),4.16666667);near(100*10/(3*60),5.55555556);a.equal(80*3/24,10);a.equal(2*3*100,600);a.equal(2.5*3*100,750);a.equal(.5*400,200);a.equal(.5*3*400,600);a.equal(2*400,800);near(80*10/14.4,55.55555556);a.equal(1.8<2.6,true);a.equal(2.6<2.6,false);a.equal(1.8<1.8,false);a.equal(1.79<1.8,true);a.equal(2.8<=2.8,true);a.equal(2.8<2.8,false);a.equal(48<72,true);a.equal(8>8,false);a.equal(10>8,true);a.equal(118+119,237);
console.log('PASS hipoglucemia neonatal: 26 nodos alcanzables, 20 hallazgos, '+(muts.length+ids.length)+' mutaciones rechazadas, 20 contrastes sintéticos; sin validación clínica.');
