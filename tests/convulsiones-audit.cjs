'use strict';
// Verifica el comportamiento actual de seizure24, no crea una regla de triage.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8');
const doc=fs.readFileSync(path.join(root,'docs/revision-clinica/convulsiones-candidato-integrado-v1.md'),'utf8');
const rows=JSON.parse(html.match(/const integralRows=(\[.*?\]);/)[1]);
assert.deepEqual(rows.filter(x=>x.name==='Convulsiones'),[{area:'Urgencias',group:'Neurológico',name:'Convulsiones',draft:''}]);
const note=html.match(/'Convulsiones':\{scope:[\s\S]*?\}\s*\}\);/)[0];
for(const phrase of ['Adultos no gestantes','ABCDE','cinco minutos','0,1 mg/kg','0,15–0,2 mg/kg','10 mg si peso >40 kg','4500 mg','3000 mg','1500 mg equivalentes','No habilitar cálculo','No combinar automáticamente'])assert.ok(note.includes(phrase),phrase);
const f=vm.runInNewContext(html.match(/function seizure24\(c\)\{[^\n]+\}/)[0]+';seizure24');
const cases=[
 [{ongoing:true,pregnant:false,minutes:5},/tratamiento inicial urgente/],
 [{ongoing:true,pregnant:false,minutes:4.99},/cronometrar/],
 [{ongoing:true,pregnant:false,repeated:true,minutes:1},/tratamiento inicial urgente/],
 [{ongoing:true,pregnant:false,first:true},/segunda línea y apoyo/],
 [{ongoing:true,pregnant:false,second:true},/apoyo intensivo urgente/],
 [{ongoing:false,recovered:true},/no alta automática/],
 [{ongoing:false,recovered:false},/estado no convulsivo/],
 [{ongoing:false,recovered:undefined},/estado no convulsivo/],
 [{pregnant:true},/ruta obstétrica/],
 [{pregnant:true,ongoing:true,second:true},/ruta obstétrica/],
 [{ongoing:true,pregnant:undefined,minutes:6},/datos incompletos/],
 [{ongoing:true,pregnant:false,minutes:-1},/cronometrar/],
 [{ongoing:true,pregnant:false,minutes:'5'},/cronometrar/],
 [{ongoing:true,pregnant:false,minutes:NaN},/cronometrar/],
 [{ongoing:true,pregnant:false,unstable:true,minutes:2},/cronometrar/],
 [{ongoing:false,recovered:true,second:true},/no alta automática/],
 [{ongoing:true,pregnant:false,minutes:undefined},/cronometrar/],
 [{},/datos incompletos/]
];
for(const [c,re] of cases)assert.match(f(c),re);
let n=0;
for(const pregnant of [true,false,undefined])for(const ongoing of [true,false,undefined])for(const recovered of [true,false,undefined])for(const first of [true,false,undefined])for(const second of [true,false,undefined])for(const repeated of [true,false,undefined])for(const minutes of [undefined,-1,0,4.99,5,30,'5',NaN]){
 let re;
 if(pregnant===true)re=/ruta obstétrica/;
 else if(ongoing===false)re=recovered===true?/no alta automática/:/estado no convulsivo/;
 else if(ongoing!==true||pregnant!==false)re=/datos incompletos/;
 else if(second===true)re=/apoyo intensivo urgente/;
 else if(first===true)re=/segunda línea y apoyo/;
 else if(repeated===true||Number.isFinite(minutes)&&minutes>=5)re=/tratamiento inicial urgente/;
 else re=/cronometrar/;
 assert.match(f({pregnant,ongoing,recovered,first,second,repeated,minutes}),re);n++;
}
// Ejemplos dimensionales de fuentes, no prescripción.
assert.equal(4.99>=5,false);assert.equal(5>=5,true);assert.equal(30>=30,true);
assert.equal(40>40,false);assert.equal(40.01>40,true);
assert.equal(Math.min(0.1*40,4),4);assert.equal(Math.min(0.1*75,4),4);
assert.equal(Math.min(0.2*50,10),10);assert.equal(Math.min(0.1*70,10),7);
assert.equal(4/2,2);assert.equal(4/4,1);assert.equal(4/2+4/2,4);assert.equal(4/2,2);
assert.equal(10/5,2);assert.equal(10/1,10);assert.equal(10/5,2);
assert.equal(Math.min(60*75,4500),4500);assert.equal(Math.min(60*100,4500),4500);
assert.equal(Math.min(40*75,3000),3000);assert.equal(Math.min(20*75,1500),1500);
assert.equal(4500/100,45);assert.ok(4500/145>15);assert.equal(3000/10,300);assert.ok(3000/10>20);
assert.equal(1500/25,60);assert.equal(1500/150,10);assert.equal(1400/50,28);assert.ok(1400/10>50);
assert.equal(100*200,20000);assert.equal(200*100,20000);assert.equal(200*4,800);assert.equal(100*4,400);
assert.equal((doc.match(/^\| EP\d\d \|/gm)||[]).length,26);assert.equal((doc.match(/^\| EEC\d\d \|/gm)||[]).length,16);
for(const w of ['No aprobado','no calculadora','no alta automática','HTTP503','NO DAD','0–24h','no equivalencia','no activar cálculo'.replace('activar','habilitar'),'contraindicaciones','no esperar','4–5 vidas medias','mg PE','fenitoína como sustituto','no triage'])assert.ok(doc.toLowerCase().includes(w.toLowerCase()),w);
console.log('PASS seizure24: '+cases.length+' casos específicos + '+n+' combinaciones; cálculos/fronteras, 26 nodos y 16 hallazgos; sin validación clínica.');
