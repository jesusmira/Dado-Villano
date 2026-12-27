// Dificultad elegida: se recuerda la última para proponerla en la siguiente partida.
import { TURN_MODES, FATE_MODES, DEFAULT_SETTINGS, STORAGE_KEYS } from '../config.js';
import { loadJSON, saveJSON } from '../utils/storage.js';

export function loadSettings() {
  const s = loadJSON(STORAGE_KEYS.settings, {}) || {};
  return {
    turns: s.turns in TURN_MODES ? s.turns : DEFAULT_SETTINGS.turns,
    fate: s.fate in FATE_MODES ? s.fate : DEFAULT_SETTINGS.fate,
  };
}

export function saveSettings(settings) {
  saveJSON(STORAGE_KEYS.settings, { turns: settings.turns, fate: settings.fate });
}
