// Efectos de sonido sintetizados (sin archivos de audio: no hay licencias y funcionan sin conexión).
import { getAudio } from './sound.js';

let noiseBuffer = null;
function noise(ctx) {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

/** Envolvente: sube rápido a `peak` y cae exponencialmente en `decay` segundos. */
function envelope(ctx, t, peak, attack, decay) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  return g;
}

let lastHit = 0;

/**
 * Golpe del dado contra la mesa o una pared.
 * @param {number} speed velocidad del impacto (de la física); más fuerte = más volumen
 */
export function diceHit(speed) {
  const a = getAudio();
  if (!a) return;
  const { ctx, out } = a;
  const t = ctx.currentTime;
  const vol = Math.min(1, speed / 12);
  if (vol < 0.05 || t - lastHit < 0.035) return; // ignora roces y golpes casi simultáneos
  lastHit = t;

  // «Clac» de madera: ruido filtrado muy corto
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 1700 + Math.random() * 1500;
  band.Q.value = 1.4;
  src.connect(band).connect(envelope(ctx, t, vol * 0.9, 0.002, 0.06)).connect(out);
  src.start(t, Math.random() * 0.8, 0.1);

  // Cuerpo del golpe: un «tum» grave que baja de tono
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(200 + Math.random() * 40, t);
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.08);
  osc.connect(envelope(ctx, t, vol * 0.55, 0.003, 0.09)).connect(out);
  osc.start(t);
  osc.stop(t + 0.12);
}

/** Golpe dramático al hacer destino: retumbe grave + acorde disonante que se apaga. */
export function fateSting() {
  const a = getAudio();
  if (!a) return;
  const { ctx, out } = a;
  const t = ctx.currentTime;

  // Retumbe
  const boom = ctx.createOscillator();
  boom.type = 'sine';
  boom.frequency.setValueAtTime(95, t);
  boom.frequency.exponentialRampToValueAtTime(32, t + 1.1);
  boom.connect(envelope(ctx, t, 0.9, 0.01, 1.3)).connect(out);
  boom.start(t);
  boom.stop(t + 1.4);

  // Ráfaga de aire
  const air = ctx.createBufferSource();
  air.buffer = noise(ctx);
  const airFilter = ctx.createBiquadFilter();
  airFilter.type = 'lowpass';
  airFilter.frequency.setValueAtTime(1800, t);
  airFilter.frequency.exponentialRampToValueAtTime(200, t + 0.9);
  air.connect(airFilter).connect(envelope(ctx, t, 0.25, 0.02, 0.9)).connect(out);
  air.start(t, 0, 1);

  // Acorde siniestro (tritono + segunda menor), con el filtro abriéndose y cerrándose
  const pad = ctx.createBiquadFilter();
  pad.type = 'lowpass';
  pad.frequency.setValueAtTime(300, t);
  pad.frequency.exponentialRampToValueAtTime(1600, t + 0.25);
  pad.frequency.exponentialRampToValueAtTime(350, t + 1.8);
  pad.connect(envelope(ctx, t, 0.5, 0.06, 1.9)).connect(out);
  for (const f of [110, 116.5, 155.6, 220]) {
    for (const detune of [-7, 7]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = detune;
      const g = ctx.createGain();
      g.gain.value = 0.06;
      o.connect(g).connect(pad);
      o.start(t);
      o.stop(t + 2.1);
    }
  }
}
