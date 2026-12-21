// Fondo decorativo: niebla, humo animado, viñeta y marco con esquinas doradas.
import { el } from '../utils/dom.js';
import { smokeTile } from '../effects/smokeTexture.js';
import { SMOKE_LAYERS } from '../config.js';

const corner = (pos) => `
  <svg class="corner ${pos}" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <path d="M2 32V8a6 6 0 0 1 6-6h24"/><path d="M8 26V14a6 6 0 0 1 6-6h12"/>
    <circle cx="8" cy="8" r="2.2" fill="currentColor" stroke="none"/>
  </svg>`;

export function createBackground() {
  const root = el(`
    <div class="bg" aria-hidden="true">
      <div class="fog f-a"></div>
      <div class="smoke s-a"></div>
      <div class="smoke s-b"></div>
      <div class="fog f-b"></div>
      <div class="vignette"></div>
      <div class="frame"></div>
      ${['tl', 'tr', 'bl', 'br'].map(corner).join('')}
    </div>`);

  for (const { selector, size, seed, base, cut } of SMOKE_LAYERS) {
    root.querySelector(selector).style.backgroundImage = `url(${smokeTile(size, seed, base, cut)})`;
  }

  return root;
}
