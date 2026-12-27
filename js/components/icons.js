// Iconos SVG en línea (heredan el color del texto con currentColor).

/** Puerta con flecha hacia fuera: salir / abandonar. */
export const ICON_EXIT = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <path d="M16 17l5-5-5-5"/>
    <path d="M21 12H9"/>
  </svg>`;

/** Altavoz con ondas: sonido activado. */
export const ICON_SOUND_ON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" fill-opacity=".25"/>
    <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
    <path d="M18.5 5.5a9 9 0 0 1 0 13"/>
  </svg>`;

/** Altavoz tachado: sonido silenciado. */
export const ICON_SOUND_OFF = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" fill-opacity=".25"/>
    <path d="M16 9l6 6"/>
    <path d="M22 9l-6 6"/>
  </svg>`;

/** Flecha hacia abajo para desplegables. */
export const ICON_CHEVRON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6"/>
  </svg>`;
