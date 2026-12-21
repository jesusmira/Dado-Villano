// Geometría lógica del dado: qué valor hay en cada cara y cómo leer el de arriba.
import * as CANNON from 'cannon-es';

/** Orden de caras en BoxGeometry: +X, -X, +Y, -Y, +Z, -Z (las opuestas suman 7). */
export const FACE_VALUES = [2, 5, 1, 6, 3, 4];

const FACE_NORMALS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
  .map((n) => new CANNON.Vec3(...n));

/** Rotación (Euler) que deja cada valor mirando hacia arriba. */
export const UP_ROTATION = {
  1: [0, 0, 0],
  6: [Math.PI, 0, 0],
  2: [0, 0, Math.PI / 2],
  5: [0, 0, -Math.PI / 2],
  3: [-Math.PI / 2, 0, 0],
  4: [Math.PI / 2, 0, 0],
};

/** Devuelve el valor de la cara que apunta más hacia arriba según la orientación del cuerpo. */
export function topValue(quaternion) {
  let best = -Infinity, val = 1;
  FACE_NORMALS.forEach((n, i) => {
    const w = quaternion.vmult(n);
    if (w.y > best) { best = w.y; val = FACE_VALUES[i]; }
  });
  return val;
}
