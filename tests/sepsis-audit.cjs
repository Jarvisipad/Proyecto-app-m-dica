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
// SEPSIS-01 was reproduced on commit b113b65; test the corrected actual matcher.
const a=html.indexOf('const aliases56='),b=html.indexOf('function drawPharmRefs56()',a);
assert(a>=0&&b>a);
vm.runInNewContext(html.slice(a,b),ctx);
const therapy=ctx.clinicalNotes.Sepsis.therapy;
assert(/\bnoradrenalina\b/i.test(therapy));
assert(!/\badrenalina\b|\bepinefrina\b/i.test(therapy));
assert.equal(ctx.matchesPharm56(therapy,'Adrenalina'),false,'SEPSIS-01 must not regress');
assert.equal(ctx.matchesPharm56(therapy,'Noradrenalina'),true);
assert.equal(ctx.matchesPharm56('Sin adrenalina por ahora.','Adrenalina'),true,'a mention is not an approved indication');
console.log('PASS: SEPSIS-01 actual matcher distinguishes drug names; clinical review pending.');
// Arithmetic unit check of the regulatory example, not a recommended setting.
const concentration=(4*1000)/1000;
assert.equal(concentration,4);
const rate=(mcgPerMinute,mcgPerMl)=>mcgPerMinute*60/mcgPerMl;
assert.equal(rate(8,concentration),120);
assert.equal(rate(12,concentration),180);
assert.equal(rate(2,concentration),30);
assert.equal(rate(4,concentration),60);
console.log('PASS: unidades aritméticas del ejemplo regulatorio (mg→mcg, minuto→hora); no es una pauta, no se modifica la calculadora.');
