// Controles de la partida bajo el dado: texto de pista y botón «Siguiente turno».
import { el } from '../utils/dom.js';
import { TEXTS } from '../data/texts.js';

export function createPlayPanel({ onNext }) {
  const root = el(`
    <section class="play">
      <p class="hint" aria-live="polite"></p>
      <button type="button" class="main-btn">${TEXTS.nextTurn}</button>
    </section>`);
  const hint = root.querySelector('.hint');
  const nextBtn = root.querySelector('.main-btn');

  nextBtn.addEventListener('click', onNext);

  return {
    el: root,
    setHint(text) {
      hint.textContent = text;
    },
    /** Muestra «Has sacado un N» con el número resaltado. */
    setRolled(value) {
      const strong = document.createElement('strong');
      strong.textContent = value;
      hint.replaceChildren(TEXTS.rolledPrefix, strong);
    },
    update({ rolling }) {
      nextBtn.disabled = rolling;
    },
    focusNext() {
      nextBtn.focus();
    },
  };
}
