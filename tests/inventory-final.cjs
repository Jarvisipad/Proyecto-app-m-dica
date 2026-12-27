const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../index.html'),'utf8');
const baseline=process.argv.includes('--baseline');
const declaration=name=>{
 const start=html.indexOf('const '+name+'='),end=html.indexOf(';\n',start);
 assert(start>=0&&end>start,name);return html.slice(start,end+1);
};
const line=prefix=>{const start=html.indexOf(prefix),end=html.indexOf('\n',start);assert(start>=0&&end>start,prefix);return html.slice(start,end);};
const section=(a,b)=>{const start=html.indexOf(a),end=html.indexOf(b,start);assert(start>=0&&end>start,a);return html.slice(start,end);};
const helpers=section('function sharedRoute57(', 'function reviewMatrixRows(');
const coverage=section('function coverage(r)', 'const audit=');
const inventory=line('function inventory28(');
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.style={};}
 append(...items){this.children.push(...items);}
 replaceChildren(...items){this.children=items;}
 scrollIntoView(){}
}
const panel=new Element('details'),banner=new Element('p'),detail=new Element('div');
let selected=null;
const ctx={Option:function(){},$:id=>id==='intdetail'?detail:{add(){}},document:{createElement:tag=>new Element(tag)},panel28:panel,audit27:banner,showIntegral:r=>{selected=r;}};
vm.createContext(ctx);
const run=s=>vm.runInContext(s,ctx);
run([...['protocolCatalog','cvDrafts','cvQueue','newDrafts','integralRows','extraRows','clinicalNotes'].map(declaration),
 line('for(const [id,name] of cvQueue)'),line('for(const [id,sections] of Object.entries(newDrafts))'),
 line('integralRows.push(...extraRows)'),
 section('for(const [id,p] of Object.entries(protocolCatalog)){\n if(!integralRows.some','function coverage(r)'),
 helpers,coverage,inventory].join('\n'));
// All earlier note additions before panel creation; reconstruct actual assignments in source order.
for(const name of ['traumaTherapy25','traumaSource25','pedSource26'])run(declaration(name));
for(const m of html.matchAll(/^Object\.assign\(clinicalNotes,\{[\s\S]*?\}\);/gm))run(m[0]);
const early=run('integralRows.length');
for(const prefix of ["clinicalNotes['Dengue']=", "clinicalNotes['Malaria']=", "clinicalNotes['Leptospirosis']=", "clinicalNotes['Chikunguña']="])run(line(prefix));
for(const name of ['batch40','batch41'])run(declaration(name));
run(line('const added40=[];'));
run(line("if(!integralRows.some(r=>r.name==='Pielonefritis'))"));
run(line('for(const [name,n] of Object.entries(batch41))'));
run(line("for(const name of ['Hipercalemia','Hipocalemia'])"));
const rows=run('integralRows'),status=run('integralRows.map(coverage)');
const key=r=>JSON.stringify([r.area,r.group,r.name]);
assert.equal(rows.length,94);
assert.equal(new Set(rows.map(key)).size,94);
assert(early<rows.length,'panel originally built before entire catalog');
const pain=rows.find(r=>r.name==='Dolor torácico'&&r.area==='Urgencias'&&r.group==='Cardiovascular');
assert(pain);
const painStatus=ctx.coverage(pain);
if(baseline){
 assert.equal(painStatus,'Borrador cardiovascular');
 assert(!html.includes('refreshInventory28();'));
 console.log('CONTROL NEGATIVO: panel anterior construido con '+early+' entradas frente a '+rows.length+' definitivas; Dolor torácico mal contado como borrador cardiovascular específico.');
 process.exit(0);
}
assert.equal(painStatus,'Estructura vinculada');
assert(html.lastIndexOf('refreshInventory28();')>html.lastIndexOf("clinicalNotes['Dengue']="));
run(section('function refreshInventory28(){','// v2.9:'));
run('refreshInventory28();');
const groups=panel.children.filter(x=>x.tag==='details'),buttons=groups.flatMap(g=>g.children.filter(x=>x.tag==='button'));
assert.equal(buttons.length,94);
assert.match(banner.textContent,/94 entradas/);
const expectedCounts={partial:0,linked:0,missing:0};
for(const s of status)expectedCounts[s==='Ficha terapeutica parcial'||s==='Borrador cardiovascular'?'partial':s==='Estructura vinculada'?'linked':'missing']++;
assert.equal(panel.children[2].textContent,`94 entradas: ${expectedCounts.partial} con ficha o borrador, ${expectedCounts.linked} vinculadas, ${expectedCounts.missing} sin contenido específico. 0 aprobadas.`);
const visited=[];
for(const group of groups){
 const labels=group.children[0].textContent;
 for(const b of group.children.slice(1)){
  b.onclick();assert(selected);visited.push(key(selected));
  assert(labels.startsWith(selected.area+' / '+selected.group+': '));
  assert.equal(b.textContent,selected.name+' — '+ctx.coverage(selected));
 }
}
assert.deepEqual(visited.sort(),Array.from(rows,key).sort());
assert(visited.some(k=>k.includes('Hipercalemia')));
assert(visited.some(k=>k.includes('Hipocalemia')));
assert(visited.some(k=>k.includes('Pielonefritis')));
assert.equal(buttons.filter(b=>b.textContent.startsWith('Dengue — Sin contenido especifico')).length,3);
run('refreshInventory28();');
assert.equal(panel.children.filter(x=>x.tag==='details').flatMap(g=>g.children.filter(x=>x.tag==='button')).length,94,'refresh idempotent');
console.log('PASS: 94 botones y destinos exactos, 7 títulos compartidos, recuento reconciliado '+JSON.stringify(expectedCounts)+', vínculo cardiovascular no específico, cero aprobaciones; DOM simulado.');
