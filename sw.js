// DodgersQ: siempre baja la versión nueva del juego si hay internet; sin internet abre la guardada.
const V='dq-v77-cumbre';
const FIJOS=['fuentes/Outfit.ttf','peerjs.min.js','icono-192.png','icono-512.png','manifest.webmanifest','mapas/mapa_pintado.png','mapas/frente.png','mapas/agua_a.png','mapas/agua_b.png','mapas/cumbre/pasto.jpg','mapas/cumbre/musgo.jpg','mapas/cumbre/tierra.jpg','mapas/cumbre/losa.jpg','mapas/cumbre/roca.jpg','mapas/cumbre/pino.jpg','mapas/cumbre/corteza.jpg','mapas/cumbre/valle.jpg','mapas/cumbre/pasto2.jpg','mapas/cumbre/tierra2.jpg','mapas/cumbre/plaza.jpg','mapas/cumbre/plaza_n.jpg','mapas/cumbre/plaza_m.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FIJOS)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.mp3'))return;
  if(q.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')){
    e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put('./',c))}return r})
      .catch(()=>caches.match('./').then(r=>r||caches.match(q,{ignoreSearch:true}))));return}
  e.respondWith(caches.match(q).then(h=>{const red=fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(q,c))}return r}).catch(()=>h);return h||red}));
});
