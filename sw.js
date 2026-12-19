// Dedicated, path-scoped cache: never read or remove data belonging to other PWAs.
const SCOPE=new URL(self.registration.scope);
const PREFIX='offshore-flight-manager:'+SCOPE.pathname+':';
const CACHE=PREFIX+'v1.0.1';
const ASSETS=['./','./index.html','./style.css','./core.js','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'].map(p=>new URL(p,SCOPE).href);
const SHELL=new URL('./index.html',SCOPE).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).catch(async()=>{const cache=await caches.open(CACHE);return cache.match(SHELL)}));
    return;
  }
  if(ASSETS.includes(url.href))event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(request))||fetch(request)));
});
