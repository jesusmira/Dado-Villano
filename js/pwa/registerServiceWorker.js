// Registra el service worker para que la app funcione sin conexión.
export function registerServiceWorker(url = './sw.js') {
  if (!('serviceWorker' in navigator)) return;
  const register = () => navigator.serviceWorker.register(url).catch(() => {});
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register);
}
