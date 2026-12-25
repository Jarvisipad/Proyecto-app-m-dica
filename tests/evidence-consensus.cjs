const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const select=html.match(/<select id="type15">([\s\S]*?)<\/select>/)[1];
const options=[...select.matchAll(/<option value="([^"]*)">([^<]*)<\/option>/g)].map(m=>({value:m[1],textContent:m[2]}));
assert.equal(options.find(x=>x.value==='consensus statement[pt]')?.textContent,'Consenso','PubMed consensus is a distinct publication type');
assert.equal(options.find(x=>x.value==='guideline[pt]')?.textContent,'Guía');
const code=html.slice(html.indexOf('const publicationCalendar15='),html.indexOf('// v1.6: biblioteca educativa'));
const saveCode=html.slice(html.indexOf("const key16='proyecto-app-literature-v16'"),html.indexOf("const manifest=document.createElement('section')"));
const events={},store=new Map();
let now='2027-01-01T04:59:59Z',opened=[];
class FixedDate extends Date{constructor(...args){super(...(args.length?args:[now]));}}
function setup(){
  const year={value:'2024',max:'',addEventListener(){}};
  const type={value:'',options};
  const term={value:'hyperglycemic hyperosmolar state'};
  const form={elements:{term},addEventListener(e,fn){events[e]=fn;},reportValidity(){return !year.value||(+year.value>=1900&&+year.value<=+year.max);}};
  const list={children:[],replaceChildren(){this.children=[];},append(x){this.children.push(x);}};
  const elements={year15:year,type15:type,pub15:form,saved16:list,save16:{},saveStatus16:{}};
  const context={Intl,Date:FixedDate,URLSearchParams,window:{open:url=>opened.push(new URL(url).searchParams.get('term'))},
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
    document:{getElementById:id=>elements[id],addEventListener(){},createElement:()=>({children:[],append(...x){this.children.push(...x);}})}};
  vm.runInNewContext(code+saveCode,context);
  return {year,type,term,form,list,save:()=>elements.save16.onclick(),submit:()=>{events.submit({preventDefault(){},target:form});return opened.at(-1);}};
}
let x=setup();
assert.equal(x.year.max,'2026','Bogotá year still 2026 before midnight');
x.type.value='consensus statement[pt]';
assert.equal(x.submit(),'hyperglycemic hyperosmolar state AND consensus statement[pt] AND 2024/01/01:2026/12/31[dp]');
x.save();
x.type.value='guideline[pt]';
assert.equal(x.submit(),'hyperglycemic hyperosmolar state AND guideline[pt] AND 2024/01/01:2026/12/31[dp]');
x.save();
assert.equal(x.list.children.length,2);
assert.match(x.list.children[0].children[0].textContent,/Guía$/);
assert.match(x.list.children[1].children[0].textContent,/Consenso$/);
x=setup(); // new simulated page loads the exact stored type
x.list.children[1].children[0].onclick();
assert.equal(x.type.value,'consensus statement[pt]');
now='2027-01-01T05:00:00Z';
assert.equal(x.submit(),'hyperglycemic hyperosmolar state AND consensus statement[pt] AND 2024/01/01:2027/01/01[dp]');
assert.equal(x.year.max,'2027');
x.year.value='2028';let count=opened.length;x.submit();assert.equal(opened.length,count,'future year rejected');
x.year.value='';assert.equal(x.submit(),'hyperglycemic hyperosmolar state AND consensus statement[pt]');
x.type.value='';assert.equal(x.submit(),'hyperglycemic hyperosmolar state');
x.list.children[0].children[1].onclick();assert.equal(x.list.children.length,1);
assert.equal(JSON.parse(store.get('proyecto-app-literature-v16'))[0].type,'consensus statement[pt]');
console.log('PASS: opción Consenso, consulta exacta, guía separada, guardado y reapertura, Bogotá, fecha futura, sin fecha y eliminación. DOM simulado.');
