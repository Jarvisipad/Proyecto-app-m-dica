'use strict';
// Auditoría estructural de borradores: no interpreta ni ejecuta decisiones clínicas.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'docs/revision-clinica', name + '.md'), 'utf8');

const matrices = [
  {name:'crisis-asmatica-candidato-integrado-v1', entry:'AS01', expected:20, header:'| ID | Evaluación o acción propuesta | Siguiente decisión |', shared:['AS20']},
  {name:'epoc-exacerbacion-candidato-integrado-v1', entry:'EO01', expected:22, header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'crisis-hiperglucemicas-candidato-integrado-v1',entry:'C01',expected:22,header:'| Nodo | Acción o decisión candidata | Destinos |'},
  {name:'sangrado-digestivo-alto-candidato-integrado-v2',entry:'N01',expected:20,header:'| Nodo | Pregunta o acción para revisión | Salidas |'},
  {name:'sepsis-y-choque-septico-candidato-integrado-v2',entry:'A0',expected:24,header:'| Nodo | Acción o pregunta candidata | Transición |'},
  {name:'neumonia-comunidad-candidato-integrado-v1',entry:'NC01',expected:24,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'cistitis-no-complicada-candidato-integrado-v1',entry:'CI01',expected:23,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'pielonefritis-candidato-integrado-v1',entry:'PI01',expected:24,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'trastornos-hipertensivos-embarazo-candidato-integrado-v1',entry:'OB01',expected:25,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'hemorragia-posparto-candidato-integrado-v1',entry:'HP01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'convulsiones-candidato-integrado-v1',entry:'EP01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'dolor-toracico-sca-candidato-integrado-v1',entry:'SC01',expected:27,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'arritmias-candidato-integrado-v1',entry:'AR01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'disnea-aguda-tep-candidato-integrado-v1',entry:'TP01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'sincope-candidato-integrado-v1',entry:'SI01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'dengue-candidato-integrado-v1',entry:'DG01',expected:27,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'malaria-candidato-integrado-v1',entry:'ML01',expected:27,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'anafilaxia-candidato-integrado-v1',entry:'AN01',expected:25,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'hipoglucemia-candidato-integrado-v1',entry:'HG01',expected:25,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'accidente-ofidico-candidato-integrado-v1',entry:'OF01',expected:27,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'intoxicacion-opioides-candidato-integrado-v1',entry:'OP01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'intoxicacion-colinergica-candidato-integrado-v1',entry:'OC01',expected:27,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'cefalea-aguda-candidato-integrado-v1',entry:'CF01',expected:27,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'fiebre-aguda-candidato-integrado-v1',entry:'FE01',expected:28,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'leptospirosis-candidato-integrado-v1',entry:'LE01',expected:26,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'fiebre-amarilla-candidato-integrado-v1',entry:'FA01',expected:29,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'deshidratacion-pediatrica-candidato-integrado-v1',entry:'DP01',expected:28,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'dificultad-respiratoria-pediatrica-candidato-integrado-v1',entry:'DR01',expected:28,header:'| ID | Evaluación/acción propuesta | Decisión |'},
  {name:'fiebre-pediatrica-candidato-integrado-v1',entry:'FN01',expected:30,header:'| ID | Evaluación/acción propuesta | Decisión |'}
];
function graphFromTable(doc, header) {
  const lines = doc.split(/\r?\n/);
  const starts = lines.flatMap((line,i)=>line.trim()===header?[i]:[]);
  assert.equal(starts.length,1,'tabla de nodos ausente o ambigua: '+header);
  const rows = new Map();
  for (let i=starts[0]+2; i<lines.length && lines[i].startsWith('|'); i++) {
    const cols=lines[i].split('|').slice(1,-1).map(x=>x.trim());
    assert.equal(cols.length,3,'fila con columnas inesperadas');
    assert.match(cols[0],/^[A-Z]{1,2}\d{1,2}$/);
    assert(!rows.has(cols[0]),'ID duplicado: '+cols[0]);
    assert(cols[1] && cols[2],'nodo o salida sin texto: '+cols[0]);
    rows.set(cols[0],{action:cols[1],next:cols[2]});
  }
  return rows;
}
function explicitRefs(next) {
  // Estos rangos son únicamente posibles referencias, nunca transiciones incondicionales.
  const expanded=next.replace(/\b([A-Z]{1,2})(\d{1,2})[–—-](?:\1)?(\d{1,2})\b/g,(_,prefix,a,b)=>{
    assert(Number(a)<=Number(b) && Number(b)-Number(a)<=100,'rango invertido o excesivo');
    return Array.from({length:Number(b)-Number(a)+1},(_,i)=>prefix+String(Number(a)+i).padStart(a.length,'0')).join(' ');
  });
  return [...new Set(expanded.match(/\b[A-Z]{1,2}\d{1,2}\b/g)||[])];
}
function reachability(edges,entry) {
  assert(edges.has(entry),'entrada desconocida');
  for (const [id,targets] of edges) for(const target of targets) assert(edges.has(target),id+' apunta a '+target+' inexistente');
  const visited=new Set(), pending=[entry];
  while(pending.length){
    const id=pending.pop();
    if(visited.has(id))continue;
    visited.add(id);
    pending.push(...edges.get(id));
  }
  return [...edges.keys()].filter(x=>!visited.has(x));
}
function auditTable(doc,conf){
  const rows=graphFromTable(doc,conf.header);
  assert.equal(rows.size,conf.expected,'número de nodos cambió: revisar explícitamente');
  const edges=new Map([...rows].map(([id,row])=>[id,explicitRefs(row.next)]));
  const orphan=reachability(edges,conf.entry);
  assert.deepEqual(orphan.sort(),(conf.shared||[]).slice().sort(),'nodos sin acceso explícito no declarados; no inventar aristas');
  return {rows,edges,orphan};
}
function asthmaContract(doc,result){
  // Contrato documental de una lista transversal; no es un motor de decisión.
  const markers=[
    ['Lista transversal','AS20'],
    ['Contextos documentados de remisión','AS04, AS08, AS11, AS15, AS16'],
    ['Continuidad sin remisión activada','AS17, AS18, AS19']
  ];
  for (const [label,values] of markers){
    const m=doc.split(/\r?\n/).filter(l=>l.startsWith('- '+label+': '));
    assert.deepEqual(m,['- '+label+': '+values+'.'],'contrato ausente o distinto: '+label);
    for(const id of explicitRefs(values)) assert(result.rows.has(id),'ID ajeno a esta matriz: '+id);
  }
  assert(result.rows.get('AS20').action.startsWith('Remisión:'),'AS20 no conserva la lista esperada');
  assert(result.orphan.includes('AS20'));
  const context=['AS04','AS08','AS11','AS15','AS16'];
  const continuation=['AS17','AS18','AS19'];
  assert(context.every(id=>!continuation.includes(id)));
  assert(context.every(id=>/traslado|remisi[oó]n|recepci[oó]n/i.test(result.rows.get(id).action+' '+result.rows.get(id).next)));
  assert(continuation.every(id=>!result.edges.get(id).includes('AS20')));
  assert(doc.includes('cuando la remisión ya esté activada'));
  assert(doc.includes('no activan la lista por sí solos'));
}
function auditMermaid(doc) {
  const m=[...doc.matchAll(/```mermaid\s*\n([\s\S]*?)\n```/g)];
  assert.equal(m.length,1,'diagrama HIC ausente o múltiple');
  const lines=m[0][1].trim().split(/\r?\n/);
  assert.equal(lines.shift().trim(),'flowchart TD');
  const declared=new Set(), links=[];
  // El subconjunto usado aquí es letra única, etiqueta opcional y una arista por línea.
  // Un cambio de sintaxis exige ampliar conscientemente el parser.
  for(const raw of lines){
    const x=raw.trim().match(/^([A-Z])(?:\["[^"]*"\]|\{"[^"]*"\})?\s*-->\s*(?:\|[^|]*\|\s*)?([A-Z])(?:\["[^"]*"\]|\{"[^"]*"\})?$/);
    assert(x,'sintaxis del diagrama no reconocida: '+raw);
    for(const label of raw.matchAll(/\b([A-Z])(?:\["[^"]*"\]|\{"[^"]*"\})/g)){
      assert(!declared.has(label[1]),'ID declarado dos veces: '+label[1]);
      declared.add(label[1]);
    }
    links.push([x[1],x[2]]);
  }
  const edges=new Map([...declared].map(id=>[id,[]]));
  for(const [a,b] of links){assert(edges.has(a),'origen no declarado: '+a);edges.get(a).push(b);}
  assert.equal(edges.size,17);
  assert.deepEqual(reachability(edges,'A'),[]);
  return edges.size;
}
let total=0;
for(const conf of matrices){
  const doc=read(conf.name), r=auditTable(doc,conf);
  if(conf.shared)asthmaContract(doc,r);
  total+=r.rows.size;
  console.log(conf.name+': '+(r.rows.size-r.orphan.length)+'/'+r.rows.size+' alcanzables por referencias; listas transversales '+(r.orphan.join(', ')||'ninguna'));
}
const hic=read('hemorragia-intracerebral-candidato-20261227');
total+=auditMermaid(hic);
console.log('hemorragia intracerebral: 17/17 IDs explícitos alcanzables');
assert.equal(total,758);
// Casos negativos: referencias inválidas, duplicado, rango invertido, huérfano,
// contrato eliminado, cruce a alta, y destino Mermaid no declarado.
const as=read(matrices[0].name), cfg=matrices[0];
function reject(fn){assert.throws(fn,assert.AssertionError);}
reject(()=>auditTable(as.replace('AS02–03 en paralelo','AS99 en paralelo'),cfg));
reject(()=>auditTable(as.replace('| AS03 |','| AS02 |'),cfg));
reject(()=>auditTable(as.replace('AS02–03 en paralelo','AS03–02 en paralelo'),cfg));
reject(()=>auditTable(as.replace('AS18 o AS16.','AS16.'),cfg));
reject(()=>asthmaContract(as.replace('- Lista transversal: AS20.',''),auditTable(as,cfg)));
reject(()=>asthmaContract(as.replace('AS18 o AS16.','AS18 o AS16 o AS20.'),auditTable(as.replace('AS18 o AS16.','AS18 o AS16 o AS20.'),cfg)));
reject(()=>auditMermaid(hic.replace('F --> Q','F --> Z')));
const nac=read(matrices[5].name), ncfg=matrices[5];
reject(()=>auditTable(nac.replace('NC02 si amenaza','NC99 si amenaza'),ncfg));
reject(()=>auditTable(nac.replace('| NC24 |','| NC23 |'),ncfg));
reject(()=>auditTable(nac.replace('NC24. |','Fin. |'),ncfg));
const cyst=read(matrices[6].name), ccfg=matrices[6];
reject(()=>auditTable(cyst.replace('CI03 si sistémica/alarma','CI99 si sistémica/alarma'),ccfg));
reject(()=>auditTable(cyst.replace('| CI23 |','| CI22 |'),ccfg));
reject(()=>auditTable(cyst.replaceAll('CI22 si','Fin si').replaceAll('CI22 ante','Fin ante').replaceAll('CI22 remisión','Fin remisión'),ccfg));
const pyelo=read(matrices[7].name), pcfg=matrices[7];
reject(()=>auditTable(pyelo.replace('PI02. |','PI99. |'),pcfg));
reject(()=>auditTable(pyelo.replace('| PI24 |','| PI23 |'),pcfg));
reject(()=>auditTable(pyelo.replace('PI03 si amenaza; PI04 si sin amenaza inmediata','PI03 si amenaza'),pcfg));
const ob=read(matrices[8].name), ocfg=matrices[8];
reject(()=>auditTable(ob.replace('OB02. |','OB99. |'),ocfg));
reject(()=>auditTable(ob.replace('| OB25 |','| OB24 |'),ocfg));
reject(()=>auditTable(ob.replaceAll('OB25 si puerperio','Fin si puerperio').replace('OB25 después','Fin después'),ocfg));
const hpp=read(matrices[9].name), hcfg=matrices[9];
reject(()=>auditTable(hpp.replace('HP02. |','HP99. |'),hcfg));
reject(()=>auditTable(hpp.replace('| HP26 |','| HP25 |'),hcfg));
reject(()=>auditTable(hpp.replace('HP26 si disposición individual segura.','Fin si disposición individual segura.').replace('HP26 si disposición individual segura.','Fin si disposición individual segura.'),hcfg));
const ep=read(matrices[10].name), ecfg=matrices[10];
reject(()=>auditTable(ep.replace('EP02. |','EP99. |'),ecfg));
reject(()=>auditTable(ep.replace('| EP26 |','| EP25 |'),ecfg));
reject(()=>auditTable(ep.replaceAll('EP26 una vez','Fin una vez').replace('EP26 en nivel receptor','Fin en nivel receptor'),ecfg));
const sc=read(matrices[11].name), scfg=matrices[11];
reject(()=>auditTable(sc.replace('SC02 y SC04 en paralelo.','SC99 y SC04 en paralelo.'),scfg));
reject(()=>auditTable(sc.replace('| SC27 |','| SC26 |'),scfg));
reject(()=>auditTable(sc.replace('SC27. |','Fin. |'),scfg));
const ar=read(matrices[12].name), acfg=matrices[12];
reject(()=>auditTable(ar.replace('AR02. |','AR99. |'),acfg));
reject(()=>auditTable(ar.replace('| AR26 |','| AR25 |'),acfg));
reject(()=>auditTable(ar.replace('AR03 sin pulso; AR04 con pulso.','AR04 con pulso.'),acfg));
const tp=read(matrices[13].name), tcfg=matrices[13];
reject(()=>auditTable(tp.replace('TP02. |','TP99. |'),tcfg));
reject(()=>auditTable(tp.replace('| TP26 |','| TP25 |'),tcfg));
reject(()=>auditTable(tp.replace('TP26. |','Fin. |'),tcfg));
const si=read(matrices[14].name), sicfg=matrices[14];
reject(()=>auditTable(si.replace('SI02. |','SI99. |'),sicfg));
reject(()=>auditTable(si.replace('| SI26 |','| SI25 |'),sicfg));
reject(()=>auditTable(si.replace('SI26. |','Fin. |'),sicfg));
const dg=read(matrices[15].name), dcfg=matrices[15];
reject(()=>auditTable(dg.replace('DG02 evaluación clínica; DG25 registro territorial si corresponde.','DG99 evaluación clínica; DG25 registro territorial si corresponde.'),dcfg));
reject(()=>auditTable(dg.replace('| DG27 |','| DG26 |'),dcfg));
reject(()=>auditTable(dg.replace('DG02 evaluación clínica; DG25 registro territorial si corresponde.','DG02 evaluación clínica.'),dcfg));
const ml=read(matrices[16].name), mcfg=matrices[16];
reject(()=>auditTable(ml.replace('ML02 evaluación clínica; ML25 registro territorial si corresponde.','ML99 evaluación clínica; ML25 registro territorial si corresponde.'),mcfg));
reject(()=>auditTable(ml.replace('| ML27 |','| ML26 |'),mcfg));
reject(()=>auditTable(ml.replace('ML02 evaluación clínica; ML25 registro territorial si corresponde.','ML02 evaluación clínica.'),mcfg));
const an=read(matrices[17].name), ancfg=matrices[17];
reject(()=>auditTable(an.replace('AN02. |','AN99. |'),ancfg));
reject(()=>auditTable(an.replace('| AN25 |','| AN24 |'),ancfg));
reject(()=>auditTable(an.replace('AN25 si todo verificado; AN22 si falta reevaluación; AN23 si no hay capacidad.','AN22 si falta reevaluación; AN23 si no hay capacidad.'),ancfg));
const hg=read(matrices[18].name), hgcfg=matrices[18];
reject(()=>auditTable(hg.replace('HG02. |','HG99. |'),hgcfg));
reject(()=>auditTable(hg.replace('| HG25 |','| HG24 |'),hgcfg));
reject(()=>auditTable(hg.replace('HG25. |','Fin. |'),hgcfg));
const of=read(matrices[19].name), ofcfg=matrices[19];
reject(()=>auditTable(of.replace('OF02. |','OF99. |'),ofcfg));
reject(()=>auditTable(of.replace('| OF27 |','| OF26 |'),ofcfg));
reject(()=>auditTable(of.replace('OF27 si todos criterios clínicos y logísticos; ','') ,ofcfg));
const op=read(matrices[20].name), opcfg=matrices[20];
reject(()=>auditTable(op.replace('OP02. |','OP99. |'),opcfg));
reject(()=>auditTable(op.replace('| OP26 |','| OP25 |'),opcfg));
reject(()=>auditTable(op.replace('OP26 si disposición médica segura; ','') ,opcfg));
const oc=read(matrices[21].name), occfg=matrices[21];
reject(()=>auditTable(oc.replace('OC02. |','OC99. |'),occfg));
reject(()=>auditTable(oc.replace('| OC27 |','| OC26 |'),occfg));
reject(()=>auditTable(oc.replace('OC27 si disposición médica segura; ',''),occfg));
const cf=read(matrices[22].name), cfcfg=matrices[22];
reject(()=>auditTable(cf.replace('CF02. |','CF99. |'),cfcfg));
reject(()=>auditTable(cf.replace('| CF27 |','| CF26 |'),cfcfg));
reject(()=>auditTable(cf.replace('CF27 si disposición médica segura; ',''),cfcfg));
const fe=read(matrices[23].name), fecfg=matrices[23];
reject(()=>auditTable(fe.replace('FE02. |','FE99. |'),fecfg));
reject(()=>auditTable(fe.replace('| FE28 |','| FE27 |'),fecfg));
reject(()=>auditTable(fe.replace('FE28 si disposición médica segura; ',''),fecfg));
const le=read(matrices[24].name), lecfg=matrices[24];
reject(()=>auditTable(le.replace('LE02 si sintomática','LE99 si sintomática'),lecfg));
reject(()=>auditTable(le.replace('| LE26 |','| LE25 |'),lecfg));
reject(()=>auditTable(le.replace('LE23 si muerte probable/confirmada; ',''),lecfg));
const fa=read(matrices[25].name), facfg=matrices[25];
reject(()=>auditTable(fa.replace('FA02 si sospecha clínica','FA99 si sospecha clínica'),facfg));
reject(()=>auditTable(fa.replace('| FA29 |','| FA28 |'),facfg));
reject(()=>auditTable(fa.replace('FA23 si consulta preventiva asintomática; ',''),facfg));
const dp=read(matrices[26].name), dpcfg=matrices[26];
reject(()=>auditTable(dp.replace('DP02. |','DP99. |'),dpcfg));
reject(()=>auditTable(dp.replace('| DP28 |','| DP27 |'),dpcfg));
reject(()=>auditTable(dp.replace('DP28 si disposición médica segura; ',''),dpcfg));
const dr=read(matrices[27].name), drcfg=matrices[27];
reject(()=>auditTable(dr.replace('DR02. |','DR99. |'),drcfg));
reject(()=>auditTable(dr.replace('| DR28 |','| DR27 |'),drcfg));
reject(()=>auditTable(dr.replace('DR27 si seguro; ',''),drcfg));
const fn=read(matrices[28].name), fncfg=matrices[28];
reject(()=>auditTable(fn.replace('FN02. |','FN99. |'),fncfg));
reject(()=>auditTable(fn.replace('| FN30 |','| FN29 |'),fncfg));
reject(()=>auditTable(fn.replace('FN30 si disposición médica segura; ',''),fncfg));
console.log('79 mutaciones negativas rechazadas; 758 nodos documentales, 30 matrices/diagramas, no prueba clínica ni navegador.');
