// Textos de la interfaz, en un solo sitio para poder cambiarlos fácilmente.

/** [4, 5, 6] → "4, 5 o 6" */
const listOr = (nums) => nums.length < 2 ? String(nums[0] ?? '')
  : nums.slice(0, -1).join(', ') + ' o ' + nums[nums.length - 1];

/** Valores del dado que obligan a hacer destino a partir de `minRoll`. */
const fateRolls = (minRoll) => Array.from({ length: 7 - minRoll }, (_, i) => minRoll + i);

export const TEXTS = {
  // Pantalla de inicio
  setupTitle: 'Nueva partida',
  turnsLabel: 'Turnos',
  fateLabel: 'Destino',
  turnsOption: (mode) => `${mode.label} · ${mode.turns}`,
  fateOption: (mode) => `${mode.label} · ${mode.minRoll}–6`,
  turnsHelp: (mode) => `La partida dura ${mode.turns} turnos`,
  fateHelp: (mode) => `Haces destino al sacar ${listOr(fateRolls(mode.minRoll))}`,
  start: 'Empezar partida',

  // Barra de partida
  difficultySummary: 'Dificultad',
  turnsDetail: (mode) => `${mode.label} · ${mode.turns} turnos`,
  fateDetail: (mode) => `${mode.label} · ${listOr(fateRolls(mode.minRoll))}`,
  abandonAria: 'Abandonar partida',
  soundOn: 'Silenciar sonido',
  soundOff: 'Activar sonido',

  // Juego
  remaining: (n) => n === 1 ? 'turno restante' : 'turnos restantes',
  loadingDice: 'Cargando dado…',
  diceAriaLabel: 'Tirar dado',
  hintIdle: 'Toca el dado para tirar',
  hintRolling: 'Tirando…',
  rolledPrefix: 'Has sacado un ',
  nextTurn: 'Siguiente turno',

  // Fin de partida
  gameOverTitle: 'Fin de partida',
  gameOverSub: 'El contador ha llegado a cero',
  summaryRolls: 'Tiradas',
  summaryFates: 'Destinos del dado',
  summaryTurns: 'Turnos',
  summaryFate: 'Destino',
  restart: 'Nueva partida',

  // Modal de destino
  fateTitle: '¡Haz destino ahora!',
  fateAccept: 'Aceptar mi destino',

  // Confirmación de abandono
  abandonTitle: '¿Abandonar la partida?',
  abandonText: 'Se perderá el progreso de esta partida y volverás a elegir la dificultad.',
  abandonConfirm: 'Abandonar',
  abandonCancel: 'Seguir jugando',
};
