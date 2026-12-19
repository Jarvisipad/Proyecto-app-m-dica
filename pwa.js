(()=>{
  const status=document.getElementById('pwaStatus'), button=document.getElementById('installPwa');
  const flag=document.getElementById('offlineCacheStatus');
  let prompt=null, ready=false, registration=null, generation=0;
  function update(){
    status.textContent=(navigator.onLine?'Red detectada; la cuenta se verifica por separado. ':'Sin conexión: vigencia clínica no verificable. ')+
      (ready?'Copia educativa local preparada.':'Copia local aún no confirmada.')+
      (registration?.waiting?' Hay una actualización lista. Cierre las ventanas de la app y vuelva a abrirla.':'');
    flag.dataset.ready=String(ready);
    window.dispatchEvent(new Event('app-medica-cache-status'));
  }
  async function check(){
    const attempt=++generation, controller=navigator.serviceWorker?.controller;
    if(!controller){ready=false;update();return;}
    const channel=new MessageChannel();
    const confirmed=await new Promise(resolve=>{
      const timeout=setTimeout(()=>resolve(false),1500);
      channel.port1.onmessage=event=>{
        clearTimeout(timeout);resolve(event.data?.complete===true&&typeof event.data.release==='string');
      };
      try{controller.postMessage({type:'APP_MEDICA_LOCAL_STATUS'},[channel.port2]);}
      catch{clearTimeout(timeout);resolve(false);}
    });
    channel.port1.close();
    if(attempt===generation){ready=confirmed;update();}
  }
  window.addEventListener('online',check);window.addEventListener('offline',check);
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;button.hidden=false;});
  button.addEventListener('click',async()=>{if(!prompt)return;await prompt.prompt();prompt=null;button.hidden=true;});
  update();
  if(!('serviceWorker' in navigator)||!window.isSecureContext){
    status.textContent='Para instalar y guardar sin conexión, abra el sitio mediante HTTPS.';return;
  }
  navigator.serviceWorker.addEventListener('controllerchange',check);
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
    registration=reg;
    reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',update));
    return check();
  }).catch(()=>{
    // An already active worker can still confirm the local copy when the network is absent.
    void check();
  });
})();
