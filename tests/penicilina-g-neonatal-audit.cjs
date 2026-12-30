'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'docs/revision-clinica'),read=f=>fs.readFileSync(path.join(dir,f),'utf8'),doc=read('penicilina-g-neonatal-colombia-20261230.md'),m=JSON.parse(read('vademecum-penicilina-g-neonatal-conciliacion.json')),priorRaw=read('vademecum-penicilina-g-doxiciclina-leptospirosis.json'),prior=JSON.parse(priorRaw);
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Pediatría'&&r.name==='Fiebre en niños').length,1);
a.ok(read('meningitis-neonatal-candidato-integrado-v1.md').includes('MNI10'));
const priorSha=crypto.createHash('sha1').update('blob '+Buffer.byteLength(priorRaw)+'\0').update(priorRaw).digest('hex');
a.equal(priorSha,'4dc340722eaaca39b6267233f80ca3aace2f5a06');
const guard={PGN01:'No usar bencilpenicilina monoterapia empírica',PGN02:'No fusionar mg con UI',PGN03:'No confundir fronteras 34+0 y 37+0',PGN04:'No imponer gentamicina tres semanas',PGN05:'No trasladar curso corto de bacteriemia',PGN06:'No repetir PL por reloj universal',PGN07:'No convertir UI a mg sin sal',PGN08:'No administrar suspensión benzatínica/procaínica/clemizol por vía IV',PGN09:'No copiar protocolo Sandoz 5M',PGN10:'No confundir volumen añadido y final',PGN11:'No usar bolo rápido',PGN12:'No inferir sodio colombiano',PGN13:'No extrapolar ajuste renal adulto',PGN14:'No mezclar penicilina y aminoglucósido',PGN15:'No omitir monitorización'};
function contract(x,s){
 a.deepEqual(x.ruta,['Urgencias','Pediatría','Fiebre en niños']);a.equal(x.aprobado,false);a.equal(x.contraste.solo_documental,true);
 const r=x.referencia_inventario;a.deepEqual([r.ruta,r.sha_git,r.filas,r.reutilizados,r.activos_nominales,r.muestras_activas,r.expedientes,r.nuevos,r.coincidencia_estado_muestra],['vademecum-penicilina-g-doxiciclina-leptospirosis.json',priorSha,72,36,16,0,4,0,true]);a.match(r.sha256_raw,/^[a-f0-9]{64}$/);
 a.deepEqual(x.grupos.map(g=>g.expediente),['218000','220027','20046872','20046873']);
 for(const g of x.grupos){const p=prior.penicilina_nueva.find(i=>i.expediente===g.expediente);a.equal(g.registro,p.registro);a.equal(g.ui_por_vial,Number(p.cantidad));a.equal(g.mg_sal_explicitos,g.expediente==='20046872'?3000:g.expediente==='20046873'?600:null);a.equal(g.cums_reutilizados,p.cum.length);a.equal(g.activos_nominales,p.cum.filter(c=>c.estado==='Activo').length);a.equal(g.muestras_activas,0);a.deepEqual(g.identidades_cum,p.cum.map(c=>c.consecutivo));a.equal(p.atc,'J01CE01');a.deepEqual(p.vias,['INTRAMUSCULAR','INTRAVENOSA']);
 for(const k of ['ipp_vigente_verificado','stock_verificado','dosis_activada','aprobado'])a.equal(g[k],false);
 for(const k of ['dilucion','velocidad','intervalo'])a.equal(g[k],null);}
 a.equal(x.grupos.reduce((t,g)=>t+g.cums_reutilizados,0),36);a.equal(x.grupos.reduce((t,g)=>t+g.activos_nominales,0),16);
 const c=x.contraste;a.deepEqual(c.nice_2026,{mg_kg_dosis:50,intervalo_h:12,dias_min:14,genta_mg_kg_dosis_inicial:5,genta_intervalo_inicial_h:36,genta_dias:5});
 a.deepEqual(c.aap_2019_historico_errata,{dias_posnatales_frontera:7,hasta_ui_kg_dosis:150000,hasta_intervalo_h:8,despues_ui_kg_dosis:125000,despues_intervalo_h:6,reafirmacion_verificada:false});
 a.deepEqual(c.red_book_2024_27,{dias_gbs:14,mg_kg_dosis:null});a.deepEqual(c.neomedq_2025,{mg_kg_dosis:90,hasta_pma_dias:238,hasta_dia_vida:7,intervalo_h_hasta_ambas:12,intervalo_h_resto:8});
 a.deepEqual(c.anmf_2024,{mg_kg_dosis:90,pma_dias_menor_que:259,hasta_dia_vida:7,intervalo_h_hasta_ambas:12,intervalo_h_resto:8});
 a.equal((s.match(/^\| PGN\d\d \|/gm)||[]).length,15);a.deepEqual(x.hallazgos,Object.keys(guard));
 for(const [id,phrase] of Object.entries(guard))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
 a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(m,doc);let n=0;
for(const mutate of [x=>x.aprobado=true,x=>x.ruta[1]='Infecciones',x=>x.referencia_inventario.nuevos=36,x=>x.referencia_inventario.reutilizados=72,x=>x.grupos[0].ui_por_vial=500000,x=>x.grupos[0].dosis_activada=true,x=>x.grupos[0].dilucion=8,x=>x.grupos[0].velocidad=30,x=>x.grupos[0].ipp_vigente_verificado=true,x=>x.grupos[1].stock_verificado=true,x=>x.grupos[2].mg_sal_explicitos=5000,x=>x.grupos[3].identidades_cum=['2','1'],x=>x.contraste.nice_2026.mg_kg_dosis=90,x=>x.contraste.nice_2026.genta_dias=21,x=>x.contraste.aap_2019_historico_errata.despues_intervalo_h=8,x=>x.contraste.aap_2019_historico_errata.reafirmacion_verificada=true,x=>x.contraste.red_book_2024_27.mg_kg_dosis=90,x=>x.contraste.neomedq_2025.hasta_pma_dias=259,x=>x.contraste.anmf_2024.pma_dias_menor_que=238]){const z=structuredClone(m);mutate(z);a.throws(()=>contract(z,doc),a.AssertionError);n++;}
for(const g of Object.values(guard)){a.throws(()=>contract(m,doc.replace(g,'[barrera eliminada]')),a.AssertionError);n++;}
a.equal(90/600*1000000,150000);a.equal(50/600*1000000*2,166666.66666666666);a.equal(150000*3,450000);a.equal(125000*4,500000);a.equal(3000/600*1000000,5000000);a.equal(600/10,60);a.equal(5000000/500000,10);a.equal(5000000/1000000,5);a.equal(10-8,2);a.equal(5-3,2);a.ok(Math.abs(41.4/23-1.8)<1e-9);
const q=(days,life)=>[days<=238&&life<=7?12:8,days<259&&life<=7?12:8];
for(const [d,l,w] of [[238,7,[12,12]],[239,7,[8,12]],[258,7,[8,12]],[259,7,[8,8]],[238,8,[8,8]],[217,0,[12,12]]])a.deepEqual(q(d,l),w);
console.log('PASS bencilpenicilina neonatal: 4 expedientes/36 CUM reutilizados, 16 activos, 0 nuevos; 15 hallazgos, '+n+' mutaciones rechazadas, 17 comprobaciones aritméticas/fronteras. Sin validación clínica.');
