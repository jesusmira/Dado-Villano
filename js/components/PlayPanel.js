// Pantalla de juego: zona del dado, texto de pista y botón «Siguiente turno».
import { el } from '../utils/dom.js';
import { TEXTS } from '../data/texts.js';

export function createPlayPanel({ onRoll, onNext }) {
  const root = el(`
    <section class="play">
      <button class="dice" aria-label="${TEXTS.diceAriaLabel}"><span class="loading">${TEXTS.loadingDice}</span></button>
      <p class="hint" aria-live="polite"></p>
      <button class="main-btn">${TEXTS.nextTurn}</button>
    </section>`);
  const dice = root.querySelector('.dice');
  const hint = root.querySelector('.hint');
  const nextBtn = root.querySelector('.main-btn');

  dice.addEventListener('click', onRoll);
  nextBtn.addEventListener('click', onNext);

  return {
    el: root,
    /** Contenedor donde se monta el canvas del dado 3D. */
    diceEl: dice,
    /** Quita el texto «Cargando dado…». */
    clearLoading() {
      dice.querySelector('.loading')?.remove();
    },
    setHint(text) {
      hint.textContent = text;
    },
    /** Muestra «Has sacado un N» con el número resaltado. */
    setRolled(value) {
      const strong = document.createElement('strong');
      strong.textContent = value;
      hint.replaceChildren(TEXTS.rolledPrefix, strong);
    },
    update({ rolled, rolling }) {
      dice.classList.toggle('done', rolled);
      dice.setAttribute('aria-disabled', rolled || rolling);
      nextBtn.disabled = rolling;
    },
    focusNext() {
      nextBtn.focus();
    },
  };
}
