// Texturas de las caras del dado: rojo con puntos blancos, dibujadas en canvas.
import * as THREE from 'three';
import { DICE } from '../config.js';

/** Posición de los puntos en una rejilla 3×3 (0 = arriba-izquierda, 8 = abajo-derecha). */
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const TEX_SIZE = 256;
const GRID = [66, 128, 190];

export function faceTexture(value) {
  const c = document.createElement('canvas');
  c.width = c.height = TEX_SIZE;
  const g = c.getContext('2d');

  const grad = g.createRadialGradient(90, 80, 20, 128, 128, 200);
  grad.addColorStop(0, DICE.colors.faceLight);
  grad.addColorStop(1, DICE.colors.faceDark);
  g.fillStyle = grad;
  g.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

  PIPS[value].forEach((i) => {
    const x = GRID[i % 3], y = GRID[Math.floor(i / 3)];
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(x, y + 2, 24, 0, Math.PI * 2); g.fill();
    g.fillStyle = DICE.colors.pip; g.beginPath(); g.arc(x, y, 23, 0, Math.PI * 2); g.fill();
  });

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
