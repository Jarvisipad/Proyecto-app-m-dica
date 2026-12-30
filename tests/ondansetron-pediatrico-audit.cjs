'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const dir=p.resolve(__dirname,'../docs/revision-clinica'),r=n=>fs.readFileSync(p.join(dir,n),'utf8');
const m=JSON.parse(r('vademecum-ondansetron-pediatrico.json')),doc=r('ondansetron-pediatrico-eda-colombia-20261229.md'),dp=r('deshidratacion-pediatrica-candidato-integrado-v1.md');
function contract(x,s,f){
 a.deepEqual([x.raw_filas,x.hydrate_filas,x.expedientes,x.cum_unicos,x.aprobado],[235,235,21,97,false]);
 const t=x.objetivo,c=x.contraste,all=[...t,...c];a.deepEqual([t.length,c.length],[19,2]);a.equal(new Set(all.map(i=>i.expediente)).size,21);
 a.equal(t.flatMap(i=>i.cum).length,93);a.equal(c.flatMap(i=>i.cum).length,4);
 a.equal(new Set(all.flatMap(i=>i.cum.map(j=>i.expediente+'-'+j.consecutivo))).size,97);
 a.deepEqual([t.flatMap(i=>i.cum).filter(j=>j.estado==='Activo').length,t.flatMap(i=>i.cum).filter(j=>j.estado==='Activo'&&j.muestra==='Si').length],[71,18]);
 a.deepEqual(x.resumen,{iv_2mg_ml_4mg:[3,44,11,9,1],iv_2mg_ml_8mg:[7,76,28,27,1],tableta4:[1,8,4,4,2],tableta8:[2,68,34,15,8],odt4:[3,16,8,8,4],odt8:[3,16,8,8,2],iv_lista_008:[2,7,4,2,0]});
 for(const i of all){a.equal(i.activacion,false);a.equal(i.inserto_final_local_verificado,false);a.equal(i.registro_noviembre.id,'146422');a.ok(i.registro_noviembre.linea.includes(i.expediente));a.equal(i.cum.reduce((n,j)=>n+j.filas,0),i.filas);}
 const g=e=>all.find(i=>i.expediente===e);
 a.deepEqual(t.filter(i=>i.grupo==='odt4').map(i=>i.expediente),['20082646','20149018','20274973']);
 a.deepEqual(t.filter(i=>i.grupo==='odt8').map(i=>i.expediente),['20146534','20149016','20275152']);
 a.deepEqual(g('20065058').vias,['INTRAVENOSA']);a.deepEqual(g('20125314').vias,['INTRAVENOSA']);
 a.deepEqual(g('28203').ingredientes[0].slice(1,3),['4','mg']);a.ok(g('28203').ingredientes[0][0].includes('5.0 MG'));
 a.deepEqual(g('28206').ingredientes[0].slice(1,3),['8','mg']);a.ok(g('28206').ingredientes[0][0].includes('10.0 MG'));
 a.deepEqual(g('20229940').ingredientes[0].slice(1,3),['0.08','mg']);a.equal(g('20229940').grupo,'iv_lista_008');a.ok(g('20252979').producto.includes('8 MG/100 ML'));
 a.equal(g('20082646').forma,'TABLETA ORODISPERSABLE');a.equal(g('200366').forma,'TABLETA RECUBIERTA');
 a.deepEqual(x.registro_historico_jarabe,{expediente:'226639',registro:'INVIMA M-011397',estado:'Vencido',fecha:'2008-08-30',id:'146421',pagina:610,fila:12179});
 a.equal((s.match(/^\| ON\d\d \|/gm)||[]).length,14);
 for(const [id,phrase] of Object.entries({ON01:'No dar ondansetrón rutinario',ON02:'No inventar dosis <8 kg',ON03:'No atribuir indicación de Vonau a todo ondansetrón',ON04:'No declarar aprobación definitiva',ON05:'No partir VONAU 4 mg para dar 2 mg',ON06:'No cargar dosis por masa de sal',ON07:'No copiar dilución, velocidad o frecuencia',ON08:'No administrar si QT congénito',ON09:'No confundir límite diario',ON10:'No dar si sepsis/abdomen agudo/convulsiones/deshidratación grave',ON11:'No declarar que multidósis nunca funciona',ON12:'No sustituir valoración clínica',ON13:'No confundir registro vigente',ON14:'No retrasar reanimación/remisión'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
 const l=f.split('\n').find(l=>l.startsWith('| DPI14 |'));a.ok(l.includes('no fraccionar 4 mg'));a.ok(l.includes('no activar domicilio'));a.ok(l.includes('ondansetron-pediatrico-eda-colombia-20261229.md'));
}
contract(m,doc,dp);let count=0;
for(const fn of [x=>x.objetivo[0].activacion=true,x=>x.objetivo[0].inserto_final_local_verificado=true,x=>x.objetivo.find(i=>i.expediente==='28203').ingredientes[0][1]='5',x=>x.objetivo.find(i=>i.expediente==='28206').ingredientes[0][1]='10',x=>x.objetivo.find(i=>i.expediente==='20065058').vias=['INTRAMUSCULAR','INTRAVENOSA'],x=>x.objetivo.find(i=>i.expediente==='20082646').forma='TABLETA RECUBIERTA',x=>x.objetivo.find(i=>i.expediente==='200366').forma='TABLETA ORODISPERSABLE',x=>x.contraste.find(i=>i.expediente==='20229940').ingredientes[0][1]='2',x=>x.contraste.find(i=>i.expediente==='20252979').producto='ONDANSETRÓN 8 MG/4 ML',x=>x.registro_historico_jarabe.estado='Vigente']){const z=JSON.parse(JSON.stringify(m));fn(z);a.throws(()=>contract(z,doc,dp),a.AssertionError);count++;}
for(const [x,y] of [['No partir VONAU 4 mg para dar 2 mg','Partir VONAU 4 mg para dar 2 mg'],['No atribuir indicación de Vonau a todo ondansetrón','Atribuir indicación de Vonau a todo ondansetrón'],['No copiar dilución, velocidad o frecuencia','Copiar dilución, velocidad o frecuencia'],['No administrar si QT congénito','Administrar si QT congénito'],['No declarar que multidósis nunca funciona','Declarar que multidósis nunca funciona'],['No retrasar reanimación/remisión','Retrasar reanimación/remisión'],['No dar si sepsis/abdomen agudo/convulsiones/deshidratación grave','Dar si sepsis/abdomen agudo/convulsiones/deshidratación grave']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(m,v,dp),a.AssertionError);count++;}
a.throws(()=>contract(m,doc,dp.replace('no fraccionar 4 mg','fraccionar 4 mg')),a.AssertionError);count++;
a.equal(4/2,2);a.equal(8/4,2);a.equal(8/100,.08);a.equal(2/.08,25);a.equal(.15*10,1.5);a.equal(1.5/.8,1.875);a.equal(1.5/2,.75);a.equal(1.5/.08,18.75);a.equal((12.5-5.1).toFixed(1),'7.4');
console.log('PASS ondansetrón EDA: 93 CUM objetivo, 4 contraste, 14 hallazgos, '+count+' mutantes y 9 aritméticas. Sin validación clínica.');
