const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
// Execute the actual score and form handlers rather than recoding them in the test.
const score=html.slice(html.indexOf('function gbs(x)'),html.indexOf('function positive('));
const gate=html.slice(html.indexOf('let everUrgent=false;'),html.indexOf("for(const [id,a,b,out,unit,div]",html.indexOf('let everUrgent=false;')));
assert(score.length>0&&gate.length>0);
const fields={alarm:{value:''},gbs:{hidden:true},score:{textContent:''},route:{textContent:''}};
class FormDataFixture{
 constructor(form){this.form=form;}
 get(key){return Object.hasOwn(this.form,key)?this.form[key]:null;}
}
const ctx={$:id=>fields[id],FormData:FormDataFixture};
vm.runInNewContext(score+gate,ctx);
const baseline={sex:'m',bun:'15',hb:'14',sbp:'120',hr:'80',melena:'no',syncope:'no',liver:'no',heart:'no'};
const select=value=>{fields.alarm.value=value;fields.alarm.onchange();};
const submit=values=>{fields.gbs.onsubmit({preventDefault(){},target:values});return fields.score.textContent;};
select('unknown');assert.equal(fields.gbs.hidden,true);assert.match(fields.route.textContent,/Información insuficiente/);assert.equal(submit(baseline),'Sin calcular.');
select('no');assert.equal(fields.gbs.hidden,false);assert.match(submit(baseline),/^Puntuación: 0 \/ 23.*no autoriza alta/);
for(const key of ['bun','hb','sbp','hr']){
 const missing={...baseline};delete missing[key];
 assert.match(submit(missing),/Datos incompletos o inválidos/,key+' absent is not zero');
 assert.match(submit({...baseline,[key]:''}),/Datos incompletos o inválidos/,key+' empty is invalid');
 assert.match(submit({...baseline,[key]:'   '}),/Datos incompletos o inválidos/,key+' whitespace is invalid');
}
for(const key of ['melena','syncope','liver','heart','sex']){
 const missing={...baseline};delete missing[key];
 assert.match(submit(missing),/Datos incompletos o inválidos/,key+' is required');
}
// These are regression fixtures for the existing arithmetic, not clinical validation.
for(const [field,values] of Object.entries({bun:[['18.19',0],['18.2',2],['22.4',3],['28',4],['70',6]],hb:[['13',0],['12',1],['10',3],['9.99',6]],sbp:[['110',0],['109',1],['99',2],['89',3]],hr:[['99',0],['100',1]]})){
 for(const [value,points] of values)assert.match(submit({...baseline,[field]:value}),new RegExp('^Puntuación: '+points+' / 23'),field+' '+value);
}
assert.match(submit({...baseline,sex:'f',hb:'11.9'}),/^Puntuación: 1 \/ 23/);
assert.match(submit({...baseline,bun:'70',hb:'9',sbp:'89',hr:'100',melena:'yes',syncope:'yes',liver:'yes',heart:'yes'}),/^Puntuación: 23 \/ 23/);
select('yes');assert.match(fields.route.textContent,/Ruta urgente/);
select('no');assert.equal(fields.gbs.hidden,true);assert.equal(submit(baseline),'Sin calcular.');
assert.match(html,/https:\/\/doi\.org\/10\.1016\/S0140-6736\(00\)02816-6/,'original article DOI from PMID 11073021');
assert(!html.includes('10.1016/S0140-6736(00)02838-5'),'unrelated DOI is not retained');
console.log('PASS: GBS synthetic form, absent/blank inputs, gate, regression arithmetic and corrected bibliography; no clinical approval.');
