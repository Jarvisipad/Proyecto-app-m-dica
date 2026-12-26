const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const helpers=html.slice(html.indexOf('function sharedRoute57('),html.indexOf('function reviewMatrixRows('));
const noteStart=html.indexOf("Object.assign(clinicalNotes,{'Sepsis':");
const noteEnd=html.indexOf('function sepsis21(',noteStart);
const start=html.indexOf('const aliases56='),end=html.indexOf("pharmSelect56.addEventListener('change',drawPharmRefs56)",start);
assert(noteStart>=0&&noteEnd>noteStart&&start>=0&&end>start);
class El{
 constructor(tag,text=''){this.tag=tag;this.text=text;this.children=[];}
 append(...children){this.children.push(...children);for(const child of children)child.parent=this;}
 replaceChildren(){this.children=[];}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);}
 get textContent(){return this.text+this.children.map(c=>c.textContent).join('\n');}
}
const results=new El('div'),select={value:'adr'};
const mk=(tag,text,parent)=>{const node=new El(tag,text??'');if(parent)parent.append(node);return node;};
const ctx={clinicalNotes:{},pharmRefs56:results,pharmSelect56:select,drugs:{
 adr:{name:'Adrenalina'},nor:{name:'Noradrenalina'},par:{name:'Acetaminofén'},ins:{name:'Insulina regular'},sal:{name:'Solución salina 0,9 %'},ring:{name:'Lactato de Ringer'},met:{name:'Metformina'}},
 integralRows:[{name:'Sepsis',area:'Urgencias',draft:'sepsis'},{name:'Prueba ficticia',draft:'x'},{name:'Cardiovascular ficticio',draft:'cv'}],
 additions45:{'Prueba ficticia':['No utilizar insulina regular sin orden clínica.','https://example.invalid/ins']},
 cvDrafts:{cv:{name:'Cardiovascular ficticio',sections:[['Sección ficticia','Se menciona epinefrina.']]}},
 el55:mk,step55:(root,name)=>mk('details',name,root),
 item55:(root,label,body)=>mk('p',label+': '+body,root),
 source55:(root,label,url)=>mk('li',label+' — '+url,root),
 mk52:(label,callback)=>{const el=mk('button',label);el.callback=callback;return el;},showIntegral:row=>{ctx.opened=row;}
};
vm.runInNewContext(helpers+html.slice(noteStart,noteEnd)+html.slice(start,end),ctx);
ctx.clinicalNotes['Prueba ficticia']={therapy:'Paracetamol; solución de cloruro de sodio. No se indica metformina. Ringer-lactato.',sources:[['Fuente ficticia','https://example.invalid/a']]};
const cases=(id)=>{select.value=id;ctx.drawPharmRefs56();return results.children.filter(c=>c.tag==='details');};
assert.deepEqual(cases('adr').map(c=>c.text),['Cardiovascular ficticio'],'Adrenalina must not include the norepinephrine-only Sepsis extract');
const nor=cases('nor');assert.deepEqual(nor.map(c=>c.text),['Sepsis']);
assert.match(nor[0].textContent,/Noradrenalina/);
assert.match(nor[0].textContent,/sccm.org/);
nor[0].children.find(c=>c.tag==='button').callback();assert.equal(ctx.opened.name,'Sepsis');
for(const id of ['par','ins','sal','ring','met'])assert.deepEqual(cases(id).map(c=>c.text),['Prueba ficticia'],id+' preserves literal aliases and mention context');
assert.match(results.textContent,/No se indica metformina/);
assert.match(results.textContent,/no prescripciones/i);
ctx.integralRows.push({name:'Prueba ficticia',area:'Otro ámbito',group:'Pruebas',draft:'x'});
assert.deepEqual(cases('par').map(c=>c.text),[],'omit unassigned legacy therapy');
assert.deepEqual(cases('ins').map(c=>c.text),[],'omit unassigned 4.5 references from treatment index');
assert.deepEqual(cases('nor').map(c=>c.text),['Sepsis'],'preserve unrelated unique note');
ctx.integralRows.pop();
const m=ctx.matchesPharm56;
assert.equal(m('Noradrenalina y norepinefrina.','Adrenalina'),false);
assert.equal(m('NORADRENALINA.','Noradrenalina'),true);
assert.equal(m('paracetamol','Acetaminofén'),true);
assert.equal(m('acetaminofen','Acetaminofén'),true);
assert.equal(m('insulina NPH','Insulina regular'),false);
assert.equal(m('insulina de acción corta','Insulina regular'),true);
assert.equal(m('cloruro de sodio','Solución salina 0,9 %'),true);
assert.equal(m('metformina','Metformina'),true);
assert.equal(m('metforminax','Metformina'),false);
assert.equal(m('sin epinefrina','Adrenalina'),true);
console.log('PASS: exact medication tokens and rendered synthetic results; clinical context, sources and route preserved. No prescription.');
