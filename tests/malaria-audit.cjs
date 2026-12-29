'use strict';
// Ensayo sintético de trazabilidad; no ejecuta tratamiento ni valida clínicamente.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),h=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/malaria-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(h.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(r=>r.name==='Malaria'),[
 {area:'Urgencias',group:'Infecciones',name:'Malaria',draft:''},
 {area:'Consulta externa',group:'Infecciones y exposiciones',name:'Malaria',draft:''},
 {area:'Salud territorial',group:'Vectores',name:'Malaria',draft:''}
]);
const parse=d=>new Map(d.split('\n').filter(l=>/^\| ML\d\d \|/.test(l)).map(l=>{const a=l.split('|').slice(1,-1).map(x=>x.trim());return [a[0],(a[2].match(/\bML\d\d\b/g)||[])];}));
function contract(d){
 const e=parse(d);assert.equal(e.size,27);
 const fixed={ML02:['ML04','ML03'],ML03:['ML04','ML09','ML22'],ML05:['ML06','ML07','ML22'],ML09:['ML10','ML21'],ML10:['ML11','ML12','ML13','ML14','ML15','ML16'],ML12:['ML17','ML20'],ML16:['ML22'],ML17:['ML18','ML19'],ML19:['ML20','ML22'],ML23:[],ML25:['ML26'],ML26:['ML27'],ML27:[]};
 for(const [id,next] of Object.entries(fixed))assert.deepEqual(e.get(id),next,id);
 assert.match(d,/No iniciar ML01 en Salud territorial/);
 assert.match(d,/regreso al mismo nodo/);
 assert.match(d,/no bloque(ar|a) tratamiento sanguíneo/i);
}
contract(doc);
const bad1=doc.replace('ML18 si elegibilidad confirmada; ML19 si contraindicación, deficiencia o incertidumbre.','ML18 si elegibilidad confirmada; ML20 si contraindicación, deficiencia o incertidumbre.');
const bad2=doc.replace('ML27. |','ML06. |');
const bad3=doc.replace('ML04 si grave; ML09 si ausencia comprobada; ML22 si gravedad no establecida.','ML04 si grave; ML09 si ausencia comprobada; ML24 si gravedad no establecida.');
for(const bad of [bad1,bad2,bad3]){
 assert.notEqual(bad,doc);
 const count=d=>[...parse(d).values()].reduce((n,a)=>n+a.length,0);
 assert.equal(count(doc),count(bad));assert.throws(()=>contract(bad),assert.AssertionError);
}
assert.equal((doc.match(/^\| MAL\d\d \|/gm)||[]).length,18);
const fn=vm.runInNewContext(h.match(/function malaria30\(c\)\{[^\n]+\}/)[0]+';malaria30');
let cases=0;
for(const severe of [true,false,undefined])for(const confirmed of [true,false,undefined])for(const special of [true,false,undefined])for(const species of ['falciparum','vivax','mixta',undefined]){
 const out=fn({severe,confirmed,special,species});
 if(severe===true)assert.match(out,/Urgente:/);
 else if(severe!==false)assert.match(out,/Gravedad desconocida/);
 else if(confirmed!==true)assert.match(out,/Confirmación parasitológica pendiente/);
 else if(special!==false)assert.match(out,/Ruta especial/);
 else if(species==='falciparum')assert.match(out,/esquema nacional/);
 else if(species==='vivax')assert.match(out,/antirrecaída/);
 else assert.match(out,/Especie no definida/);
 cases++;
}
assert.equal(cases,108);
// Aritmética de referencias, no recomendador clínico.
assert.equal(60/(1+5),10);assert.equal(60/(1+2),20);
assert.equal(50*2.4,120);assert.equal(120/10,12);assert.equal(120/20,6);
assert.equal(4*6,24);assert.equal(4*10,40);
assert.equal(150*(4+4+2),1500);assert.equal(.25*14,3.5);assert.equal(.5*14,7);
assert.equal(1*7,7);assert.equal(.75*8,6);
console.log('PASS malaria: 3 identidades; 27 nodos, 18 hallazgos; 3 mutaciones de igual cantidad de enlaces rechazadas; 108 casos sintéticos de malaria30. No validación clínica.');
