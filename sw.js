/* Voxel Fire - Service Worker
   Estratégia: REDE PRIMEIRO (sempre pega a versão nova do jogo).
   O cache só serve de reserva se a internet cair, para o app abrir sem erro. */

const CACHE = 'voxel-fire-shell';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;

  // Só mexe em GET do mesmo site. Firebase, Three.js, fontes etc. passam direto.
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    // 'no-cache' = pergunta ao servidor se mudou (usa ETag). Se não mudou, não baixa de novo.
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
