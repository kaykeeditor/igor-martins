// Aplicativo: sempre busca a versão mais nova; sem internet, abre a última que viu.
const C='igor-1',PESADO=/\.(mp4|mov|zip|wav|pdf)$/i;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range')||PESADO.test(u.pathname))return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q);if(r.ok)e.waitUntil(c.put(q,r.clone()));return r}catch(x){const v=await c.match(q,{ignoreSearch:true});if(v)return v;throw x}})())});
