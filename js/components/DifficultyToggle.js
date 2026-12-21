// Selector de dificultad (Fácil / Difícil).
import { el } from '../utils/dom.js';
import { MODES } from '../config.js';
import { TEXTS } from '../data/texts.js';

export function createDifficultyToggle({ onSelect }) {
  const buttons = Object.entries(MODES).map(([key, m]) =>
    `<button data-mode="${key}" aria-pressed="false">${m.label} · ${m.start}</button>`).join('');
  const root = el(`<div class="toggle" role="group" aria-label="${TEXTS.difficultyLabel}">${buttons}</div>`);

  const btns = [...root.querySelectorAll('button')];
  btns.forEach((b) => b.addEventListener('click', () => onSelect(b.dataset.mode)));

  return {
    el: root,
    update(mode) {
      btns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    },
  };
}
