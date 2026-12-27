// Selector de una opción entre varias (botones tipo píldora).
import { el } from '../utils/dom.js';

/**
 * @param {{ label: string, options: {value: string, text: string}[], value: string, onChange?: (v: string) => void }} props
 */
export function createOptionToggle({ label, options, value, onChange }) {
  const buttons = options.map((o) =>
    `<button type="button" data-value="${o.value}" aria-pressed="false">${o.text}</button>`).join('');
  const root = el(`<div class="toggle" role="group" aria-label="${label}">${buttons}</div>`);
  const btns = [...root.querySelectorAll('button')];
  let current = value;

  function set(v) {
    current = v;
    btns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.value === v));
  }

  btns.forEach((b) => b.addEventListener('click', () => {
    set(b.dataset.value);
    onChange?.(current);
  }));
  set(value);

  return {
    el: root,
    get value() { return current; },
    set,
  };
}
