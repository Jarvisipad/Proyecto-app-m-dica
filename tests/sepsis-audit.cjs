const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
// Read the existing educational logic without editing the application.
const start=html.indexOf("Object.assign(clinicalNotes,{'Sepsis':");
const end=html.indexOf('const prior21=showIntegral;',start);
assert(start>=0&&end>start,'find sepsis note and scenario function');
const ctx={clinicalNotes:{}};
vm.runInNewContext(html.slice(start,end),ctx);
assert.match(ctx.sepsis21({shock:true}),/Emergencia.*inmediatos/);
assert.match(ctx.sepsis21({shock:false,likelihood:'high'}),/una hora/);
assert.match(ctx.sepsis21({shock:false,likelihood:'possible'}),/tres horas/);
assert.match(ctx.sepsis21({shock:false,likelihood:'low'}),/no alta automática/);
assert.match(ctx.sepsis21({}),/no descartar choque/);
assert.match(ctx.sepsis21({shock:false}),/Información insuficiente/);
assert.match(ctx.clinicalNotes.Sepsis.scope,/sin aprobación clínica/);
console.log('PASS: seis ramas sintéticas del simulador actual, sin validación clínica.');
// Exercise the exact medicine substring predicate from the existing application,
// followed by a proposed whole-word criterion only for testing, not deployed.
const a=html.indexOf('const aliases56='),b=html.indexOf('function drawPharmRefs56()',a);
assert(a>=0&&b>a);
const body=html.slice(b,html.indexOf("el55('h3'",b));
const terms=body.slice(body.indexOf('const terms='),body.indexOf(" const matches="));
const matchStart=body.indexOf('const matches=');
const match=body.slice(matchStart,body.indexOf(';\n',matchStart)+1);
const code=html.slice(a,b)+'\nfunction currentMatch(d,t){'+terms+match+'return matches(t);}';
vm.runInNewContext(code,ctx);
const therapy=ctx.clinicalNotes.Sepsis.therapy;
assert(/\bnoradrenalina\b/i.test(therapy));
assert(!/\badrenalina\b|\bepinefrina\b/i.test(therapy));
const falsePositive=ctx.currentMatch({name:'Adrenalina'},therapy);
if(falsePositive)console.warn('HALLAZGO SEPSIS-01: la consulta Adrenalina coincide con Noradrenalina en el extracto vigente. Pendiente corrección técnica; no cuenta como prueba clínica aprobada.');
else console.log('SEPSIS-01: el falso positivo ya no se reproduce; verificar versión.');
const words=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
function proposedMatch(text,aliases){const hay=words(text);return aliases.some(a=>{const needle=words(a);return needle.length&&hay.some((_,i)=>needle.every((w,j)=>hay[i+j]===w));});}
assert.equal(proposedMatch(therapy,['adrenalina','epinefrina']),false);
assert.equal(proposedMatch(therapy,['noradrenalina','norepinefrina']),true);
assert.equal(proposedMatch('NOREPINEFRINA.',['noradrenalina','norepinefrina']),true);
assert.equal(proposedMatch('Sin adrenalina por ahora.',['adrenalina']),true,'a mention is not an approved indication');
console.log('PASS: criterio propuesto distingue nombres; no incorporado a interfaz.');
// Arithmetic unit check of the regulatory example, not a recommended setting.
const concentration=(4*1000)/1000;
assert.equal(concentration,4);
const rate=(mcgPerMinute,mcgPerMl)=>mcgPerMinute*60/mcgPerMl;
assert.equal(rate(8,concentration),120);
assert.equal(rate(12,concentration),180);
assert.equal(rate(2,concentration),30);
assert.equal(rate(4,concentration),60);
console.log('PASS: unidades aritméticas del ejemplo regulatorio (mg→mcg, minuto→hora); no es una pauta, no se modifica la calculadora.');
