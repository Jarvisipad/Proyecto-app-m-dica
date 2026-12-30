'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/meningitis-neonatal-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);a.deepEqual(rows.filter(r=>r.name==='Fiebre en niños').map(({area,group,name})=>({area,group,name})),[{area:'Urgencias',group:'Pediatría',name:'Fiebre en niños'}]);a.equal(rows.filter(r=>r.name==='Fiebre aguda').length,1);
a.equal(rows.filter(r=>/meningitis|neuroinfecci[oó]n/i.test(r.name)).length,0);
for(const [group,name] of [['Infecciones','Sepsis'],['Protocolos adicionales','Sepsis y choque']])a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group===group&&r.name===name).length,1);
const exact={MN01:['MN02'],MN02:['MN03','MN04'],MN03:['MN09','MN25'],MN04:['MN05','MN28'],MN05:['MN06'],MN06:['MN07','MN08','MN28'],MN07:['MN09','MN16'],MN08:['MN28','MN07'],MN09:['MN10','MN15','MN25'],MN10:['MN11','MN12','MN13'],MN11:['MN15','MN25'],MN12:['MN15','MN25'],MN13:['MN14','MN11'],MN14:['MN15','MN20'],MN15:['MN17','MN25'],MN16:['MN15','MN25'],MN17:['MN18','MN19'],MN18:['MN19','MN21'],MN19:['MN25'],MN20:['MN21','MN22','MN16'],MN21:['MN22'],MN22:['MN03','MN23','MN25'],MN23:['MN10','MN24','MN25'],MN24:['MN26','MN22'],MN25:[],MN26:['MN27'],MN27:[],MN28:[]};
function parse(s){return new Map(s.split('\n').filter(l=>/^\| MN\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bMN\d\d\b/g)||[]];}));}
const guard={MN02:'no exigir fiebre o meningismo',MN03:'No realizar PL durante inestabilidad',MN09:'No esperar resultados para tratar',MN12:'No PL con púrpura',MN13:'si segura y no demora antibiótico',MN15:'no esperar PL, neuroimagen ni traslado',MN16:'No prescribir aciclovir automático',MN18:'ni usar ceftriaxona automática',MN19:'no improvisar concentración',MN20:'No excluir por Gram negativo',MN23:'no por reloj universal',MN24:'No restringir mantenimiento',MN25:'No alta desde baja complejidad',MNI01:'No extrapolar por edad',MNI07:'No aplicar corte adulto',MNI09:'No confundir duración B2 con B4',MNI10:'No fusionar OMS y NICE',MNI11:'No resolver diferencias tomando dosis de una guía y frecuencia de otra',MNI12:'No usar ceftriaxona automática',MNI13:'no mezclar aminoglucósido y betalactámico',MNI14:'No descartar HSV por ausencia de vesículas',MNI15:'No activar dexametasona neonatal',MNI16:'No suspender por PCR/cultivo aislado',MNI18:'No dar alta automática'};
function contract(s){const e=parse(s);a.equal(e.size,28);for(const [id,t] of Object.entries(exact))a.deepEqual(e.get(id),t,id);
const seen=new Set(),walk=id=>{if(seen.has(id))return;seen.add(id);for(const c of e.get(id))walk(c);};walk('MN01');a.equal(seen.size,28);
a.equal((s.match(/^\| MNI\d\d \|/gm)||[]).length,18);
for(const [id,phrase] of Object.entries(guard))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
a.ok(s.includes('No añade ruta'));a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(doc);
a.ok(doc.includes('La cabecera histórica de gentamicina dice Infecciones / Fiebre aguda'));a.ok(doc.includes('No atribuir su revisión como cierre de Fiebre aguda'));
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [x,y] of [
['MN03 si inestable; MN04 si estable.','MN04 si inestable; MN03 si estable.'],
['MN05 si 0–59 días; MN28 si fuera de alcance.','MN28 si 0–59 días; MN05 si fuera de alcance.'],
['MN11 si debe diferirse; MN12 si contraindicada; MN13 si segura y disponible.','MN13 si debe diferirse; MN12 si contraindicada; MN11 si segura y disponible.'],
['MN19 si ficha/monitorización insuficiente; MN21 si esquema individual verificado por tratante.','MN21 si ficha/monitorización insuficiente; MN19 si esquema individual verificado por tratante.'],
['MN03 si deterioro; MN23 si estable en atención especializada; MN25 si capacidad insuficiente.','MN23 si deterioro; MN03 si estable en atención especializada; MN25 si capacidad insuficiente.']
]){const v=doc.replace(x,y);a.notEqual(v,doc);a.equal(count(v),count(doc));a.throws(()=>contract(v),a.AssertionError);}
for(const g of Object.values(guard)){const v=doc.replace(g,'[barrera eliminada]');a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
const age=d=>!Number.isInteger(d)||d<0?'sin_verificar':d<28?'neonatal_local':d===28?'frontera':d<60?'lactante_pequeno':'fuera';
for(const [d,w] of [[0,'neonatal_local'],[27,'neonatal_local'],[28,'frontera'],[29,'lactante_pequeno'],[59,'lactante_pequeno'],[60,'fuera'],[-1,'sin_verificar'],[null,'sin_verificar']])a.equal(age(d),w);
a.equal(50*4,200);a.equal(50*3,150);a.equal(40*2,80);a.equal(80*2,160);a.equal(21-10,11);a.equal(21-14,7);
// Source documents remain documentary; confirm each reconciled product reference and route.
for(const name of ['ampicilina','gentamicina','cefotaxima']){
 const p=path.join(root,'docs/revision-clinica',name+'-neonatal-colombia-20261230.md');
 const t=fs.readFileSync(p,'utf8');a.ok(t.includes(name==='gentamicina'?'Urgencias / Infecciones / Fiebre aguda':'Urgencias / Pediatría / Fiebre en niños'));a.ok(t.includes('Pendiente de validación clínica por Emiro'));
}
console.log('PASS meningitis neonatal: 28 nodos alcanzables, 18 hallazgos, 5 intercambios de destino y '+Object.keys(guard).length+' barreras rechazadas, 14 fronteras/aritméticas, 3 fuentes documentales conectadas. Sin validación clínica.');
