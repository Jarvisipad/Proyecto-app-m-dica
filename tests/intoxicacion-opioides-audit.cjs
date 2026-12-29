'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/intoxicacion-opioides-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Intoxicaciones y exposiciones'&&r.name==='Intoxicación aguda').length,1);
a.equal(rows.filter(r=>r.name==='Intoxicación aguda').length,1);
a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Intoxicaciones y exposiciones'&&r.name==='Accidente ofídico').length,1);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| OP\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bOP\d\d\b/g)||[]];}));}
function contract(s){
 const e=parse(s);a.equal(e.size,26);
 const exact={OP01:['OP02'],OP02:['OP03','OP04','OP05'],OP03:[],OP04:['OP03','OP06'],OP05:['OP04','OP06','OP03'],OP06:['OP07','OP08','OP09','OP03'],OP07:['OP06','OP04'],OP08:['OP10','OP11','OP12','OP09'],OP09:['OP06','OP24','OP04'],OP10:['OP21','OP11','OP12'],OP11:['OP13'],OP12:['OP13','OP03','OP24'],OP13:['OP14','OP24'],OP14:['OP15'],OP15:['OP16','OP17','OP03'],OP16:['OP18','OP21','OP24'],OP17:['OP13','OP24','OP03'],OP18:['OP19','OP17','OP03'],OP19:['OP20','OP24'],OP20:['OP18','OP24','OP21'],OP21:['OP22','OP18','OP23','OP24'],OP22:['OP21','OP24'],OP23:['OP25','OP21','OP24'],OP24:[],OP25:['OP26','OP24'],OP26:[]};
 for(const [id,targets] of Object.entries(exact))a.deepEqual(e.get(id),targets,id);
 a.equal((s.match(/^\| OPI\d\d \|/gm)||[]).length,17);
 for(const phrase of ['sin interrumpir RCP','no demorarla por vía IV','no naloxona rutinaria para despertar','no administrar flumazenilo empírico','no usar combinación buprenorfina/naloxona como antídoto','no trasladar mL/h entre concentraciones','no carbón ni lavado rutinarios','No alta automática a las 4/6/12h','no extrapolar','no inyectar spray','no cuenta como ruta nueva'])a.ok(s.toLowerCase().includes(phrase.toLowerCase()),phrase);
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [old,v] of [
 ['OP03 si no se confirma pulso con respiración anormal; OP04 si pulso y respiración ineficaz; OP05 si pulso y respiración conservada.','OP04 si no se confirma pulso con respiración anormal; OP03 si pulso y respiración ineficaz; OP05 si pulso y respiración conservada.'],
 ['OP10 si ventilación suficiente; OP11 si depresión moderada con respiración espontánea; OP12 si apnea/periparo; OP09 si no puede clasificarse sin riesgo.','OP12 si ventilación suficiente; OP11 si depresión moderada con respiración espontánea; OP10 si apnea/periparo; OP09 si no puede clasificarse sin riesgo.'],
 ['OP14 si verificado y disponible; OP24 si no disponible/seguro, con ventilación mantenida.','OP24 si verificado y disponible; OP14 si no disponible/seguro, con ventilación mantenida.'],
 ['OP20 si todos verificados; OP24 si falta recurso.','OP24 si todos verificados; OP20 si falta recurso.'],
 ['OP25 si todos verificados; OP21 si vigilancia necesaria y disponible; OP24 si riesgo o recurso insuficiente.','OP24 si todos verificados; OP21 si vigilancia necesaria y disponible; OP25 si riesgo o recurso insuficiente.']
]){const x=doc.replace(old,v);a.notEqual(x,doc);a.equal(count(x),count(doc));a.throws(()=>contract(x),a.AssertionError);}
for(const [x,y] of [['sin interrumpir RCP','interrumpir RCP'],['no inyectar spray','inyectar spray'],['No alta automática a las 4/6/12h','Alta automática a las 4/6/12h']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
a.equal(400/10,40);a.equal(100/40,2.5);a.equal(200/40,5);a.equal(4*1000/40,100);a.equal(400*.6,240);a.equal(240/100,2.4);a.equal(2*1000/500,4);a.equal(240/4,60);a.equal(400+800+800+2000,4000);a.equal(4/0.1,40);
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const al of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Intoxicación aguda',al,r,c);
 if(al==='yes')a.match(x,/traslado urgente/);else if(al!=='no')a.match(x,/gravedad pendiente/);else if(c!=='yes')a.match(x,/apoyo o remisión/);else if(r==='bad')a.match(x,/reevaluación urgente/);else if(r==='good')a.match(x,/no equivale a alta/);else a.match(x,/Reevaluación pendiente/);n++;
}
a.equal(n,27);
console.log('PASS opioides: 26 nodos, 17 hallazgos, 5 sustituciones de destinos de igual recuento y 3 de seguridad, 10 conversiones y 27 casos sintéticos. No validación clínica.');
