// Opens the app without internet after the first visit. A new version is used as soon as it is online.
const C='muzi-hub';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const slice=async(r,h)=>{const b=await r.blob(),m=/bytes=(\d+)-(\d*)/.exec(h);if(!m)return r;const s=+m[1],e=m[2]?Math.min(+m[2],b.size-1):b.size-1;return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':b.type||'audio/mp4','Content-Range':`bytes ${s}-${e}/${b.size}`,'Content-Length':e-s+1,'Accept-Ranges':'bytes'}})};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
 if(u.pathname.includes('/voice/')&&!u.pathname.endsWith('.json')){e.respondWith((async()=>{const c=await caches.open(C);let r=await c.match(u.href);if(!r){r=await fetch(u.href);if(!r.ok)return r;for(const k of await c.keys())if(new URL(k.url).pathname==u.pathname)await c.delete(k);await c.put(u.href,r.clone())}const h=q.headers.get('range');return h?slice(r,h):r})());return}
 e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q,{cache:'no-cache'});if(r.ok)c.put(q,r.clone());return r}catch(x){const r=await c.match(q,{ignoreSearch:true});if(r)return r;throw x}})())});
