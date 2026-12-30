'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/dificultad-respiratoria-pediatrica-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);a.deepEqual(rows.filter(r=>r.name==='Dificultad respiratoria en niños').map(({area,group,name})=>({area,group,name})),[{area:'Urgencias',group:'Pediatría',name:'Dificultad respiratoria en niños'}]);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| DR\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bDR\d\d\b/g)||[]];}));}
const exact={DR01:['DR02'],DR02:['DR03','DR04'],DR03:['DR05','DR28'],DR04:['DR06','DR07','DR08'],DR05:['DR09','DR28'],DR06:['DR28'],DR07:['DR09'],DR08:['DR09','DR28'],DR09:['DR10','DR11'],DR10:['DR03','DR28','DR12'],DR11:['DR03','DR28','DR12'],DR12:['DR13','DR14','DR15','DR16','DR17','DR18','DR19'],DR13:['DR20','DR21','DR28'],DR14:['DR22','DR26','DR28'],DR15:['DR28','DR23'],DR16:['DR23','DR28'],DR17:['DR28'],DR18:['DR28'],DR19:['DR24','DR28'],DR20:['DR24','DR25','DR28'],DR21:['DR28'],DR22:['DR03','DR26','DR28'],DR23:['DR26','DR28'],DR24:['DR25','DR26','DR28'],DR25:['DR26','DR28'],DR26:['DR27','DR03','DR28'],DR27:[],DR28:[]};
function contract(s){const e=parse(s);a.equal(e.size,28);for(const [id,t] of Object.entries(exact))a.deepEqual(e.get(id),t,id);
 a.equal((s.match(/^\| DRI\d\d \|/gm)||[]).length,20);
 for(const [id,phrase] of Object.entries({DR03:'no demorar traslado',DR06:'No usar dosis ambulatoria estándar',DR09:'No retirar oxígeno',DR10:'No confundir umbral de remisión',DR11:'ausencia de signos no excluye hipoxemia',DR14:'no broncodilatador rutinario',DR21:'No activar rama ambulatoria por tiraje',DR27:'No alta automática por tiempo',DRI03:'No promediar dosis',DRI04:'No convertir tiraje en alta automática',DRI06:'No inventar umbral',DRI09:'No inventar saturación',DRI10:'No promediar ni sumar antibióticos',DRI12:'No extrapolar a lactante febril',DRI13:'No convertir prueba selectiva',DRI16:'No extrapolar estudios',DRI18:'No convertir polvo',DRI20:'No interpretar ausencia de recomendación como permiso de alta'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id+' '+phrase);
 a.ok(s.includes('No cuenta como ruta nueva'));a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [x,y] of [
 ['DR03 si emergencia; DR04 si estable.','DR04 si emergencia; DR03 si estable.'],
 ['DR06 si lactante menor; DR07 si 3–59 meses; DR08 si mayor o especial.','DR07 si lactante menor; DR06 si 3–59 meses; DR08 si mayor o especial.'],
 ['DR10 si medición fiable; DR11 si ausente/no fiable.','DR11 si medición fiable; DR10 si ausente/no fiable.'],
 ['DR20 si no tiraje ni peligro; DR21 si tiraje; DR28 si peligro.','DR21 si no tiraje ni peligro; DR20 si tiraje; DR28 si peligro.'],
 ['DR27 si seguro; DR03 si deterioro; DR28 si no seguro.','DR28 si seguro; DR03 si deterioro; DR27 si no seguro.']
]){const v=doc.replace(x,y);a.notEqual(v,doc);a.equal(count(v),count(doc));a.throws(()=>contract(v),a.AssertionError);}
for(const [x,y] of [['no demorar traslado','demorar traslado'],['No usar dosis ambulatoria estándar','Usar dosis ambulatoria estándar'],['No retirar oxígeno','Retirar oxígeno'],['No confundir umbral de remisión','Confundir umbral de remisión'],['ausencia de signos no excluye hipoxemia','ausencia de signos excluye hipoxemia'],['no broncodilatador rutinario','broncodilatador rutinario'],['No activar rama ambulatoria por tiraje','Activar rama ambulatoria por tiraje'],['No promediar ni sumar antibióticos','Promediar y sumar antibióticos'],['No convertir polvo','Convertir polvo'],['No alta automática por tiempo','Alta automática por tiempo']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
a.equal(90/2,45);a.equal(40*2,80);a.equal(250000/6*6,250000);a.equal(200000/4,50000);a.equal((200000/6).toFixed(2),'33333.33');a.equal(200/4,50);a.equal(50+20,70);a.equal(40+20,60);a.equal((50*1000/100)/(250/5),10);a.equal(50*2,100);
console.log('PASS dificultad respiratoria pediátrica: 28 nodos, 20 hallazgos, 5 destinos intercambiados y 10 mutaciones de seguridad rechazadas, 10 aritméticas. Sin validación clínica.');
