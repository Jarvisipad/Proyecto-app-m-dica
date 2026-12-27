const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../index.html'),'utf8');
const line=html.match(/^function stroke24\(c\)\{[^\n]+\}$/m);
assert(line,'actual simulator implementation');
const stroke=vm.runInNewContext(line[0]+';stroke24');
const unstable='Estabilización y traslado urgente en paralelo.';
const hemorrhage='Ruta hemorrágica y apoyo neuroquirúrgico urgente.';
const missing='Activar código ACV y traslado para neuroimagen; no administrar trombolítico.';
const incomplete='Completar evaluación urgente; elegibilidad no confirmada.';
const evaluated='Valoración especializada de reperfusión; no autoriza trombólisis ni alta.';
// Existing five teaching cases plus the two contradictory cases found in HIC01.
for(const [name,input,expected] of [
 ['Sin tomografía',{},missing],
 ['Hemorragia confirmada',{imaging:true,bleed:true},hemorrhage],
 ['Isquemia evaluada',{imaging:true,bleed:false,glucose:true},evaluated],
 ['Inestabilidad',{unstable:true},unstable],
 ['Glucemia pendiente',{imaging:true,bleed:false},incomplete],
 ['Hemorragia declarada sin imagen',{bleed:true},missing],
 ['Hemorragia declarada con imagen negativa',{imaging:false,bleed:true},missing],
]) assert.equal(stroke(input),expected,name);
// Exhaust combinations with missing/incorrectly typed inputs; no implicit coercion.
const values=[undefined,false,true,null,0,1,'true','false'];
let tested=0;
for(const u of values)for(const i of values)for(const b of values)for(const g of values){
 const expected=u===true?unstable:i!==true?missing:b===true?hemorrhage:b!==false||g!==true?incomplete:evaluated;
 assert.equal(stroke({unstable:u,imaging:i,bleed:b,glucose:g}),expected,JSON.stringify([u,i,b,g]));
 tested++;
}
console.log('PASS: 7 explicit cases + '+tested+' input combinations; educational simulator only, no clinical validation.');
