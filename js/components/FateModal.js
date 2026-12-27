// Modal «¡Haz destino ahora!» que aparece al sacar 4, 5 o 6.
import { el } from '../utils/dom.js';
import { TEXTS } from '../data/texts.js';

export function createFateModal({ onClose }) {
  const root = el(`
    <div class="modal fate" role="dialog" aria-modal="true" aria-labelledby="fateTitle" aria-describedby="fateQuote">
      <div class="card">
        <p class="roll"></p>
        <h2 id="fateTitle">${TEXTS.fateTitle}</h2>
        <p class="quote" id="fateQuote"></p>
        <button class="main-btn">${TEXTS.fateAccept}</button>
      </div>
    </div>`);
  const rollEl = root.querySelector('.roll');
  const quoteEl = root.querySelector('.quote');
  const okBtn = root.querySelector('.main-btn');

  /** Cierra el modal sin avisar (p. ej. al reiniciar la partida). */
  function hide() {
    root.classList.remove('open');
  }

  /** Cierre por acción del usuario. */
  function close() {
    hide();
    onClose?.();
  }

  okBtn.addEventListener('click', close);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    // Atrapa el foco dentro del modal (solo hay un botón)
    if (e.key === 'Tab') { e.preventDefault(); okBtn.focus(); }
  });

  return {
    el: root,
    show(value, phrase) {
      rollEl.textContent = TEXTS.rolledPrefix + value;
      quoteEl.textContent = '«' + phrase + '»';
      root.classList.add('open');
      okBtn.focus();
    },
    hide,
  };
}
