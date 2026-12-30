'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const dir=p.resolve(__dirname,'../docs/revision-clinica'),r=n=>fs.readFileSync(p.join(dir,n),'utf8');
const m=JSON.parse(r('vademecum-acetilcisteina-iv.json')),doc=r('acetilcisteina-iv-fiebre-amarilla-colombia-20261229.md'),fa=r('fiebre-amarilla-candidato-integrado-v1.md');
function contract(x,s,f){
 a.deepEqual([x.raw_filas,x.hydrate_filas,x.expedientes,x.cum_unicos,x.aprobado],[503,516,50,272,false]);
 const t=x.objetivo,c=x.contraste,all=[...t,...c];
 a.equal(new Set(all.map(i=>i.expediente)).size,50);a.equal(all.flatMap(i=>i.cum).length,272);
 a.equal(new Set(all.flatMap(i=>i.cum.map(j=>i.expediente+'-'+j.consecutivo))).size,272);
 a.equal(all.flatMap(i=>i.cum).filter(j=>j.estado==='Activo').length,240);
 a.equal(all.flatMap(i=>i.cum).filter(j=>j.estado==='Activo'&&j.muestra==='Si').length,46);
 a.deepEqual(x.resumen,{oral_mucolitico:[40,392,252,223,43],nac_iv100:[2,20,4,4,2],nasal:[1,2,2,2,1],combinacion_o_atc_otro:[6,30,12,9,0],nutricion_atc_discordante:[1,72,2,2,0]});
 a.deepEqual(t.map(i=>[i.expediente,i.cum.length,i.registro_noviembre.pagina,i.registro_noviembre.fila]),[['19940454',3,78,1629],['20176947',1,347,7283]]);
 for(const i of all){a.equal(i.activacion,false);a.equal(i.inserto_final_local_verificado,false);a.equal(i.registro_noviembre.id,'146422');a.ok(i.registro_noviembre.linea.includes(i.expediente));a.equal(i.cum.reduce((n,j)=>n+j.filas,0),i.filas);}
 for(const i of t){a.equal(i.ingredientes.length,1);a.deepEqual(i.ingredientes[0].slice(1,3),['300','mg']);a.ok(i.ingredientes[0][3].match(/3\s?ML/));a.ok(i.vias.includes('INTRAVENOSA'));a.equal(i.grupo,'nac_iv100');}
 a.deepEqual(t[0].vias,['INHALACION','INTRAMUSCULAR','INTRAVENOSA']);a.deepEqual(t[1].vias,['INHALACION','INTRAVENOSA']);
 a.equal(t.flatMap(i=>i.cum).filter(j=>j.muestra==='Si').length,2);
 a.equal(c.find(i=>i.expediente==='20170621').grupo,'nutricion_atc_discordante');a.equal(c.find(i=>i.expediente==='20170621').atc,'V03AB23');
 a.deepEqual(c.find(i=>i.expediente==='20228227').ingredientes[0].slice(1,3),['4','mg']);
 for(const z of Object.values(x.regimenes_contraste))a.equal(z.activacion,false);
 a.deepEqual(x.regimenes_contraste.oms_fa,{mg_kg:[150,50,100],horas:[1,4,16],concentracion_mg_ml:200,activacion:false});
 a.equal(x.regimenes_contraste.acta_fluimucil.concentracion_mg_ml,100);
 a.deepEqual(x.regimenes_contraste.lee_no_apap,{mg_kg_h:[150,12.5,6.25],horas:[1,4,67],activacion:false});
 a.deepEqual(x.regimenes_contraste.dailymed_padagis_tabla3_literal,{mg_kg:[220,100],horas:[4,16],total_declarado_mg_kg:300,activacion:false});
 a.equal((s.match(/^\| NAC\d\d \|/gm)||[]).length,14);
 for(const [id,ph] of Object.entries({NAC01:'No iniciar NAC por fiebre',NAC02:'No convertir recomendación condicional en orden obligatoria',NAC03:'No extrapolar ensayo de 72 h',NAC04:'No interpretar 300 mg/3 mL como 300 mg/mL',NAC05:'No administrar por IM, inhalación ni VO',NAC06:'No equiparar volumen de diluyente con volumen final',NAC07:'no inventar ajuste renal/hepático',NAC08:'No continuar infusión ante anafilaxia',NAC09:'No atribuir INR creciente exclusivamente al fármaco',NAC10:'No activar dos bolsas',NAC11:'No usar nutrición',NAC12:'No confundir CUM activo',NAC13:'no aplicar nomograma ni suspensión fija a FA',NAC14:'No desplazar soporte'}))a.ok(s.split('\n').find(z=>z.startsWith('| '+id+' |'))?.includes(ph),id);
 a.ok(f.split('\n').find(z=>z.startsWith('| FAI15 |'))?.includes('no convertir en orden automática'));
 a.ok(f.includes('acetilcisteina-iv-fiebre-amarilla-colombia-20261229.md'));
}
contract(m,doc,fa);
let count=0;
for(const mutate of [x=>x.objetivo[0].activacion=true,x=>x.objetivo[0].inserto_final_local_verificado=true,x=>x.objetivo[0].ingredientes[0][3]='AMPOLLA POR 1ML',x=>x.objetivo[1].vias=['ORAL'],x=>x.objetivo[0].cum[1].muestra='No',x=>x.contraste.find(i=>i.expediente==='20170621').grupo='nac_iv100',x=>x.contraste.find(i=>i.expediente==='20228227').ingredientes[0][1]='4000',x=>x.regimenes_contraste.oms_fa.concentracion_mg_ml=100,x=>x.regimenes_contraste.acta_fluimucil.concentracion_mg_ml=200,x=>x.regimenes_contraste.lee_no_apap.horas[2]=16,x=>x.regimenes_contraste.dailymed_padagis_tabla3_literal.mg_kg[0]=200,x=>x.regimenes_contraste.oms_fa.activacion=true]){const y=JSON.parse(JSON.stringify(m));mutate(y);a.throws(()=>contract(y,doc,fa),a.AssertionError);count++;}
for(const [x,y] of [['No iniciar NAC por fiebre','Iniciar NAC por fiebre'],['No extrapolar ensayo de 72 h','Extrapolar ensayo de 72 h'],['No equiparar volumen de diluyente con volumen final','Equiparar volumen de diluyente con volumen final'],['No activar dos bolsas','Activar dos bolsas'],['No continuar infusión ante anafilaxia','Continuar infusión ante anafilaxia'],['No usar nutrición','Usar nutrición']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(m,v,fa),a.AssertionError);count++;}
a.throws(()=>contract(m,doc,fa.replace('no convertir en orden automática','convertir en orden automática')),a.AssertionError);count++;
a.equal(150+50+100,300);a.equal(1+4+16,21);a.equal(300*70/100,210);a.equal(300*70/200,105);a.equal(210*100/300,70);a.equal(150*70/100,105);a.equal(70*43,3010);a.equal(200+500+1000,1700);a.equal(150+12.5*4+6.25*67,618.75);a.equal(220+100,320);a.equal(200+100,300);
console.log('PASS NAC IV: 4 CUM objetivo, 268 contraste, 14 hallazgos, '+count+' mutantes, 11 comprobaciones aritméticas. Sin aprobación clínica.');
