const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const html = fs.readFileSync(process.argv[2] || path.join(__dirname,'../index.html'),'utf8');
const candidate = fs.readFileSync(path.join(__dirname,'../docs/revision-clinica/hipercalemia-candidato-integrado-v1.md'),'utf8');
function declaration(name) {
 const m = new RegExp('const '+name+'\\s*=\\s*').exec(html);
 assert(m,name);
 const end = html.indexOf(';\n',m.index);
 return html.slice(m.index,end+1);
}
const c = vm.runInNewContext([declaration('batch40'),declaration('batch41'),declaration('batch42'),declaration('related44'),'({batch40,batch41,batch42,related44})'].join('\n'));
const actual = {...c.batch41.Hipercalemia,...c.batch42.Hipercalemia};
assert.match(actual.decision,/5,5–5,9.*6,0–6,4.*≥6,5/);
assert.match(actual.therapy,/10 unidades IV con 25 g/);
assert.doesNotMatch(actual.therapy,/15–30 min/); // gap at audited baseline, not a corrected runtime
assert.match(actual.therapy,/preparación y dosis de calcio pendientes/);
assert.match(actual.follow,/al menos 6 h/);
assert.match(c.batch40['Alteraciones de electrolitos'].decision,/hipocalemia/);
assert.ok(c.related44['Alteraciones de electrolitos'].includes('Hipercalemia'));
assert.ok(c.related44['Alteraciones de electrolitos'].includes('Hipocalemia'));
assert.match(html,/for\(const name of \['Hipercalemia','Hipocalemia'\]\).*area:'Urgencias',group:'Endocrino y metabólico'/);
assert.match(candidate,/Urgencias \/ Endocrino y metabólico \/ Hipercalemia/);
assert.equal([...candidate.matchAll(/^\| HK-\d\d \|/gm)].length,12);
assert.equal([...candidate.matchAll(/^\d+\. \*\*/gm)].length,20);
// Arithmetic/boundary controls only: not a clinical decision engine.
function label(k){return k>=6.5?'grave':k>=6?'moderada':k>=5.5?'leve':'fuera';}
for(const [k,e] of [[5.49,'fuera'],[5.5,'leve'],[5.99,'leve'],[6,'moderada'],[6.49,'moderada'],[6.5,'grave']]) assert.equal(label(k),e);
for(const [v,p] of [[250,10],[125,20],[50,50]]) assert.equal(v*p/100,25);
assert.equal(50*5*10/100,25);
assert.equal(10/100,0.1);
assert.equal(10/5,2);
assert.equal(20/5,4);
assert.equal(125<126,true); assert.equal(126<126,false);
assert.match(candidate,/no bolo IV directo/i);
assert.match(candidate,/30,60,90,120,180,240,300,360 min/);
assert.match(candidate,/no uso como tratamiento de emergencia amenazante/);
assert.match(candidate,/0 cierres nuevos/);
console.log('PASS: 12 hallazgos, 20 nodos; texto actual y navegación auditados; controles de límites y aritmética sintéticos, no implementación ni validación clínica.');
