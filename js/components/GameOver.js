// Pantalla de fin de partida.
import { el } from '../utils/dom.js';
import { TEXTS } from '../data/texts.js';

export function createGameOver({ onRestart }) {
  const root = el(`
    <section class="over">
      <p class="end-title">${TEXTS.gameOverTitle}</p>
      <p class="end-sub">${TEXTS.gameOverSub}</p>
      <div class="spacer"></div>
      <button class="main-btn">${TEXTS.restart}</button>
    </section>`);
  root.querySelector('.main-btn').addEventListener('click', onRestart);
  return { el: root };
}
