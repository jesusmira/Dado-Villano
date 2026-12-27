// Controlador de la app: monta los componentes y conecta la interfaz con las reglas del juego.
//
// Fases:  setup (elegir dificultad, dado girando) → playing (partida) → over (resumen)
//         «Abandonar» y «Nueva partida» vuelven a setup.
import { FATE_DELAY_MS } from './config.js';
import { TEXTS } from './data/texts.js';
import { FRASES_FINALES } from './data/frases.js';
import * as Game from './game/game.js';
import { loadSettings, saveSettings } from './game/settings.js';
import { nextPhrase } from './game/phraseDeck.js';
import { createDice3D } from './dice/Dice3D.js';
import { diceHit, fateSting } from './audio/sfx.js';
import { createSetupScreen } from './components/SetupScreen.js';
import { createGameBar } from './components/GameBar.js';
import { createCounter } from './components/Counter.js';
import { createDiceStage } from './components/DiceStage.js';
import { createPlayPanel } from './components/PlayPanel.js';
import { createGameOver } from './components/GameOver.js';
import { createFateModal } from './components/FateModal.js';
import { createFateEffects } from './components/FateEffects.js';
import { createConfirmDialog } from './components/ConfirmDialog.js';

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

export function createApp(mountPoint) {
  let phase = 'setup';
  let state = null;
  let fateTimer = null;
  let fatePending = false; // entre el resultado y cerrar el modal de destino

  // ---------- Componentes ----------
  const setup = createSetupScreen({ initial: loadSettings(), onStart: startGame });
  const gameBar = createGameBar({ onAbandon: () => abandonDialog.open() });
  const counter = createCounter();
  const stage = createDiceStage({ onRoll: roll });
  const play = createPlayPanel({ onNext: next });
  const gameOver = createGameOver({ onRestart: showSetup });
  const fateModal = createFateModal({ onClose: endFate });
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
  appEl.append(gameBar.el, counter.el, setup.titleEl, stage.el, setup.el, play.el, gameOver.el);
  const fx = createFateEffects(appEl);
  mountPoint.append(appEl, fx.el, fateModal.el, abandonDialog.el);

  const dice = createDice3D(stage.el, { onImpact: diceHit });
  stage.clearLoading();

  // ---------- Render ----------
  function render() {
    appEl.dataset.phase = phase === 'playing' && Game.isOver(state) ? 'over' : phase;
    stage.update(phase === 'playing' ? { interactive: true, ...state } : { interactive: false });
    if (!state) return;
    gameBar.update(state.settings);
    counter.update(state);
    play.update({ rolling: state.rolling || fatePending });
  }

  // ---------- Destino ----------
  /** Brillo rojo, temblor, vibración y sonido; después, el modal con la frase. */
  function startFate(value) {
    fatePending = true;
    render();
    dice.setGlow(true);
    fx.trigger();
    fateSting();
    fateTimer = setTimeout(() => fateModal.show(value, nextPhrase()), FATE_DELAY_MS);
  }

  function endFate() {
    fatePending = false;
    clearTimeout(fateTimer);
    dice.setGlow(false);
    fx.clear();
    render();
    play.focusNext();
  }

  // ---------- Acciones ----------
  /** Vuelve a la pantalla de elegir dificultad (abandonar o tras terminar). */
  function showSetup() {
    dice.cancel();
    clearTimeout(fateTimer);
    fatePending = false;
    dice.setGlow(false);
    fx.clear();
    fateModal.hide();
    abandonDialog.hide();
    gameBar.closeMenu();
    dice.setMode('showcase');
    phase = 'setup';
    render();
    requestAnimationFrame(dice.resize);
    setup.focus();
  }

  /** Empieza una partida con la dificultad elegida; ya no se puede cambiar hasta acabar o abandonar. */
  function startGame(settings) {
    saveSettings(settings);
    state = Game.createGame(settings);
    phase = 'playing';
    dice.setMode('play');
    dice.showValue(1);
    play.setHint(TEXTS.hintIdle);
    render();
    // El tamaño de la zona del dado cambia entre fases: recalcula
    requestAnimationFrame(dice.resize);
  }

  function roll() {
    if (phase !== 'playing' || !Game.canRoll(state)) return;
    Game.startRoll(state);
    play.setHint(TEXTS.hintRolling);
    render();
    dice.throwDie((value) => {
      const fate = Game.finishRoll(state, value);
      play.setRolled(value);
      render();
      if (fate) startFate(value);
    });
  }

  function next() {
    if (phase !== 'playing' || fatePending || !Game.canAdvance(state)) return;
    Game.advanceTurn(state);
    play.setHint(TEXTS.hintIdle);
    counter.bump();
    render();
    if (Game.isOver(state)) gameOver.show(state, pickRandom(FRASES_FINALES));
  }

  return {
    start() {
      render();
      dice.start();
    },
  };
}
