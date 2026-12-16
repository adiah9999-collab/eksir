const C='eksir-v45';const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
/* الشبكة أولاً مع مهلة ٤ ثوانٍ، وإذا ما فيه إنترنت أو كان بطيئاً يفتح من النسخة المحفوظة فوراً */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const cached=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'));
  const net=fetch(e.request,{cache:'no-store'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
  e.respondWith(new Promise(res=>{let done=false;const t=setTimeout(()=>{cached().then(r=>{if(r&&!done){done=true;res(r)}})},4000);
    net.then(r=>{if(!done){done=true;clearTimeout(t);res(r)}}).catch(()=>cached().then(r=>{if(!done){done=true;clearTimeout(t);res(r||Response.error())}}))}))});
