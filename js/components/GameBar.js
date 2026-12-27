// Barra superior: botón de sonido (siempre), y durante la partida el desplegable con la
// dificultad elegida (solo lectura) y el botón de abandonar con icono de salida.
import { el } from '../utils/dom.js';
import { TURN_MODES, FATE_MODES } from '../config.js';
import { TEXTS } from '../data/texts.js';
import { ICON_EXIT, ICON_CHEVRON } from './icons.js';
import { createSoundToggle } from './SoundToggle.js';

export function createGameBar({ onAbandon }) {
  const root = el(`
    <div class="game-bar">
      <div data-slot="sound"></div>
      <details class="difficulty">
        <summary>${TEXTS.difficultySummary}${ICON_CHEVRON}</summary>
        <dl class="difficulty-panel">
          <div><dt>${TEXTS.turnsLabel}</dt><dd data-detail="turns"></dd></div>
          <div><dt>${TEXTS.fateLabel}</dt><dd data-detail="fate"></dd></div>
        </dl>
      </details>
      <button type="button" class="icon-btn abandon" aria-label="${TEXTS.abandonAria}" title="${TEXTS.abandonAria}">
        ${ICON_EXIT}
      </button>
    </div>`);
  root.querySelector('[data-slot="sound"]').replaceWith(createSoundToggle().el);

  const details = root.querySelector('.difficulty');
  const turnsDetail = root.querySelector('[data-detail="turns"]');
  const fateDetail = root.querySelector('[data-detail="fate"]');
  const abandonBtn = root.querySelector('.abandon');

  const closeMenu = () => { details.open = false; };

  abandonBtn.addEventListener('click', () => { closeMenu(); onAbandon(); });
  // El desplegable se cierra al tocar fuera o al pulsar Escape
  document.addEventListener('click', (e) => { if (!details.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && details.open) { closeMenu(); details.querySelector('summary').focus(); }
  });

  return {
    el: root,
    update(settings) {
      turnsDetail.textContent = TEXTS.turnsDetail(TURN_MODES[settings.turns]);
      fateDetail.textContent = TEXTS.fateDetail(FATE_MODES[settings.fate]);
    },
    closeMenu,
    focusAbandon() { abandonBtn.focus(); },
  };
}
