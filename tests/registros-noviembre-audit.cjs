'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../docs/revision-clinica');
const m=JSON.parse(fs.readFileSync(path.join(dir,'registros-vademecum-noviembre-2026-manifiesto.json'),'utf8'));
const file=n=>path.join(dir,'registros-vademecum-noviembre-2026-'+n+'.jsonl');
const rows=[1,2,3].flatMap(n=>fs.readFileSync(file(n),'utf8').trimEnd().split('\n').map(JSON.parse));
const expectedChanges=['19973358','20224148','20224647','20224680','20224982','20225179','20232276','20248755','20248833'];
const expectedNoNov=['19961840','19973889','19980871','20056444','20139692','20179740','20194118','20215015','20217730','20274482','20288998','218019','51064'];
const sourceCounts={'146366':[793,793],'146368':[56,46],'146422':[795,795],'146420':[71,71],'146418':[5,5],'146421':[4,4],'146416':[0,0],'146417':[10,10],'146419':[0,0]};
const validState={'146366':['vigente'],'146368':['temporal','temporal_en_renovacion'],'146422':['vigente'],'146420':['temporal','temporal_en_renovacion'],'146418':['negado'],'146421':['vencido'],'146416':['cancelado'],'146417':['renovacion'],'146419':['suspendido']};
const statuses=s=>[...new Set(s.map(r=>r[3]))].sort();
const registers=s=>[...new Set(s.map(r=>r[4]).filter(Boolean))].sort();
const group=(a,b)=>!a.length&&!b.length?'sin_coincidencia_en_ambos':!a.length?'solo_noviembre':!b.length?'solo_octubre':JSON.stringify(statuses(a))===JSON.stringify(statuses(b))?'mismo_estado':'cambia_estado_listado';
function check(manifest,data){
 a.equal(manifest.padre,'b4c9268c694813f6622b3c75c36dd25a4e688af6');
 a.equal(manifest.archivos_origen.length,74);
 a.equal(manifest.archivos_origen.filter(f=>f.ids.length).length,69);
 a.equal(manifest.archivos_origen.reduce((s,f)=>s+f.ids.length,0),945);
 for(const f of manifest.archivos_origen){a.match(f.sha,/^[0-9a-f]{40}$/);a.equal(new Set(f.ids).size,f.ids.length);}
 const ids=[...new Set(manifest.archivos_origen.flatMap(f=>f.ids))].sort();
 a.equal(ids.length,898);
 a.deepEqual(data.map(x=>x[0]),ids);
 a.equal(manifest.expedientes_unicos,898);a.equal(manifest.expedientes_noviembre,885);
 const source=new Map(manifest.fuentes.map(x=>[x.documento,x]));
 a.deepEqual([...source.keys()].sort(),Object.keys(sourceCounts).sort());
 const used=new Map(Object.keys(sourceCounts).map(id=>[id,{n:0,e:new Set(),keys:new Set()}]));
 const totals={},nov={},changed=[],missing=[],missingOct=[];
 for(const [id,oct,novRows] of data){
  a.match(id,/^\d{4,8}$/);
  const g=group(oct,novRows);totals[g]=(totals[g]||0)+1;
  if(g==='cambia_estado_listado'){changed.push(id);a.deepEqual(statuses(oct),['vigente']);a.deepEqual(statuses(novRows),['temporal']);}
  if(!novRows.length)missing.push(id);
  if(!oct.length&&!novRows.length)missingOct.push(id);
  if(oct.length&&novRows.length)a.deepEqual(registers(oct),registers(novRows),id);
  const state=statuses(novRows).join(',')||'no localizado';nov[state]=(nov[state]||0)+1;
  for(const [cut,rs] of [['oct',oct],['nov',novRows]])for(const e of rs){
   const [doc,p,n,st,reg,holder]=e,src=source.get(doc),u=used.get(doc);
   a.equal(e.length,6);a.ok(src&&u);a.equal(src.corte,cut);
   a.ok(Number.isInteger(p)&&p>=1&&p<=src.paginas);a.ok(Number.isInteger(n)&&n>=1);
   a.ok(validState[doc].includes(st));
   a.ok(reg===null||typeof reg==='string');a.ok(holder===null||typeof holder==='string');
   const key=p+':'+n;a.ok(!u.keys.has(key),key);u.keys.add(key);u.e.add(id);u.n++;
  }
 }
 a.deepEqual(totals,{mismo_estado:826,solo_noviembre:50,solo_octubre:4,cambia_estado_listado:9,sin_coincidencia_en_ambos:9});
 a.deepEqual(nov,{vigente:795,temporal:68,temporal_en_renovacion:3,renovacion:10,negado:5,vencido:4,'no localizado':13});
 a.deepEqual(changed,expectedChanges);a.deepEqual(missing,expectedNoNov);
 a.equal(missingOct.length,9);
 for(const [id,[n,u]] of Object.entries(sourceCounts)){const x=source.get(id),v=used.get(id);a.match(x.sha256,/^[0-9a-f]{64}$/);a.equal(v.n,n);a.equal(v.e.size,u);a.equal(x.filas_coincidentes,n);a.equal(x.expedientes_coincidentes,u);a.deepEqual(x.rechazadas,[]);}
 const map=new Map(data.map(x=>[x[0],x.slice(1)]));
 const exact={'19973358':[['146366',102,2441,'vigente','2023M-0007696-R1'],['146420',16,331,'temporal','2023M-0007696-R1']],
 '20232276':[['146366',354,8475,'vigente','2025M-0021955'],['146420',78,1692,'temporal','2025M-0021955']],
 '20222234':[null,['146418',144,2576,'negado',null]],
 '20224013':[null,['146418',144,2578,'negado',null]],
 '19961676':[null,['146417',2,43,'renovacion','2021M-0005172-R3']],
 '27407':[null,['146417',1,1,'renovacion','2021M-00181-R4']],
 '27256':[null,['146421',72,1420,'vencido','2007M-009573-R2']]};
 for(const [id,[oct,nov]] of Object.entries(exact)){const [x,y]=map.get(id);a.deepEqual(x.length?x[0].slice(0,5):null,oct);a.deepEqual(y[0].slice(0,5),nov);}
 for(const key of ['1983899','19919760','20084157'])a.deepEqual(statuses(map.get(key)[1]),['temporal_en_renovacion']);
 for(const v of [manifest.stock_ips_confirmado,manifest.aprobacion_asistencial,manifest.cambia_pauta_activa])a.equal(v,false);
}
check(m,rows);
const at=(xs,id)=>xs.find(r=>r[0]===id);
const mutations=[
 (m,x)=>{at(x,'19973358')[2][0][3]='vigente'},
 (m,x)=>{const aa=at(x,'20232276'),b=at(x,'19973358');[aa[2],b[2]]=[b[2],aa[2]]},
 (m,x)=>{const aa=at(x,'20222234'),b=at(x,'20224013');[aa[2],b[2]]=[b[2],aa[2]]},
 (m,x)=>{at(x,'218019')[2].push(['146421',1,123456,'vencido','2023M-010274-R3',null])},
 (m,x)=>{at(x,'1983899')[2][0][3]='temporal'},
 (m,x)=>{at(x,'27407')[2][0][2]=2},
 (m,x)=>{at(x,'27256')[2][0][4]='2007M-009573-R3'},
 (m,x)=>{m.archivos_origen[0].ids.push('99999999')},
 (m,x)=>{m.aprobacion_asistencial=true}
];
for(const change of mutations){const mm=structuredClone(m),x=structuredClone(rows);change(mm,x);a.throws(()=>check(mm,x),a.AssertionError);}
console.log('PASS registros noviembre: 898 identidades, 885 coincidencias, 9 cambios exactos, 13 sin coincidencia y 9 mutaciones; no validación clínica.');
