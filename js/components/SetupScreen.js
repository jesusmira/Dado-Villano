// Pantalla de inicio: elegir dificultad de turnos y de destino antes de empezar.
import { el } from '../utils/dom.js';
import { TURN_MODES, FATE_MODES } from '../config.js';
import { TEXTS } from '../data/texts.js';
import { createOptionToggle } from './OptionToggle.js';

// El título va aparte (titleEl) para que el dado girando quede entre el título y las opciones.
export function createSetupScreen({ initial, onStart }) {
  const titleEl = el(`<h2 class="setup-title">${TEXTS.setupTitle}</h2>`);
  const root = el(`
    <section class="setup">
      <div class="option" data-key="turns">
        <p class="option-label">${TEXTS.turnsLabel}</p>
        <div data-slot></div>
        <p class="option-help"></p>
      </div>
      <div class="option" data-key="fate">
        <p class="option-label">${TEXTS.fateLabel}</p>
        <div data-slot></div>
        <p class="option-help"></p>
      </div>
      <button type="button" class="main-btn">${TEXTS.start}</button>
    </section>`);

  // Cada opción: su selector y el texto de ayuda que explica la elección
  const groups = {
    turns: { modes: TURN_MODES, label: TEXTS.turnsLabel, option: TEXTS.turnsOption, help: TEXTS.turnsHelp },
    fate: { modes: FATE_MODES, label: TEXTS.fateLabel, option: TEXTS.fateOption, help: TEXTS.fateHelp },
  };
  const toggles = {};

  for (const [key, g] of Object.entries(groups)) {
    const box = root.querySelector(`.option[data-key="${key}"]`);
    const helpEl = box.querySelector('.option-help');
    const showHelp = (v) => { helpEl.textContent = g.help(g.modes[v]); };
    toggles[key] = createOptionToggle({
      label: g.label,
      options: Object.entries(g.modes).map(([value, mode]) => ({ value, text: g.option(mode) })),
      value: initial[key],
      onChange: showHelp,
    });
    box.querySelector('[data-slot]').replaceWith(toggles[key].el);
    showHelp(initial[key]);
  }

  const startBtn = root.querySelector('.main-btn');
  startBtn.addEventListener('click', () =>
    onStart({ turns: toggles.turns.value, fate: toggles.fate.value }));

  return {
    titleEl,
    el: root,
    focus() { startBtn.focus(); },
  };
}
