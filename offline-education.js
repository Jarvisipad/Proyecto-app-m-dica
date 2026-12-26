(()=>{
  const by=id=>document.getElementById(id);
  const LOGIN=by('authPanel'), OFFLINE=by('offlineEducation');
  const readOnly=by('offlineOpen'), prepare=by('offlinePrepare'), cache=by('offlineCacheStatus');
  const key='app-medica-copia-educativa-v1';
  const day=24*60*60*1000;
  let currentApproved=false;
  let mode=false, expiry=null;
  const ready=()=>cache.dataset.ready==='true';
  function valid(){
    try{
      const saved=Number(localStorage.getItem(key)),age=Date.now()-saved;
      return Number.isFinite(saved)&&saved>0&&age>=0&&age<day;
    }catch{return false;}
  }
  function refresh(){
    readOnly.hidden=!(valid()&&(ready()||mode));
    prepare.hidden=!currentApproved;
    prepare.disabled=!ready()||!navigator.onLine;
    prepare.textContent=valid()?'Renovar copia educativa por 24 horas':'Habilitar catálogo sin conexión por 24 horas';
  }
  function close(){
    clearTimeout(expiry);mode=false;OFFLINE.hidden=true;by('offlineDetail').replaceChildren();
    if(by('clinicalApp').hidden)LOGIN.hidden=false;
    refresh();
  }
  function revoke(){
    currentApproved=false;
    try{localStorage.removeItem(key);}catch{}
    if(mode)close();else refresh();
  }
  // An offline selection is a local preference for public static material, not a role or token.
  function onProfile(event){
    const state=event.detail;
    if(state==='locked'){revoke();return;}
    currentApproved=state==='catalog';
    if(currentApproved&&mode)close();else refresh();
  }
  prepare.addEventListener('click',()=>{
    if(!currentApproved||!navigator.onLine||!ready())return;
    try{
      const at=Date.now();localStorage.setItem(key,String(at));
      by('offlinePrepareStatus').textContent='Copia de simulación habilitada en este dispositivo por 24 horas. No guarda credenciales.';
    }catch{by('offlinePrepareStatus').textContent='El dispositivo no permitió guardar la preferencia.';}
    refresh();
  });
  const localNote=row=>scopedNote57(integralRows,clinicalNotes,row);
  // Reference metadata is already in the bundled, public educational records.
  // Keep the original URLs readable offline, without fetching or implying validation.
  function addReferences(root,raw){
    const block=document.createElement('details'), title=document.createElement('summary');
    title.textContent='Referencias · sin verificar conexión';
    const list=document.createElement('ul'), status=document.createElement('p');
    status.setAttribute('role','status');
    for(const item of (Array.isArray(raw)?raw:[raw])){
      const label=Array.isArray(item)?item[0]:item;
      if(typeof label!=='string'||!label.trim())continue;
      const li=document.createElement('li');
      li.textContent=label;
      if(Array.isArray(item)&&typeof item[1]==='string'){
        const source=item[1].trim();
        try{
          const url=new URL(source);
          if(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password){
            const link=document.createElement('a');
            link.href=source;link.textContent=source;link.target='_blank';link.rel='noopener noreferrer';
            link.style.display='block';link.style.overflowWrap='anywhere';
            link.addEventListener('click',event=>{
              if(!navigator.onLine){
                event.preventDefault();
                status.textContent='Sin conexión: conserve la referencia y ábrala cuando vuelva a tener internet.';
              }else status.textContent='';
            });
            li.append(link);
          }
        }catch{/* Keep the citation text even for an invalid source URL. */}
      }
      list.append(li);
    }
    if(!list.childElementCount)return;
    const note=document.createElement('p');
    note.textContent='Puede leer y copiar las referencias sin conexión. Para abrir el documento original necesita internet; la disponibilidad y vigencia no se han comprobado en esta vista.';
    block.append(title,note,list,status);root.append(block);
  }
  function showRoute(row){
    // Use public in-memory material already in the bundled HTML, never a saved user record.
    const root=by('offlineDetail'); root.replaceChildren();
    const h=document.createElement('h3');h.textContent=row.name;h.tabIndex=-1;root.append(h);h.focus({preventScroll:true});root.scrollIntoView({block:'start'});
    const note=document.createElement('p');note.textContent=[row.area,row.group].filter(Boolean).join(' / ');root.append(note);
    const record=localNote(row);
    if(sharedRoute57(integralRows,row)){
      const p=document.createElement('p');p.textContent='Sin ficha asignada a este ámbito. No inferir tratamiento ni evaluación a partir de un título compartido.';root.append(p);
      const historical=Object.hasOwn(clinicalNotes,row.name)?clinicalNotes[row.name]:null;
      if(historical?.sources){
        const h=document.createElement('p');h.textContent='Referencias históricas por título; sin asignar al ámbito exacto.';root.append(h);
        addReferences(root,historical.sources);
      }
      return;
    }
    if(!record){
      const p=document.createElement('p');p.textContent='Esta entrada no tiene una ficha específica disponible en esta vista local. Consulte los borradores vinculados al volver a conectarse.';root.append(p);return;
    }
    for(const [label,k] of [['Alcance','scope'],['Evaluación inicial','assessment'],['Decisión','decision'],['Tratamiento · borrador','therapy'],['Seguridad, seguimiento y remisión','follow'],['Referencias · sin verificar conexión','sources']]){
      const raw=record[k];
      if(!raw)continue;
      if(k==='sources'){addReferences(root,raw);continue;}
      const value=Array.isArray(raw)?raw.map(x=>Array.isArray(x)?x[0]:x).filter(x=>typeof x==='string').join(' · '):raw;
      if(typeof value!=='string'||!value.trim())continue;
      const block=document.createElement('details'), title=document.createElement('summary'), body=document.createElement('p');
      title.textContent=label;body.textContent=value;block.open=k==='assessment';block.append(title,body);root.append(block);
    }
  }
  function populate(){
    const query=by('offlineSearch').value;
    const list=by('offlineList');list.replaceChildren();by('offlineDetail').replaceChildren();
    const matches=search44(integralRows,'',query);
    // Keep the existing ability to look up an entire area by its label.
    const rows=matches.length?matches:integralRows.filter(row=>normIntegral(row.area)===normIntegral(query.trim()));
    let readable=0;
    for(const row of rows){
      const shared=sharedRoute57(integralRows,row),hasNote=!!localNote(row);
      if(hasNote)readable++;
      const item=document.createElement('div');
      item.dataset.localTitle=row.name;item.dataset.localArea=row.area||'';item.setAttribute('role','listitem');
      item.style.cssText='display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;padding:.35rem 0;border-bottom:1px solid #cbd5e1';
      const title=document.createElement(hasNote||shared?'button':'span');
      title.textContent=[row.name,row.area].filter(Boolean).join(' · ');
      const status=document.createElement('small');status.id='offlineResultStatus'+list.childElementCount;
      status.textContent=hasNote?'Ficha educativa disponible':shared?'Sin ficha asignada a este ámbito':'Sin ficha local';
      if(hasNote||shared){
        title.type='button';title.setAttribute('aria-describedby',status.id);
        title.addEventListener('click',()=>showRoute(row));
      }
      item.append(title,status);list.append(item);
    }
    by('offlineCount').textContent=rows.length+(rows.length===1?' resultado':' resultados')+' · '+readable+' con ficha educativa local.';
  }
  readOnly.addEventListener('click',()=>{
    if(!valid()||!ready()||!by('clinicalApp').hidden)return;
    mode=true;LOGIN.hidden=true;OFFLINE.hidden=false;populate();
    try{
      const remaining=Number(localStorage.getItem(key))+day-Date.now();
      expiry=setTimeout(close,Math.max(0,remaining));
    }catch{close();return;}
    by('offlineSearch').focus();
  });
  by('offlineClose').addEventListener('click',close);
  by('offlineList').setAttribute('role','list');
  by('offlineSearch').placeholder='Ej.: ACV, IVU o dolor en el pecho';
  by('offlineSearch').addEventListener('input',populate);
  window.addEventListener('app-medica-cache-status',refresh);
  window.addEventListener('app-medica-offline-profile',onProfile);
  window.addEventListener('offline',()=>{currentApproved=false;refresh();});
  // A network hint does not mean the profile was validated; keep the note open.
  window.addEventListener('online',refresh);
  window.addEventListener('storage',event=>{if(event.key===key){if(!valid()&&mode)close();else refresh();}});
  window.addEventListener('pageshow',()=>{if(mode&&!valid())close();else refresh();});
  window.addEventListener('focus',()=>{if(mode&&!valid())close();else refresh();});
  refresh();
})();
