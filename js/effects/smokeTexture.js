// Textura de humo: ruido de valor por octavas, dibujado una sola vez en un canvas
// (sin filtros SVG, que son lentos en móviles). Devuelve un data URL PNG que se repite sin costuras.

export function smokeTile(size, seed, base, cut) {
  // Generador pseudoaleatorio con semilla (LCG) para que el humo sea siempre igual
  let x = seed >>> 0;
  const rnd = () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296);

  const octaves = [];
  for (let o = 0, p = base; o < 5; o++, p *= 2) {
    const g = new Float32Array(p * p);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    octaves.push({ p, g, amp: Math.pow(0.55, o) });
  }

  const smooth = (t) => t * t * (3 - 2 * t);
  const img = new ImageData(size, size);
  const d = img.data;
  const norm = octaves.reduce((sum, o) => sum + o.amp, 0);

  for (let y = 0; y < size; y++) {
    for (let xx = 0; xx < size; xx++) {
      let v = 0;
      for (const o of octaves) {
        const fx = (xx / size) * o.p, fy = (y / size) * o.p;
        const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = smooth(fx - x0), ty = smooth(fy - y0);
        const x1 = (x0 + 1) % o.p, y1 = (y0 + 1) % o.p, r0 = y0 * o.p, r1 = y1 * o.p;
        const a = o.g[r0 + x0] + (o.g[r0 + x1] - o.g[r0 + x0]) * tx;
        const b = o.g[r1 + x0] + (o.g[r1 + x1] - o.g[r1 + x0]) * tx;
        v += (a + (b - a) * ty) * o.amp;
      }
      v /= norm;
      const alpha = Math.max(0, Math.min(1, ((v - cut) / (1 - cut)) * 1.3));
      const i = (y * size + xx) * 4;
      d[i] = 214; d[i + 1] = 196; d[i + 2] = 250; d[i + 3] = Math.round(alpha * 255);
    }
  }

  const c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d').putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}
