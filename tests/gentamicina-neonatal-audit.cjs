'use strict';
const f=require('node:fs'),p=require('node:path'),a=require('node:assert/strict');
const root=p.resolve(__dirname,'../docs/revision-clinica'),read=n=>f.readFileSync(p.join(root,n),'utf8');
const m=JSON.parse(read('vademecum-gentamicina-neonatal-conciliacion.json')),doc=read('gentamicina-neonatal-colombia-20261230.md');
const ids={sistemico40:['24125','208159','19946811','19988939'],sistemico80:['24061','28035','35893','19940519','19988977']};
const sums={sistemico40:[4,51,44,0],sistemico80:[5,46,31,2],combinacion:[17,68,54,12],topico_ocular:[13,43,41,8],exportacion:[1,2,2,0]};
const alerts={'24061':'PI_Genfar_2018_contraindica_recien_nacidos','208159':'96.43mg_sulfato_equivale_80mg_base','19940519':'referencia_cantidad_sin_volumen_literal_2mL_en_nombre'};
function contract(v,s){
 a.equal(v.aprobado,false);a.deepEqual(v.total_objetivo,[9,97,75,2]);a.equal(v.productos.length,9);a.equal(v.contraste.length,31);a.equal(v.raw_filas,369);a.equal(v.hydrate_filas,524);
 const es=new Set(),cs=new Set(),g={};
 for(const x of v.productos){a.ok(ids[x.grupo]?.includes(x.expediente));a.ok(!es.has(x.expediente));es.add(x.expediente);a.equal(x.ipp_final_vigente_verificado,false);a.equal(x.excipientes_neonatales_verificados,false);a.equal(x.activacion,false);a.equal(x.registro_noviembre.id,146422);a.equal(x.alerta,alerts[x.expediente]||null);
 const amt=x.expediente==='19946811'?40:x.grupo==='sistemico40'?80:160,vol=x.expediente==='19946811'?1:2;
 a.equal(x.base_mg,amt);a.equal(x.volumen_nominal_mL,vol);a.equal(x.mg_mL_nominal,amt/vol);a.equal(Number(x.literal[0]),amt);a.equal(x.literal[1],'mg');a.ok(x.vias.includes('INTRAVENOSA')&&x.vias.includes('INTRAMUSCULAR'));
 for(const c of x.cum){a.ok(c.id.startsWith(x.expediente+'-'));a.ok(!cs.has(c.id));cs.add(c.id);a.ok(['Activo','Inactivo'].includes(c.estado));a.ok(['Si','No'].includes(c.muestra));}
 const cnt=[1,x.cum.length,x.cum.filter(c=>c.estado==='Activo').length,x.cum.filter(c=>c.estado==='Activo'&&c.muestra==='Si').length];a.deepEqual(cnt,x.conteo);g[x.grupo]=(g[x.grupo]||[0,0,0,0]).map((z,i)=>z+cnt[i]);}
 a.equal(cs.size,97);
 for(const x of v.contraste){a.ok(!es.has(x.expediente));es.add(x.expediente);a.ok(['combinacion','topico_ocular','exportacion'].includes(x.grupo));a.notEqual(x.atc,'J01GB03');g[x.grupo]=(g[x.grupo]||[0,0,0,0]).map((z,i)=>z+x.conteo[i]);}
 a.equal(es.size,40);a.deepEqual(g,sums);a.deepEqual(v.resumen,sums);
 a.deepEqual(v.historicos.map(x=>[x.expediente,x.registros[0]?.id??null,x.cum_directo,x.activacion]),[['6040',146421,0,false],['42851',146421,0,false],['49412',146421,0,false],['106057',146421,0,false],['35814',null,0,false],['40755',146421,0,false],['53157',146420,0,false]]);
 a.equal((s.match(/^\| GNP\d\d \|/gm)||[]).length,16);
 for(const [k,phrase] of Object.entries({GNP01:'No activar producto Genfar 24061',GNP02:'No usar guía perinatal temprana',GNP03:'No universalizar intervalo de 24 h',GNP04:'No rellenar día29',GNP05:'No mezclar intervalos',GNP06:'No trasladar dosis por día',GNP07:'No dosificar por masa de sulfato',GNP08:'No confundir volumen añadido y final',GNP09:'No autorizar bolo rápido',GNP10:'No mezclar ampicilina y gentamicina',GNP11:'No equiparar valle y pico',GNP12:'No mezclar reglas de espera',GNP13:'No imponer 7/10 días',GNP14:'No convertir transición selectiva británica',GNP15:'No trasladar régimen de sepsis',GNP16:'No usar formulario histórico'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+k+' |'))?.includes(phrase),k);
}
contract(m,doc);
for(const mut of [v=>v.aprobado=true,v=>v.productos[0].activacion=true,v=>v.productos[0].ipp_final_vigente_verificado=true,v=>v.productos[0].excipientes_neonatales_verificados=true,v=>v.productos.find(x=>x.expediente==='24061').alerta=null,v=>v.productos.find(x=>x.expediente==='208159').base_mg=96.43,v=>v.productos.find(x=>x.expediente==='19946811').volumen_nominal_mL=2,v=>v.productos.find(x=>x.expediente==='19940519').mg_mL_nominal=40,v=>v.productos[0].cum[0].id=v.productos[1].cum[0].id,v=>v.historicos[0].cum_directo=1,v=>v.historicos[4].registros=[{id:146422}],v=>v.historicos[6].activacion=true,v=>v.contraste[0].grupo='sistemico40']){const c=JSON.parse(JSON.stringify(m));mut(c);a.throws(()=>contract(c,doc),a.AssertionError);}
for(const phrase of ['No activar producto Genfar 24061','No rellenar día29','No universalizar intervalo de 24 h','No trasladar dosis por día','No dosificar por masa de sulfato','No confundir volumen añadido y final','No mezclar ampicilina y gentamicina','No mezclar reglas de espera','No convertir transición selectiva británica'])a.throws(()=>contract(m,doc.replace(phrase,phrase.replace('No ',''))),a.AssertionError);
// Abstract nominal math only; no dose recommendations.
for(const [a1,b,c] of [[40,1,40],[80,2,40],[160,2,80],[80,8,10],[40,20,2]])a.equal(a1/b,c);
a.equal(80/(2+8),8);a.equal(160/8,20);a.equal(80/40,2);a.equal(96.43/2,48.215);a.equal(80/2,40);a.equal(1e-3/1e-3,1);
const coDay=d=>d<=7?'0-7':d<=28?'8-28':d>29?'>29':'no_cubierto';
for(const [d,k] of [[0,'0-7'],[7,'0-7'],[8,'8-28'],[28,'8-28'],[29,'no_cubierto'],[30,'>29']])a.equal(coDay(d),k);
const thresholds=z=>[z<2,z<=2,z>=2];
for(const [level,ans] of [[1.99,[true,true,false]],[2,[false,true,true]],[2.01,[false,false,true]]])a.deepEqual(thresholds(level),ans);
console.log('PASS gentamicina neonatal: 9 expedientes/97 CUM, 16 hallazgos, 22 mutaciones, 20 comprobaciones abstractas. Sin validación clínica.');
