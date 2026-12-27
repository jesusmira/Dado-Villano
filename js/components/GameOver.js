// Pantalla de fin de partida con resumen y frase de cierre.
import { el } from '../utils/dom.js';
import { TURN_MODES, FATE_MODES } from '../config.js';
import { TEXTS } from '../data/texts.js';

export function createGameOver({ onRestart }) {
  const root = el(`
    <section class="over">
      <p class="end-title">${TEXTS.gameOverTitle}</p>
      <p class="end-sub">${TEXTS.gameOverSub}</p>
      <dl class="summary">
        <div><dt>${TEXTS.summaryRolls}</dt><dd data-stat="rolls"></dd></div>
        <div><dt>${TEXTS.summaryFates}</dt><dd data-stat="fates"></dd></div>
        <div><dt>${TEXTS.summaryTurns}</dt><dd data-stat="turns"></dd></div>
        <div><dt>${TEXTS.summaryFate}</dt><dd data-stat="fate"></dd></div>
      </dl>
      <p class="end-quote"></p>
      <div class="spacer"></div>
      <button type="button" class="main-btn">${TEXTS.restart}</button>
    </section>`);
  const stat = (k) => root.querySelector(`[data-stat="${k}"]`);
  const quoteEl = root.querySelector('.end-quote');
  const restartBtn = root.querySelector('.main-btn');
  restartBtn.addEventListener('click', onRestart);

  return {
    el: root,
    /** Rellena el resumen con los datos de la partida terminada. */
    show(state, closingPhrase) {
      stat('rolls').textContent = state.rolls;
      stat('fates').textContent = state.fates;
      stat('turns').textContent = TEXTS.turnsDetail(TURN_MODES[state.settings.turns]);
      stat('fate').textContent = TEXTS.fateDetail(FATE_MODES[state.settings.fate]);
      quoteEl.textContent = '«' + closingPhrase + '»';
      restartBtn.focus();
    },
  };
}
