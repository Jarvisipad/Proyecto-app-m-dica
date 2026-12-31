const a=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'cloruro-calcio-revision-20261231.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-productos-cloruro-calcio.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:18},(_,i)=>'CC'+String(i+1).padStart(2,'0')),near=(x,y,t=.01)=>a.ok(Math.abs(x-y)<t);
function contract(x,doc){
 a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activada','motor_modificado'])a.equal(x[k],false);
 a.equal(x.base_hipercalemia,'c388734901f8da971b47b1608a1a17aa46351a08');a.equal(x.base_gluconato,'b261970d09e565835efd5e60ceeece037c9f48f2');
 a.equal(rows.length,94);a.deepEqual(x.rutas,m.rutas);for(const r of x.rutas)a.equal(rows.filter(y=>y.area===r[0]&&y.group===r[1]&&y.name===r[2]).length,1);
 a.deepEqual(x.conteos,{filas_raw:730,expedientes_excluidos:45,filas_hidratadas:5582,cum_excluidos:502,cum_monocomponente:0,atc_B05XA07:0,control_filas:36,control_expediente:'19979159',insertos_colombianos_finales:0,grupos_nuevos_con_cum:0});
 a.equal(x.productos_excluidos.length,45);a.equal(new Set(x.productos_excluidos.map(y=>y.expediente)).size,45);a.equal(x.productos_excluidos.reduce((n,y)=>n+y.filas,0),5582);a.equal(x.productos_excluidos.reduce((n,y)=>n+y.cum,0),502);a.ok(x.productos_excluidos.every(y=>y.excluido&&y.componentes_distintos>=3));a.ok(x.productos_excluidos.find(y=>y.expediente==='19979159').producto.includes('LACTATO DE SODIO'));
 a.deepEqual(x.norma,{pagina:215,atc:'B05XA07',mg_sal:1000,ml:10,hidratacion_confirmada:false});
 const c=x.contrastes;
 a.deepEqual(c.ukka,{mmol:6.8,cloruro_ml:10,cloruro_min:5,gluconato_ml:30,gluconato_min:10,revaloracion_min:5,grado_16_2a:'2C',grado_16_2b:'1C'});
 a.deepEqual(c.di,{mg_ml:100,ml:10,masa_molar:147.02});a.deepEqual(c.hexa,{mg_ml:100,ml:10,masa_molar:219.08,meq_10ml:9.13});
 a.deepEqual(c.uk14_7,{porcentaje:14.7,mmol_10ml:10,diluyente_volumen_min:4,mmol_min_max:1});
 a.deepEqual(c.us,{mg_ml:100,ca_elemental_mg_ml:27,meq_ml:1.4,ml_min_max:1,adulto_mg:[200,1000],renal_inicio_mg:200,pediatrico_mg_kg:[2.7,5],pediatrico_renal_mg_kg:2.7,dispositivo_min_mg:200,ceftriaxona_neonato_dias_max:28});
 a.deepEqual(c.rcuk_paro,{cloruro_ml:10,bicarbonato_mmol:50,separar_lineas_o_lavado:true});
 a.deepEqual(c.coca,{n_aleatorizado:397,n_analizado:391,grupos:[193,198],retorno:[37,53],rr:.72,ic:[.49,1.03],p:.09,detenido_precoz:true,excluye_indicacion_especifica:true});
 a.equal(Object.keys(x.barreras).length,18);for(const [k,v] of Object.entries(x.barreras))a.equal(v,false,k);
 a.deepEqual(x.hallazgos.map(y=>y.id),ids);
 for(const h of x.hallazgos){a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera),h.id);}
 for(const t of ['No ejecutable','no disminuye el potasio sérico','Hexahidrato','no es 10%','no se encontró inserto final colombiano','no administrar calcio de rutina','pendiente de validación clínica por Emiro','no cuatro volúmenes finales','tampoco demuestra ausencia de beneficio'])a.ok(doc.toLowerCase().includes(t.toLowerCase()),t);
}
contract(m,d);
const mut=[x=>x.aprobado=true,x=>x.dosis_activada=true,x=>x.motor_modificado=true,x=>x.rutas[0][2]='Hipocalemia',x=>x.conteos.cum_monocomponente=1,x=>x.productos_excluidos[0].excluido=false,x=>x.productos_excluidos[0].componentes_distintos=1,x=>x.norma.hidratacion_confirmada=true,x=>x.contrastes.ukka.grado_16_2a='1C',x=>x.contrastes.ukka.gluconato_ml=10,x=>x.contrastes.hexa.masa_molar=147.02,x=>x.contrastes.hexa.meq_10ml=13.6,x=>x.contrastes.uk14_7.porcentaje=10,x=>x.contrastes.uk14_7.diluyente_volumen_min=3,x=>x.contrastes.us.ml_min_max=2,x=>x.contrastes.us.ceftriaxona_neonato_dias_max=27,x=>x.contrastes.us.dispositivo_min_mg=0,x=>x.contrastes.rcuk_paro.separar_lineas_o_lavado=false,x=>x.contrastes.coca.excluye_indicacion_especifica=false,x=>x.contrastes.coca.ic[1]=.99];
for(const k of Object.keys(m.barreras))mut.push(x=>x.barreras[k]=true);
for(const f of mut){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const l=d.split('\n').find(l=>l.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(l,l.replace(h.barrera,'[omitida]'))),a.AssertionError);}
near(1000/147.02,6.8);near(1000/219.08,4.56);near(9.13/2,4.565);near(1-(1000/219.08)/(1000/147.02),.329,.002);near(6.8*2,13.6);near(4.565*40.078,182.95,.1);a.equal(1.4*10,14);a.equal(14/2,7);a.equal(27*10,270);a.equal(10/5,2);a.equal(2/1,2);a.equal(10+4*10,50);a.equal(10/50,.2);a.equal(193+198,391);near((37/193)/(53/198),.72);a.ok(.49<1&&1.03>1);
console.log('PASS cloruro de calcio: 45 expedientes/502 CUM de mezclas excluidos, 0 mono, 18 hallazgos, '+(mut.length+ids.length)+' mutaciones rechazadas, 16 contrastes. No validación clínica.');
