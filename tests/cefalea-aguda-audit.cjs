'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/cefalea-aguda-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Neurológico'&&r.name==='Cefalea aguda').length,1);
a.equal(rows.filter(r=>r.area==='Consulta externa'&&r.group==='Motivos frecuentes'&&r.name==='Cefalea recurrente').length,1);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| CF\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bCF\d\d\b/g)||[]];}));}
function contract(s){
 const e=parse(s);a.equal(e.size,27);
 const exact={CF01:['CF02'],CF02:['CF03','CF04'],CF03:['CF26'],CF04:['CF05'],CF05:['CF06'],CF06:['CF07','CF10','CF11','CF25'],CF07:['CF08','CF11'],CF08:['CF09','CF26'],CF09:['CF26','CF12','CF13'],CF10:['CF26','CF11','CF25'],CF11:['CF14','CF15','CF25'],CF12:['CF13','CF11'],CF13:['CF26','CF11'],CF14:['CF16','CF17','CF25'],CF15:['CF22','CF26'],CF16:['CF18','CF17','CF25'],CF17:['CF19','CF25'],CF18:['CF22'],CF19:['CF20','CF25'],CF20:['CF21','CF25'],CF21:['CF22'],CF22:['CF03','CF25','CF23','CF24'],CF23:['CF17','CF22','CF26'],CF24:['CF27','CF22','CF26'],CF25:['CF05','CF26'],CF26:[],CF27:[]};
 for(const [id,targets] of Object.entries(exact))a.deepEqual(e.get(id),targets,id);
 a.equal((s.match(/^\| CFI\d\d \|/gm)||[]).length,17);
 const safeguards={CF02:'No retrasar soporte vital',CF05:'No considerar examen no efectuado como normal',CF07:'No utilizar negativo para excluir toda cefalea secundaria',CF08:'No esperar completar seis horas',CF12:'No excluir HSA por TC negativa únicamente si no cumple condiciones',CF13:'no esperar doce horas en centro sin recursos',CF16:'No combinar varios AINE',CF19:'No hidromorfona IV para migraña',CF21:'No iniciar sedantes, anestésicos ni infusiones de rescate automáticamente',CF24:'No alta automática por reducción de dolor',CF25:'no tratar como cefalea primaria por defecto'};
 for(const [id,phrase] of Object.entries(safeguards))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id+' '+phrase);
 const cfi=(id,p)=>a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(p),id);
 cfi('CFI03','frontera exacta de 6 h');cfi('CFI05','No reemplazar PL de forma automática');cfi('CFI06','no transferir a HSA');cfi('CFI08','no convertir nivel A'.replace('no','No'));cfi('CFI10','No usar 60 mg ketorolaco IV por inferencia');
 a.ok(s.includes('no cuenta como ruta nueva'));a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));
}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [old,v] of [
 ['CF07 si sospecha HSA; CF10 si otras alarmas; CF11 si sin alarmas confirmadas; CF25 si evaluación incompleta.','CF11 si sospecha HSA; CF10 si otras alarmas; CF07 si sin alarmas confirmadas; CF25 si evaluación incompleta.'],
 ['CF26 si hemorragia confirmada; CF12 si negativo temprano de calidad y sin déficit nuevo; CF13 si inicio ≥6 h, déficit, tiempo desconocido o estudio insuficiente.','CF26 si hemorragia confirmada; CF13 si negativo temprano de calidad y sin déficit nuevo; CF12 si inicio ≥6 h, déficit, tiempo desconocido o estudio insuficiente.'],
 ['CF13 si riesgo residual; CF11 si evaluación médica suficiente sin otra alarma.','CF11 si riesgo residual; CF13 si evaluación médica suficiente sin otra alarma.'],
 ['CF26 si positiva, indeterminada, contraindicada o no disponible; CF11 si descartada razonablemente por equipo competente.','CF11 si positiva, indeterminada, contraindicada o no disponible; CF26 si descartada razonablemente por equipo competente.'],
 ['CF27 si disposición médica segura; CF22 si requiere observación; CF26 si no es seguro.','CF26 si disposición médica segura; CF22 si requiere observación; CF27 si no es seguro.']
]){const x=doc.replace(old,v);a.notEqual(x,doc);a.equal(count(x),count(doc));a.throws(()=>contract(x),a.AssertionError);}
for(const [x,y] of [['No considerar examen no efectuado como normal','Considerar examen no efectuado como normal'],['No hidromorfona IV para migraña','Hidromorfona IV para migraña'],['No alta automática por reducción de dolor','Alta automática por reducción de dolor'],['No usar 60 mg ketorolaco IV por inferencia','Usar 60 mg ketorolaco IV por inferencia']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
const fn=vm.runInNewContext(html.match(/function branch19\(topic,alarm,response,resources\)\{[^\n]+\}/)[0]+';branch19');let n=0;
for(const al of ['','yes','no'])for(const r of ['','good','bad'])for(const c of ['','yes','no']){
 const x=fn('Cefalea aguda',al,r,c);
 if(al==='yes')a.match(x,/traslado urgente/);else if(al!=='no')a.match(x,/gravedad pendiente/);else if(c!=='yes')a.match(x,/apoyo o remisión/);else if(r==='bad')a.match(x,/reevaluación urgente/);else if(r==='good')a.match(x,/no equivale a alta/);else a.match(x,/Reevaluación pendiente/);n++;
}
a.equal(n,27);
console.log('PASS cefalea aguda: 27 nodos, 17 hallazgos, 5 sustituciones de destinos de igual recuento, 4 mutaciones de seguridad, 27 casos sintéticos. No validación clínica.');
