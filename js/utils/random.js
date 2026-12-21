// Utilidades de aleatoriedad.

/** Número aleatorio en [min, max). */
export const randomBetween = (min, max) => min + Math.random() * (max - min);

/** Entero aleatorio en [1, sides]. */
export const rollDie = (sides = 6) => 1 + Math.floor(Math.random() * sides);

/** Baraja un array en el sitio (Fisher–Yates) y lo devuelve. */
export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
