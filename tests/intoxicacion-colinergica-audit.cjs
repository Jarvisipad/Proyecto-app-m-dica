'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/intoxicacion-colinergica-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Intoxicaciones y exposiciones'&&r.name==='Intoxicación aguda').length,1);
a.equal(rows.filter(r=>r.name==='Intoxicación aguda').length,1);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| OC\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bOC\d\d\b/g)||[]];}));}
function contract(s){
 const e=parse(s);a.equal(e.size,27);
 const exact={OC01:['OC02'],OC02:['OC03','OC04','OC05'],OC03:[],OC04:['OC03','OC06'],OC05:['OC04','OC06'],OC06:['OC07'],OC07:['OC08','OC09','OC10'],OC08:['OC11','OC12'],OC09:['OC07','OC23','OC26'],OC10:['OC07','OC26'],OC11:['OC13','OC03'],OC12:['OC13','OC17','OC11'],OC13:['OC14','OC26'],OC14:['OC15'],OC15:['OC14','OC16','OC20','OC03'],OC16:['OC17','OC26'],OC17:['OC18','OC19','OC21'],OC18:['OC21','OC26'],OC19:['OC18','OC21','OC26'],OC20:['OC11','OC16','OC26'],OC21:['OC22'],OC22:['OC11','OC20','OC23'],OC23:['OC24','OC26'],OC24:['OC26','OC25','OC11'],OC25:['OC27','OC22','OC26'],OC26:[],OC27:[]};
 for(const [id,targets] of Object.entries(exact))a.deepEqual(e.get(id),targets,id);
 a.equal((s.match(/^\| OCI\d\d \|/gm)||[]).length,17);
 a.ok(!/^\| OP\d\d \|/m.test(s));
 const safeguards={
 OC02:'no retrasar soporte vital',OC03:'no interrumpir RCP por antídoto',OC04:'Evitar succinilcolina y mivacurio',OC06:'no esperar hasta observación tardía',OC09:'sin atropina profiláctica',OC13:'no aplicar tope de bradicardia ACLS',OC16:'dosis TOTAL de carga',OC17:'No retener oxima únicamente por clase desconocida',OC18:'no bolo IV de pralidoxima',OC19:'no oxima automática en carbamato confirmado',OC21:'sin retrasar tratamiento',OC23:'no carbón ni lavado rutinarios',OC25:'No alta automática por un reloj ni por colinesterasa'};
 for(const [id,phrase] of Object.entries(safeguards))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id+' '+phrase);
 a.ok(s.includes('tabla 12 imprime severa <75%'));a.ok(s.includes('No corregir silenciosamente signo'));
 a.ok(s.includes('no cuenta como ruta nueva'));a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [old,v] of [
 ['OC03 si paro; OC04 si pulso y amenaza ventilatoria; OC05 si pulso y ventilación suficiente.','OC04 si paro; OC03 si pulso y amenaza ventilatoria; OC05 si pulso y ventilación suficiente.'],
 ['OC14 si persisten signos muscarínicos y no hay toxicidad; OC16 si control; OC20 si toxicidad o deterioro; OC03 si paro.','OC16 si persisten signos muscarínicos y no hay toxicidad; OC14 si control; OC20 si toxicidad o deterioro; OC03 si paro.'],
 ['OC18 si organofosforado grave o inhibidor desconocido grave; OC19 si carbamato identificado; OC21 si sin indicación urgente de oxima.','OC19 si organofosforado grave o inhibidor desconocido grave; OC18 si carbamato identificado; OC21 si sin indicación urgente de oxima.'],
 ['OC18 si sospecha mixta/desconocida grave; OC21 si plan individual sin oxima; OC26 si requiere especialista.','OC21 si sospecha mixta/desconocida grave; OC18 si plan individual sin oxima; OC26 si requiere especialista.'],
 ['OC27 si disposición médica segura; OC22 si todavía requiere vigilancia; OC26 si falta capacidad.','OC26 si disposición médica segura; OC22 si todavía requiere vigilancia; OC27 si falta capacidad.']
]){const x=doc.replace(old,v);a.notEqual(x,doc);a.equal(count(x),count(doc));a.throws(()=>contract(x),a.AssertionError);}
for(const [x,y] of [['no interrumpir RCP por antídoto','interrumpir RCP por antídoto'],['no bolo IV de pralidoxima','bolo IV de pralidoxima'],['no oxima automática en carbamato confirmado','oxima automática en carbamato confirmado'],['No alta automática por un reloj ni por colinesterasa','Alta automática por un reloj o por colinesterasa']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
a.equal(1+2+4+8,15);a.equal(15*.1,1.5);a.equal(15*.2,3);a.equal(2/.4,5);a.equal(2/1,2);a.equal(1000/20,50);a.equal(2000/100,20);a.equal(100/(30/60),200);a.equal(100/(15/60),400);a.equal(Math.round(2000/30*10)/10,66.7);a.equal(Math.round(2000/15*10)/10,133.3);
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const al of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Intoxicación aguda',al,r,c);
 if(al==='yes')a.match(x,/traslado urgente/);else if(al!=='no')a.match(x,/gravedad pendiente/);else if(c!=='yes')a.match(x,/apoyo o remisión/);else if(r==='bad')a.match(x,/reevaluación urgente/);else if(r==='good')a.match(x,/no equivale a alta/);else a.match(x,/Reevaluación pendiente/);n++;
}
a.equal(n,27);
console.log('PASS colinérgicos: 27 nodos, 17 hallazgos, 5 sustituciones de destinos de igual recuento y 4 de seguridad, 11 conversiones, 27 casos sintéticos. No validación clínica.');
