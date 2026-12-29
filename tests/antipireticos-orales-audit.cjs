'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const dir=p.resolve(__dirname,'../docs/revision-clinica'),r=n=>fs.readFileSync(p.join(dir,n),'utf8');
const m=JSON.parse(r('vademecum-antipireticos-orales.json')),doc=r('antipireticos-orales-conciliacion-colombia-20261229.md'),fe=r('fiebre-aguda-candidato-integrado-v1.md'),dg=r('dengue-candidato-integrado-v1.md');
function contract(x,s,f,d){
 a.deepEqual([x.raw_filas,x.hydrate_filas,x.expedientes,x.cum_unicos],[6631,12764,355,3445]);
 const t=x.objetivo,c=x.contraste;
 const ids=['25040','33232','33288','35539','38867','46000','52478','53560','19914355','19927360','19928652','19935303','19942077','19954189','19954763','19969695','19977458','19986458','20001191','20001852','20005021','20024803','20038520','20039728','20041822','20058810','20092739','20097132','20138398','20145940','20149123','20152244','20154863','20156693','20158995','20168474','20176946','20197899','20219514','20269337'];
 a.deepEqual(t.map(i=>i.expediente).sort(),ids.sort());a.equal(c.length,315);a.equal(new Set([...t.map(i=>i.expediente),...c.map(i=>i[0])]).size,355);
 const summary=v=>{let f=v.flatMap(i=>i.cum);return [v.length,v.reduce((a,i)=>a+i.filas,0),f.length,f.filter(i=>i.estado==='Activo').length,f.filter(i=>i.estado==='Activo'&&i.muestra==='Si').length]};
 a.deepEqual(summary(t),[40,956,391,318,13]);
 a.deepEqual(summary(t.filter(i=>i.atc==='N02BE01')),[35,926,367,295,11]);a.deepEqual(summary(t.filter(i=>i.atc==='N02BB02')),[5,30,24,23,2]);
 a.equal(new Set(t.flatMap(i=>i.cum.map(j=>i.expediente+'-'+j.consecutivo))).size,391);
 for(const i of t){a.ok(i.cantidad==='500'&&i.unidad==='mg'||i.cantidad==='0.5'&&i.unidad==='g');a.deepEqual(i.vias,['ORAL']);a.ok(!i.modalidad.includes('EXPORTAR'));a.equal(i.activacion,false);a.equal(i.inserto_final_local_verificado,false);a.equal(i.previo_indice_regulatorio,false);a.equal(i.registro_noviembre.id,'146422');a.equal(i.registro_noviembre.estado,'vigente');a.ok(i.registro_noviembre.pagina>0&&i.registro_noviembre.fila>0);a.equal(i.cum.reduce((n,j)=>n+j.filas,0),i.filas);}
 const sums={combinaciones:[246,11278,2694,2205,323],oral_otras_dosis_solidas:[2,26,14,5,1],parenteral:[21,276,131,109,8],oral_liquido:[43,222,209,148,25],exportacion:[3,6,6,4,2]};
 for(const [k,v] of Object.entries(sums)){let q=c.filter(i=>i[2]===k);a.deepEqual([q.length,...[3,4,5,6].map(j=>q.reduce((n,i)=>n+i[j],0))],v,k);a.deepEqual(x.resumen[k],v,k)}
 const get=e=>t.find(i=>i.expediente===e),contra=e=>c.find(i=>i[0]===e);
 a.equal(get('20219514').registro,'INVIMA 2024M-0021544');a.ok(get('20219514').cum.every(i=>i.estado!=='Activo'));
 a.ok(get('33232').principio.includes('MONOHIDRATO'));a.ok(get('20158995').principio.includes('BASE'));a.ok(get('20158995').cum.every(i=>i.estado!=='Activo'));
 for(const e of ['20069013','20144694','20205191'])a.equal(contra(e)[2],'exportacion');
 for(const e of ['20218557','20232178','20259199','20259206','20266166'])a.equal(contra(e)[2],'combinaciones');
 a.deepEqual(contra('33644').slice(2,12),['oral_liquido',10,5,2,1,'JARABE','5','g','100ML',['ORAL']]);
 a.equal(contra('20006845')[2],'parenteral');a.equal(contra('20006845')[8],'2');a.equal(contra('20006845')[9],'g');
 a.equal(x.consulta_directa_expedientes.estado,'consulta devolvió HTTP 503; ausencia solo en búsqueda amplia');
 a.equal((s.match(/^\| AP\d\d \|/gm)||[]).length,15);
 for(const [id,phrase] of Object.entries({AP01:'no adoptar 1 g/toma o 4 g/día',AP02:'No extrapolar OMS 1 g/toma',AP03:'no stock ni texto exacto',AP05:'No incorporar producto de exportación',AP06:'No corregir silenciosamente sal/base',AP07:'No trasladar unificación de gotas a tableta',AP08:'No activar 8 g/día',AP09:'NO depende de dosis',AP10:'suspender de inmediato',AP11:'no emplear si contraindicado',AP12:'diez veces',AP13:'No corregir unidad impresa',AP15:'No incluir asociaciones'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id+' '+phrase);
 a.ok(f.includes('suspender inmediatamente, hemograma con diferencial y atención urgente, sin esperar resultado'));a.ok(f.includes('No usar hemograma rutinario como garantía'));a.ok(d.includes('no utilizar AINE/ASA para arbovirosis sospechada'));a.ok(d.includes('No habilita nuevos tratamientos'));
}
contract(m,doc,fe,dg);
for(const fn of [
 x=>x.objetivo.find(i=>i.expediente==='20219514').cum[0].estado='Activo',
 x=>x.objetivo.find(i=>i.expediente==='33232').principio='DIPIRONA BASE',
 x=>x.objetivo.find(i=>i.expediente==='25040').activacion=true,
 x=>x.objetivo.find(i=>i.expediente==='25040').cantidad='1000',
 x=>x.objetivo.find(i=>i.expediente==='25040').vias=['INTRAVENOSA'],
 x=>x.objetivo.find(i=>i.expediente==='25040').inserto_final_local_verificado=true,
 x=>x.contraste.find(i=>i[0]==='20069013')[2]='objetivo',
 x=>x.contraste.find(i=>i[0]==='20232178')[2]='objetivo',
 x=>x.contraste.find(i=>i[0]==='33644')[8]='50',
 x=>x.contraste.find(i=>i[0]==='20006845')[2]='oral_liquido',
 x=>x.consulta_directa_expedientes.estado='0 CUM'
]){const x=JSON.parse(JSON.stringify(m));fn(x);a.throws(()=>contract(x,doc,fe,dg),a.AssertionError);}
for(const [o,v] of [['NO depende de dosis','depende de dosis'],['No activar 8 g/día','Activar 8 g/día'],['No incorporar producto de exportación','Incorporar producto de exportación'],['No trasladar unificación de gotas a tableta','Trasladar unificación de gotas a tableta'],['No extrapolar OMS 1 g/toma','Extrapolar OMS 1 g/toma']]){const x=doc.replace(o,v);a.notEqual(x,doc);a.throws(()=>contract(m,x,fe,dg),a.AssertionError);}
a.throws(()=>contract(m,doc,fe.replace('suspender inmediatamente, hemograma con diferencial y atención urgente, sin esperar resultado','esperar hemograma antes de suspender'),dg),a.AssertionError);
a.equal(500*6,3000);a.equal(1000*3,3000);a.equal(500/50,10);a.equal(500/500,1);a.equal(500/20,25);a.equal(2000/5,400);a.equal(1000/2,500);a.equal(2500/5,500);
console.log('PASS antipiréticos: 391 CUM objetivo, 40 expedientes, 15 hallazgos, 17 mutaciones negativas y 8 conversiones distintas; no validación clínica.');
