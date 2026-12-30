'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const dir=p.resolve(__dirname,'../docs/revision-clinica'),r=n=>fs.readFileSync(p.join(dir,n),'utf8');
const m=JSON.parse(r('vademecum-sro-zinc-pediatrico.json')),c=JSON.parse(r(m.archivo_contraste)),doc=r('sro-zinc-pediatrico-colombia-20261229.md'),dp=r('deshidratacion-pediatrica-candidato-integrado-v1.md');
function contract(x,y,s,f){
 a.deepEqual([x.raw_filas,x.hydrate_filas,x.extra_filas,x.combined_filas,x.expedientes,x.cum_unicos,x.aprobado],[6464,9898,5123,10002,110,1410,false]);a.equal(y.aprobado,false);a.equal(x.combined_sha256,y.combined_sha256);
 const t=x.objetivo,z=y.contraste,o=y.fuera_alcance,all=[...t,...z,...o];
 a.deepEqual([t.length,z.length,o.length],[21,24,65]);a.equal(new Set(all.map(i=>i.expediente)).size,110);
 a.equal(t.flatMap(i=>i.cum).length,337);a.equal(z.flatMap(i=>i.cum).length,661);a.equal(o.reduce((n,i)=>n+i.cum_contraste,0),412);
 a.equal(new Set([...t,...z].flatMap(i=>i.cum.map(j=>i.expediente+'-'+j.consecutivo))).size,998);
 a.deepEqual([t.flatMap(i=>i.cum).filter(j=>j.estado==='Activo').length,t.flatMap(i=>i.cum).filter(j=>j.estado==='Activo'&&j.muestra==='Si').length],[270,82]);
 a.deepEqual([z.flatMap(i=>i.cum).filter(j=>j.estado==='Activo').length,z.flatMap(i=>i.cum).filter(j=>j.estado==='Activo'&&j.muestra==='Si').length],[609,152]);
 a.deepEqual(x.resumen,{fuera_alcance:[65,4879,412,302,67],sro_polvo_formula:[5,336,59,32,7],sro_otras_listas:[21,3733,575,523,140],zinc_2mg_ml:[8,72,57,32,8],sro_lista75_con_zinc:[3,790,158,158,56],zinc_10mg_ml_gotas:[1,4,4,4,2],zinc_4mg_ml:[2,36,36,36,6],zinc_capsulas:[2,82,82,82,12],zinc_tableta20:[1,38,19,4,3],sro_polvo_discordante:[1,16,4,4,0],sro_lista75_sin_zinc:[1,16,4,4,0]});
 for(const i of all){a.equal(i.activacion,false);a.equal(i.inserto_final_local_verificado,false);}
 for(const i of [...t,...z]){a.deepEqual(i.vias,['ORAL']);a.equal(i.registro_noviembre.id,'146422');a.ok(i.registro_noviembre.linea.includes(i.expediente));a.equal(i.cum.reduce((n,j)=>n+j.filas,0),i.filas);}
 a.deepEqual(o.filter(i=>i.registro_noviembre===null).map(i=>i.expediente).sort(),['19908281','19942493','19942547','19942548']);
 const g=e=>all.find(i=>i.expediente===e);
 a.deepEqual(t.filter(i=>i.grupo==='sro_polvo_formula').map(i=>i.expediente),['19942966','19976587','19999407','20040672','20306067']);
 a.deepEqual(t.filter(i=>i.grupo==='zinc_2mg_ml').map(i=>i.expediente),['20010881','20011479','20052146','20052713','20059459','20066123','20092555','20121617']);
 a.deepEqual(t.filter(i=>i.grupo==='zinc_4mg_ml').map(i=>i.expediente),['20060354','20073095']);
 a.deepEqual(g('20040672').cum.filter(j=>j.estado==='Activo').map(j=>j.consecutivo),['26','27','28']);a.ok(g('20040672').cum.filter(j=>j.estado==='Activo').every(j=>!j.descripcion.includes(' ML')));
 a.equal(g('20306067').atc,'B05BB02');
 a.deepEqual(g('20248626').ingredientes.find(v=>v[0].includes('DEXTROSA')).slice(1,3),['1.35','g']);a.equal(g('20248626').grupo,'sro_polvo_discordante');
 a.deepEqual(g('20020607').ingredientes.find(v=>v[0].includes('GLUCOSA')).slice(1,3),['2.5','mg']);
 a.ok(g('20057155').ingredientes.find(v=>v[0].includes('DEXTROSA'))[0].includes('1080 G'));
 a.deepEqual(g('20010881').ingredientes[0].slice(1,3),['549','mg']);a.ok(g('20010881').ingredientes[0][0].includes('200MG DE ZINC'));
 a.deepEqual(g('20060353').ingredientes[0].slice(1),['10','mg','1 ML DE SOLUCIÓN ORAL']);
 a.equal(g('20070341').forma,'TABLETA');a.ok(g('20070341').cum.some(j=>j.descripcion.includes('RECUBIERTAS')));
 a.deepEqual(g('20039588').ingredientes.find(v=>v[0].includes('GLUCONATO')),['GLUCONATO DE ZINC','6.043','mg','']);
 a.equal(g('20107367').grupo,'zinc_capsulas');a.equal(g('20061215').grupo,'zinc_capsulas');
 a.equal((s.match(/^\| SZ\d\d \|/gm)||[]).length,14);
 for(const [id,phrase] of Object.entries({SZ01:'No usar bebida deportiva',SZ02:'No inferir volumen de reconstitución',SZ03:'No corregir silenciosamente cifras publicadas',SZ04:'No agregar agua a solución lista',SZ05:'No contar miligramos de gluconato como miligramos elementales',SZ06:'No normalizar por suposición',SZ07:'No adoptar 20 mg a lactante',SZ08:'No calcular por masa de sal',SZ09:'No estimar gotas por mL',SZ10:'No partir en cuartos ni dispersar tabletas locales',SZ11:'No repetir automáticamente tras vómito',SZ12:'No inferir stock',SZ13:'No añadir azúcar/sal',SZ14:'No usar suplemento multivitamínico'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
 for(const id of ['DPI08','DPI12','DPI13'])a.ok(f.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes('sro-zinc-pediatrico-colombia-20261229.md'));
}
contract(m,c,doc,dp);let count=0;
const clone=x=>JSON.parse(JSON.stringify(x));
for(const [target,fn] of [[0,x=>x.objetivo[0].activacion=true],[0,x=>x.objetivo[0].inserto_final_local_verificado=true],[0,x=>x.objetivo.find(i=>i.expediente==='20040672').cum[0].estado='Activo'],[0,x=>x.objetivo.find(i=>i.expediente==='20306067').atc='A07CA99'],[0,x=>x.objetivo.find(i=>i.expediente==='20010881').ingredientes[0][1]='200'],[0,x=>x.objetivo.find(i=>i.expediente==='20060353').ingredientes[0][1]='2'],[0,x=>x.objetivo.find(i=>i.expediente==='20070341').forma='TABLETA DISPERSABLE'],[0,x=>x.objetivo.find(i=>i.expediente==='20039588').ingredientes.find(v=>v[0].includes('GLUCONATO'))[3]='100 ML'],[1,x=>x.contraste.find(i=>i.expediente==='20248626').ingredientes.find(v=>v[0].includes('DEXTROSA'))[1]='13.5'],[1,x=>x.contraste.find(i=>i.expediente==='20020607').ingredientes.find(v=>v[0].includes('GLUCOSA'))[2]='g'],[1,x=>x.contraste.find(i=>i.expediente==='20107367').grupo='zinc_tableta20'],[1,x=>x.contraste.find(i=>i.expediente==='20057155').ingredientes.find(v=>v[0].includes('DEXTROSA'))[0]='DEXTROSA MONOHIDRATO']]){const u=clone(m),v=clone(c);fn(target===0?u:v);a.throws(()=>contract(u,v,doc,dp),a.AssertionError);count++}
for(const [x,y] of [['No inferir volumen de reconstitución','Inferir volumen de reconstitución'],['No agregar agua a solución lista','Agregar agua a solución lista'],['No contar miligramos de gluconato como miligramos elementales','Contar miligramos de gluconato como miligramos elementales'],['No adoptar 20 mg a lactante','Adoptar 20 mg a lactante'],['No partir en cuartos ni dispersar tabletas locales','Partir en cuartos y dispersar tabletas locales'],['No estimar gotas por mL','Estimar gotas por mL'],['No inferir stock','Inferir stock']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(m,c,v,dp),a.AssertionError);count++;}
a.equal(75+20+65+75+10,245);a.equal(75/.5,150);a.equal(245/.5,490);a.equal((13.5*198.171/180.156).toFixed(2),'14.85');a.equal(5/2,2.5);a.equal(5/4,1.25);a.equal(5/10,.5);a.equal(10/2,5);a.equal(20/2,10);a.equal(10/4,2.5);a.equal(20/4,5);a.equal(10/10,1);a.equal(20/10,2);
console.log('PASS SRO/zinc: 337 CUM objetivo, 661 contraste oral, 412 fuera de alcance, 14 hallazgos, '+count+' mutantes, 13 aritméticas. Sin validación clínica.');
