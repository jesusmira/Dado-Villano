// Controlador de la app: monta los componentes y conecta la interfaz con las reglas del juego.
//
// Fases:  setup (elegir dificultad) → playing (partida) → over (contador a cero)
//         «Abandonar» y «Nueva partida» vuelven a setup.
import { FATE_DELAY_MS } from './config.js';
import { TEXTS } from './data/texts.js';
import * as Game from './game/game.js';
import { loadSettings, saveSettings } from './game/settings.js';
import { nextPhrase } from './game/phraseDeck.js';
import { createDice3D } from './dice/Dice3D.js';
import { createSetupScreen } from './components/SetupScreen.js';
import { createGameBar } from './components/GameBar.js';
import { createCounter } from './components/Counter.js';
import { createPlayPanel } from './components/PlayPanel.js';
import { createGameOver } from './components/GameOver.js';
import { createFateModal } from './components/FateModal.js';
import { createConfirmDialog } from './components/ConfirmDialog.js';

export function createApp(mountPoint) {
  let phase = 'setup';
  let state = null;
  let fateTimer = null;

  // ---------- Componentes ----------
  const setup = createSetupScreen({ initial: loadSettings(), onStart: startGame });
  const gameBar = createGameBar({ onAbandon: () => abandonDialog.open() });
  const counter = createCounter();
  const play = createPlayPanel({ onRoll: roll, onNext: next });
  const gameOver = createGameOver({ onRestart: showSetup });
  const fateModal = createFateModal({ onClose: () => play.focusNext() });
  const abandonDialog = createConfirmDialog({
    title: TEXTS.abandonTitle,
    text: TEXTS.abandonText,
    confirmLabel: TEXTS.abandonConfirm,
    cancelLabel: TEXTS.abandonCancel,
    onConfirm: showSetup,
    onCancel: () => gameBar.focusAbandon(),
  });

  const appEl = document.createElement('main');
  appEl.className = 'app';
  appEl.append(gameBar.el, counter.el, setup.el, play.el, gameOver.el);
  mountPoint.append(appEl, fateModal.el, abandonDialog.el);

  const dice = createDice3D(play.diceEl);
  play.clearLoading();

  // ---------- Render ----------
  function render() {
    appEl.dataset.phase = phase === 'playing' && Game.isOver(state) ? 'over' : phase;
    if (!state) return;
    gameBar.update(state.settings);
    counter.update(state);
    play.update(state);
  }

  // ---------- Acciones ----------
  /** Vuelve a la pantalla de elegir dificultad (abandonar o tras terminar). */
  function showSetup() {
    dice.cancel();
    clearTimeout(fateTimer);
    fateModal.hide();
    abandonDialog.hide();
    gameBar.closeMenu();
    phase = 'setup';
    render();
    setup.focus();
  }

  /** Empieza una partida con la dificultad elegida; ya no se puede cambiar hasta acabar o abandonar. */
  function startGame(settings) {
    saveSettings(settings);
    state = Game.createGame(settings);
    phase = 'playing';
    dice.showValue(1);
    play.setHint(TEXTS.hintIdle);
    render();
    // La zona del dado estaba oculta: recalcula su tamaño ahora que se ve
    requestAnimationFrame(dice.resize);
  }

  function roll() {
    if (phase !== 'playing' || !Game.canRoll(state)) return;
    Game.startRoll(state);
    play.setHint(TEXTS.hintRolling);
    render();
    dice.throwDie((value) => {
      Game.finishRoll(state);
      play.setRolled(value);
      render();
      if (Game.triggersFate(state, value)) {
        fateTimer = setTimeout(() => fateModal.show(value, nextPhrase()), FATE_DELAY_MS);
      }
    });
  }

  function next() {
    if (phase !== 'playing' || !Game.canAdvance(state)) return;
    Game.advanceTurn(state);
    play.setHint(TEXTS.hintIdle);
    counter.bump();
    render();
  }

  return {
    start() {
      render();
      dice.start();
    },
  };
}
