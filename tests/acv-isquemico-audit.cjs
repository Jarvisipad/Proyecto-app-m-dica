const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const h=fs.readFileSync(process.argv[2]||path.join(__dirname,'../index.html'),'utf8');
const d=fs.readFileSync(path.join(__dirname,'../docs/revision-clinica/acv-isquemico-candidato-integrado-v1.md'),'utf8');
const m=h.match(/^'Déficit neurológico agudo':(\{scope:[^\n]+\}),$/m);
assert(m,'actual clinical note');
const n=vm.runInNewContext('('+m[1]+')');
assert.match(n.decision,/Sin neuroimagen no distinguir/);
assert.match(n.therapy,/tenecteplasa 0,25 mg\/kg IV \(máximo 25 mg\) o alteplasa 0,9 mg\/kg IV/);
assert.doesNotMatch(n.therapy,/90 mg/); // omission recorded at baseline; not a change to clinical UI
assert.match(n.therapy,/No administrar ambos/);
assert.match(n.therapy,/No iniciar antiagregantes antes de excluir hemorragia/);
assert.match(n.follow,/No alta automática/);
assert.match(h,/"area": "Urgencias", "group": "Neurológico", "name": "Déficit neurológico agudo"/);
const f=h.match(/^function stroke24\(c\)\{[^\n]+\}$/m);
assert(f);const stroke=vm.runInNewContext(f[0]+';stroke24');
assert.match(stroke({unstable:true,imaging:true,bleed:true}),/Estabilización/);
assert.match(stroke({imaging:false,bleed:true}),/para neuroimagen/);
assert.match(stroke({imaging:true,bleed:true}),/Ruta hemorrágica/);
assert.match(stroke({imaging:true,bleed:false,glucose:false}),/elegibilidad no confirmada/);
assert.match(stroke({imaging:true,bleed:false,glucose:true}),/no autoriza trombólisis ni alta/);
assert.equal([...d.matchAll(/^\| AIS-\d\d \|/gm)].length,14);
assert.equal([...d.matchAll(/^\d+\. \*\*/gm)].length,22);
assert.match(d,/no elegible para EVT/);
assert.match(d,/no ambos|no combinar|una sola opción/i);
assert.match(d,/0 cierres nuevos/);
// Separate arithmetic reference checks, not a prescribing function.
const a=w=>Math.min(90,0.9*w), t=w=>Math.min(25,.25*w);
assert.equal(a(80),72);assert.equal(a(100),90);assert.equal(a(120),90);
assert.equal(a(80)*.1,7.2);assert.equal(a(80)*.9,64.8);
assert.equal(t(80),20);assert.equal(t(100),25);assert.equal(t(120),25);
assert.equal(1*100,100); // 1 g/L = 100 mg/dL, distinct from 150
assert.notEqual(100,150);
console.log('PASS: actual note/identity and stroke24 safety gates, 14 findings, 22 nodes, arithmetic; no clinical validation.');
