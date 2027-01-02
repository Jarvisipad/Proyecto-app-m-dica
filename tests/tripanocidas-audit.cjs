const a=require('node:assert/strict'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'tripanocidas-colombia-20270101.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-tripanocidas-colombia.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:19},(_,i)=>'TC'+String(i+1).padStart(2,'0')),guards=Object.keys(m.comparadores).filter(k=>typeof m.comparadores[k]==='boolean');
function contract(x,doc){
 a.equal(x.version,1);a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activadas','motor_modificado'])a.equal(x[k],false);
 a.equal(x.padre,'374c74ffdfd0e328e72e260998c0ec1b181b53ed');a.equal(rows.length,94);
 a.deepEqual(x.rutas,[['Consulta externa','Infecciones y exposiciones','Enfermedad de Chagas'],['Salud territorial','Vectores','Enfermedad de Chagas']]);
 for(const [area,group,name] of x.rutas)a.equal(rows.filter(z=>z.area===area&&z.group===group&&z.name===name).length,1);
 a.deepEqual(x.conteo,{raw:5,hydrate:5,control:5,historico:4,expedientes_vencidos_sin_cum:2,nuevos_acumulado:[3,3,3,2]});
 a.deepEqual(x.productos.map(z=>[z.cum,z.registro,z.mg,z.atc,z.filas]),[['20215184-1','INVIMA 2026M-0022635',30,'P01CC01',2],['20215915-1','INVIMA 2026M-0022606',120,'P01CC01',2],['20320993-1','INVIMA 2026M-0022653',100,'P01CA02',1]]);
 for(const z of x.productos){a.equal(z.estado,'Activo');a.equal(z.muestra,'No');a.equal(z.via,'ORAL');a.equal(z.stock,false);a.equal(z.cantidadcum,100);a.ok(doc.includes(z.cum));a.ok(doc.includes(z.registro));}
 a.deepEqual(x.historicos.map(z=>[z.expediente,z.cum,z.vencido]),[['42704',0,'2005-05-05'],['19906435',0,'2010-10-25']]);
 a.deepEqual(x.tabla2_co_contraste,[['2,5–4,5',15],['4,6–<9',30],['9–<13',45],['13–<18',60],['18–<22',75],['22–<27',90],['27–<35',120],['35–<40',180],['40–<51',120],['51–<71',180],['71–<91',240],['>91',300]]);
 for(const [w,v] of x.tabla2_co_contraste)a.ok(doc.includes('| '+w+' | '+v+' |'));
 a.deepEqual(x.comparadores,m.comparadores);for(const k of guards)a.equal(x.comparadores[k],false);
 a.equal(Object.keys(x.fuentes).length,17);for(const [k,v] of Object.entries(x.fuentes)){a.deepEqual(v,m.fuentes[k]);a.ok(doc.includes(v.url));}
 a.deepEqual(x.referencias,m.referencias);for(const z of Object.values(x.referencias)){const b=fs.readFileSync(path.join(dir,z.archivo));a.equal(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),z.sha);a.ok(doc.includes(z.sha));}
 a.deepEqual(x.hallazgos.map(z=>z.id),ids);for(const h of x.hallazgos){a.equal(h.estado,'pendiente de validación');a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera));for(const k of h.fuentes)a.ok(x.fuentes[k]||x.referencias[k]);a.equal(x.barreras[h.id],false);}a.equal(Object.keys(x.barreras).length,19);
}
contract(m,d);
const muts=[x=>x.aprobado=true,x=>x.dosis_activadas=true,x=>x.motor_modificado=true,x=>x.rutas.pop(),x=>x.conteo.nuevos_acumulado=[5,5,5,2],x=>x.productos[0].mg=120,x=>x.productos[1].mg=30,x=>x.productos[2].mg=50,x=>x.productos[0].stock=true,x=>x.productos[0].cantidadcum=120,x=>x.productos[0].via='INTRAVENOSA',x=>x.historicos[0].cum=1,x=>x.tabla2_co_contraste[7][1]=120,x=>x.tabla2_co_contraste[11][0]='≥91',x=>x.comparadores.nif_co_umbral_kg=41,x=>x.comparadores.nif_co_dispersion_ml=2.5,x=>x.comparadores.nif_co_adolescente_edad=18,x=>x.comparadores.nif_co_dias_max=60,x=>x.comparadores.nif_us_umbral_kg=40,x=>x.referencias.R1.sha='0'.repeat(40)];
for(const k of guards)muts.push(x=>x.comparadores[k]=true);for(const id of ids)muts.push(x=>x.barreras[id]=true);
for(const f of muts){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(s=>s.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
const c=m.comparadores;let checks=[c.nif_co_umbral_kg===40,c.nif_us_umbral_kg===41,c.nif_co_adolescente_edad===12,c.nif_termino_min_kg===2.5,c.nif_co_dispersion_ml===2*c.nif_us_dispersion_ml,c.nif_mitades_mg[0]*2===30,c.nif_mitades_mg[1]*2===120,c.bz_us_cuarto_mg*4===100,Math.round(180*3/35*100)/100===15.43,180*3/35>10,120*3/40===9,180*3/40===13.5,Math.round(180*3/51*100)/100===10.59,180*3/51>10,180*3/39.9>10,c.nif_co_dias_general[0]===c.nif_dias_pediatria,c.nif_co_dias_general[1]<c.nif_co_dias_max,c.nif_olvido_horas===3,c.nif_peso_cada_dias===14,c.nif_preservativo_meses_hombre*2===c.nif_anticoncepcion_meses_mujer,2+2+1===5, new Set(m.productos.map(z=>z.cum)).size===3];
for(const kg of [35,36,39,39.9])checks.push(180*3/kg>c.nif_adulto_rango[1]);
for(const kg of [40,40.1,41,45,50])checks.push(120*3/kg<=10,120*3/kg>=7.2);
checks.forEach(z=>a.equal(z,true));
console.log('PASS tripanocidas: 3 expedientes, 3 CUM únicos activos, 2 grupos, 19 hallazgos, '+(muts.length+ids.length)+' mutaciones rechazadas y '+checks.length+' contrastes; sin aprobación clínica.');
