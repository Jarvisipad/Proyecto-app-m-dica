const el=id=>document.getElementById(id);
const status=t=>el('authStatus').textContent=t;
const panel=el('authPanel'), clinical=el('clinicalApp');
const controls=['authLogin','authRegister','authReset'];
const lock=()=>{clinical.hidden=true;panel.hidden=false;};
lock();
try {
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js');
 const f=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js');
 const app=initializeApp({apiKey:'AIzaSyAN6a2aR2b3n7cSqO_qJnzXlCdi9tFO588',authDomain:'proyecto-app-medica-4e5ac.firebaseapp.com',projectId:'proyecto-app-medica-4e5ac',storageBucket:'proyecto-app-medica-4e5ac.firebasestorage.app',messagingSenderId:'629784343650',appId:'1:629784343650:web:bc52b684e7d2ea3cb98d3b'});
 const auth=f.getAuth(app);auth.languageCode='es';
 let busy=false;
 const email=()=>el('authEmail').value.trim();
 const password=()=>el('authPassword').value;
 const persistence=()=>f.setPersistence(auth,el('authRemember').checked?f.browserLocalPersistence:f.browserSessionPersistence);
 function render(user){lock();for(const id of ['authResend','authCheck','authExit'])el(id).hidden=!user;el('authForm').hidden=!!user;el('authReset').hidden=!!user; if(!user){status('Ingrese sus credenciales o cree una cuenta.');return;}if(!user.emailVerified){status('Verifique su correo mediante el enlace recibido. Después pulse Ya verifiqué mi correo.');return;}if(!navigator.onLine){status('Conéctese a internet para verificar el acceso.');return;}el('authIdentity').textContent='Sesión: '+(user.email||'');panel.hidden=true;clinical.hidden=false;}
 async function verify(user){lock();if(!user){render(null);return;}try{await f.reload(user);await f.getIdToken(user,true);if(auth.currentUser===user)render(user);}catch{status('No fue posible verificar la sesión. Conéctese a internet e intente nuevamente.');el('authCheck').hidden=false;el('authExit').hidden=false;}}
 async function run(fn){if(busy)return;busy=true;try{await fn();}catch(e){const messages={'auth/weak-password':'La contraseña no cumple la política de seguridad.','auth/password-does-not-meet-requirements':'Use al menos ocho caracteres, mayúscula, minúscula, número y símbolo.','auth/too-many-requests':'Demasiados intentos. Intente más tarde.','auth/network-request-failed':'No hay conexión disponible.'};status(messages[e.code]||'No se pudo completar la solicitud. Revise los datos o intente más tarde.');}finally{busy=false;el('authPassword').value='';}}
 el('authForm').addEventListener('submit',e=>{e.preventDefault();run(async()=>{await persistence();await f.signInWithEmailAndPassword(auth,email(),password());});});
 el('authRegister').onclick=()=>run(async()=>{if(!el('authForm').reportValidity())return;const p=password();if(p.length<8||!/[A-Z]/.test(p)||!/[a-z]/.test(p)||!/[0-9]/.test(p)||! /[^A-Za-z0-9]/.test(p)){status('Use al menos ocho caracteres, mayúscula, minúscula, número y símbolo.');return;}await persistence();const c=await f.createUserWithEmailAndPassword(auth,email(),p);await f.sendEmailVerification(c.user);status('Revise su correo y la carpeta de spam para verificar la cuenta.');});
 el('authReset').onclick=()=>run(async()=>{if(!el('authEmail').reportValidity())return;try{await f.sendPasswordResetEmail(auth,email());}catch(e){if(e.code!=='auth/user-not-found')throw e;}status('Si existe una cuenta asociada, recibirá instrucciones para restablecer la contraseña.');});
 el('authResend').onclick=()=>run(async()=>{if(auth.currentUser){await f.sendEmailVerification(auth.currentUser);status('Solicitud de verificación enviada. Revise su correo.');}});
 el('authCheck').onclick=()=>run(()=>verify(auth.currentUser));
 el('authLogout').onclick=el('authExit').onclick=()=>run(async()=>{lock();await f.signOut(auth);});
 window.addEventListener('offline',()=>{lock();status('Sin conexión. El acceso requiere verificación en línea.');});window.addEventListener('online',()=>verify(auth.currentUser));
 f.onAuthStateChanged(auth,user=>verify(user));controls.forEach(id=>el(id).disabled=false);
}catch{status('No se pudo cargar Firebase. Compruebe la conexión y recargue la página.');}
