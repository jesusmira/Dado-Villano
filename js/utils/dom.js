// Utilidades de DOM compartidas por los componentes.

/** Crea un elemento a partir de un fragmento HTML (debe tener un único nodo raíz). */
export function el(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

let reducedMotionQuery = null;

/** true si el usuario ha pedido reducir animaciones en su sistema (se puede llamar en cada fotograma). */
export function prefersReducedMotion() {
  if (!window.matchMedia) return false;
  reducedMotionQuery ??= window.matchMedia('(prefers-reduced-motion: reduce)');
  return reducedMotionQuery.matches;
}
