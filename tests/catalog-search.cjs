const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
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

const norm=declaration('normIntegral');
const from=html.indexOf('const aliases44='),to=html.indexOf('filterIntegral=function(area,q){return search44',from);
assert(from>=0&&to>from);
const ctx={};
vm.runInNewContext(norm+'\n'+html.slice(from,to),ctx);
const find=(q,area='')=>Array.from(ctx.search44(base,area,q),r=>[r.area,r.group,r.name]);
const names=(q,area='')=>find(q,area).map(r=>r[2]).sort();
const same=(query,canonical,area='')=>assert.deepEqual(find(query,area),find(canonical,area),query+' → '+canonical);
const pairs=[['A.C.V.','ACV'],['a. c. v.','ACV'],['I.V.U.','IVU'],['F.A. arritmia','FA arritmia'],['I.A.M.','IAM'],['S.D.A.','SDA'],['D.K.A','DKA'],['E.P.O.C.','EPOC'],['(S.C.A.)','SCA'],['¿I.V.U.?','IVU']];
for(const [q,c] of pairs){assert(find(c).length>0,c);same(q,c);}
same('I.V.U.','IVU','Consulta externa');
assert.deepEqual(names('I.V.U.','Salud territorial'),[]);
assert.deepEqual(names('X.Y.Z.'),[]);
assert.deepEqual(names('F..A'),[]);
assert.deepEqual(names('A.C.V.X.'),[]);
assert.deepEqual(names('sin F.A.'),[]);
assert.deepEqual(names('no tengo dolor en el pecho'),[]);
assert.deepEqual(names('niega dificultad respiratoria'),[]);
assert.deepEqual(names('sin dengue'),[]);
assert(names('cistitis aguda no complicada').includes('Cistitis aguda no complicada'));
assert.deepEqual(names('dolor en el pecho'),['Dolor torácico']);
assert.deepEqual(names('falta de aire'),['Disnea aguda']);
assert.deepEqual(names('vómito con sangre'),['Hemorragia digestiva','Sangrado digestivo alto']);
assert.equal(find('Dengue').length,3);
assert.equal(find('Dengue','Salud territorial').length,1);
assert.equal(find('').length,94);
assert.equal(find('...').length,0);
console.log('PASS: 94 entradas; siglas exactas y con puntos, área, negaciones, títulos literales, síntomas y búsqueda vacía. Navegación simulada; no diagnóstico.');
