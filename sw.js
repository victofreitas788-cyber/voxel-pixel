/* Voxel Fire - Service Worker v4 (TESTE: limpa todo o cache) */
const CACHE = 'voxel-fire-shell';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));   // apaga TUDO
    await self.clients.claim();
    const abertas = await self.clients.matchAll({ type: 'window' });
    abertas.forEach((c) => { try { c.navigate(c.url); } catch (err) {} });  // recarrega o jogo
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then(
          (hit) =>
            hit ||
            new Response('Sem internet. Conecte-se para jogar Voxel Fire.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            })
        )
      )
  );
});
