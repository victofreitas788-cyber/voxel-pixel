/* Voxel Fire - Service Worker v7 (SEM CACHE: apaga tudo e sempre busca da rede) */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // apaga TODOS os caches que existirem (inclusive o antigo 'voxel-fire-shell')
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.clients.claim();
    // recarrega o jogo aberto para pegar a versão nova
    const abertas = await self.clients.matchAll({ type: 'window' });
    abertas.forEach((c) => { try { c.navigate(c.url); } catch (err) {} });
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  // nada é salvo no cache: sempre pede direto da internet
  e.respondWith(
    fetch(req, { cache: 'no-store' }).catch(
      () =>
        new Response('Sem internet. Conecte-se para jogar Voxel Fire.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        })
    )
  );
});
