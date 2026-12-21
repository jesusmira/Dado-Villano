// Utilidades de DOM compartidas por los componentes.

/** Crea un elemento a partir de un fragmento HTML (debe tener un único nodo raíz). */
export function el(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

/** true si el usuario ha pedido reducir animaciones en su sistema. */
export const prefersReducedMotion = () =>
  !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
