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
 'integralRows;'
].join('\n');
const actual=vm.runInNewContext(catalogScript,catalogCtx);
const base=JSON.parse(JSON.stringify(actual));
assert.equal(base.length,94,'current catalog reconstructed from actual source');
assert.equal(new Set(base.map(r=>JSON.stringify([r.area,r.group,r.name]))).size,94);
const fixtures=[
 {area:'Pruebas',group:'Pruebas',name:'=Fórmula "ficticia"',draft:'linked'},
 {area:'Pruebas',group:'Pruebas',name:'__proto__',draft:''}
];
const routes=[...base,...fixtures];
const notes={...JSON.parse(html.match(/const clinicalNotes=(\{[\s\S]*?\});/)[1]),Dengue:{scope:'Población',assessment:'Valoración',decision:'Decisión',therapy:'',follow:'Seguimiento',sources:[
 ['Guía "ficticia"','https://example.invalid/a'],['Otra edición de referencia','https://example.invalid/a'],['Mención sin enlace','javascript:alert(1)'],null,['Sin credenciales','https://u:p@example.invalid/']
]}};
const classify=r=>Object.hasOwn(notes,r.name)?'Ficha terapeutica parcial':r.draft?'Estructura vinculada':'Sin contenido especifico';
const data=ctx.reviewMatrixRows(routes,notes,classify);
const head=Array.from(data[0]), rows=data.slice(1);
const col=(name)=>head.indexOf(name);
assert.equal(rows.length,routes.length);
assert.equal(new Set(rows.map(r=>JSON.stringify(r.slice(0,3)))).size,rows.length,'maintain area, group, name identity');
const dengue=rows.filter(r=>r[2]==='Dengue');
assert.equal(dengue.length,3);
assert.deepEqual(new Set(dengue.map(r=>r[0])),new Set(['Urgencias','Consulta externa','Salud territorial']));
assert(dengue.every(r=>r[col('URL HTTP(S) distintas en ficha')]==='1'));
assert(dengue.every(r=>r[col('Campos basicos ausentes en ficha')].includes('Tratamiento')));
assert(dengue.every(r=>r[col('Referencias de ficha (no verificadas)')].includes('Guía "ficticia" — https://example.invalid/a')));
assert(dengue.every(r=>!r[col('Referencias de ficha (no verificadas)')].includes('javascript:')));
assert(dengue.every(r=>r[col('Origen de ficha específica')].includes('Compartida')));
assert.equal(rows.find(r=>r[2]==='Sangrado digestivo alto')[col('Origen de ficha específica')],'Sin ficha específica; revisar estructura u otros borradores si existen');
assert.equal(rows.find(r=>r[2]==='__proto__')[col('Origen de ficha específica')],'Sin ficha específica; revisar estructura u otros borradores si existen');
assert(rows.every(r=>r[col('Aprobacion')]==='No aprobado'));
for(const label of ['Revisor','Fecha revisión','Dictamen','Observaciones'])assert(rows.every(r=>r[col(label)]===''));
const csv=ctx.reviewMatrixCsv(data);
assert(csv.includes('"\'=Fórmula ""ficticia"""'),'formula guard and quote escaping');
assert(csv.includes('https://example.invalid/a'));
assert(csv.includes('https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html'),'actual base citation preserved');
assert(csv.includes('\r\n'));
assert.match(ctx.reviewMatrixCsv([['\t=1']]),/^"'\t=1"$/);
console.log('PASS: matriz de revisión, identidad por área/grupo/tema, fuentes y campos ausentes, sin aprobaciones, CSV protegido; 94 entradas reconstruidas del código, fichas base y sintéticas.');
