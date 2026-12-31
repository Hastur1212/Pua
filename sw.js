// Permite abrir la app sin conexión. Red primero; si falla, usa la copia guardada.
const C = 'pua-v13';
const BASE = ['./','css/estilos.css','manifest.json','icono.svg','iconos/icono-192.png',...['app','audio','canciones','config','cuenta','curso','dibujos','ejercicios','estado','glosario','guitarra','logros','microfono','piezas','teoria'].map(f => `js/${f}.js`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(BASE.map(u => new Request(u, { cache:'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pua-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); // nunca guardar respuestas de la cuenta
  if (e.request.method !== 'GET' || !(u.origin === location.origin || /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname) && u.hostname.startsWith('fonts.'))) return;
  e.respondWith(fetch(e.request, u.origin === location.origin ? { cache:'no-cache' } : {}).then(r => {
    if (r.ok || r.type === 'opaque') { const x = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, x)).catch(() => {})); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : null) || Response.error())));
});
