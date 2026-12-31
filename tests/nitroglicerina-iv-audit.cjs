const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../docs/revision-clinica'),doc=fs.readFileSync(path.join(dir,'nitroglicerina-iv-colombia-20261231.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'vademecum-nitroglicerina-conciliacion.json'),'utf8'));
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status=")),rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
const guards=Object.values(m.guardas),ids=Array.from({length:20},(_,i)=>'NTG'+String(i+1).padStart(2,'0'));
const groups=[['19950159',12,90],['20087310',2,251],['20089372',1,253],['20228695',2,398],['20251733',1,418],['20308699',1,453],['20325256',2,453],['55012',1,32]];
function contract(x,d){
 a.equal(x.solo_documental,true);a.equal(x.registro_vigente_verificado,true);
 for(const k of ['aprobado','ipp_colombiano_verificado','stock_ips','dosis_activada'])a.equal(x[k],false,k);
 a.equal(x.dilucion_operativa,null);a.equal(x.velocidad_operativa,null);
 a.deepEqual(x.consulta,{filas:29,cum_unicos:22,expedientes_cum:8,activos_nominales:22,muestras_activas:0,nuevos:0,reutilizados:22,directa_expedientes:29,filas_directas:29});
 a.equal(x.base_previa,'879f2cd4b98d64f667cf014876329548cafcc6ed');
 a.deepEqual(x.grupos.map(g=>[g.expediente,g.cum.length,g.pagina]),groups);
 a.equal(new Set(x.grupos.flatMap(g=>g.cum)).size,22);
 for(const g of x.grupos){a.equal(g.activos_nominales,g.cum.length);a.equal(g.habilitado,false);a.equal(g.stock_ips,false);a.equal(g.atc,'C01DA02');a.equal(g.estadoregistro,'Vigente');a.ok(g.vias.every(v=>v.includes('INTRAVENOSA')));}
 a.deepEqual(x.grupos.filter(g=>g.tipo==='premezcla').map(g=>g.expediente),['20087310','20089372','55012']);a.deepEqual(x.grupos.filter(g=>g.discrepancia).map(g=>g.expediente),['20089372','20325256']);
 a.equal(x.historicos.length,21);for(const h of x.historicos){a.equal(h.estado,'vencido');a.equal(h.cum,0);a.equal(h.habilitado,false);}
 a.deepEqual(x.rutas_contraste,[['Urgencias','Cardiovascular','Emergencia hipertensiva'],['Urgencias','Cardiovascular','Síndrome coronario agudo'],['Urgencias','Cardiovascular','Insuficiencia cardíaca aguda']]);a.deepEqual(x.rutas_barrera,[['Urgencias','Cardiovascular','Choque cardiogénico'],['Urgencias','Neurológico','Déficit neurológico agudo'],['Urgencias','Ginecoobstetricia','Trastornos hipertensivos del embarazo']]);
 for(const [ar,g,n] of [...x.rutas_contraste,...x.rutas_barrera])a.equal(rows.filter(r=>r.area===ar&&r.group===g&&r.name===n).length,1,n);
 const c=x.contraste;
 a.deepEqual(c.sicma,{expediente:'20325256',rotulo_mg:50,rotulo_ml:10,cum_g:5,factor:100,error_fisico_confirmado:false,usar_cantidad_estructurada:false});
 a.deepEqual(c.ads,{expediente:'20089372',rotulo_mg_ml:.1,cum_mg:21.05,cum_ml:200,cum_dextrosa_g:8.518,concentracion_literal_mg_ml:.10525,factor:1.0525,usar_cantidad_estructurada:false});
 a.deepEqual(c.mvnd,{filas:[248,249,250,251,252,253,254,255,256],concepto_2024_exclusion_5mg_ml:false,literal_norma_mg_ampolla:.8,ampolla_ml:10,literal_mvnd_mg_ml:.08,literal_suministro_mg_ml:.8,factor:10});
 a.deepEqual(c.concepto,{acta:'09/2025',paginas:[157,161],indicacion:'Prevención y tratamiento de la angina de pecho',extension_cirugia_y_falla_solicitada:true,extension_aprobada:false,dosis_angina_inicio:5,paso_inicial:5,intervalo_min:[3,5],hasta:20,paso_posterior:[10,20],inestable_inicio:10,inestable_paso:[5,10],inestable_intervalo_min:30,retiro_semanas:[4,6],retiro_automatico_urgencias:false,dilucion_generica_no_premezcla:true,metahemoglobina_azul_mg_kg:[1,4]});
 a.deepEqual(c.suministro,{periodo:['2026-11','2026-12','2027-01','2027-02'],baxter_comercial:[0,0,0,0],baxter_institucional:[0,0,0,0],ryan_institucional:[3725,4998,4998,4998],myonit_institucional:[3040,1000,1000,1000],glicefarco_institucional:[7800,7800,27000,37000],capacidad_max:[1501,50000,25000,40000],stock_ips:false});
 a.deepEqual(c.aha_hta,{inicio_mcg_min:5,incremento_mcg_min:5,intervalo_min:[3,5],max_mcg_min:200,solo_sca_o_edema:true});
 a.deepEqual(c.aha_sca,{inicio_mcg_min:10,pas_menor:90,caida_pas_mayor:30,pde5_h:{avanafil:12,sildenafil:24,vardenafil:24,tadalafil:48},tolerancia_h_aprox:24,excluir_infarto_vd:true});
 a.deepEqual(c.esc,{pas_mayor:110,cor_loe:'IIb C',beneficio_mortalidad_demostrado:false});
 a.deepEqual(c.us,{concentrado_mg_ml:5,diluyentes:['D5W','SSN 0,9%'],volumen_final_ml:[500,250,125],concentracion_mcg_ml:[100,200,400],max_concentracion_mcg_ml:400,bolo:false,bomba:true,pvc_entregado_pct:[20,60],factor_correccion_fijo:false,filtros_adsorbentes:false,premix_mcg_ml:[100,200,400],azul_mg_kg:[1,2],lavar_hacia_paciente:false,reempaque_rotulo_ml:10,reempaque_estructura_ml:20});
 a.deepEqual(c.es,{revision:'2025-11',mg:50,ml:10,volumen_final_ml:500,retirar_ml:10,concentracion_mcg_ml:100,edema_inicial_mg:1,edema_inicial_min:3,edema_mg_h:[2,8],edema_dias:[1,2],duracion_dias:[3,5],bolo_directo:false,azul_mg_kg:[1,4],g6pd_contraindica_azul:true});
 a.deepEqual(c.scape,{rct_declarado:54,grupos_reportados:[26,26],resolucion_6h:[17,3],intubacion_pct:[3.8,19.2],p_intubacion:.08,observacional_n:67,max_observado_mcg_min:400,activar_alta_dosis:false});
 a.equal(Object.keys(x.barreras).length,24);for(const [k,v] of Object.entries(x.barreras))a.equal(v,false,k);
 a.deepEqual(x.hallazgos,ids);for(let i=0;i<ids.length;i++){a.equal(x.guardas[ids[i]],guards[i]);a.ok(d.split('\n').find(l=>l.startsWith('| '+ids[i]+' |'))?.includes(guards[i]));}
 for(const t of ['NO ejecutable','Pendiente de validación clínica por Emiro','5 g/vial','100 veces','21,05 mg/200 mL','0,08 mg/mL','No se ha demostrado un error físico','22 reutilizados','IIb C','no bolo directo','no imponer duración','G6PD'])a.ok(d.toLowerCase().includes(t.toLowerCase()),t);
}
contract(m,doc);
const mutations=[x=>x.aprobado=true,x=>x.ipp_colombiano_verificado=true,x=>x.stock_ips=true,x=>x.dosis_activada=true,x=>x.dilucion_operativa=100,x=>x.velocidad_operativa=60,x=>x.consulta.nuevos=22,x=>x.grupos[0].habilitado=true,x=>x.grupos[1].tipo='concentrado',x=>x.historicos[0].cum=1,x=>x.contraste.sicma.usar_cantidad_estructurada=true,x=>x.contraste.sicma.cum_g=.05,x=>x.contraste.ads.usar_cantidad_estructurada=true,x=>x.contraste.ads.cum_mg=20,x=>x.contraste.mvnd.literal_mvnd_mg_ml=.8,x=>x.contraste.mvnd.concepto_2024_exclusion_5mg_ml=true,x=>x.contraste.concepto.extension_aprobada=true,x=>x.contraste.concepto.retiro_automatico_urgencias=true,x=>x.contraste.suministro.baxter_comercial[0]=1501,x=>x.contraste.aha_hta.max_mcg_min=400,x=>x.contraste.aha_sca.pde5_h.tadalafil=24,x=>x.contraste.esc.cor_loe='IIb B',x=>x.contraste.us.factor_correccion_fijo=true,x=>x.contraste.us.lavar_hacia_paciente=true,x=>x.contraste.us.reempaque_estructura_ml=10,x=>x.contraste.es.bolo_directo=true,x=>x.contraste.scape.activar_alta_dosis=true];
for(const k of Object.keys(m.barreras))mutations.push(x=>x.barreras[k]=true);
for(const f of mutations){let x=structuredClone(m);f(x);a.throws(()=>contract(x,doc),a.AssertionError);}
for(let i=0;i<ids.length;i++){const l=doc.split('\n').find(l=>l.startsWith('| '+ids[i]+' |'));a.throws(()=>contract(m,doc.replace(l,l.replace(guards[i],'[eliminada]'))),a.AssertionError);}
const near=(x,y)=>a.ok(Math.abs(x-y)<1e-8);a.equal(5000/50,100);near(21.05/200,.10525);near(.10525/.1,1.0525);near(8.518/200*100,4.259);near(.8/10,.08);near(.8/.08,10);a.equal(50000/500,100);a.equal(50000/250,200);a.equal(50000/125,400);a.ok(50000/510<100);a.equal(200*60/100,120);a.equal(200*60/200,60);a.equal(200*60/400,30);a.equal(25*1000/250,100);a.equal(100*1000/250,400);near(1*1000/3,333.3333333333333);a.equal(26+26,52);a.equal(20/10,2);a.ok(110>90);a.equal(5*60/100,3);
console.log('PASS nitroglicerina: 22 CUM reutilizados, 21 históricos, 20 hallazgos, '+(mutations.length+ids.length)+' mutaciones rechazadas, 20 contrastes documentales/aritméticos; sin validación clínica.');
