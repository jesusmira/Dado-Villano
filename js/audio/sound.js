// Motor de audio: crea el AudioContext y gestiona el silencio (se guarda entre visitas).
//
// Los navegadores móviles no dejan sonar nada hasta que el usuario toca la pantalla,
// así que el contexto se crea/reanuda en el primer toque (unlockAudio).
import { SOUND_VOLUME, STORAGE_KEYS } from '../config.js';
import { loadJSON, saveJSON } from '../utils/storage.js';

let ctx = null;
let master = null;
let muted = !!(loadJSON(STORAGE_KEYS.sound, {}) || {}).muted;
const listeners = new Set();

export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : SOUND_VOLUME;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
}

/** Desbloquea el audio con el primer toque del usuario. */
export function initAudio() {
  const unlock = () => unlockAudio();
  document.addEventListener('pointerdown', unlock, { capture: true });
  document.addEventListener('keydown', unlock, { capture: true });
}

export const isMuted = () => muted;

export function setMuted(value) {
  muted = !!value;
  saveJSON(STORAGE_KEYS.sound, { muted });
  if (master) master.gain.setTargetAtTime(muted ? 0 : SOUND_VOLUME, ctx.currentTime, 0.02);
  listeners.forEach((fn) => fn(muted));
}

/** Avisa cuando cambia el silencio (para actualizar el botón). */
export function onMutedChange(fn) {
  listeners.add(fn);
}

/** Devuelve { ctx, out } si se puede sonar ahora mismo, o null. */
export function getAudio() {
  if (!ctx || muted || ctx.state !== 'running') return null;
  return { ctx, out: master };
}
