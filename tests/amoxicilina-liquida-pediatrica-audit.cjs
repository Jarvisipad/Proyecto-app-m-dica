'use strict';
const f=require('node:fs'),p=require('node:path'),a=require('node:assert/strict'),crypto=require('node:crypto');
const root=p.resolve(__dirname,'../docs/revision-clinica'),read=n=>f.readFileSync(p.join(root,n),'utf8');
const oldtext=read('vademecum-productos-amoxicilina-contraste-liquidos.json'),old=JSON.parse(oldtext),m=JSON.parse(read('vademecum-amoxicilina-liquida-pediatrica-conciliacion.json')),doc=read('amoxicilina-liquida-pediatrica-colombia-20261230.md');
const hash=crypto.createHash('sha1').update('blob '+Buffer.byteLength(oldtext)+'\0').update(oldtext).digest('hex');
const expected={'125':[3,21,7,2],'250':[25,77,49,2],'500':[1,1,1,0],'750':[2,9,7,1]};
const risks={'19981079':'cantidad_literal_50g_100mL_incongruente','20188646':'literal_3mg_60mL_incongruente','20125150':'base_en_masa_de_polvo_no_volumen_final','20034332':'referencia_100mL_250mg_y_frasco_60mL','19908091':'base_por_masa_polvo_no_volumen_final','20219277':'oferta_historica_no_comercializada'};
function contract(v,s){
 a.equal(v.aprobado,false);a.deepEqual(v.total_reclasificado,[31,108,64,5]);a.deepEqual(v.nuevos_para_acumulado,[0,0,0,0]);a.equal(v.matriz_anterior_blob,hash);a.equal(v.productos.length,31);a.equal(new Set(v.productos.map(x=>x.expediente)).size,31);
 const groups={},seen=new Set();
 for(const x of v.productos){const y=old.productos.find(z=>z.expediente===x.expediente);a.ok(y);a.equal(x.registro,y.registro);a.equal(x.producto,y.producto);a.equal(x.activacion,false);a.equal(x.agua_mL,null);a.equal(x.estabilidad_dias,null);a.equal(x.registro_noviembre.id,146422);a.ok(x.pagina_acta_2025>=59&&x.pagina_acta_2025<=63);
 const k=String(x.concentracion_acta_2025_mg_5mL);a.ok(Object.hasOwn(expected,k));a.equal(x.mg_mL_nominal,Number(k)/5);
 a.equal(x.literal_conflicto,risks[x.expediente]||null);
 const cnt=[1,y.cums.length,y.cums.filter(z=>z.estado==='Activo').length,y.cums.filter(z=>z.estado==='Activo'&&z.muestra==='Si').length];a.deepEqual(x.conteo,cnt);a.deepEqual(x.cum_ids,[...y.cums.map(z=>z.cum)].sort());for(const id of x.cum_ids){a.ok(!seen.has(id));seen.add(id);}
 groups[k]=(groups[k]||[0,0,0,0]).map((z,i)=>z+cnt[i]);}
 a.equal(seen.size,108);a.deepEqual(groups,expected);a.deepEqual(v.resumen,expected);a.equal((s.match(/^\| AMP\d\d \|/gm)||[]).length,16);
 for(const [id,phrase] of Object.entries({AMP01:'No sobrescribir fuente',AMP02:'No convertir 50 g de polvo',AMP03:'No corregir mg a g por inferencia',AMP04:'No deducir agua añadida',AMP05:'No confundir DUO monocomponente',AMP07:'no inventarlo',AMP09:'No aplicar pauta alta ambulatoria con GFR ≤30',AMP10:'No activar cálculo de diálisis',AMP13:'No usar agua igual al volumen final',AMP14:'No confundir registro vigente',AMP15:'No permitir concentración sin verificación'}))a.ok(s.split('\n').find(l=>l.startsWith('| '+id+' |'))?.includes(phrase),id);
}
contract(m,doc);
for(const mutate of [v=>v.aprobado=true,v=>v.nuevos_para_acumulado[0]=31,v=>v.productos[0].agua_mL=70,v=>v.productos[0].estabilidad_dias=14,v=>v.productos[0].activacion=true,v=>v.productos[0].cum_ids[0]=v.productos[1].cum_ids[0],v=>v.productos.find(x=>x.expediente==='20188646').literal_conflicto=null,v=>v.productos.find(x=>x.expediente==='19981079').mg_mL_nominal=500]){const clone=JSON.parse(JSON.stringify(m));mutate(clone);a.throws(()=>contract(clone,doc),a.AssertionError);}
for(const [old,newv] of [['No convertir 50 g de polvo','Convertir 50 g de polvo'],['No corregir mg a g por inferencia','Corregir mg a g por inferencia'],['No deducir agua añadida','Deducir agua añadida'],['No usar agua igual al volumen final','Usar agua igual al volumen final'],['No activar cálculo de diálisis','Activar cálculo de diálisis']])a.throws(()=>contract(m,doc.replace(old,newv)),a.AssertionError);
a.equal(50*1000/100/(250/5),10);a.equal((250/5)/(3/60),1000);a.equal(90/2,45);a.equal(40*2,80);
for(const [c,vol] of [[125,12],[250,6],[500,3],[750,2]])a.equal(300/(c/5),vol);
for(const [w,mg] of [[10,150],[33,495],[34,500],[39,500]])a.equal(Math.min(15*w,500),mg);
const renal=g=>g<10?'menor10':g<=30?'10a30':'mayor30';for(const [g,r] of [[9.99,'menor10'],[10,'10a30'],[30,'10a30'],[30.01,'mayor30']])a.equal(renal(g),r);
console.log('PASS amoxicilina líquida pediátrica: 31 expedientes/108 CUM reutilizados, 0 nuevos; 16 hallazgos, 13 mutaciones negativas, 16 aritméticas/fronteras. Sin validación clínica.');
