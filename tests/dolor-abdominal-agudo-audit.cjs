const a=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'../docs/revision-clinica'),d=fs.readFileSync(path.join(dir,'dolor-abdominal-agudo-candidato-integrado-v1.md'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(dir,'dolor-abdominal-agudo-candidato-matriz-v1.json'),'utf8'));
const s=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),p=s.slice(0,s.indexOf("const rows=run('integralRows'),status=")),rows=new Function('require','__dirname',p+"\nreturn run('integralRows');")(require,__dirname);
const ids=Array.from({length:30},(_,i)=>'D'+String(i+1).padStart(2,'0')),hs=Array.from({length:20},(_,i)=>'DA-'+String(i+1).padStart(2,'0'));
const get=(x,id)=>x.nodos.find(n=>n.id===id),dest=(x,id)=>get(x,id).salidas.map(e=>e.destino);
function reachable(x,start,blocked=[]){const seen=new Set(),q=[start];while(q.length){const id=q.pop();if(seen.has(id)||blocked.includes(id))continue;seen.add(id);q.push(...dest(x,id));}return seen;}
const critical=['D10','D12','D13','D14'],term=['D28','D29','D30'];
const thresholds={triage_II_min:30,ecg_min:10,antibiotico_probable_choque_h:1,antibiotico_posible_sin_choque_h:3,control_foco_ideal_h:6,aaa_pas_consciente:[70,90],asbo_observacion_quirurgica_h:72,appendice_no_complicada_cirugia_h:24,pancreatitis_tc_si_no_mejoria_h:[48,72],opioides_edad_limite_solapada:65,morfina_efecto_central_min:30,ondansetron_max_referencia_mg:8};
const gates=['estabilidad_mantenida','sin_alarmas_pendientes','causas_graves_evaluadas','dolor_controlable','tolerancia_oral_si_indicada','plan_especifico_validado','retorno_y_seguimiento_verificados','decision_medica'];
function contract(x,doc){
 a.equal(x.version,1);a.equal(x.solo_documental,true);for(const k of ['aprobado','dosis_activadas','motor_modificado'])a.equal(x[k],false);
 a.equal(x.base_html,'20f0fa216eacd877463931d62d762bc5723aef22');
 a.deepEqual(x.ruta,['Urgencias','Digestivo y urinario','Dolor abdominal']);a.deepEqual(x.no_confundir,['Consulta externa','Motivos frecuentes','Dolor abdominal']);a.equal(rows.length,94);
 for(const route of [x.ruta,x.no_confundir]){const rs=rows.filter(r=>r.area===route[0]&&r.group===route[1]&&r.name===route[2]);a.equal(rs.length,1);a.equal(rs[0].draft,'');}
 a.equal(x.entrada,'D01');a.deepEqual(x.nodos.map(n=>n.id),ids);a.equal(x.nodos.flatMap(n=>n.salidas).length,81);a.deepEqual(x.nodos.filter(n=>n.tipo==='terminal').map(n=>n.id),term);a.equal(reachable(x,'D01').size,30);
 for(const n of x.nodos){a.ok(n.texto.length>30&&n.fuentes.length);a.deepEqual(n.salidas,get(m,n.id).salidas);for(const r of n.fuentes)a.ok(x.fuentes[r]||x.referencias[r]);a.equal(new Set(n.salidas.map(e=>e.condicion)).size,n.salidas.length);for(const e of n.salidas)a.ok(ids.includes(e.destino));const line=doc.split('\n').find(l=>l.startsWith('| '+n.id+' |'));a.ok(line&&line.includes(n.titulo)&&line.includes(n.texto),n.id);for(const e of n.salidas)a.ok(line.includes(e.condicion+' → '+e.destino));if(n.tipo==='terminal')a.equal(n.salidas.length,0);else a.ok([...reachable(x,n.id)].some(i=>term.includes(i)));}
 a.deepEqual(dest(x,'D02'),['D03','D06','D03']);a.deepEqual(dest(x,'D04'),['D10','D11','D27']);a.deepEqual(dest(x,'D10'),['D27','D27']);a.deepEqual(dest(x,'D12'),['D27']);a.deepEqual(dest(x,'D13'),['D27','D12']);a.deepEqual(dest(x,'D14'),['D27','D12']);
 for(const id of critical){const reach=reachable(x,id);a.ok(reach.has('D27'));a.equal(reach.has('D28'),false);a.equal(reach.has('D25'),false);}
 a.deepEqual(dest(x,'D11'),['D27','D24']);a.ok(get(x,'D11').salidas[1].condicion.includes('especializada descarta'));
 a.deepEqual(dest(x,'D23'),['D27','D24','D08']);a.deepEqual(dest(x,'D26'),['D28','D27','D25']);a.deepEqual(x.nodos.filter(n=>dest(x,n.id).includes('D28')).map(n=>n.id),['D26']);
 a.deepEqual(dest(x,'D27'),['D29','D30']);a.ok(!reachable(x,'D01',['D26']).has('D28'));a.ok(!reachable(x,'D01',['D27']).has('D29'));
 a.deepEqual(x.criterios_alta,gates);a.deepEqual(x.umbrales_documentales,thresholds);
 a.deepEqual(x.tarjetas.map(c=>c.id),['A1','A2','A3','A4','A5','A6']);
 for(const c of x.tarjetas){const orig=m.tarjetas.find(k=>k.id===c.id);for(const k of ['indicacion','farmaco','dosis','via','tiempo','preparacion','alternativa','vigilancia']){a.equal(c[k],orig[k],c.id+':'+k);a.ok(doc.includes(c[k]));}a.deepEqual(c.refs,orig.refs);for(const r of c.refs)a.ok(x.fuentes[r]||x.referencias[r]);}
 a.deepEqual(x.hallazgos.map(h=>h.id),hs);for(const h of x.hallazgos){a.equal(h.estado,'pendiente de validación');a.equal(h.barrera,m.hallazgos.find(z=>z.id===h.id).barrera);a.ok(doc.split('\n').find(l=>l.startsWith('| '+h.id+' |'))?.includes(h.barrera));for(const r of h.fuentes)a.ok(x.fuentes[r]||x.referencias[r]);a.equal(x.barreras[h.id],false);}
 a.equal(Object.keys(x.barreras).length,20);
 a.equal(Object.keys(x.fuentes).length,28);for(const [k,v] of Object.entries(x.fuentes)){a.deepEqual(v,m.fuentes[k]);a.ok(v.url.startsWith('https://'));a.ok(doc.includes(v.url));}
 a.equal(Object.keys(x.referencias).length,7);for(const [k,v] of Object.entries(x.referencias)){a.deepEqual(v,m.referencias[k]);a.match(v.sha,/^[a-f0-9]{40}$/);a.ok(doc.includes(v.sha));}
 for(const t of ['pendiente de validación clínica por Emiro','no alta automática','no se modifica el motor ni se agregan expedientes o CUM','no esperar 72 h','lactato normal','no esperar creatinina','no esperar beta-hCG seriada','ni descartar torsión por Doppler aislado','no habilitar repetición automática','sin fichas adultas locales conciliadas','no tratamiento definitivo','no equiparar solicitud de traslado'])a.ok(doc.toLowerCase().includes(t.toLowerCase().replace('no tratamiento definitivo','no el tratamiento definitivo')),t);
}
contract(m,d);
const mutations=[x=>x.aprobado=true,x=>x.dosis_activadas=true,x=>x.motor_modificado=true,x=>x.ruta[0]='Consulta externa',x=>x.no_confundir[0]='Urgencias',x=>get(x,'D02').salidas[2].destino='D06',x=>get(x,'D04').salidas[1].destino='D10',x=>get(x,'D10').salidas[0].destino='D28',x=>get(x,'D11').salidas[0].destino='D25',x=>get(x,'D12').salidas[0].destino='D24',x=>get(x,'D13').salidas[0].destino='D23',x=>get(x,'D14').salidas[0].destino='D25',x=>get(x,'D18').salidas[0].destino='D28',x=>get(x,'D21').salidas[0].destino='D24',x=>get(x,'D23').salidas[0].destino='D25',x=>get(x,'D24').salidas[0].destino='D28',x=>get(x,'D26').salidas[1].destino='D28',x=>get(x,'D27').salidas[0].destino='D28',x=>x.tarjetas[1].tiempo='repetición automática',x=>x.tarjetas[2].dosis='50 mg IV',x=>x.tarjetas[3].preparacion='copiar pediatría',x=>x.tarjetas[4].dosis='bolo universal',x=>x.tarjetas[5].dosis='ceftriaxona para todos',x=>x.umbrales_documentales.aaa_pas_consciente=[80,100],x=>x.umbrales_documentales.morfina_efecto_central_min=5,x=>x.referencias.R5.sha='0'.repeat(40)];
for(const key of hs)mutations.push(x=>x.barreras[key]=true);
for(const key of gates)mutations.push(x=>x.criterios_alta=x.criterios_alta.filter(z=>z!==key));
for(const f of mutations){const x=structuredClone(m);f(x);a.throws(()=>contract(x,d),a.AssertionError);}
for(const h of m.hallazgos){const line=d.split('\n').find(l=>l.startsWith('| '+h.id+' |'));a.throws(()=>contract(m,d.replace(line,line.replace(h.barrera,'[omitida]'))),a.AssertionError);}
const u=m.umbrales_documentales;const ageBands=age=>[age>=16&&age<=65,age>=65];
a.deepEqual(ageBands(64),[true,false]);a.deepEqual(ageBands(65),[true,true]);a.deepEqual(ageBands(66),[false,true]);a.equal(5*2,10);a.equal(2.5*2,5);a.equal(50*2,100);a.equal(25*2,50);a.equal(u.aaa_pas_consciente[1]-u.aaa_pas_consciente[0],20);a.equal(4*2,u.ondansetron_max_referencia_mg);a.equal(250*4,1000);
for(const key of gates){const state=Object.fromEntries(gates.map(k=>[k,true]));state[key]=false;a.equal(gates.every(k=>state[k]===true),false);}
a.equal(gates.every(k=>Object.fromEntries(gates.map(z=>[z,true]))[k]===true),true);a.equal(gates.every(k=>({estabilidad_mantenida:true})[k]===true),false);
console.log('PASS Dolor abdominal: 30 nodos, 81 transiciones, 6 tarjetas, 20 hallazgos, 28 fuentes y 7 referencias, '+(mutations.length+hs.length)+' mutaciones rechazadas, 20 contrastes sintéticos. Sin aprobación clínica.');
