// Número de turno y contador grande de turnos restantes.
import { el, prefersReducedMotion } from '../utils/dom.js';
import { COUNTER_BUMP_MS } from '../config.js';
import { TEXTS } from '../data/texts.js';

export function createCounter() {
  const root = el(`
    <div class="scoreboard">
      <p class="turn"></p>
      <h1 class="count" aria-live="polite"></h1>
    </div>`);
  const turnEl = root.querySelector('.turn');
  const countEl = root.querySelector('.count');

  return {
    el: root,
    update({ count, turn }) {
      countEl.textContent = count;
      turnEl.textContent = TEXTS.turn(turn);
    },
    /** Pequeña animación al bajar el contador. */
    bump() {
      if (prefersReducedMotion()) return;
      countEl.classList.add('bump');
      setTimeout(() => countEl.classList.remove('bump'), COUNTER_BUMP_MS);
    },
  };
}
