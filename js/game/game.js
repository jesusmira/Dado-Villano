// Reglas del juego, sin nada de interfaz: estado de la partida y transiciones.
import { MODES, FATE_MIN_ROLL } from '../config.js';

/** Crea el estado inicial de una partida en el modo indicado. */
export function createGame(mode) {
  return { mode, count: MODES[mode].start, turn: 1, rolled: false, rolling: false };
}

export const isOver = (s) => s.count === 0;
export const canRoll = (s) => !s.rolled && !s.rolling && !isOver(s);
export const canAdvance = (s) => !s.rolling && !isOver(s);

/** ¿Este valor del dado obliga a «hacer destino»? */
export const triggersFate = (value) => value >= FATE_MIN_ROLL;

export function startRoll(s) {
  s.rolling = true;
}

export function finishRoll(s) {
  s.rolling = false;
  s.rolled = true;
}

/** Pasa al siguiente turno: el contador baja uno y se puede volver a tirar. */
export function advanceTurn(s) {
  s.count--;
  s.turn++;
  s.rolled = false;
}
