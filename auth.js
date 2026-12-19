const el=id=>document.getElementById(id);
const status=t=>el('authStatus').textContent=t;
const panel=el('authPanel'), clinical=el('clinicalApp');
const controls=['authLogin','authRegister','authReset'];
const localProfile=state=>window.dispatchEvent(new CustomEvent('app-medica-offline-profile',{detail:state}));
const lock=()=>{clinical.hidden=true;panel.hidden=!el('offlineEducation').hidden;localProfile('unverified');};
lock();
const notConnected='La cuenta requiere verificación en línea. Si habilitó el catálogo educativo, puede abrirlo por separado.';
let started=false,starting=false,startFailed=false,hadUser=false;
const retryAuth=document.createElement('button');
retryAuth.type='button';retryAuth.hidden=true;retryAuth.textContent='Recargar para verificar la cuenta';
retryAuth.onclick=()=>{if(navigator.onLine&&el('offlineEducation').hidden)location.reload();};
panel.append(retryAuth);
async function startAuth(){
 if(!navigator.onLine||started||starting)return;
 if(startFailed){retryAuth.hidden=false;return;}
 starting=true;status('Verificando la conexión con la cuenta…');
 try {
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js');
 const f=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js');
 const app=initializeApp({apiKey:'AIzaSyAN6a2aR2b3n7cSqO_qJnzXlCdi9tFO588',authDomain:'proyecto-app-medica-4e5ac.firebaseapp.com',projectId:'proyecto-app-medica-4e5ac',storageBucket:'proyecto-app-medica-4e5ac.firebasestorage.app',messagingSenderId:'629784343650',appId:'1:629784343650:web:bc52b684e7d2ea3cb98d3b'});
 const dbm=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js');
 const db=dbm.getFirestore(app);
 const auth=f.getAuth(app);auth.languageCode='es';
 let busy=false;
 const email=()=>el('authEmail').value.trim();
 const password=()=>el('authPassword').value;
 const persistence=()=>f.setPersistence(auth,el('authRemember').checked?f.browserLocalPersistence:f.browserSessionPersistence);
 let adminPanel=document.createElement('section');adminPanel.hidden=true;clinical.prepend(adminPanel);
 const roles={admin:'Administrador',doctor:'Médico',student:'Estudiante',reviewer:'Revisor clínico',pending:'Pendiente',suspended:'Suspendido'};
 let stopProfile=()=>{}, adminEpoch=0;
 function clearAdmin(){adminEpoch++;adminPanel.hidden=true;adminPanel.replaceChildren();}
 function showAdmin(user){
 clearAdmin();adminPanel.hidden=false;
 const heading=document.createElement('h2');heading.textContent='Administración de usuarios · 5.0';
 const refresh=document.createElement('button');refresh.textContent='Actualizar usuarios';
 const search=document.createElement('input');search.placeholder='Buscar nombre, profesión o UID';
 const filter=document.createElement('select');filter.add(new Option('Todos los roles',''));for(const [k,v] of Object.entries(roles))filter.add(new Option(v,k));
 const msg=document.createElement('p'), list=document.createElement('div');msg.setAttribute('role','status');adminPanel.append(heading,refresh,search,filter,msg,list);
 let rows=[];const epoch=adminEpoch;
 function draw(){list.replaceChildren();const q=search.value.toLowerCase();for(const row of rows){const p=row.data();if(filter.value&&p.role!==filter.value)continue;if(![p.name,p.profession,row.id].join(' ').toLowerCase().includes(q))continue;
 const item=document.createElement('div'), label=document.createElement('p');label.textContent=(p.name||'Sin nombre')+' | '+(p.profession||'Sin profesión')+' | '+(roles[p.role]||'Rol desconocido')+' | '+row.id;item.style.cssText='padding:12px 0;border-bottom:1px solid #ccd9df';item.append(label);
 if(row.id!==user.uid&&p.role!=='admin'){const sel=document.createElement('select');for(const k of ['pending','student','doctor','reviewer','suspended'])sel.add(new Option(roles[k],k));sel.value=p.role;const save=document.createElement('button');save.textContent='Guardar rol';save.onclick=async()=>{if(epoch!==adminEpoch||auth.currentUser!==user||!sel.value||!confirm('¿Cambiar el rol a '+roles[sel.value]+'?'))return;save.disabled=true;try{await dbm.updateDoc(row.ref,{role:sel.value});await load();}catch{msg.textContent='No se pudo cambiar el rol. Revise permisos y conexión.';}finally{save.disabled=false;}};item.append(sel,save);}list.append(item);}}
 async function load(){refresh.disabled=true;try{const snap=await dbm.getDocsFromServer(dbm.collection(db,'users'));if(epoch!==adminEpoch||auth.currentUser!==user)return;rows=snap.docs;msg.textContent=rows.length+' perfiles registrados';draw();}catch{if(epoch===adminEpoch)msg.textContent='No se pudo consultar usuarios. Revise permisos y conexión.';}finally{refresh.disabled=false;}}
 refresh.onclick=load;search.oninput=filter.onchange=draw;load();
 }
 const accessStyle=document.createElement('style');accessStyle.textContent='#clinicalApp.student-only > section:not(#study15):not(:has(#authLogout)):not(:has(#pwaStatus)),#clinicalApp.student-only > nav,#clinicalApp.student-only > button{display:none!important}#clinicalApp.student-only #study15{display:block!important}';document.head.append(accessStyle);
 function render(user,profile){profileBox.hidden=true;lock();clearAdmin();clinical.classList.remove('student-only');for(const id of ['authResend','authCheck','authExit'])el(id).hidden=!user||(id==='authResend'&&user.emailVerified);el('authForm').hidden=!!user;el('authReset').hidden=!!user;if(!user){status('Ingrese sus credenciales o cree una cuenta.');return;}if(!user.emailVerified){localProfile('locked');status('Verifique su correo mediante el enlace recibido. Después pulse Ya verifiqué mi correo.');return;}if(!navigator.onLine||!profile){status('No se pudo verificar el perfil. Intente nuevamente con conexión.');return;}if(profile.role!=='suspended'&&(!profile.name?.trim()||!profile.profession?.trim())){localProfile('locked');profileBox.hidden=false;profileName.value=profile.name||'';profileProfession.value=profile.profession||'';status('Complete su perfil para continuar.');return;}if(!['admin','doctor','student','reviewer'].includes(profile.role)){localProfile('locked');status(profile.role==='pending'?'Cuenta pendiente de aprobación.':profile.role==='suspended'?'Cuenta suspendida. Contacte al administrador.':'Rol no autorizado.');return;}el('authIdentity').textContent='Sesión: '+(user.email||'')+' | '+(profile.name||'Perfil sin nombre')+' | '+(profile.profession||'Profesión sin registrar')+' | Rol: '+roles[profile.role];if(profile.role==='student'){clinical.classList.add('student-only');el('modeStudy').click();}else{el('modeUrg').click();}panel.hidden=true;clinical.hidden=false;localProfile(profile.role==='student'?'locked':'catalog');if(profile.role==='admin')showAdmin(user);}
 const profileBox=document.createElement('form');profileBox.hidden=true;
 const profileName=document.createElement('input');profileName.placeholder='Nombre completo';profileName.setAttribute('aria-label','Nombre completo');profileName.required=true;profileName.maxLength=120;
 const profileProfession=document.createElement('input');profileProfession.placeholder='Profesión o carrera';profileProfession.setAttribute('aria-label','Profesión o carrera');profileProfession.required=true;profileProfession.maxLength=100;
 const profileSave=document.createElement('button');profileSave.textContent='Guardar perfil';profileBox.append(profileName,profileProfession,profileSave);panel.append(profileBox);
 profileBox.onsubmit=e=>{e.preventDefault();run(async()=>{const u=auth.currentUser;if(!u||!u.emailVerified)return;const name=profileName.value.trim(),profession=profileProfession.value.trim();if(!name||!profession){status('Complete nombre y profesión.');return;}await dbm.updateDoc(dbm.doc(db,'users',u.uid),{name,profession});await verify(u);});};
 let verification=0;
 async function verify(user){
  const attempt=++verification;stopProfile();clearAdmin();lock();
  if(!navigator.onLine){status(notConnected);return;}
  if(!user){render(null);return;}
  try{
   await f.reload(user);await f.getIdToken(user,true);
   if(attempt!==verification||auth.currentUser!==user)return;
   if(!user.emailVerified||!navigator.onLine){render(user);return;}
   const ref=dbm.doc(db,'users',user.uid);
   const profile=await dbm.runTransaction(db,async tx=>{
    const snap=await tx.get(ref);
    if(snap.exists())return snap.data();
    const data={uid:user.uid,name:'',profession:'',role:'pending'};
    tx.set(ref,data);return data;
   });
   if(attempt!==verification||auth.currentUser!==user||!navigator.onLine)return;
   if(profile.uid!==user.uid){localProfile('locked');throw new Error('Perfil incompatible');}
   render(user,profile);
   stopProfile=dbm.onSnapshot(ref,{includeMetadataChanges:true},snap=>{if(attempt!==verification||auth.currentUser!==user)return;if(snap.metadata.fromCache){lock();clearAdmin();status('Verificando perfil en línea.');return;}const p=snap.data();if(!p||p.uid!==user.uid)localProfile('locked');render(user,p&&p.uid===user.uid?p:null);},error=>{if(attempt===verification){if(error?.code==='permission-denied')localProfile('locked');lock();clearAdmin();status('No se pudo verificar el perfil.');}});
  }catch(error){
   if(attempt!==verification)return;
   if(['permission-denied','auth/user-disabled','auth/user-token-expired','auth/user-not-found'].includes(error?.code))localProfile('locked');
   status('No fue posible verificar la sesión o el perfil. Conéctese a internet e intente nuevamente.');
   el('authCheck').hidden=false;el('authExit').hidden=false;
  }
 }
 async function run(fn){if(busy)return;busy=true;try{await fn();}catch(e){const messages={'auth/weak-password':'La contraseña no cumple la política de seguridad.','auth/password-does-not-meet-requirements':'Use al menos ocho caracteres, mayúscula, minúscula, número y símbolo.','auth/too-many-requests':'Demasiados intentos. Intente más tarde.','auth/network-request-failed':'No hay conexión disponible.'};status(messages[e.code]||'No se pudo completar la solicitud. Revise los datos o intente más tarde.');}finally{busy=false;el('authPassword').value='';}}
 el('authForm').addEventListener('submit',e=>{e.preventDefault();run(async()=>{await persistence();await f.signInWithEmailAndPassword(auth,email(),password());});});
 el('authRegister').onclick=()=>run(async()=>{if(!el('authForm').reportValidity())return;const p=password();if(p.length<8||!/[A-Z]/.test(p)||!/[a-z]/.test(p)||!/[0-9]/.test(p)||! /[^A-Za-z0-9]/.test(p)){status('Use al menos ocho caracteres, mayúscula, minúscula, número y símbolo.');return;}await persistence();const c=await f.createUserWithEmailAndPassword(auth,email(),p);await f.sendEmailVerification(c.user);status('Revise su correo y la carpeta de spam para verificar la cuenta.');});
 el('authReset').onclick=()=>run(async()=>{if(!el('authEmail').reportValidity())return;try{await f.sendPasswordResetEmail(auth,email());}catch(e){if(e.code!=='auth/user-not-found')throw e;}status('Si existe una cuenta asociada, recibirá instrucciones para restablecer la contraseña.');});
 el('authResend').onclick=()=>run(async()=>{if(auth.currentUser){await f.sendEmailVerification(auth.currentUser);status('Solicitud de verificación enviada. Revise su correo.');}});
 el('authCheck').onclick=()=>run(()=>verify(auth.currentUser));
 el('authLogout').onclick=el('authExit').onclick=()=>run(async()=>{++verification;stopProfile();clearAdmin();lock();localProfile('locked');await f.signOut(auth);});
 window.addEventListener('offline',()=>{++verification;stopProfile();clearAdmin();lock();status('Sin conexión. La cuenta requiere verificación en línea. Si habilitó el catálogo educativo, puede abrirlo por separado.');});window.addEventListener('online',()=>verify(auth.currentUser));
 started=true;
 f.onAuthStateChanged(auth,user=>{
  if(!user&&hadUser)localProfile('locked');
  hadUser=!!user;
  void verify(user);
 });
 controls.forEach(id=>el(id).disabled=false);
 }catch{
  startFailed=true;retryAuth.hidden=!navigator.onLine;status(notConnected);
 }finally{starting=false;}
}
window.addEventListener('online',()=>{if(!started)void startAuth();});
window.addEventListener('offline',()=>{if(!started){retryAuth.hidden=true;status(notConnected);}});
if(navigator.onLine)void startAuth();else status(notConnected);
