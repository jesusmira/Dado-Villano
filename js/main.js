// Punto de entrada de la app.
import { createBackground } from './components/Background.js';
import { createApp } from './app.js';
import { registerServiceWorker } from './pwa/registerServiceWorker.js';
import { initAudio } from './audio/sound.js';

const root = document.getElementById('root');
root.before(createBackground());
initAudio();
createApp(root).start();
registerServiceWorker();
