/* ARCHI — service worker v19
   · Con conexión: la página se pide siempre al servidor, así una versión nueva sale a la primera.
   · Sin conexión (o si tarda más de 4 s): se usa la copia guardada.
   · Los archivos se guardan saltándose la caché HTTP (GitHub Pages permite reutilizarlos 10 min).
   · Solo toca cachés de ARCHI: IberProtege comparte dominio y tiene las suyas. */
const PREFIX='archi-ses-v', V='19', CACHE=PREFIX+V;
const SHELL='./index.html';
const ASSETS=[SHELL,'./app.js?v='+V,'./jspdf.umd.min.js?v='+V,'./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
const precache=()=>caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'}))));
const saved=k=>caches.open(CACHE).then(c=>c.match(k));

self.addEventListener('install',e=>{ e.waitUntil(precache().then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  // las versiones 15 a 18 se quedaban atascadas: refrescar una vez las ventanas abiertas con ellas
  if(old.some(k=>Number(k.slice(PREFIX.length))<19)){
    for(const w of await self.clients.matchAll({type:'window'})){ try{ w.navigate(w.url).catch(()=>{}); }catch(_){} }
  }
})()); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  if(r.mode==='navigate'){
    const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>{ if(!x.ok) throw new Error(x.status); return x; });
    // si otra app del dominio borró nuestra copia sin conexión, rehacerla
    e.waitUntil(net.then(()=>saved(SHELL)).then(c=>c||precache()).catch(()=>{}));
    e.respondWith((async()=>{
      const slow=new Promise(res=>setTimeout(res,4000)).then(()=>saved(SHELL)).then(c=>c||net);
      try{ return await Promise.race([net,slow]); }catch(_){ return (await saved(SHELL))||Response.error(); }
    })());
    return;
  }
  e.respondWith(saved(r).then(c=>c||fetch(r)));
});
