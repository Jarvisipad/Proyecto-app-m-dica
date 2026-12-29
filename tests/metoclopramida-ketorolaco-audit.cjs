'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const dir=p.resolve(__dirname,'../docs/revision-clinica'),r=n=>fs.readFileSync(p.join(dir,n),'utf8');
const m=JSON.parse(r('vademecum-metoclopramida-ketorolaco.json')),doc=r('metoclopramida-ketorolaco-conciliacion-colombia-20261229.md'),cf=r('cefalea-aguda-candidato-integrado-v1.md');
function contract(x,s,d){
 a.deepEqual([x.raw_filas,x.raw_cum,x.raw_expedientes,x.hidratado_filas,x.hidratado_cum,x.hidratado_expedientes],[385,228,39,267,189,31]);
 const all=x.productos,cs=all.flatMap(i=>i.cum);
 a.equal(all.length,31);a.equal(cs.length,189);a.equal(new Set(cs.map(i=>i.cum)).size,189);a.equal(cs.reduce((n,i)=>n+i.filas,0),267);
 const t=all.filter(i=>i.clasificacion==='objetivo'),ids=['19927476','19931879','19969624','19993923','20043363','20162259','230145','53287','20273008'];
 a.deepEqual(t.map(i=>i.expediente).sort(),ids.sort());
 const summary=(v)=>{let c=v.flatMap(i=>i.cum);return [v.length,c.length,c.filter(i=>i.estado==='Activo').length,c.filter(i=>i.estado==='Activo'&&i.muestra==='Si').length]};
 a.deepEqual(summary(t),[9,49,33,2]);a.deepEqual(summary(t.filter(i=>i.reutilizado_contraste_SDA)),[7,46,30,2]);a.deepEqual(summary(t.filter(i=>!i.reutilizado_contraste_SDA)),[2,3,3,0]);
 for(const i of t){a.equal(i.activacion,false);a.equal(i.inserto_final_local_verificado,false);a.equal(i.registro_noviembre.estado,'vigente');a.ok(!i.modalidad.includes('EXPORTAR'));a.ok(i.cum.every(j=>j.vias.includes('INTRAVENOSA')))}
 const get=e=>all.find(i=>i.expediente===e);
 for(const e of ['53287','20273008']){a.equal(get(e).cantidad,'30');a.deepEqual(get(e).cum[0].vias,['INTRAMUSCULAR','INTRAVENOSA']);a.ok(get(e).cum.every(j=>j.descripcion.includes('1 ML')))}
 a.equal(get('20043363').unidad_referencia,'CADA 100ML CONTIENEN:');a.ok(get('20043363').cum.every(i=>i.vias.length===1&&i.vias[0]==='INTRAVENOSA'));
 a.ok(get('19927476').principios[0].endsWith('CLORHIDRATO'));a.ok(get('19969624').principios[0].endsWith('BASE'));
 for(const e of ['19935718','20146407']){a.equal(get(e).clasificacion,'contraste_exportacion');a.equal(get(e).modalidad,'FABRICAR Y EXPORTAR')}
 a.ok(get('20146407').cum.every(i=>i.vias.includes('INTRACAVERNOSA')&&!i.vias.includes('INTRAVENOSA')));
 a.equal(get('19998587').clasificacion,'contraste_combinacion');a.equal(get('20052475').clasificacion,'contraste_no_parenteral');
 a.deepEqual(x.temporales_sin_cum.map(i=>i.expediente),['46667','1990415','19903576','20140243','20140244']);a.ok(x.temporales_sin_cum.every(i=>!all.some(j=>j.expediente===i.expediente)));
 a.equal(x.consulta_directa_temporales_y_primperan.filas,0);
 a.equal((s.match(/^\| MK\d\d \|/gm)||[]).length,13);
 for(const [id,phrase] of Object.entries({MK01:'ni inferir ketorolaco 60 mg IV',MK02:'No contar una nueva presentación',MK03:'No atribuir indicación analgésica antimigrañosa aprobada',MK04:'No normalizar sal/base automáticamente',MK05:'no repetir por vómito antes del intervalo',MK06:'No usar preparación de quimioterapia/exploración',MK08:'no vía elegible ni IV',MK09:'No es IPP final vigente',MK10:'no usar si sospecha de HSA',MK11:'Ni 60 mg IV',MK12:'No usar oftálmico',MK13:'No convertir oferta nominal'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
 a.ok(d.includes('No habilitar pauta por concepto histórico ni por etiqueta extranjera'));a.ok(d.includes('no elegibles en SDA'));a.ok(d.includes('metoclopramida-ketorolaco-conciliacion-colombia-20261229.md'));
}
contract(m,doc,cf);
for(const f of [
 x=>x.productos.find(i=>i.expediente==='53287').activacion=true,
 x=>x.productos.find(i=>i.expediente==='20273008').inserto_final_local_verificado=true,
 x=>x.productos.find(i=>i.expediente==='53287').cum[0].vias=['INTRAMUSCULAR'],
 x=>x.productos.find(i=>i.expediente==='20043363').unidad_referencia='AMPOLLA DE 2 ML',
 x=>x.productos.find(i=>i.expediente==='19927476').principios=['METOCLOPRAMIDA BASE'],
 x=>x.productos.find(i=>i.expediente==='20146407').cum[0].vias=['INTRAMUSCULAR','INTRAVENOSA'],
 x=>x.productos.find(i=>i.expediente==='19927476').reutilizado_contraste_SDA=false,
 x=>x.productos.find(i=>i.expediente==='19935718').clasificacion='objetivo',
 x=>x.productos.find(i=>i.expediente==='19998587').clasificacion='objetivo',
 x=>x.productos.find(i=>i.expediente==='20052475').clasificacion='objetivo',
 x=>x.temporales_sin_cum[0].expediente='53287'
]){const x=JSON.parse(JSON.stringify(m));f(x);a.throws(()=>contract(x,doc,cf),a.AssertionError);}
for(const [old,v] of [['Ni 60 mg IV','60 mg IV'],['no usar si sospecha de HSA','usar si sospecha de HSA'],['No normalizar sal/base automáticamente','Normalizar sal/base automáticamente'],['No es IPP final vigente','Es IPP final vigente']]){let s=doc.replace(old,v);a.notEqual(s,doc);a.throws(()=>contract(m,s,cf),a.AssertionError);}
a.throws(()=>contract(m,doc,cf.replace('no elegibles en SDA','elegibles en SDA')),a.AssertionError);
a.equal(10/2,5);a.equal(10/100,.1);a.equal(5/.1,50);a.equal(30/1,30);a.equal(30/2,15);a.equal(60/2,30);a.equal(10*.5,5);a.equal(10*.25,2.5);
console.log('PASS metoclopramida/ketorolaco: 49 CUM objetivo, 46 reutilizados, 13 hallazgos, 16 mutaciones negativas, 8 conversiones. No validación clínica.');
