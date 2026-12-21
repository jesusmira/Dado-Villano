// Controlador de la app: monta los componentes y conecta la interfaz con las reglas del juego.
import { DEFAULT_MODE, FATE_DELAY_MS } from './config.js';
import { TEXTS } from './data/texts.js';
import * as Game from './game/game.js';
import { nextPhrase } from './game/phraseDeck.js';
import { createDice3D } from './dice/Dice3D.js';
import { createDifficultyToggle } from './components/DifficultyToggle.js';
import { createCounter } from './components/Counter.js';
import { createPlayPanel } from './components/PlayPanel.js';
import { createGameOver } from './components/GameOver.js';
import { createFateModal } from './components/FateModal.js';

export function createApp(mountPoint) {
  let state = Game.createGame(DEFAULT_MODE);

  // ---------- Componentes ----------
  const toggle = createDifficultyToggle({ onSelect: reset });
  const counter = createCounter();
  const play = createPlayPanel({ onRoll: roll, onNext: next });
  const gameOver = createGameOver({ onRestart: restart });
  const fateModal = createFateModal({ onClose: () => play.focusNext() });

  const appEl = document.createElement('main');
  appEl.className = 'app';
  appEl.append(toggle.el, counter.el, play.el, gameOver.el);
  mountPoint.append(appEl, fateModal.el);

  const dice = createDice3D(play.diceEl);
  play.clearLoading();

  // ---------- Render ----------
  function render() {
    counter.update(state);
    toggle.update(state.mode);
    play.update(state);
    appEl.classList.toggle('ended', Game.isOver(state));
  }

  // ---------- Acciones ----------
  function reset(mode) {
    dice.cancel();
    fateModal.hide();
    state = Game.createGame(mode);
    dice.showValue(1);
    play.setHint(TEXTS.hintIdle);
    render();
  }

  function restart() {
    reset(state.mode);
    // La zona del dado estaba oculta: recalcula su tamaño cuando vuelva a verse
    requestAnimationFrame(dice.resize);
  }

  function roll() {
    if (!Game.canRoll(state)) return;
    Game.startRoll(state);
    play.setHint(TEXTS.hintRolling);
    render();
    dice.throwDie((value) => {
      Game.finishRoll(state);
      play.setRolled(value);
      render();
      if (Game.triggersFate(value)) setTimeout(() => fateModal.show(value, nextPhrase()), FATE_DELAY_MS);
    });
  }

  function next() {
    if (!Game.canAdvance(state)) return;
    Game.advanceTurn(state);
    play.setHint(TEXTS.hintIdle);
    counter.bump();
    render();
  }

  return {
    start() {
      reset(DEFAULT_MODE);
      dice.start();
    },
  };
}
