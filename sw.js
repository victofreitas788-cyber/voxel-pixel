if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let refreshed = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshed) return;      // ignora a 1ª instalação
    if (window.__gst === 'game') return;          // não recarrega em partida
    refreshed = true;
    location.reload();
  });

  addEventListener('load', () => {
    navigator.serviceWorker
      .register('sw.js', { updateViaCache: 'none' })
      .catch(() => {});
  });
}
