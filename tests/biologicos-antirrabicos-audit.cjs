const a=require('node:assert/strict'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'biologicos-antirrabicos-colombia-20270101.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-biologicos-antirrabicos-colombia.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:20},(_,i)=>'RB'+String(i+1).padStart(2,'0')), guards=Object.keys(m.comparadores).filter(k=>typeof m.comparadores[k]==='boolean');
function contract(x,doc){
 a.equal(x.version,1);a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activadas','motor_modificado'])a.equal(x[k],false);
 a.equal(x.padre,'ef0d157a47a9c06fa03acd0fb6a4455aca46a33a');a.equal(rows.length,94);
 a.deepEqual(x.rutas,[['Salud territorial','Zoonosis y exposiciones','Exposición a rabia']]);for(const [area,group,name] of x.rutas)a.equal(rows.filter(z=>z.area===area&&z.group===group&&z.name===name).length,1);
 a.deepEqual(x.conteo,{raw:32,hydrate:32,control:8,alterno:18,excluidos_raw:24,excluidos_alterno:10,nuevos_acumulado:[1,2,1,1]});
 a.equal(x.producto.expediente,'34332');a.equal(x.producto.registro,'INVIMA 2016MB-011546-R3');
 a.deepEqual(x.producto.cum.map(c=>[c.cum,c.estado,c.cantidadcum,c.filas]),[['34332-1','Activo',1,4],['34332-2','Inactivo',5,4]]);
 for(const c of x.producto.cum){a.equal(c.muestra,'No');a.deepEqual(c.vias,['INTRADERMAL','INTRAMUSCULAR']);a.ok(doc.includes(c.cum));}
 a.deepEqual(x.lotes_pai,m.lotes_pai);a.equal(x.lotes_pai.length,9);a.equal(new Set(x.lotes_pai.map(z=>z.lote)).size,8);
 for(const z of x.lotes_pai){a.equal(z.registro,'No aplica');a.equal(z.stock,false);a.ok(doc.includes(z.certificado));a.ok(doc.includes(z.lote));a.ok(x.fuentes[z.fuente]);}
 a.deepEqual(x.comparadores,m.comparadores);for(const k of guards)a.equal(x.comparadores[k],false);
 a.equal(Object.keys(x.fuentes).length,24);for(const [k,v] of Object.entries(x.fuentes)){a.deepEqual(v,m.fuentes[k]);a.ok(doc.includes(v.url));}
 a.deepEqual(x.referencias,m.referencias);for(const z of Object.values(x.referencias)){const b=fs.readFileSync(path.join(dir,z.archivo));a.equal(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),z.sha);a.ok(doc.includes(z.sha));}
 a.deepEqual(x.hallazgos.map(z=>z.id),ids);for(const h of x.hallazgos){a.equal(h.estado,'pendiente de validación');a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera));for(const k of h.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);a.equal(x.barreras[h.id],false);}a.equal(Object.keys(x.barreras).length,20);
}
contract(m,d);
const muts=[x=>x.aprobado=true,x=>x.dosis_activadas=true,x=>x.motor_modificado=true,x=>x.rutas[0][2]='Rabia animal',x=>x.conteo.nuevos_acumulado=[1,9,9,1],x=>x.producto.cum[0].estado='Inactivo',x=>x.producto.cum[1].estado='Activo',x=>x.producto.cum[0].vias.push('INTRAVENOSA'),x=>x.lotes_pai[0].stock=true,x=>x.lotes_pai[0].registro='Inventado',x=>x.lotes_pai.pop(),x=>x.comparadores.humana_ui_kg=40,x=>x.comparadores.kamrab_ui_ml=300,x=>x.comparadores.berirab_ui_ml=300,x=>x.comparadores.verorab_ml=1,x=>x.comparadores.pitman_ml=0.5,x=>x.comparadores.dia_limite=8,x=>x.comparadores.han_techo_error_ui_kg=20,x=>x.referencias.R1.sha='0'.repeat(40)];
for(const k of guards)muts.push(x=>x.comparadores[k]=true);for(const id of ids)muts.push(x=>x.barreras[id]=true);
for(const f of muts){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(s=>s.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
const c=m.comparadores;let checks=[c.kamrab_ui_ml*c.kamrab_ml===c.kamrab_ui_vial,c.berirab_ui_ml*c.berirab_ml===c.berirab_ui_jeringa,c.norma_500_ui/c.norma_500_ml===250,c.hyperrab_ui_ml===2*c.kamrab_ui_ml,c.humana_ui_kg===20,c.equina_ui_kg===40,c.verorab_ml===0.5,c.pitman_ml===1,c.verorab_id_ml===0.1,c.verorab_elisa_ui===3.25,c.dia_limite===7,c.han_techo_error_ui_kg===40,8+24===32,8+10===18];
for(const kg of [5,15,30,60,75,100]){const u=kg*c.humana_ui_kg;checks.push(Math.abs(u/c.kamrab_ui_ml*2-u/c.hyperrab_ui_ml*4)<1e-8, u/c.kamrab_ui_ml>u/c.hyperrab_ui_ml,kg*c.equina_ui_kg===2*u);}
checks.forEach(z=>a.equal(z,true));
console.log('PASS biológicos antirrábicos: 1 expediente, 2 CUM únicos, 1 activo nominal, 9 certificados/8 lotes PAI de contraste, 20 hallazgos, '+(muts.length+ids.length)+' mutaciones rechazadas, '+checks.length+' contrastes; sin aprobación clínica.');
