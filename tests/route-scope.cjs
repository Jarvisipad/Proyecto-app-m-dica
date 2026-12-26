const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../index.html'),'utf8');
const baseline=process.argv.includes('--baseline');
const declaration=name=>{
 const start=html.indexOf('const '+name+'='),end=html.indexOf(';\n',start);
 assert(start>=0&&end>start,name);return html.slice(start,end+1);
};
const lineFrom=prefix=>{const start=html.indexOf(prefix),end=html.indexOf('\n',start);assert(start>=0&&end>start,prefix);return html.slice(start,end);};
const catalog=vm.runInNewContext([
 ...['protocolCatalog','cvDrafts','cvQueue','newDrafts','integralRows','extraRows'].map(declaration),
 lineFrom('for(const [id,name] of cvQueue)'),lineFrom('for(const [id,sections] of Object.entries(newDrafts))'),
 lineFrom('integralRows.push(...extraRows)'),
 html.slice(html.indexOf('for(const [id,p] of Object.entries(protocolCatalog)){\n if(!integralRows.some'),html.indexOf('function coverage(r)')),
 lineFrom("if(!integralRows.some(r=>r.name==='Pielonefritis'))"),lineFrom("for(const name of ['Hipercalemia','Hipocalemia'])"),
 '({integralRows,cvDrafts});'
].join('\n'),{Option:function(){},$:()=>({add(){}})});
const rows=JSON.parse(JSON.stringify(catalog.integralRows));
const dup=rows.filter(r=>rows.filter(a=>a.name===r.name).length>1);
assert.equal(rows.length,94);assert.equal(new Set(rows.map(r=>JSON.stringify([r.area,r.group,r.name]))).size,94);
assert.equal(dup.length,16);assert.equal(new Set(dup.map(r=>r.name)).size,7);
const notes=Object.fromEntries([...new Set(dup.map(r=>r.name))].map(name=>[name,{scope:'ALCANCE-SINTÉTICO '+name,therapy:'TRATAMIENTO-SINTÉTICO '+name,sources:[['Referencia histórica ficticia','https://example.invalid/'+encodeURIComponent(name)]]}]));
const noteLine=lineFrom("clinicalNotes['Dengue']={\"scope\":");
const notesCtx={clinicalNotes:notes};vm.runInNewContext(noteLine,notesCtx);
const dengueOriginal=notes.Dengue.therapy;
assert(dengueOriginal.length>50,'latest actual review text, after deletion of obsolete 4.5');
const noteSnapshot=JSON.stringify(notes);
const pharm={'Malaria':['AMPLIACIÓN-SINTÉTICA de Malaria','https://example.invalid/pharm']};
const batch={'Dolor abdominal':['ALCANCE 4.6 SINTÉTICO','EVALUACIÓN 4.6 SINTÉTICA','DECISIÓN 4.6 SINTÉTICA','Bibliografía ficticia','https://example.invalid/batch']};
class El{
 constructor(tag,text=''){this.tag=tag;this.text=text;this.children=[];this.hidden=false;}
 append(...kids){for(const k of kids){this.children.push(k);k.parentElement=this;}}
 replaceChildren(...kids){this.children=[];this.append(...kids);}
 scrollIntoView(){}
 remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(x=>x!==this);}
 querySelectorAll(){return [];}
 get textContent(){return this.text+this.children.map(c=>c.textContent).join('\n');}
}
const root=new El('div'),other=new El('div');
let legacyCalls=0;
const el=(tag,text,parent)=>{const x=new El(tag,text??'');if(parent)parent.append(x);return x;};
const ctx={URL,integralRows:rows,clinicalNotes:notes,cvDrafts:catalog.cvDrafts,additions45:pharm,batch46:batch,protocolCatalog:{},related44:{},
 $:id=>id==='intdetail'?root:other,before51:()=>{legacyCalls++;root.replaceChildren();},tools52:[],menu53:other,home52:other,el55:el,
 step55:(parent,label)=>{const d=el('details','',parent);el('summary',label,d);return d;},
 mk52:label=>el('button',label),item55:(parent,label,value)=>{if(value)el('p',label+': '+value,parent);return !!value;},source55:(parent,label,url)=>el('a',label+' '+url,parent),
 relatedToolPairs55:()=>[],stageOfCV55:()=>1,openTarget55:()=>{},openProtocol55:()=>{}};
const start=html.indexOf(baseline?'function renderFicha55(r,legacy)':'function renderSharedRoute57(r)');
const end=html.indexOf('/* DENGUE_REVIEW_20261224',start);
const helpers=baseline?'':html.slice(html.indexOf('function sharedRoute57('),html.indexOf('function reviewMatrixRows('));
vm.runInNewContext(helpers+html.slice(start,end),ctx);
if(baseline){
 for(const route of dup.filter(r=>r.name==='Dengue')){
  ctx.showIntegral(route);
  assert(root.textContent.includes(dengueOriginal));
 }
 console.log('CONTROL NEGATIVO: los tres ámbitos de Dengue muestran el mismo tratamiento real de la nota vigente; no se supone presente la ampliación 4.5 eliminada.');
 process.exit(0);
}
for(const route of dup){
 ctx.showIntegral(route);
 assert(root.textContent.includes(route.area+' · '+route.group));
 assert(root.textContent.includes('Sin ficha asignada a este ámbito'));
 assert(!root.textContent.includes(notes[route.name].therapy));
 assert(!root.textContent.includes('Ampliación farmacológica 4.5 (no validada)'));
 assert(!root.textContent.includes('EVALUACIÓN 4.6 SINTÉTICA'));
 assert(!root.textContent.includes('Abrir borrador de protocolo'));
 assert(root.textContent.includes('Referencias históricas por título'));
 // Direct rendering is gated too, even if a future caller bypasses showIntegral.
 ctx.renderFicha55(route,[]);
 assert(!root.textContent.includes(notes[route.name].therapy));
}
assert.equal(legacyCalls,0,'shared rows never enter any prior renderer');
const unique=rows.find(r=>r.name==='Bronquitis aguda');
notes[unique.name]={therapy:'TRATAMIENTO ÚNICO FICTICIO',sources:[]};
ctx.showIntegral(unique);
assert.equal(legacyCalls,1);
assert(root.textContent.includes('TRATAMIENTO ÚNICO FICTICIO'));
delete notes[unique.name];
assert.equal(JSON.stringify(notes),noteSnapshot,'source content unchanged');
assert.equal(ctx.sharedRoute57(rows,{...unique}),false);
assert.equal(ctx.sharedRoute57(rows,{...dup[0]}),true);
console.log('PASS: 16 rutas con 7 títulos compartidos, 94 identidades; nota Dengue real y demás controles sintéticos, sin tratamiento ni legado ambiguo, bibliografía no asignada y ruta única conservada. DOM simulado.');
