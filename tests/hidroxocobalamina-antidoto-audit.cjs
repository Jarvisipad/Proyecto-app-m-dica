const a=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'hidroxocobalamina-antidoto-colombia-20270101.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-hidroxocobalamina-antidoto-colombia.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:20},(_,i)=>'HC'+String(i+1).padStart(2,'0')),guards=Object.keys(m.comparadores).filter(k=>typeof m.comparadores[k]==='boolean');
function contract(x,doc){
 a.equal(x.version,1);a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activadas','motor_modificado'])a.equal(x[k],false);
 a.equal(x.padre,'5e964e3aaadd8a64efd0193df1c19ad666ac1f57');a.equal(x.base_html,'20f0fa216eacd877463931d62d762bc5723aef22');
 a.equal(rows.length,94);a.deepEqual(x.rutas,[['Urgencias','Trauma','Quemaduras']]);a.equal(rows.filter(z=>z.area==='Urgencias'&&z.group==='Trauma'&&z.name==='Quemaduras'&&z.draft==='').length,1);
 a.deepEqual(x.conteo,{inicial_filas:0,control_filas:0,amplia_filas:345,grafia_filas:68,exp_union:24,hidratadas:1391,excluidos:[24,230,167],objetivo:[0,0,0,0],nuevos_acumulado:[0,0,0,0]});
 a.deepEqual(x.productos,[]);a.deepEqual(x.excluidos,m.excluidos);a.equal(x.excluidos.length,24);a.equal(x.excluidos.reduce((n,z)=>n+z.cum,0),230);a.equal(x.excluidos.reduce((n,z)=>n+z.activos,0),167);a.equal(x.excluidos.reduce((n,z)=>n+z.filas,0),1391);
 const b=x.excluidos.find(z=>z.expediente==='213259');a.equal(b.cum,34);a.equal(b.activos,5);a.deepEqual(b.vias,['INTRAMUSCULAR']);for(const e of x.excluidos){a.equal(e.antidoto,false);a.ok(doc.includes(e.expediente));}
 a.deepEqual(x.historicos,m.historicos);a.equal(x.historicos.length,6);a.ok(x.historicos.every(z=>z[2]===0));
 a.deepEqual(x.comparadores,m.comparadores);for(const k of guards)a.equal(x.comparadores[k],false);
 a.equal(Object.keys(x.fuentes).length,19);for(const [k,v] of Object.entries(x.fuentes)){a.deepEqual(v,m.fuentes[k]);a.ok(doc.includes(v.url));}
 a.equal(Object.keys(x.referencias).length,2);for(const [k,v] of Object.entries(x.referencias)){a.deepEqual(v,m.referencias[k]);a.ok(doc.includes(v.sha));}
 a.deepEqual(x.hallazgos.map(z=>z.id),ids);for(const h of x.hallazgos){a.equal(h.estado,'pendiente de validación');a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera));for(const k of h.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);a.equal(x.barreras[h.id],false);}a.equal(Object.keys(x.barreras).length,20);
}
contract(m,d);
const mutations=[x=>x.aprobado=true,x=>x.dosis_activadas=true,x=>x.motor_modificado=true,x=>x.rutas[0][2]='Politrauma y evaluación inicial',x=>x.conteo.objetivo=[1,1,1,1],x=>x.conteo.nuevos_acumulado=[1,1,1,1],x=>x.productos.push({expediente:'213259'}),x=>x.excluidos.find(z=>z.expediente==='213259').antidoto=true,x=>x.excluidos[0].activos=0,x=>x.historicos[0][1]='comercializado',x=>x.historicos[1][2]=1,x=>x.comparadores.vial_g=1,x=>x.comparadores.diluyente_ml=100,x=>x.comparadores.mg_ml=50,x=>x.comparadores.inicial_min=2,x=>x.comparadores.segunda_min=[5,10],x=>x.comparadores.max_adulto_g=15,x=>x.comparadores.pediatria_max_inicial_g=10,x=>x.comparadores.pediatria_max_total_mg_kg=70,x=>x.comparadores.lactato_humo=8,x=>x.comparadores.vigilancia_renal_dias=1,x=>x.referencias.R1.sha='0'.repeat(40)];
for(const k of guards)mutations.push(x=>x.comparadores[k]=true);
for(const id of ids)mutations.push(x=>x.barreras[id]=true);
for(const f of mutations){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(s=>s.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
const c=m.comparadores;const checks=[c.vial_g*1000/c.diluyente_ml===25,c.diluyente_ml/c.inicial_min*60===800,Math.round(c.diluyente_ml/c.inicial_min*100)/100===13.33,c.vial_g+c.segunda_g===c.max_adulto_g,c.segunda_min[0]===15,c.segunda_min[1]===120,c.pediatria_mg_kg*2===c.pediatria_max_total_mg_kg,Math.min(10*c.pediatria_mg_kg,5000)===700,Math.min(20*c.pediatria_mg_kg,5000)===1400,Math.min(80*c.pediatria_mg_kg,5000)===5000,Math.min(80*c.pediatria_max_total_mg_kg,10000)===10000,700/c.mg_ml===28,1400/c.mg_ml===56,c.lactato_humo>c.lactato_aislado,c.vigilancia_renal_dias===7,c.estabilidad_h===6,230-167===63,34-5===29];checks.forEach(z=>a.equal(z,true));
console.log('PASS hidroxocobalamina: 0 antídoto CUM, 24 exp/230 CUM/167 activos nominales excluidos; 20 hallazgos, '+(mutations.length+ids.length)+' mutaciones rechazadas, '+checks.length+' contrastes sintéticos, sin aprobación clínica.');
