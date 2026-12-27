// Diálogo de confirmación con dos botones (cancelar / confirmar).
import { el } from '../utils/dom.js';

let uid = 0;

export function createConfirmDialog({ title, text, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  const id = 'confirm' + (++uid);
  const root = el(`
    <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="${id}-title" aria-describedby="${id}-text">
      <div class="card">
        <h2 id="${id}-title">${title}</h2>
        <p class="text" id="${id}-text">${text}</p>
        <div class="actions">
          <button type="button" class="main-btn secondary" data-action="cancel">${cancelLabel}</button>
          <button type="button" class="main-btn" data-action="confirm">${confirmLabel}</button>
        </div>
      </div>
    </div>`);
  const cancelBtn = root.querySelector('[data-action="cancel"]');
  const confirmBtn = root.querySelector('[data-action="confirm"]');

  const hide = () => root.classList.remove('open');
  const cancel = () => { hide(); onCancel?.(); };
  const confirm = () => { hide(); onConfirm?.(); };

  cancelBtn.addEventListener('click', cancel);
  confirmBtn.addEventListener('click', confirm);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cancel();
    // Mantiene el foco dentro del diálogo
    if (e.key === 'Tab') {
      e.preventDefault();
      (document.activeElement === cancelBtn ? confirmBtn : cancelBtn).focus();
    }
  });

  return {
    el: root,
    open() {
      root.classList.add('open');
      cancelBtn.focus(); // la opción segura por defecto
    },
    hide,
  };
}
