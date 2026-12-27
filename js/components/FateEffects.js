// Efectos al hacer destino: viñeta roja, temblor de pantalla y vibración del móvil.
// (El brillo rojo del dado lo pone Dice3D y el sonido, audio/sfx.js.)
import { el, prefersReducedMotion } from '../utils/dom.js';
import { FATE_VIBRATION } from '../config.js';

export function createFateEffects(shakeTarget) {
  const vignette = el(`<div class="danger-vignette" aria-hidden="true"></div>`);

  return {
    el: vignette,
    trigger() {
      vignette.classList.add('on');
      if (!prefersReducedMotion()) {
        shakeTarget.classList.remove('shake');
        void shakeTarget.offsetWidth; // reinicia la animación si ya estaba puesta
        shakeTarget.classList.add('shake');
      }
      // Solo Android: iPhone no permite vibrar desde una web
      if (navigator.vibrate) navigator.vibrate(FATE_VIBRATION);
    },
    clear() {
      vignette.classList.remove('on');
      shakeTarget.classList.remove('shake');
    },
  };
}
