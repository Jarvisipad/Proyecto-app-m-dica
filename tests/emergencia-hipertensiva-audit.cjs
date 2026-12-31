'use strict';
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),root=path.resolve(__dirname,'..'),doc=fs.readFileSync(path.join(root,'docs/revision-clinica/emergencia-hipertensiva-candidato-integrado-v1.md'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'inventory-final.cjs'),'utf8'),prefix=script.slice(0,script.indexOf("const rows=run('integralRows'),status=")),rows=JSON.parse(JSON.stringify(new Function('require','__dirname',prefix+"\nreturn run('integralRows');")(require,__dirname)));
a.equal(rows.length,94);
a.deepEqual(rows.filter(r=>r.name==='Emergencia hipertensiva').map(({area,group,name})=>({area,group,name})),[{area:'Urgencias',group:'Cardiovascular',name:'Emergencia hipertensiva'}]);
a.ok(html.includes("['hta','Emergencia hipertensiva']"));a.ok(html.includes('Pendiente verificar metas y fármacos por órgano afectado; no establecer una reducción universal.'));
const edges={HT01:['HT02','HT25','HT26'],HT02:['HT03'],HT03:['HT04'],HT04:['HT05'],HT05:['HT06','HT07'],HT06:['HT08'],HT07:['HT21','HT06'],HT08:['HT09','HT22'],HT09:['HT10','HT11','HT12','HT13','HT14','HT15','HT16','HT17'],HT10:['HT18'],HT11:['HT19'],HT12:['HT18'],HT13:['HT18'],HT14:['HT18'],HT15:['HT18'],HT16:['HT18'],HT17:['HT18'],HT18:['HT20','HT22'],HT19:['HT18','HT22'],HT20:['HT23','HT24','HT22','HT26'],HT21:['HT27','HT07','HT06'],HT22:['HT20','HT23','HT24','HT26'],HT23:['HT09','HT22','HT24','HT26'],HT24:[],HT25:[],HT26:[],HT27:[]};
const guards={
HT01:'No usar ruta adulta general para embarazo/puerperio o niño',HT02:'No retrasar estabilización por medición perfecta',HT03:'No decidir por lectura única aislada',HT04:'No atribuir síntomas a ansiedad sin valorar alarma',HT05:'No excluir lesión por PA inferior al umbral ni dato faltante',HT06:'No esperar resultados o imagen para contactar centro',HT07:'No IV ni descenso rápido por PA aislada',HT08:'No convertir examen no realizado en negativo',HT09:'No mezclar ramas incompatibles ni forzar un órgano único',HT10:'No iniciar vasodilatador aislado antes de evaluar control de frecuencia',HT11:'No aplicar meta hemorrágica al ACV sin imagen',HT12:'No beta-bloqueo agudo rutinario en edema pulmonar',HT13:'No nitrato automático ni retrasar reperfusión',HT14:'No llamar encefalopatía hipertensiva a cualquier cefalea',HT15:'No diagnosticar lesión aguda por riñón crónico aislado',HT16:'No beta-bloqueo aislado en feocromocitoma ni meta fija por figura9',HT17:'No usar el 25% como obligación ni referirlo a PAM',HT18:'No prescribir sin conciliación local ni usar nifedipino sublingual',HT19:'No extrapolar metas de isquemia a HIC o viceversa',HT20:'No normalizar bruscamente ni seguir escalando sin reevaluar',HT21:'No alta por cifra mejorada sin evaluación y seguimiento',HT22:'No improvisar perfusión ni equivalencia de fármacos',HT23:'No repetir dosis por cifra sin evaluar daño',HT24:'No alta domiciliaria por PA normalizada en emergencia',HT25:'No trasladar metas o fichas adultas a estas poblaciones',HT26:'No seguir algoritmo con pulso ante paro',HT27:'No declarar curación ni omitir seguimiento',
HTAI02:'No exigir ambas cifras altas',HTAI11:'no sustituir PAS por PAM',HTAI13:'No aplicar meta de HIC antes de distinguir subtipo por imagen',HTAI18:'pendiente reconciliar'};
function parse(s){return new Map(s.split('\n').filter(l=>/^\| HT\d\d \|/.test(l)).map(l=>{const c=l.split('|').slice(1,-1).map(x=>x.trim());return [c[0],c[2].match(/\bHT\d\d\b/g)||[]]}))}
function contract(s){const m=parse(s);a.equal(m.size,27);for(const [k,v] of Object.entries(edges))a.deepEqual(m.get(k),v,k);const seen=new Set();function visit(k){if(seen.has(k))return;seen.add(k);for(const z of m.get(k))visit(z)}visit('HT01');a.equal(seen.size,27);a.equal((s.match(/^\| HTAI\d\d \|/gm)||[]).length,20);for(const [id,v] of Object.entries(guards))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(v),id);for(const token of ['≥180/110','>180 y/o >120','máximo 25% de PAS','<160/100 en 2–6h','<160/100–110','≤120 en 20 min','<120 primera hora','figura9 PAS<140 primera hora en feocromocitoma','niega indicación imperiosa','STR.0000000000000541','STR.0000000000000513','ehae178','HYP.0000000000000249','HYP.0000000000000238','nivel C','Pendiente de validación clínica por Emiro','no modifica motor'])a.ok(s.includes(token),token);}
contract(doc);
const swaps=[
['HT02 si adulto no gestante con pulso; HT25 si embarazo/puerperio o menor; HT26 si paro.','HT25 si adulto no gestante con pulso; HT02 si embarazo/puerperio o menor; HT26 si paro.'],
['HT06 si probable/confirmado o incierto; HT07 si ausencia razonablemente evaluada.','HT07 si probable/confirmado o incierto; HT06 si ausencia razonablemente evaluada.'],
['HT21 si ausencia convincente; HT06 si nuevo síntoma, incertidumbre o deterioro.','HT06 si ausencia convincente; HT21 si nuevo síntoma, incertidumbre o deterioro.'],
['HT09 si suficientes datos para priorizar síndrome; HT22 si falta recurso crítico o incertidumbre.','HT22 si suficientes datos para priorizar síndrome; HT09 si falta recurso crítico o incertidumbre.'],
['HT10 si aorta; HT11 si neuro focal/incierto;','HT11 si aorta; HT10 si neuro focal/incierto;'],
['HT20 si plan individualizado y recursos; HT22 si no.','HT22 si plan individualizado y recursos; HT20 si no.'],
['HT18 si subtipo y plan; HT22 si no.','HT22 si subtipo y plan; HT18 si no.'],
['HT23 si empeora; HT24 si estable con plan de traslado;','HT24 si empeora; HT23 si estable con plan de traslado;'],
['HT27 si plan seguro; HT07 si reevaluación necesaria; HT06 si alarma.','HT06 si plan seguro; HT07 si reevaluación necesaria; HT27 si alarma.']];
for(const [x,y] of swaps){const v=doc.replace(x,y);a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
for(const [id,p] of Object.entries(guards)){const ln=doc.split('\n').find(l=>l.startsWith('| '+id+' |'));const v=doc.replace(ln,ln.replace(p,'[barrera eliminada]'));a.notEqual(v,doc);a.throws(()=>contract(v),a.AssertionError);}
// Abstract documentary routing checks, not a patient diagnosis/therapeutic engine.
const pop=(adult,gest,pulse)=>!pulse?'HT26':!adult||gest?'HT25':'HT02';
for(const [ad,g,p,w] of [[true,false,true,'HT02'],[false,false,true,'HT25'],[true,true,true,'HT25'],[true,true,false,'HT26']])a.equal(pop(ad,g,p),w);
const damage=x=>x==='excluded'?'HT07':'HT06';
for(const [x,w] of [['confirmed','HT06'],['suspected','HT06'],['unknown','HT06'],['excluded','HT07']])a.equal(damage(x),w);
const syndrome=x=>({aorta:'HT10',neuro:'HT11',edema:'HT12',acs:'HT13',pres:'HT14',renal:'HT15',adrenergic:'HT16',other:'HT17'}[x]);
for(const [x,w] of Object.entries({aorta:'HT10',neuro:'HT11',edema:'HT12',acs:'HT13',pres:'HT14',renal:'HT15',adrenergic:'HT16',other:'HT17'}))a.equal(syndrome(x),w);
const discharge=(alarm,plan)=>alarm?'HT06':plan?'HT27':'HT07';
for(const [x,p,w] of [[true,true,'HT06'],[true,false,'HT06'],[false,true,'HT27'],[false,false,'HT07']])a.equal(discharge(x,p),w);
const aha=(s,d)=>s>180||d>120,esc=(s,d)=>s>=180||d>=110; // literal numeric contrasts, NOT diagnostic criteria
for(const [s,d,x,y] of [[180,110,false,true],[181,100,true,true],[170,120,false,true],[170,121,true,true],[179,109,false,false]]){a.equal(aha(s,d),x);a.equal(esc(s,d),y);}
a.equal(240*.25,60);a.equal(((240+2*120)/3)*.25,40);a.notEqual(60,40);
console.log('PASS emergencia hipertensiva: 27 nodos, 20 hallazgos, '+swaps.length+' destinos invertidos y '+Object.keys(guards).length+' barreras rechazadas; 28 contrastes sintéticos; no validación clínica.');
