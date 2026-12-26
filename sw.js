// Cache one complete educational release, never Firebase or authenticated requests.
const PREFIX = 'appmedica-pwa:';
const SCOPE_PREFIX = PREFIX + new URL(self.registration.scope).pathname + ':';
const CACHE = SCOPE_PREFIX + '69-control-editorial-matriz';
const urls = ['./index.html','./manifest.webmanifest','./pwa.js','./auth.js','./offline-education.js','./icon-192.png','./icon-512.png']
  .map(path => new URL(path,self.registration.scope).href);
const [entry] = urls;
const scope = new URL(self.registration.scope);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      // addAll commits as a unit; a bad response must leave the previous worker active.
      await cache.addAll(urls.map(url => new Request(url,{cache:'reload',credentials:'omit',redirect:'error'})));
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key=>key!==CACHE&&key.startsWith(SCOPE_PREFIX)).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method!=='GET'||url.origin!==scope.origin) return;
  const isEntry = req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL(entry).pathname);
  if (!isEntry&&!urls.includes(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Pages and their scripts always come from the same active release.
    const response = await cache.match(isEntry?entry:url.href);
    if(response) return response;
    return new Response('No está disponible la copia educativa. Vuelva a abrir la app con conexión.',{
      status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}
    });
  })());
});
self.addEventListener('message', event => {
  if(event.data?.type!=='APP_MEDICA_LOCAL_STATUS'||!event.ports[0])return;
  event.waitUntil((async()=>{
    const cache = await caches.open(CACHE);
    const matches = await Promise.all(urls.map(url=>cache.match(url)));
    event.ports[0].postMessage({release:CACHE,complete:matches.every(Boolean)});
  })());
});
