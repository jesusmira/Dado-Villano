// Guarda todos los archivos para que la app funcione sin conexión.
// Cambia VERSION cada vez que subas cambios para que los móviles se actualicen.
// Si añades un archivo nuevo (CSS, JS…), añádelo también a FILES.
const VERSION = 'villano-v10';
const FILES = [
  './', './index.html', './manifest.webmanifest',

  // Estilos
  './css/main.css', './css/fonts.css', './css/base.css', './css/layout.css',
  './css/components/background.css', './css/components/toggle.css', './css/components/counter.css',
  './css/components/play-panel.css', './css/components/button.css', './css/components/game-over.css',
  './css/components/fate-modal.css', './css/components/setup.css', './css/components/game-bar.css',
  './css/components/confirm-dialog.css', './css/components/dice-stage.css', './css/components/fate-effects.css',

  // JavaScript de la app
  './js/main.js', './js/app.js', './js/config.js',
  './js/data/frases.js', './js/data/texts.js',
  './js/game/game.js', './js/game/phraseDeck.js', './js/game/settings.js',
  './js/dice/Dice3D.js', './js/dice/scene.js', './js/dice/physics.js', './js/dice/faces.js', './js/dice/faceTextures.js',
  './js/dice/magicCircle.js', './js/audio/sound.js', './js/audio/sfx.js',
  './js/components/Background.js', './js/components/OptionToggle.js', './js/components/SetupScreen.js',
  './js/components/GameBar.js', './js/components/ConfirmDialog.js', './js/components/icons.js', './js/components/DiceStage.js',
  './js/components/FateEffects.js', './js/components/SoundToggle.js', './js/components/Counter.js',
  './js/components/PlayPanel.js', './js/components/GameOver.js', './js/components/FateModal.js',
  './js/effects/smokeTexture.js',
  './js/utils/dom.js', './js/utils/random.js', './js/utils/storage.js',
  './js/pwa/registerServiceWorker.js',

  // Librerías, fuentes e iconos
  './vendor/three.module.js', './vendor/cannon-es.js', './vendor/addons/geometries/RoundedBoxGeometry.js',
  './fonts/cinzel-latin-700-normal.woff2', './fonts/cinzel-latin-900-normal.woff2',
  './fonts/inter-latin-500-normal.woff2', './fonts/inter-latin-700-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
