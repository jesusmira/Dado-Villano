// Reglas del juego, sin nada de interfaz: estado de la partida y transiciones.
import { TURN_MODES, FATE_MODES } from '../config.js';

/**
 * Crea el estado inicial de una partida.
 * @param {{ turns: keyof TURN_MODES, fate: keyof FATE_MODES }} settings
 */
export function createGame(settings) {
  return {
    settings: { ...settings },
    count: TURN_MODES[settings.turns].turns,
    turn: 1,
    rolled: false,
    rolling: false,
  };
}

export const isOver = (s) => s.count === 0;
export const canRoll = (s) => !s.rolled && !s.rolling && !isOver(s);
export const canAdvance = (s) => !s.rolling && !isOver(s);

/** ¿Este valor del dado obliga a «hacer destino» con la dificultad elegida? */
export const triggersFate = (s, value) => value >= FATE_MODES[s.settings.fate].minRoll;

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
