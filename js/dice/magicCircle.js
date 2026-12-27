// Círculo mágico dibujado en canvas que se pone sobre la mesa, bajo el dado.
// Se dibuja en blanco: el color (dorado o rojo) lo pone el material.
import * as THREE from 'three';

const SIZE = 1024;

export function createMagicCircle() {
  const texture = new THREE.CanvasTexture(drawCircle());
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const material = new THREE.MeshBasicMaterial({
    map: texture, color: 0xE8B54A, transparent: true, opacity: 0.4, depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.005; // justo encima del suelo para que no parpadee
  return mesh;
}

function drawCircle() {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const g = c.getContext('2d');
  const C = SIZE / 2;
  g.translate(C, C);
  g.strokeStyle = g.fillStyle = '#fff';
  g.lineCap = 'round';

  const ring = (r, w) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); };
  const polar = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];

  // Anillos exteriores con marcas
  ring(500, 6); ring(478, 3);
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2, long = i % 5 === 0;
    const [x1, y1] = polar(478, a), [x2, y2] = polar(long ? 456 : 466, a);
    g.lineWidth = long ? 3 : 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  }

  // Banda de runas (glifos inventados con un generador con semilla: siempre iguales)
  ring(440, 3); ring(360, 4);
  let seed = 1337;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const RUNES = 21;
  for (let i = 0; i < RUNES; i++) {
    g.save();
    g.rotate((i / RUNES) * Math.PI * 2);
    g.translate(0, -400);
    g.lineWidth = 4;
    g.beginPath();
    const pts = [[-12, -18], [12, -18], [-12, 0], [12, 0], [-12, 18], [12, 18], [0, -24], [0, 24]];
    const strokes = 3 + Math.floor(rnd() * 2);
    for (let s = 0; s < strokes; s++) {
      const [ax, ay] = pts[Math.floor(rnd() * pts.length)], [bx, by] = pts[Math.floor(rnd() * pts.length)];
      g.moveTo(ax, ay); g.lineTo(bx, by);
    }
    g.stroke();
    if (rnd() < 0.5) { g.beginPath(); g.arc(0, 0, 5, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }

  // Estrella de siete puntas {7/3} y pequeños círculos en sus puntas
  const N = 7, R = 350;
  g.lineWidth = 4;
  g.beginPath();
  for (let i = 0; i <= N; i++) {
    const [x, y] = polar(R, -Math.PI / 2 + ((i * 3) % N) * (Math.PI * 2 / N));
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
  for (let i = 0; i < N; i++) {
    const [x, y] = polar(R, -Math.PI / 2 + i * (Math.PI * 2 / N));
    g.lineWidth = 3; g.beginPath(); g.arc(x, y, 16, 0, Math.PI * 2); g.stroke();
  }

  // Centro
  ring(150, 3); ring(132, 2);

  // Desvanecido suave hacia el borde exterior
  g.globalCompositeOperation = 'destination-in';
  const fade = g.createRadialGradient(0, 0, 300, 0, 0, 512);
  fade.addColorStop(0, 'rgba(0,0,0,1)');
  fade.addColorStop(1, 'rgba(0,0,0,.55)');
  g.fillStyle = fade;
  g.fillRect(-C, -C, SIZE, SIZE);
  return c;
}
