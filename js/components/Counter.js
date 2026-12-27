// Contador grande de turnos restantes.
import { el, prefersReducedMotion } from '../utils/dom.js';
import { COUNTER_BUMP_MS } from '../config.js';
import { TEXTS } from '../data/texts.js';

export function createCounter() {
  const root = el(`
    <div class="scoreboard">
      <h1 class="count" aria-live="polite"><span class="count-num"></span> <span class="count-label"></span></h1>
    </div>`);
  const numEl = root.querySelector('.count-num');
  const labelEl = root.querySelector('.count-label');

  return {
    el: root,
    update({ count }) {
      numEl.textContent = count;
      labelEl.textContent = TEXTS.remaining(count);
    },
    /** Pequeña animación al bajar el contador. */
    bump() {
      if (prefersReducedMotion()) return;
      numEl.classList.add('bump');
      setTimeout(() => numEl.classList.remove('bump'), COUNTER_BUMP_MS);
    },
  };
}
