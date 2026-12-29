'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/fiebre-aguda-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
for(const [area,group,name] of [['Urgencias','Infecciones','Fiebre aguda'],['Urgencias','Pediatría','Fiebre en niños'],['Urgencias','Infecciones','Sepsis'],['Urgencias','Protocolos adicionales','Sepsis y choque'],['Urgencias','Infecciones','Dengue'],['Urgencias','Infecciones','Malaria'],['Salud territorial','Vectores','Fiebre amarilla'],['Salud territorial','Zoonosis y exposiciones','Leptospirosis'],['Urgencias','Respiratorio','Neumonía adquirida en la comunidad'],['Urgencias','Protocolos adicionales','Infección de vías urinarias']])a.equal(rows.filter(r=>r.area===area&&r.group===group&&r.name===name).length,1,area+'/'+group+'/'+name);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| FE\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bFE\d\d\b/g)||[]];}));}
function contract(s){
 const e=parse(s);a.equal(e.size,28);
 const exact={FE01:['FE02'],FE02:['FE03','FE04'],FE03:['FE08','FE27'],FE04:['FE05','FE06'],FE05:['FE08','FE27','FE06'],FE06:['FE07'],FE07:['FE08','FE10','FE09'],FE08:['FE27'],FE09:['FE11','FE12','FE13','FE26'],FE10:['FE27'],FE11:['FE08','FE12','FE13','FE27'],FE12:['FE22','FE27'],FE13:['FE14','FE15','FE18','FE19'],FE14:['FE27','FE22','FE15','FE26'],FE15:['FE16','FE17','FE18','FE27'],FE16:['FE27','FE22','FE17'],FE17:['FE20','FE21','FE18','FE27'],FE18:['FE12','FE19','FE27'],FE19:['FE11','FE22','FE26'],FE20:['FE27'],FE21:['FE27','FE22'],FE22:['FE23','FE26'],FE23:['FE24'],FE24:['FE03','FE11','FE26','FE25'],FE25:['FE28','FE24','FE27'],FE26:['FE24','FE27'],FE27:[],FE28:[]};
 for(const [id,targets] of Object.entries(exact))a.deepEqual(e.get(id),targets,id);
 a.equal((s.match(/^\| FEI\d\d \|/gm)||[]).length,18);
 for(const [id,phrase] of Object.entries({FE02:'No esperar una temperatura umbral',FE05:'no esperar hemograma si alta sospecha',FE08:'sin demorar antibiótico o traslado',FE10:'No retrasar antibiótico por PL',FE11:'sin esperar el plazo si empeora',FE14:'No descartar por una prueba negativa temprana',FE16:'No dar AINE/ASA ante arbovirosis sospechada',FE17:'No exigir ictericia en zona de circulación activa',FE19:'sin antibiótico automático',FE20:'Aviso superinmediato',FE21:'aun sin ELISA/MAT definitivas',FE23:'No utilizar 8 g/día',FE24:'no descarta sepsis ni dengue grave',FE26:'nunca considerar una casilla vacía como normal',FEI11:'Definición de vigilancia no es puerta de tratamiento',FEI14:'No activar 8 g/día'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id+' '+phrase);
 a.ok(s.includes('no cuenta como ruta nueva')||s.includes('No cuenta como ruta nueva'));a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [old,v] of [
 ['FE03 si amenaza vital; FE04 si estable.','FE04 si amenaza vital; FE03 si estable.'],
 ['FE08 si alta probabilidad/deterioro; FE12 si foco claro y no sepsis; FE13 si baja probabilidad tras evaluación; FE27 si persiste sospecha o no hay capacidad, con terapia según valoración.','FE13 si alta probabilidad/deterioro; FE12 si foco claro y no sepsis; FE08 si baja probabilidad tras evaluación; FE27 si persiste sospecha o no hay capacidad, con terapia según valoración.'],
 ['FE27 si grave o prueba oportuna no disponible; FE22 si confirmado y plan según Urgencias / Infecciones / Malaria; FE15 si resultado negativo evaluado, con plan para descartar malaria persistente antes de disposición; FE26 si riesgo no resuelto.','FE22 si grave o prueba oportuna no disponible; FE27 si confirmado y plan según Urgencias / Infecciones / Malaria; FE15 si resultado negativo evaluado, con plan para descartar malaria persistente antes de disposición; FE26 si riesgo no resuelto.'],
 ['FE20 si fiebre amarilla posible; FE21 si leptospirosis posible; FE18 si ninguna tras reevaluar; FE27 si gravedad o coinfección requiere capacidad superior.','FE21 si fiebre amarilla posible; FE20 si leptospirosis posible; FE18 si ninguna tras reevaluar; FE27 si gravedad o coinfección requiere capacidad superior.'],
 ['FE28 si disposición médica segura; FE24 si requiere observación; FE27 si falta seguimiento seguro.','FE27 si disposición médica segura; FE24 si requiere observación; FE28 si falta seguimiento seguro.']
]){const x=doc.replace(old,v);a.notEqual(x,doc);a.equal(count(x),count(doc));a.throws(()=>contract(x),a.AssertionError);}
for(const [x,y] of [['No retrasar antibiótico por PL','Retrasar antibiótico por PL'],['No descartar por una prueba negativa temprana','Descartar por una prueba negativa temprana'],['No dar AINE/ASA ante arbovirosis sospechada','Dar AINE/ASA ante arbovirosis sospechada'],['No activar 8 g/día','Activar 8 g/día'],['Definición de vigilancia no es puerta de tratamiento','Definición de vigilancia es puerta de tratamiento']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const al of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Fiebre aguda',al,r,c);
 if(al==='yes')a.match(x,/traslado urgente/);else if(al!=='no')a.match(x,/gravedad pendiente/);else if(c!=='yes')a.match(x,/apoyo o remisión/);else if(r==='bad')a.match(x,/reevaluación urgente/);else if(r==='good')a.match(x,/no equivale a alta/);else a.match(x,/Reevaluación pendiente/);n++;
}
a.equal(n,27);
console.log('PASS fiebre aguda: 28 nodos, 18 hallazgos, 5 sustituciones de destinos de igual recuento, 5 mutaciones de seguridad, 27 casos sintéticos. No validación clínica.');
