const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'), old=process.env.APP_MEDICA_OLD;
const files={
 'index.html':'text/html; charset=utf-8','sw.js':'application/javascript','auth.js':'application/javascript','pwa.js':'application/javascript','offline-education.js':'application/javascript','manifest.webmanifest':'application/manifest+json','icon-192.png':'image/png','icon-512.png':'image/png'
};
let release=1, failAsset=false, privateGets=0;
const fixture={
 'firebase-app.js':'export const initializeApp=x=>x;',
 'firebase-auth.js':`
  const auth={currentUser:{uid:'fixture',email:'ejemplo@example.invalid',emailVerified:true}};
  export const getAuth=()=>auth,reload=async()=>{if(window.fixtureBackendUnavailable)throw Object.assign(new Error('synthetic captive connection'),{code:'auth/network-request-failed'});},getIdToken=async()=>'fixture';
  export const onAuthStateChanged=(a,cb)=>{window.fixtureAuthChanged=cb;queueMicrotask(()=>cb(auth.currentUser));};
  export const signOut=async a=>{a.currentUser=null;window.fixtureAuthChanged(null);};
 `,
 'firebase-firestore.js':`
  const profile=role=>({uid:'fixture',name:'Persona ficticia',profession:'Profesión ficticia',role});
  export const getFirestore=()=>({}),doc=()=>({}),collection=()=>({}),getDocsFromServer=async()=>({docs:[]});
  export const runTransaction=async(_,fn)=>fn({get:async()=>({exists:()=>true,data:()=>profile(window.fixtureRole)}),set(){}});
  export const onSnapshot=(_,opts,success,error)=>{window.fixtureProfile=(role,fromCache=false)=>success({metadata:{fromCache},data:()=>profile(role)});return ()=>{delete window.fixtureProfile;};};
 `
};
(async()=>{
 const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/private'){privateGets++;res.end('not a cached route');return;}
  let name=url.pathname.replace(/^\/app\//,'')||'index.html';
  const source=release===0?old:root;
  if(!Object.hasOwn(files,name)||(failAsset&&name==='offline-education.js')){res.writeHead(404).end('missing');return;}
  let body=fs.readFileSync(path.join(source,name));
  if(release===2&&name==='sw.js')body=Buffer.from(body.toString().replace('71-inventario-rutas','72-fixture'));
  if(release===2&&name==='index.html')body=Buffer.from(body.toString().replace('<body>','<body data-fixture-release="2">'));
  res.writeHead(200,{'Content-Type':files[name],'Cache-Control':'no-store'}).end(body);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/app/';
 let browser;
 try{
  const executablePath=process.env.CHROME_HEADLESS_SHELL;
  const channel=process.env.APP_MEDICA_BROWSER_CHANNEL;
  if(channel&&executablePath)throw new Error('Choose APP_MEDICA_BROWSER_CHANNEL or CHROME_HEADLESS_SHELL, not both.');
  if(channel&&!['chrome','msedge'].includes(channel))throw new Error('APP_MEDICA_BROWSER_CHANNEL must be chrome or msedge.');
  browser=await chromium.launch({chromiumSandbox:true,...(channel?{channel}:executablePath?{executablePath}:{})});
  const key='app-medica-copia-educativa-v1';
  const termCases=[
    ['ACV',['Déficit neurológico agudo']],
    ['A.C.V.',['Déficit neurológico agudo']],
    ['a. c. v.',['Déficit neurológico agudo']],
    ['I.V.U.',['Cistitis aguda no complicada','Pielonefritis']],
    ['F.A. arritmia',['Fibrilación auricular']],
    ['X.Y.Z.',[]],
    ['F..A',[]],
    ['sin F.A.',[]],
    ['no tengo dolor en el pecho',[]],
    ['niega dificultad respiratoria',[]],
    ['cistitis aguda no complicada',['Cistitis aguda no complicada']],
    ['IVU',['Cistitis aguda no complicada','Pielonefritis']],
    ['dolor precordial',['Dolor torácico','Síndrome coronario agudo']],
    ['¿Me duele el pecho?',['Dolor torácico']],
    ['dolor en el pecho',['Dolor torácico']],
    ['dificultad respiratoria',['Disnea aguda']],
    ['falta de aire',['Disnea aguda']],
    ['dificultad respiratoria en niños',['Dificultad respiratoria en niños']],
    ['Vómito con sangre',['Hemorragia digestiva','Sangrado digestivo alto']],
    ['FA',['Fibrilación auricular']],
    ['FA arritmia',['Fibrilación auricular']],
    ['cefalea aguda',['Cefalea aguda']],
    ['INFARTO',['Dolor torácico','Síndrome coronario agudo']],
    ['bronquitis aguda',['Bronquitis aguda']],
    ['zzsincoincidenciasxzz',[]]
  ];
  async function make(role){
   const ctx=await browser.newContext(), p=await ctx.newPage(),errs=[];
   p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(6500);
   await ctx.addInitScript(role=>{window.fixtureRole=role;window.fixtureDocument=Math.random().toString(36);window.fixtureBackendUnavailable=sessionStorage.getItem('fixtureBackendUnavailable')==='yes';},role);
   await ctx.route('https://www.gstatic.com/firebasejs/**',r=>{
    const name=new URL(r.request().url()).pathname.split('/').at(-1);
    return r.fulfill({headers:{'access-control-allow-origin':'*'},contentType:'text/javascript',body:fixture[name]});
   });
   return {ctx,p,errs};
  }
  const {ctx,p,errs}=await make('admin');
  if(old){
   // Upgrade from the actual existing worker; ensure local readiness is not guessed.
   release=0;await p.goto(url);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
   if(fs.existsSync(path.join(old,'offline-education.js'))){
    await p.locator('#offlinePrepare').click();
    assert.match(await p.locator('#offlinePrepareStatus').textContent(),/24 horas/);
   }
   release=1;
   await p.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update();});
   await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting);
   await p.close();
  }
  const page=old?await ctx.newPage():p;
  const errors=old?[]:errs;if(old)page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(6500);
  const confirmCache=async pg=>pg.waitForFunction(()=>document.getElementById('offlineCacheStatus').dataset.ready==='true');
  await page.goto(url);await confirmCache(page);
  await page.getByText('Administración de usuarios · 5.0').waitFor();
  // Render the actual medicine result panel without a clinical action.
  const medMentions=label=>page.evaluate(label=>{
   const select=document.getElementById('drug');
   const option=Array.from(select.options).find(o=>o.textContent===label);
   if(!option)throw Error('Medicine option missing: '+label);
   select.value=option.value;select.dispatchEvent(new Event('change'));
   return [...pharmRefs56.querySelectorAll('details > summary')].map(n=>n.textContent);
  },label);
  assert(!(await medMentions('Adrenalina')).includes('Sepsis'));
  assert((await medMentions('Noradrenalina')).includes('Sepsis'));
  await page.evaluate(()=>{const select=document.getElementById('drug');select.value='';select.dispatchEvent(new Event('change'));});
  const realNow=new Date();
  await page.clock.setFixedTime(new Date('2027-01-01T04:59:59Z'));
  await page.evaluate(()=>{
   window.open=(url)=>{window.fixturePubMed=new URL(url).searchParams.get('term');};
  });
  await page.locator('#modeEvidence').click();
  const year=page.locator('#year15'), term=page.locator('#pub15 [name=term]');
  const submit=()=>page.locator('#pub15').getByRole('button',{name:'Buscar en PubMed'}).click();
  const query=()=>page.evaluate(()=>window.fixturePubMed);
  await term.fill('upper gastrointestinal bleeding');
  await page.locator('#type15').selectOption('guideline[pt]');
  await year.focus();
  assert.equal(await year.getAttribute('max'),'2026');
  await submit();
  assert.equal(await query(),'upper gastrointestinal bleeding AND guideline[pt] AND 2024/01/01:2026/12/31[dp]');
  await page.locator('#save16').click();
  await page.clock.setFixedTime(new Date('2027-01-01T05:00:00Z'));
  await year.fill('2027');
  assert.equal(await year.getAttribute('max'),'2027');
  await submit();
  assert.equal(await query(),'upper gastrointestinal bleeding AND guideline[pt] AND 2027/01/01:2027/01/01[dp]');
  await year.fill('2028');await submit();
  assert.equal(await query(),'upper gastrointestinal bleeding AND guideline[pt] AND 2027/01/01:2027/01/01[dp]','future start is rejected');
  await year.clear();await submit();
  assert.equal(await query(),'upper gastrointestinal bleeding AND guideline[pt]');
  await page.locator('#saved16').getByRole('button',{name:'upper gastrointestinal bleeding · 2024 · Guía'}).click();
  await submit();
  assert.equal(await query(),'upper gastrointestinal bleeding AND guideline[pt] AND 2024/01/01:2027/01/01[dp]');
  await page.locator('#saved16').getByRole('button',{name:'Eliminar'}).click();
  await term.fill('hyperglycemic hyperosmolar state');
  await page.locator('#type15').selectOption('consensus statement[pt]');
  await year.fill('2024');await submit();
  assert.equal(await query(),'hyperglycemic hyperosmolar state AND consensus statement[pt] AND 2024/01/01:2027/01/01[dp]');
  await page.locator('#save16').click();
  await page.locator('#type15').selectOption('guideline[pt]');
  await page.locator('#save16').click();
  await page.locator('#saved16').getByRole('button',{name:'hyperglycemic hyperosmolar state · 2024 · Consenso',exact:true}).click();
  assert.equal(await page.locator('#type15').inputValue(),'consensus statement[pt]');
  await submit();
  assert.equal(await query(),'hyperglycemic hyperosmolar state AND consensus statement[pt] AND 2024/01/01:2027/01/01[dp]');
  await page.locator('#saved16').getByRole('button',{name:'Eliminar'}).first().click();
  await page.locator('#saved16').getByRole('button',{name:'Eliminar'}).first().click();
  await page.locator('#modeUrg').click();
  const auditSummary=page.getByText('Control editorial y filtros avanzados',{exact:true});
  if(!await page.locator('#coverageAudit').isVisible())await auditSummary.click();
  const matrix=await page.evaluate(()=>reviewMatrixRows(integralRows,clinicalNotes,coverage,cvDrafts));
  assert.equal(matrix.length,95,'one row per 94 catalogue entries plus header');
  assert.equal(new Set(matrix.slice(1).map(r=>JSON.stringify(r.slice(0,3)))).size,94);
  assert.equal(matrix.slice(1).filter(r=>r[2]==='Dengue').length,3);
  assert(matrix.slice(1).every(r=>r[4]==='No aprobado'));
  const hf=matrix.slice(1).find(r=>r[0]==='Urgencias'&&r[1]==='Cardiovascular'&&r[2]==='Insuficiencia cardíaca aguda');
  assert(hf[matrix[0].indexOf('Secciones cardiovasculares con señales de borrador')].includes('Tratamiento'));
  assert.match(hf[matrix[0].indexOf('Control documental preliminar')],/^Incompleto/);
  assert(matrix.slice(1).every(r=>r[matrix[0].indexOf('Dependencias exclusivamente IPS (registro manual)')]===''));
  // The specialty inventory must agree with the final catalogue and export, not an early snapshot.
  const specialtyInventory=await page.evaluate(()=>{
   const buttons=[...panel28.querySelectorAll('details button')];
   return {count:buttons.length,summary:panel28.children[2].textContent,
    rows:[...panel28.querySelectorAll('details')].flatMap(g=>[...g.querySelectorAll('button')].map(b=>[g.querySelector('summary').textContent.split(': ')[0],b.textContent]))};
  });
  assert.equal(specialtyInventory.count,94);
  const expectedInventory=matrix.slice(1).map(r=>JSON.stringify([r[0]+' / '+r[1],r[2]+' — '+r[3]])).sort();
  assert.deepEqual(specialtyInventory.rows.map(r=>JSON.stringify(r)).sort(),expectedInventory);
  assert.match(specialtyInventory.summary,/94 entradas:.*0 aprobadas/);
  assert.equal(matrix.slice(1).find(r=>r[0]==='Urgencias'&&r[1]==='Cardiovascular'&&r[2]==='Dolor torácico')[3],'Estructura vinculada');
  const csvExpected=await page.evaluate(()=>reviewMatrixCsv(reviewMatrixRows(integralRows,clinicalNotes,coverage,cvDrafts)));
  const downloadPromise=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exportar matriz para revisión clínica (CSV)',exact:true}).click();
  const download=await downloadPromise;
  assert.equal(download.suggestedFilename(),'matriz_revision_clinica.csv');
  assert.equal(fs.readFileSync(await download.path(),'utf8'),'\ufeff'+csvExpected);
  await page.clock.setFixedTime(realNow);

  if(old&&fs.existsSync(path.join(old,'offline-education.js')))assert.match(await page.locator('#offlinePrepare').textContent(),/Renovar/);
  await page.locator('#offlinePrepare').click();
  assert.match(await page.locator('#offlinePrepareStatus').textContent(),/24 horas/);
  assert.equal(await page.evaluate(k=>/^\d+$/.test(localStorage.getItem(k)),key),true);
  await page.evaluate(()=>window.fixtureProfile('admin',true));
  await page.locator('#clinicalApp').waitFor({state:'hidden'});
  await page.evaluate(()=>window.fixtureProfile('admin'));
  await page.locator('#clinicalApp').waitFor();
  await ctx.setOffline(true);
  await page.locator('#clinicalApp').waitFor({state:'hidden'});
  await page.reload();await confirmCache(page);
  await page.locator('#offlineOpen').click();
  await page.locator('#offlineEducation').waitFor();
  assert.equal(await page.locator('#clinicalApp').isVisible(),false);
  for(const condition of ['Dengue','Malaria']){
    await page.locator('#offlineSearch').fill(condition);
    const rows=page.locator('#offlineList [data-local-title="'+condition+'"]');
    assert.equal(await rows.count(),3);
    for(const area of ['Urgencias','Consulta externa','Salud territorial']){
      const label=condition+' · '+area;
      const button=rows.getByRole('button',{name:label,exact:true});
      assert.equal(await button.count(),1,'the care setting must be part of the accessible name');
      assert.equal(await button.textContent(),label,'same setting is visible before opening');
      const row=button.locator('..');
      assert.equal(await row.getByText('Sin ficha asignada a este ámbito',{exact:true}).count(),1);
      {
        await button.click();
        await page.locator('#offlineDetail').getByRole('heading',{name:condition,exact:true}).waitFor();
        await page.locator('#offlineDetail').getByText(new RegExp('^'+area+' / ')).waitFor();
        assert.equal(await page.locator('#offlineDetail').getByText('Tratamiento · borrador',{exact:true}).count(),0);
      }
    }
  }
  await page.locator('#offlineSearch').fill('dolor precordial');
  assert.equal(await page.locator('#offlineList').getByText('Sin ficha local',{exact:true}).count(),2);
  assert.equal(await page.locator('#offlineList button').count(),0);
  assert.match(await page.locator('#offlineCount').textContent(),/2 resultados.*0 con ficha/);
  await page.locator('#offlineSearch').fill('ACV');
  assert.equal(await page.locator('#offlineList').getByText('Ficha educativa disponible',{exact:true}).count(),1);
  await page.locator('#offlineList').getByRole('button',{name:/^Déficit neurológico agudo · /}).click();
  await page.locator('#offlineDetail').getByRole('heading',{name:'Déficit neurológico agudo',exact:true}).waitFor();
  await page.locator('#offlineSearch').fill('dolor precordial');
  assert.equal(await page.locator('#offlineDetail').getByRole('heading').count(),0);
  for(const [term,expected] of termCases){
    const online=await page.evaluate(term=>search44(integralRows,'',term).map(row=>row.name),term);
    assert.deepEqual([...online].sort(),[...expected].sort(),term+' online expected routes');
    await page.locator('#offlineSearch').fill(term);
    assert.deepEqual((await page.locator('#offlineList [data-local-title]').evaluateAll(nodes=>nodes.map(n=>n.dataset.localTitle))).sort(),[...expected].sort(),term+' offline parity');
  }
  assert.deepEqual(await page.evaluate(()=>search44(integralRows,'Salud territorial','falta de aire')),[],'symptom queries respect area filters');
  for(const [term,expected] of [['dolor en el pecho',1],['vómito con sangre',2]]){
   await page.locator('#offlineSearch').fill(term);
   assert.equal(await page.locator('#offlineList').getByText('Sin ficha local',{exact:true}).count(),expected);
   assert.equal(await page.locator('#offlineList button').count(),0);
  }
  await page.locator('#offlineSearch').fill('IVU');
  await page.locator('#offlineList').getByRole('button',{name:/^Pielonefritis · /}).click();
  await page.locator('#offlineDetail h3').getByText('Pielonefritis',{exact:true}).waitFor();
  // Exercise the absent-ficha case without changing any real catalogue content.
  await page.evaluate(()=>integralRows.push({name:'Ruta sintética sin ficha',area:'Pruebas',group:'Pruebas'}));
  await page.locator('#offlineSearch').fill('Ruta sintética sin ficha');
  assert.equal(await page.locator('#offlineList').getByText('Ruta sintética sin ficha · Pruebas',{exact:true}).count(),1);
  assert.equal(await page.locator('#offlineList').getByRole('button').count(),0);
  assert.equal(await page.locator('#offlineList').getByText('Sin ficha local',{exact:true}).count(),1);
  await page.evaluate(()=>integralRows.pop());
  await page.locator('#offlineSearch').fill('Consulta externa');
  assert((await page.locator('#offlineList [data-local-title]').count())>0,'preserve whole-area searches');
  await page.locator('#offlineSearch').fill('bronquitis aguda');
  await page.locator('#offlineList').getByRole('button',{name:/^Bronquitis aguda · /}).click();
  await page.locator('#offlineDetail').getByRole('heading',{name:'Bronquitis aguda'}).waitFor();
  await page.locator('#offlineDetail').getByText('Tratamiento · borrador',{exact:true}).waitFor();
  // Offline references must retain the exact, copyable source URL, without fetching it.
  const references=page.locator('#offlineDetail details').filter({has:page.getByText('Referencias · sin verificar conexión',{exact:true})});
  await references.locator('summary').click();
  const cdc='https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html';
  assert.match(await references.textContent(),/CDC 2024/);
  const link=references.getByRole('link',{name:cdc,exact:true});
  assert.equal(await link.getAttribute('href'),cdc,'retain actual source URL in offline reader');
  assert.equal(await link.getAttribute('target'),'_blank');
  const pagesBefore=ctx.pages().length;
  await link.click();
  assert.equal(ctx.pages().length,pagesBefore,'offline selection must not open a failing page');
  assert.match(await references.getByRole('status').textContent(),/conexión/);
  // A malformed source URL must not become executable markup or an unsafe link.
  await page.evaluate(()=>{clinicalNotes['Prueba sintética de referencias']={sources:[['Fuente ficticia','javascript:alert(1)'],['Otra fuente','https://example.invalid/reference'], 'Referencia textual']};integralRows.push({name:'Prueba sintética de referencias',area:'Pruebas',group:'Pruebas'});});
  await page.locator('#offlineSearch').fill('Prueba sintética de referencias');
  await page.locator('#offlineList').getByRole('button',{name:'Prueba sintética de referencias · Pruebas'}).click();
  const fixtureRefs=page.locator('#offlineDetail details').filter({has:page.getByText('Referencias · sin verificar conexión',{exact:true})});
  await fixtureRefs.locator('summary').click();
  assert.match(await fixtureRefs.textContent(),/Fuente ficticia/);
  assert.match(await fixtureRefs.textContent(),/Referencia textual/);
  assert.equal(await fixtureRefs.getByRole('link').count(),1);
  assert.equal(await fixtureRefs.getByRole('link').getAttribute('href'),'https://example.invalid/reference');
  await page.evaluate(()=>{delete clinicalNotes['Prueba sintética de referencias'];integralRows.pop();});
  await page.locator('#offlineSearch').fill('bronquitis aguda');
  await page.locator('#offlineList').getByRole('button',{name:/^Bronquitis aguda · /}).click();
  assert.equal(await page.locator('#offlineEducation input,#offlineEducation textarea').count(),1);
  assert.equal(await page.getByText('Administración de usuarios · 5.0').count(),0);
  assert.equal(await page.evaluate(async()=>{try{await fetch('/private');return true;}catch{return false;}}),false);
  assert.equal(privateGets,0);
  // Start this transition on a cold offline page with an open educational note.
  const doc=await page.evaluate(()=>window.fixtureDocument);
  await page.evaluate(()=>{sessionStorage.setItem('fixtureBackendUnavailable','yes');window.fixtureBackendUnavailable=true;});
  await ctx.setOffline(false);
  await page.waitForFunction(()=>navigator.onLine);
  await page.waitForFunction(()=>/No fue posible verificar/.test(document.getElementById('authStatus').textContent));
  assert.equal(await page.evaluate(()=>window.fixtureDocument),doc,'a network hint must not reload the reader');
  await page.locator('#offlineDetail').getByRole('heading',{name:'Bronquitis aguda'}).waitFor();
  assert.equal(await page.locator('#clinicalApp').isVisible(),false);
  assert.equal(await page.evaluate(k=>Boolean(localStorage.getItem(k)),key),true);
  await ctx.setOffline(true);
  await page.evaluate(()=>{sessionStorage.removeItem('fixtureBackendUnavailable');window.fixtureBackendUnavailable=false;});
  await ctx.setOffline(false);
  await page.getByText('Administración de usuarios · 5.0').waitFor();
  assert.equal(await page.evaluate(()=>window.fixtureDocument),doc,'verified recovery also needs no reload');
  assert.equal(await page.locator('#offlineEducation').isVisible(),false);
  // Failed install leaves old, fully functional worker and cache; good install waits.
  release=2;failAsset=true;
  const nextState=()=>page.evaluate(async()=>{
   const reg=await navigator.serviceWorker.ready;
   const install=new Promise(resolve=>reg.addEventListener('updatefound',()=>{
    const worker=reg.installing;
    worker.addEventListener('statechange',()=>{if(['redundant','installed','activated'].includes(worker.state))resolve(worker.state);});
   },{once:true}));
   await reg.update();return install;
  });
  assert.equal(await nextState(),'redundant');
  assert.equal(await page.locator('body').getAttribute('data-fixture-release'),null);
  failAsset=false;assert.equal(await nextState(),'installed');
  await page.reload();
  assert.equal(await page.locator('body').getAttribute('data-fixture-release'),null);
  await page.locator('#pwaStatus').evaluate(n=>n.closest('section').hidden=false);
  await page.getByText(/Hay una actualización lista/).waitFor();
  await page.close();
  const updated=await ctx.newPage();updated.on('pageerror',e=>errors.push(e.message));
  await updated.goto(url);await confirmCache(updated);
  assert.equal(await updated.locator('body').getAttribute('data-fixture-release'),'2');
  const ownCaches=await updated.evaluate(()=>caches.keys());
  assert.equal(ownCaches.filter(x=>x.startsWith('appmedica-pwa:')).length,1);
  await updated.evaluate(()=>window.fixtureProfile('suspended'));
  assert.equal(await updated.evaluate(k=>localStorage.getItem(k),key),null);
  await updated.evaluate(()=>window.fixtureProfile('admin'));
  await updated.locator('#offlinePrepare').click();
  assert.match(await updated.locator('#offlinePrepareStatus').textContent(),/24 horas/);
  await updated.locator('#authLogout').click();
  assert.equal(await updated.evaluate(k=>localStorage.getItem(k),key),null);
  await ctx.setOffline(true);await updated.reload();await confirmCache(updated);
  assert.equal(await updated.locator('#offlineOpen').isVisible(),false);
  assert.equal(await updated.locator('#clinicalApp').isVisible(),false);
  assert.deepEqual(errors,[]);await ctx.close();
  for(const role of ['student','suspended','pending']){
   const {ctx,p,errs}=await make(role);
   await p.goto(url);await confirmCache(p);
   await p.waitForFunction(()=>typeof window.fixtureAuthChanged==='function');
   if(role==='student')await p.locator('#study15').waitFor();
   else await p.locator('#authStatus').getByText(role==='pending'?/pendiente de aprobación/:/Cuenta suspendida/).waitFor();
   assert.equal(await p.locator('#offlinePrepare').isVisible(),false);
   assert.equal(await p.locator('#offlineEducation').isVisible(),false);
   assert.deepEqual(errs,[]);await ctx.close();
  }
  const past=await make('doctor');await past.p.goto(url);await confirmCache(past.p);await past.p.locator('#offlinePrepare').click();
  await past.p.evaluate(key=>localStorage.setItem(key,String(Date.now()-86400001)),key);
  await past.ctx.setOffline(true);await past.p.reload();await confirmCache(past.p);
  assert.equal(await past.p.locator('#offlineOpen').isVisible(),false);
  assert.equal(await past.p.locator('#clinicalApp').isVisible(),false);
  await past.ctx.close();
  console.log('PASS: instalación, actualización atómica y fallo de precarga; catálogo opt-in y siglas tras recargar sin red; aislamiento de cuenta y admin; reconexión, cierre, roles y caducidad.');
 }finally{
  try{if(browser)await browser.close();}
  finally{await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
