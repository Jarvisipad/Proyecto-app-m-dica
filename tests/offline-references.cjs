const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const dir=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const helpers=html.slice(html.indexOf('function sharedRoute57('),html.indexOf('function reviewMatrixRows('));
class Element{
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={};this.events={};this.attrs={};this.hidden=true;this.value='';this.text='';}
  append(...items){this.children.push(...items);}
  replaceChildren(){this.children=[];this.text='';}
  set textContent(value){this.text=String(value);this.children=[];}
  get textContent(){return this.text+this.children.map(x=>x.textContent).join('');}
  get childElementCount(){return this.children.length;}
  addEventListener(type,listener){(this.events[type]??=[]).push(listener);}
  setAttribute(k,v){this.attrs[k]=v;}
  focus(){}
  scrollIntoView(){}
  fire(type){let prevented=false;for(const listener of this.events[type]??[])listener({preventDefault(){prevented=true;}});return prevented;}
}
const find=(root,tag)=>[...(root.tagName===tag?[root]:[]),...root.children.flatMap(c=>find(c,tag))];
const nodes=new Map();
const by=id=>{if(!nodes.has(id))nodes.set(id,new Element('div'));return nodes.get(id);};
const window=new Element('window');
const storage=new Map([['app-medica-copia-educativa-v1',String(Date.now())]]);
const cdc='https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html';
const rows=[{name:'Ruta ficticia',area:'Pruebas',group:'Pruebas'}];
const navigator={onLine:false};
const records={'Ruta ficticia':{
  assessment:'Valoración ficticia',sources:[['CDC 2024',cdc],['Fuente sin URL válida','javascript:alert(1)'],['Fuente vacía',''], 'Referencia textual',null,['Fuente con credenciales','https://u:p@example.invalid/'],['Fuente HTTP','http://example.invalid/referencia']]
}};
const context={document:{getElementById:by,createElement:tag=>new Element(tag)},navigator,window,
 localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
 setTimeout:()=>1,clearTimeout:()=>{},URL,clinicalNotes:records,integralRows:rows,
 search44:()=>rows,normIntegral:x=>x};
by('offlineCacheStatus').dataset.ready='true';
vm.runInNewContext(helpers+fs.readFileSync(path.join(dir,'offline-education.js'),'utf8'),context);
by('offlineOpen').fire('click');
find(by('offlineList'),'button')[0].fire('click');
const detail=by('offlineDetail');
const links=find(detail,'a');
assert.equal(links.length,2,'only valid HTTP(S) URLs are links');
assert.equal(links[0].href,cdc);
assert.equal(links[0].textContent,cdc,'URL must remain visible and copyable offline');
assert.equal(links[0].target,'_blank');
assert.match(links[0].rel,/noopener/);
assert.equal(links[1].href,'http://example.invalid/referencia');
assert.match(detail.textContent,/Fuente sin URL válida/);
assert.match(detail.textContent,/Referencia textual/);
assert.match(detail.textContent,/Valoración ficticia/);
assert.equal(links[0].fire('click'),true,'offline link must not navigate');
assert.match(detail.textContent,/conexión/);
navigator.onLine=true;
assert.equal(links[0].fire('click'),false,'reconnected link can be opened manually');
// Two routes with identical titles are exclusively an unassigned reference view.
rows.push({name:'Ruta ficticia',area:'Otra área',group:'Pruebas'});
records['Ruta ficticia'].therapy='TRATAMIENTO SINTÉTICO NO ASIGNADO';
by('offlineSearch').fire('input');
const duplicateButtons=find(by('offlineList'),'button');
assert.equal(duplicateButtons.length,2);
assert.match(by('offlineCount').textContent,/0 con ficha/);
for(const b of duplicateButtons){
 b.fire('click');
 assert.match(detail.textContent,/Sin ficha asignada a este ámbito/);
 assert.match(detail.textContent,/Referencias históricas por título/);
 assert(!detail.textContent.includes('TRATAMIENTO SINTÉTICO NO ASIGNADO'));
 assert(!detail.textContent.includes('Valoración ficticia'));
 assert.equal(find(detail,'a').length,2);
}
by('offlineClose').fire('click');
assert.equal(detail.children.length,0,'closing clears the detail');
console.log('PASS: referencias visibles, URLs válidas, bloqueo sin conexión, apertura manual y cierre; DOM simulado.');
