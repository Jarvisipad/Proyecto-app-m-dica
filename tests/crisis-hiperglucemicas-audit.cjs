// Auditoría de simuladores actuales y del candidato documental. No es motor clínico.
// Ejecutar desde raíz: node tests/crisis-hiperglucemicas-audit.cjs
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const h=fs.readFileSync('index.html','utf8');
const md=fs.readFileSync('docs/revision-clinica/crisis-hiperglucemicas-candidato-integrado-v1.md','utf8');
const extract=(start,end)=>{const a=h.indexOf(start),b=h.indexOf(end,a);assert(a>=0&&b>a);return h.slice(a,b);};
const ctx=vm.createContext({});
vm.runInContext(extract('function hhEvaluate(v)','\nconst hf=')+'\n'+extract('function insulin17(c)','\nconst cases17=')+'\n'+extract('function cad20(c)','\nconst cases20='),ctx);
let n=0;const check=(s,f)=>{f();n++;console.log('OK '+s);};
const hh={g:720,na:145,bun:42,k:4.2,ket:1,ph:7.35,bic:22,cap:'yes'};
const ins={weight:80,g:720,na:145,bun:42,k:4.2,ket:0.5,ph:7.35,bic:22,creat:1,ready:true,renal:true,monitor:true,adult:true};
const cad={tests:true,criteria:true,resources:true,k:4.2};
check('Osmolalidad efectiva 330, total 345',()=>{assert.match(ctx.hhEvaluate(hh),/330\.0; total estimada: 345\.0/);});
check('EHH glucosa 600 inclusive, 599 no',()=>{assert.match(ctx.hhEvaluate({...hh,g:600}),/Compatible con criterios/);assert.match(ctx.hhEvaluate({...hh,g:599}),/No cumple/);});
check('Osmolaridad estrictamente mayor de 300 o 320',()=>{const v={...hh,g:720,na:130,bun:56};assert.match(ctx.hhEvaluate(v),/No cumple/);assert.match(ctx.hhEvaluate({...v,bun:56.01}),/Compatible/);});
check('Cetona 3 y pH <7.3 no afirman EHH aislado',()=>{assert.match(ctx.hhEvaluate({...hh,ket:3}),/No cumple/);assert.match(ctx.hhEvaluate({...hh,ph:7.29}),/No cumple/);});
check('Bicarbonato 15 cumple criterio diagnóstico, 14.9 no',()=>{assert.match(ctx.hhEvaluate({...hh,bic:15}),/Compatible/);assert.match(ctx.hhEvaluate({...hh,bic:14.9}),/No cumple/);});
check('15–<18 no pasa simulador farmacológico',()=>{for(const bic of [15,16,17.9]) assert.ok(ctx.insulin17({...ins,bic}).blocked);assert.equal(ctx.insulin17({...ins,bic:18}).units,4);});
check('K 3.49 activa alerta, 3.5 no: discrepancia registrada, no recomendación',()=>{assert.match(ctx.hhEvaluate({...hh,k:3.49}),/diferir insulina/);assert.doesNotMatch(ctx.hhEvaluate({...hh,k:3.5}),/diferir insulina/);assert.ok(ctx.insulin17({...ins,k:3.5}).blocked);assert.match(ctx.cad20({...cad,k:3.5}),/bloqueada/);assert.match(md,/CH-05/);});
check('Datos faltantes y monitorización no confirmada',()=>{assert.match(ctx.hhEvaluate({...hh,k:''}),/Bloqueado/);assert.match(ctx.hhEvaluate({...hh,cap:''}),/Capacidad insuficiente/);for(const x of ['ready','renal','monitor','adult'])assert.ok(ctx.insulin17({...ins,[x]:false}).blocked);});
check('CAD escenarios actuales prioridad alarma, pruebas, recursos',()=>{assert.match(ctx.cad20({alarm:true}),/Estabilización/);assert.match(ctx.cad20({tests:false}),/no descartar/);assert.match(ctx.cad20({...cad,resources:false}),/remisión/);});
check('Fuera de casos predefinidos, K ausente no se bloquea en cad20: limitación documentada',()=>{const {k,...rest}=cad;assert.match(ctx.cad20(rest),/Ruta hospitalaria/);assert.match(md,/CH-12/);});
check('Insulin17 aritmética ficticia y no extrapolación por peso',()=>{assert.equal(ctx.insulin17(ins).units,4);assert.ok(ctx.insulin17({...ins,weight:0}).blocked);assert.ok(ctx.insulin17({...ins,weight:null}).blocked);});
check('Dos identidades exactas y 13 hallazgos',()=>{for(const name of ['Cetoacidosis diabética','Estado hiperglucémico hiperosmolar']){assert.ok(h.includes('"area": "Urgencias", "group": "Endocrino y metabólico", "name": "'+name+'"'));assert.ok(md.includes('Urgencias / Endocrino y metabólico / '+name));}assert.equal([...md.matchAll(/^\| CH-\d\d \|/gm)].length,13);});
check('22 nodos únicos, destinos existentes, todos alcanzables y fin sin alta automática',()=>{const rows=[...md.matchAll(/^\| (C\d\d) \| ([^|]+) \| ([^|]+) \|$/gm)];assert.equal(rows.length,22);const map=new Map(rows.map(r=>[r[1],r[3].trim().split(/,\s*/)]));assert.equal(map.size,22);for(const vs of map.values())for(const v of vs)assert.ok(v==='FIN'||map.has(v),v);const seen=new Set();function visit(k){if(seen.has(k))return;seen.add(k);if(k!=='FIN')map.get(k).forEach(visit);}visit('C01');assert.equal(seen.size,23);assert.deepEqual(map.get('C22'),['FIN']);assert.match(rows.find(r=>r[1]==='C22')[2],/no indica alta/);});
console.log('Auditoría: '+n+' comprobaciones documentales y sintéticas; no validación clínica ni navegador.');
