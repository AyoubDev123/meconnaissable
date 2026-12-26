// Hors ligne : la page vient du réseau si possible, sinon du cache. La version change à chaque génération.
const V='meconnaissable-4a20313893',FICHIERS=["./","manifest.webmanifest","icone-192.png","icone-512.png","titre-600.woff2","titre-700.woff2","texte.woff2","texte-italique.woff2","texte-ext.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meconnaissable-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)c.put('./',r.clone());return r}catch{return(await c.match('./'))||Response.error()}})());return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
