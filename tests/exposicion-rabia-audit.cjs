const a=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'exposicion-rabia-candidato-integrado-v1.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'exposicion-rabia-candidato-matriz-v1.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:27},(_,i)=>'C'+String(i+1).padStart(2,'0')),hs=Array.from({length:23},(_,i)=>'H'+String(i+1).padStart(2,'0'));
const guards=Object.keys(m.umbrales_documentales).filter(k=>typeof m.umbrales_documentales[k]==='boolean'&&k!=='no_activacion');
function reach(x,start,exclude=[]){const map=new Map(x.nodos.map(n=>[n.id,n])),seen=new Set(),todo=[start];while(todo.length){const k=todo.pop();if(seen.has(k)||exclude.includes(k))continue;seen.add(k);for(const s of map.get(k).salidas)todo.push(s.destino);}return seen;}
function contract(x,doc){
 a.equal(x.version,1);a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activadas','motor_modificado'])a.equal(x[k],false);
 a.equal(x.padre,'94c0c6e682cc5036f3e0198d53107147667c21dc');a.equal(x.base_html,'20f0fa216eacd877463931d62d762bc5723aef22');a.equal(rows.length,94);
 a.deepEqual(x.ruta,['Salud territorial','Zoonosis y exposiciones','Exposición a rabia']);a.equal(rows.filter(z=>z.area===x.ruta[0]&&z.group===x.ruta[1]&&z.name===x.ruta[2]&&z.draft==='').length,1);
 a.equal(x.entrada,'C01');a.deepEqual(x.nodos.map(z=>z.id),ids);a.equal(x.nodos.reduce((n,z)=>n+z.salidas.length,0),55);
 for(const n of x.nodos){a.deepEqual(n,m.nodos.find(z=>z.id===n.id));const l=doc.split('\n').find(s=>s.startsWith('| '+n.id+' |'));a.ok(l?.includes(n.texto));for(const k of n.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);for(const e of n.salidas){a.ok(ids.includes(e.destino));a.ok(l.includes(e.condicion+' → '+e.destino));}}
 a.equal(reach(x,x.entrada).size,27);a.deepEqual(x.nodos.filter(z=>z.salidas.length===0).map(z=>z.id),['C25','C26','C27']);
 for(const n of ['C02','C24','C26','C27'])a.equal(reach(x,n).has('C25'),false);
 for(const g of ['C04','C05','C06','C19','C21','C22','C23'])a.equal(reach(x,x.entrada,[g]).has('C25'),false);
 a.equal(reach(x,'C16',['C18']).has('C19'),false);
 a.deepEqual(x.nodos.filter(z=>z.salidas.some(e=>e.destino==='C25')).map(z=>z.id),['C23']);a.deepEqual(x.criterios_alta,m.criterios_alta);a.equal(x.criterios_alta.length,9);
 a.deepEqual(x.umbrales_documentales,m.umbrales_documentales);for(const k of guards)a.equal(x.umbrales_documentales[k],false);a.equal(x.umbrales_documentales.no_activacion,true);
 a.equal(x.tarjetas.length,8);for(const t of x.tarjetas){a.deepEqual(t,m.tarjetas.find(z=>z.id===t.id));a.ok(doc.includes(t.pauta)&&doc.includes(t.restriccion));for(const k of t.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);}
 a.deepEqual(x.hallazgos.map(z=>z.id),hs);for(const h of x.hallazgos){a.equal(h.estado,'pendiente de validación');a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera));for(const k of h.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);a.equal(x.barreras[h.id],false);}a.equal(Object.keys(x.barreras).length,23);
 a.equal(Object.keys(x.fuentes).length,24);for(const [k,v] of Object.entries(x.fuentes)){a.deepEqual(v,m.fuentes[k]);a.ok(doc.includes(v.url));}
 a.equal(Object.keys(x.referencias).length,5);for(const [k,v] of Object.entries(x.referencias)){a.deepEqual(v,m.referencias[k]);a.ok(doc.includes(v.sha));}
}
contract(m,d);
const muts=[x=>x.aprobado=true,x=>x.dosis_activadas=true,x=>x.motor_modificado=true,x=>x.ruta[2]='Accidente ofídico',x=>x.entrada='C25',x=>x.nodos[1].salidas[0].destino='C25',x=>x.nodos[15].salidas[0].destino='C19',x=>x.nodos[17].salidas[1].destino='C25',x=>x.nodos[23].salidas[0].destino='C25',x=>x.criterios_alta.pop(),x=>x.tarjetas[0].pauta='1 mL glúteo',x=>x.tarjetas[1].pauta='40 UI/kg IV',x=>x.tarjetas[2].restriccion='Equivalente nacional',x=>x.umbrales_documentales.obs_animal_d=5,x=>x.umbrales_documentales.im_vial_ml=[1],x=>x.umbrales_documentales.im_dias=[0,3,7,14,30],x=>x.umbrales_documentales.inmuno_quinta_co=[14,21],x=>x.umbrales_documentales.rig_dia_max=14,x=>x.umbrales_documentales.rig_humana_ui_kg=40,x=>x.umbrales_documentales.rig_conc_ref=[300,150],x=>x.umbrales_documentales.no_activacion=false,x=>x.referencias.R1.sha='0'.repeat(40)];
for(const k of guards)muts.push(x=>x.umbrales_documentales[k]=true);
for(const id of ids)muts.push(x=>x.nodos.find(z=>z.id===id).texto='Omitido');
for(const id of hs)muts.push(x=>x.barreras[id]=true);
for(const f of muts){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(s=>s.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
const c=m.umbrales_documentales,checks=[c.lavado_co_min.join()==='10,15',c.lavado_objetivo_min===15,c.obs_animal_d===10,c.espera_sutura_h*60===60,c.im_vial_ml.join()==='0.5,1',c.im_muslo_lt_a===2,c.im_dias.join()==='0,3,7,14',c.im_dias.length===4,c.inmuno_quinta_co.join()==='21,28',c.inmuno_quinta_co.includes(c.inmuno_quinta_cdc),c.im_dias.length+1===5,c.serologia_sem.join()==='2,4',c.refuerzo_dias.join()==='0,3',c.reexposicion_meses===3,c.rig_humana_ui_kg===20,c.rig_equina_ui_kg===40,c.rig_equina_ui_kg/c.rig_humana_ui_kg===2,c.rig_dia_max===7,30*c.rig_humana_ui_kg===600,600/c.rig_conc_ref[0]===4,600/c.rig_conc_ref[1]===2,c.who_id_ml*c.who_id_sitios*c.who_id_dias.length>.59,c.who_id_dias.join()==='0,3,7',c.frio_c.join()==='2,8',c.tet_refuerzo_herida_a===5,c.tet_ig_ui===250,c.amoxi_clav_co[0]*24/c.amoxi_clav_co[2]===1750,c.amoxi_clav_co[1]*24/c.amoxi_clav_co[2]===250,c.amoxi_clav_co[4]*24/c.amoxi_clav_co[5]===375,c.ab_profilaxis_d===3,c.ab_tratamiento_d===5,c.ab_max_revision_d===7,c.antibiotico_iv_control_h===48,c.codigo_agresion===300];checks.forEach(z=>a.equal(z,true));
console.log('PASS Exposición rabia: 27 nodos, 55 transiciones, 8 tarjetas, 23 hallazgos, 24 fuentes/5 referencias, '+(muts.length+hs.length)+' mutaciones rechazadas, '+checks.length+' contrastes sintéticos; sin aprobación.');
