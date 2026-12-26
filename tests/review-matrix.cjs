const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
assert.match(html,/reviewMatrixBtn\.onclick=/,'the review matrix has a separate export control');
const start=html.indexOf('/* REVIEW_MATRIX_START */');
const end=html.indexOf('/* REVIEW_MATRIX_END */');
assert(start>=0&&end>start);
const ctx={URL};
vm.runInNewContext(html.slice(start,end),ctx);
// Reconstruct the catalogue from the same checked-in data declarations and mutation statements.
// UI statements are deliberately not executed in this simulated test.
const declaration=name=>{
 const start=html.indexOf('const '+name+'='), end=html.indexOf(';\n',start);
 assert(start>=0&&end>start,name);
 return html.slice(start,end+1);
};
const lineFrom=prefix=>{
 const start=html.indexOf(prefix), end=html.indexOf('\n',start);
 assert(start>=0&&end>start,prefix);
 return html.slice(start,end);
};
const catalogCtx={Option:function(){},$:()=>({add(){}})};
const catalogScript=[
 ...['protocolCatalog','cvDrafts','cvQueue','newDrafts','integralRows','extraRows'].map(declaration),
 lineFrom('for(const [id,name] of cvQueue)'),
 lineFrom('for(const [id,sections] of Object.entries(newDrafts))'),
 lineFrom('integralRows.push(...extraRows)'),
 html.slice(html.indexOf('for(const [id,p] of Object.entries(protocolCatalog)){\n if(!integralRows.some'),html.indexOf('function coverage(r)')),
 lineFrom("if(!integralRows.some(r=>r.name==='Pielonefritis'))"),
 lineFrom("for(const name of ['Hipercalemia','Hipocalemia'])"),
 '({integralRows,cvDrafts});'
].join('\n');
const actual=vm.runInNewContext(catalogScript,catalogCtx);
const base=JSON.parse(JSON.stringify(actual.integralRows));
assert.equal(base.length,94,'current catalog reconstructed from actual source');
assert.equal(new Set(base.map(r=>JSON.stringify([r.area,r.group,r.name]))).size,94);
const fixtures=[
 {area:'Pruebas',group:'Pruebas',name:'=Fórmula "ficticia"',draft:'linked'},
 {area:'Pruebas',group:'Pruebas',name:'__proto__',draft:''}
];
const editorial=[
 {area:'Pruebas',group:'Pruebas',name:'Todo pendiente',draft:'fake'},
 {area:'Pruebas',group:'Pruebas',name:'Contenido con hueco',draft:'falla'},
 {area:'Pruebas',group:'Pruebas',name:'Resultado pendiente de paciente',draft:''},
 {area:'Pruebas',group:'Pruebas',name:'Caso sin señales',draft:''}
];
const routes=[...base,...fixtures,...editorial];
const notes={...JSON.parse(html.match(/const clinicalNotes=(\{[\s\S]*?\});/)[1]),Dengue:{scope:'Población',assessment:'Valoración',decision:'Decisión',therapy:'',follow:'Seguimiento',sources:[
 ['Guía "ficticia"','https://example.invalid/a'],['Otra edición de referencia','https://example.invalid/a'],['Mención sin enlace','javascript:alert(1)'],null,['Sin credenciales','https://u:p@example.invalid/']
]}};
const classify=r=>Object.hasOwn(notes,r.name)?'Ficha terapeutica parcial':r.draft?'Estructura vinculada':'Sin contenido especifico';
const sample={scope:'Adultos de ejemplo',assessment:'Evaluación ficticia',decision:'Decisión ficticia',therapy:'Texto ficticio',follow:'Seguimiento ficticio',sources:[['Fuente ficticia','https://example.invalid/a']]};
notes['Todo pendiente']={...sample,scope:'Pendiente',assessment:'Pendiente comprobar valoración',decision:'Por definir',therapy:'Pendiente anexar medicamentos',follow:'Sin verificar'};
notes['Contenido con hueco']={...sample,therapy:'Texto parcial. Dosis y preparación pendientes de cotejo.'};
notes['Resultado pendiente de paciente']={...sample,decision:'No retrasar atención por resultados pendientes.'};
notes['Caso sin señales']=sample;
const data=ctx.reviewMatrixRows(routes,notes,classify,actual.cvDrafts);
const head=Array.from(data[0]), rows=data.slice(1);
const col=(name)=>head.indexOf(name);
assert.equal(rows.length,routes.length);
assert.equal(new Set(rows.map(r=>JSON.stringify(r.slice(0,3)))).size,rows.length,'maintain area, group, name identity');
const dengue=rows.filter(r=>r[2]==='Dengue');
assert.equal(dengue.length,3);
assert.deepEqual(new Set(dengue.map(r=>r[0])),new Set(['Urgencias','Consulta externa','Salud territorial']));
assert(dengue.every(r=>r[col('URL HTTP(S) distintas en ficha')]==='0'));
assert(dengue.every(r=>r[col('Campos basicos ausentes en ficha')].includes('Tratamiento')));
assert(dengue.every(r=>r[col('Referencias históricas por título (sin asignar al ámbito)')].includes('Guía "ficticia" — https://example.invalid/a')));
assert(dengue.every(r=>!r[col('Referencias históricas por título (sin asignar al ámbito)')].includes('javascript:')&&r[col('Referencias de ficha (no verificadas)')]===''));
assert(dengue.every(r=>r[col('Origen de ficha específica')].includes('título compartido')));
assert(dengue.every(r=>r[3]==='Sin contenido especifico'&&r[col('Control documental preliminar')].startsWith('Incompleto')));
assert.equal(rows.find(r=>r[2]==='Sangrado digestivo alto')[col('Origen de ficha específica')],'Sin ficha específica; revisar estructura u otros borradores si existen');
assert.equal(rows.find(r=>r[2]==='__proto__')[col('Origen de ficha específica')],'Sin ficha específica; revisar estructura u otros borradores si existen');
assert(rows.every(r=>r[col('Aprobacion')]==='No aprobado'));
for(const label of ['Revisor','Fecha revisión','Dictamen','Observaciones'])assert(rows.every(r=>r[col(label)]===''));
const flags=col('Campos de ficha con señales de borrador');
const cvFlags=col('Secciones cardiovasculares con señales de borrador');
const preliminary=col('Control documental preliminar');
const ips=col('Dependencias exclusivamente IPS (registro manual)');
assert([flags,cvFlags,preliminary,ips].every(i=>i>=0),'missing editorial-control columns');
const byName=name=>rows.find(r=>r[2]===name);
const allPending=byName('Todo pendiente');
assert.equal(allPending[col('Campos basicos ausentes en ficha')],'Ninguno por presencia; calidad pendiente');
for(const label of ['Alcance','Evaluación inicial','Decisión','Tratamiento','Seguimiento y remisión'])assert(allPending[flags].includes(label),label);
assert.match(allPending[preliminary],/^Incompleto/);
const hole=byName('Contenido con hueco');
assert(hole[flags].includes('Tratamiento'));
assert.equal(hole[cvFlags],'','a same-code cardiovascular draft with a different title must not be attributed');
assert.equal(byName('Resultado pendiente de paciente')[flags],'');
assert.match(byName('Caso sin señales')[preliminary],/^Sin cierre/);
const hf=rows.find(r=>r[0]==='Urgencias'&&r[1]==='Cardiovascular'&&r[2]==='Insuficiencia cardíaca aguda');
assert(hf[cvFlags].includes('Tratamiento'),'real cardiovascular treatment placeholder');
assert.match(hf[preliminary],/^Incompleto/);
assert(rows.every(r=>r[ips]===''),'IPS dependencies require explicit human classification');
assert(rows.every(r=>r.length===head.length));
assert(rows.every(r=>!/^Completo|^Aprobado/.test(r[preliminary])));
const csv=ctx.reviewMatrixCsv(data);
assert(csv.includes('"\'=Fórmula ""ficticia"""'),'formula guard and quote escaping');
assert(csv.includes('https://example.invalid/a'));
assert(csv.includes('https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html'),'actual base citation preserved');
assert(csv.includes('\r\n'));
assert.match(ctx.reviewMatrixCsv([['\t=1']]),/^"'\t=1"$/);
console.log('PASS: detección de señales editoriales, control negativo falla cardíaca exacta, casos sin falsa aprobación y dependencias IPS separadas;  matriz de revisión, identidad por área/grupo/tema, fuentes y campos ausentes, sin aprobaciones, CSV protegido; 94 entradas reconstruidas del código, fichas base y sintéticas.');
