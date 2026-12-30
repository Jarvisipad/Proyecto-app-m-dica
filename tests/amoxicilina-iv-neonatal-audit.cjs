'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'docs/revision-clinica'),read=f=>fs.readFileSync(path.join(dir,f),'utf8'),doc=read('amoxicilina-iv-neonatal-colombia-20261230.md'),m=JSON.parse(read('vademecum-amoxicilina-iv-neonatal-contraste.json'));
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Pediatría'&&r.name==='Fiebre en niños').length,1);
a.ok(read('meningitis-neonatal-candidato-integrado-v1.md').includes('MNI10'));
const guard={AMIV01:'No usar amoxicilina oral como sustituto IV',AMIV02:'No retirar cobertura solo por etiqueta',AMIV03:'No seleccionar tratamiento dirigido de GBS/Listeria por Gram',AMIV04:'No confundir sospecha con confirmación',AMIV05:'No aplicar esa pauta a Listeria no confirmada',AMIV06:'No copiar tabla histórica internamente discordante',AMIV07:'No inferir registro disponible por marca histórica',AMIV08:'No combinar frecuencia q6 con máximo 300',AMIV09:'No convertir mg/kg/día a mg/kg/dosis',AMIV10:'No equiparar volumen añadido y final',AMIV11:'No mezclar con gentamicina',AMIV12:'No dejar al lactante sin atención'};
function contract(x,s){
 a.deepEqual(x.ruta,['Urgencias','Pediatría','Fiebre en niños']);a.equal(x.aprobado,false);a.equal(x.contrastes.solo_documental,true);a.equal(x.contrastes.equivalencia_automatica,false);
 for(const k of ['producto_iv_local','dilucion','velocidad','intervalo'])a.equal(x[k],null);
 for(const k of ['ipp_iv_local_verificado','stock_verificado','dosis_activada'])a.equal(x[k],false);
 const q=x.consulta;a.deepEqual([q.filas,q.expedientes,q.cums_unicos,q.cums_iv,q.nuevos,q.historicos_consulta_directa_cums],[1328,130,579,0,0,0]);
 a.equal(x.matrices_previas.length,5);
 const seen={J01CA04:new Map(),J01CR02:new Map()},exps={J01CA04:new Set(),J01CR02:new Set()};
 for(const f of x.matrices_previas){const b=Buffer.from(read(f.archivo),'utf8'),sha=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');a.equal(f.blob,sha);
  for(const p of JSON.parse(b).productos){a.equal(p.aprobado,false);a.deepEqual([p.via??p.viaadministracion].flat(),['ORAL']);exps[f.atc].add(p.expediente);
   for(const c of p.cums){a.ok(!seen[f.atc].has(c.cum));seen[f.atc].set(c.cum,[c.estado??c.estadocum,c.muestra??c.muestramedica]);}
  }
 }
 a.deepEqual(x.grupos.map(g=>[g.atc,g.filas,g.expedientes,g.cum_unicos,g.activos_nominales,g.muestras_activas,g.vias,g.nuevos,g.coincidencia_estado_muestra]),[['J01CA04',400,73,325,243,25,['ORAL'],0,true],['J01CR02',928,57,254,182,61,['ORAL'],0,true]]);
 for(const g of x.grupos){a.equal(exps[g.atc].size,g.expedientes);a.equal(seen[g.atc].size,g.cum_unicos);a.equal([...seen[g.atc].values()].filter(v=>v[0]==='Activo').length,g.activos_nominales);a.equal([...seen[g.atc].values()].filter(v=>v[0]==='Activo'&&v[1]==='Si').length,g.muestras_activas);}
 a.deepEqual(x.historicos.map(h=>h.expediente),['218008','39176','48201','19921760','19965741','19965742','224172','19919892','19994561','20046434','20057255','20088576','20088656','20014766','20014767','20192952']);
 a.equal(x.historicos.filter(h=>h.estado==='cancelado').length,4);a.equal(x.historicos.filter(h=>h.estado==='vencido').length,9);a.equal(x.historicos.filter(h=>h.estado==='temporal_no_comercializado').length,3);a.ok(x.historicos.every(h=>h.activado===false));
 a.deepEqual(x.contrastes.neomedq_2025,{mg_kg_dosis:100,d0_6_h:12,d7_28_h:8,d29_mas_h:6});a.deepEqual(x.contrastes.anmf_v4,{mg_kg_dosis:100,max_mg_kg_dia:300,estratifica_pma_pna:true});a.deepEqual(x.contrastes.aemps,{neonato_ge4kg_mg_kg_dia:150,prematuro_lt4kg_mg_kg_dia:100});a.equal(x.contrastes.aiepi_historico.tabla_coherente,false);a.deepEqual([x.contrastes.aiepi_historico.encabezado_mg_kg_dosis,x.contrastes.aiepi_historico.fila_2kg_mg,x.contrastes.aiepi_historico.nota_meningitis_mg_kg_dia],[50,200,[200,300]]);
 a.equal(x.contrastes.alternativa_chq_2026,'ampicilina IV o amoxicilina IV junto con cefotaxima IV, <1 mes, contexto empírico CHQ');
 a.equal((s.match(/^\| AMIV\d\d \|/gm)||[]).length,12);a.deepEqual(x.hallazgos,Object.keys(guard));
 for(const [id,phrase] of Object.entries(guard))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
 a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(m,doc);let n=0;
for(const mut of [x=>x.aprobado=true,x=>x.consulta.cums_iv=1,x=>x.consulta.nuevos=579,x=>x.producto_iv_local='218008',x=>x.ipp_iv_local_verificado=true,x=>x.stock_verificado=true,x=>x.dosis_activada=true,x=>x.dilucion=4,x=>x.velocidad=30,x=>x.intervalo=8,x=>x.grupos[0].vias=['ORAL','INTRAVENOSA'],x=>x.grupos[1].nuevos=254,x=>x.historicos[0].activado=true,x=>x.historicos[13].estado='vigente',x=>x.contrastes.equivalencia_automatica=true,x=>x.contrastes.neomedq_2025.d29_mas_h=8,x=>x.contrastes.anmf_v4.max_mg_kg_dia=400,x=>x.contrastes.aiepi_historico.tabla_coherente=true,x=>x.contrastes.aiepi_historico.fila_2kg_mg=100,x=>x.contrastes.alternativa_chq_2026='amoxicilina oral']){const z=structuredClone(m);mut(z);a.throws(()=>contract(z,doc),a.AssertionError);n++;}
for(const g of Object.values(guard)){a.throws(()=>contract(m,doc.replace(g,'[barrera eliminada]')),a.AssertionError);n++;}
a.equal(325+254,579);a.equal(400+928,1328);a.equal(73+57,130);a.equal(100*4,400);a.equal(100*3,300);a.equal(100*2,200);a.equal(150/3,50);a.equal(100/2,50);a.equal(1000/20,50);a.equal(200/(50*2),2);
const h=d=>d<7?12:d<29?8:6;
for(const [d,w] of [[0,12],[6,12],[7,8],[28,8],[29,6]])a.equal(h(d),w);
console.log('PASS amoxicilina IV neonatal: 579 CUM de contraste oral idénticos, 0 IV/0 nuevos, 16 antecedentes sin CUM, 12 hallazgos, '+n+' mutaciones rechazadas, 15 comprobaciones abstractas. Sin validación clínica.');
