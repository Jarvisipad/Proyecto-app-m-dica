'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/leptospirosis-candidato-integrado-v1.md'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status="));
const rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
a.deepEqual(rows.filter(r=>r.name==='Leptospirosis').map(({area,group,name})=>({area,group,name})),[{area:'Salud territorial',group:'Zoonosis y exposiciones',name:'Leptospirosis'}]);
a.equal(rows.filter(r=>r.area==='Urgencias'&&r.group==='Infecciones'&&r.name==='Fiebre aguda').length,1);
function parse(s){return new Map(s.split('\n').filter(l=>/^\| LE\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bLE\d\d\b/g)||[]];}));}
const exact={LE01:['LE02','LE20','LE21'],LE02:['LE03','LE04'],LE03:['LE12','LE25'],LE04:['LE05'],LE05:['LE06','LE07'],LE06:['LE08'],LE07:['LE08','LE25','LE17'],LE08:['LE12','LE25','LE09'],LE09:['LE10','LE11'],LE10:['LE13'],LE11:['LE13'],LE12:['LE15','LE25'],LE13:['LE14','LE17','LE25'],LE14:['LE15'],LE15:['LE03','LE16','LE25'],LE16:['LE12','LE17','LE25'],LE17:['LE18','LE16','LE25'],LE18:['LE19'],LE19:['LE02','LE21','LE26'],LE20:['LE02','LE24','LE26'],LE21:['LE22','LE23','LE19','LE24'],LE22:['LE24','LE26'],LE23:['LE24'],LE24:['LE26'],LE25:[],LE26:[]};
function contract(s){const e=parse(s);a.equal(e.size,26);for(const [id,t] of Object.entries(exact))a.deepEqual(e.get(id),t,id);
 a.equal((s.match(/^\| LEI\d\d \|/gm)||[]).length,16);
 for(const [id,phrase] of Object.entries({LE02:'No esperar ictericia ni confirmación',LE09:'sin esperar resultado',LE10:'No retrasar antibiótico por tomar la muestra',LE11:'No descartar por IgM inicial negativa',LE12:'no esperar ELISA/MAT para remitir',LE15:'no atribuir automáticamente hipotensión o disnea',LE17:'No alta por descenso de fiebre',LE20:'No profilaxis masiva automática',LE21:'no bloquear atención',LE22:'notificación individual semanal',LE23:'notificación inmediata',LEI03:'no equivale a descartar clínicamente',LEI08:'No sustituir penicilina G cristalina/sódica por benzatínica o procaínica',LEI10:'No activar dosis, volumen o velocidad',LEI13:'dentro primeras 48 h desde notificación'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id+' '+phrase);
 a.ok(s.includes('no cuenta como ruta nueva'));a.ok(s.includes('Ninguna modificación al motor ni aprobación clínica'));}
contract(doc);
const count=s=>[...parse(s).values()].reduce((t,x)=>t+x.length,0);
for(const [x,y] of [
 ['LE02 si sintomática; LE20 si exposición asintomática; LE21 si registro territorial de caso ya evaluado.','LE20 si sintomática; LE02 si exposición asintomática; LE21 si registro territorial de caso ya evaluado.'],
 ['LE03 si amenaza vital; LE04 si inicialmente estable.','LE04 si amenaza vital; LE03 si inicialmente estable.'],
 ['LE12 si grave; LE25 si población fuera de alcance o riesgo no manejable; LE09 si sin signos graves tras evaluación suficiente.','LE09 si grave; LE25 si población fuera de alcance o riesgo no manejable; LE12 si sin signos graves tras evaluación suficiente.'],
 ['LE18 si condiciones verificadas; LE16 si observación; LE25 si seguimiento inseguro.','LE25 si condiciones verificadas; LE16 si observación; LE18 si seguimiento inseguro.'],
 ['LE22 si probable/confirmado por criterio aplicable; LE23 si muerte probable/confirmada;','LE23 si probable/confirmado por criterio aplicable; LE22 si muerte probable/confirmada;']
]){const v=doc.replace(x,y);a.notEqual(v,doc);a.equal(count(v),count(doc));a.throws(()=>contract(v),a.AssertionError);}
for(const [x,y] of [['No retrasar antibiótico por tomar la muestra','Retrasar antibiótico por tomar la muestra'],['No descartar por IgM inicial negativa','Descartar por IgM inicial negativa'],['No profilaxis masiva automática','Profilaxis masiva automática'],['No sustituir penicilina G cristalina/sódica por benzatínica o procaínica','Sustituir penicilina G cristalina/sódica por benzatínica o procaínica'],['notificación individual semanal','notificación individual superinmediata'],['No activar dosis, volumen o velocidad','Activar dosis, volumen o velocidad']]){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
const days=1.5*4,oldLo=2*4,oldHi=4*4;
a.equal(days,6);a.equal(oldLo,8);a.equal(oldHi,16);a.equal(500*4,2000);a.equal(500*3,1500);
console.log('PASS leptospirosis: 26 nodos, 16 hallazgos, 5 sustituciones de destinos de igual recuento, 6 mutaciones de seguridad, 5 comprobaciones aritméticas, identidad territorial exacta. No validación clínica.');
