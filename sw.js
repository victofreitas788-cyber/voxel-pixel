// No registro do SW (no seu index.html)
navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });

// Recarrega sozinho quando o SW novo assume
let refreshed = false;
navigator.serviceWorker.addEventListener('controllerchange', () => {
  if (refreshed) return;
  refreshed = true;
  location.reload();
});
