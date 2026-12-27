// Zona donde vive el dado 3D. Se comparte entre la pantalla de inicio (dado girando)
// y la partida (dado que se lanza al tocarlo).
import { el } from '../utils/dom.js';
import { TEXTS } from '../data/texts.js';

export function createDiceStage({ onRoll }) {
  const root = el(`
    <button type="button" class="dice" aria-label="${TEXTS.diceAriaLabel}">
      <span class="loading">${TEXTS.loadingDice}</span>
    </button>`);
  root.addEventListener('click', onRoll);

  return {
    el: root,
    /** Quita el texto «Cargando dado…». */
    clearLoading() {
      root.querySelector('.loading')?.remove();
    },
    /**
     * @param {{ interactive: boolean, rolled?: boolean, rolling?: boolean }} s
     * interactive = false en la pantalla de inicio: solo decorativo, no se puede pulsar ni enfocar.
     */
    update({ interactive, rolled = false, rolling = false }) {
      root.disabled = !interactive;
      root.classList.toggle('done', interactive && rolled);
      root.setAttribute('aria-disabled', !interactive || rolled || rolling);
    },
  };
}
