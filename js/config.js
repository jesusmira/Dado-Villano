// Configuración central de la app: reglas del juego, ajustes del dado 3D y claves de guardado.

/** Modos de dificultad: turnos con los que empieza el contador. */
export const MODES = {
  facil: { label: 'Fácil', start: 20 },
  dificil: { label: 'Difícil', start: 15 },
};
export const DEFAULT_MODE = 'facil';

/** A partir de este valor del dado aparece el modal «¡Haz destino ahora!». */
export const FATE_MIN_ROLL = 4;
/** Pausa (ms) entre que el dado se para y se abre el modal. */
export const FATE_DELAY_MS = 350;
/** Duración (ms) de la animación del contador al pasar turno. */
export const COUNTER_BUMP_MS = 180;

/** Claves de localStorage. No las cambies o se perderá lo guardado en los móviles. */
export const STORAGE_KEYS = {
  phraseDeck: 'villano-frases-v1',
};

/** Capas de humo del fondo (textura generada por código). */
export const SMOKE_LAYERS = [
  { selector: '.smoke.s-a', size: 256, seed: 7, base: 3, cut: 0.42 },
  { selector: '.smoke.s-b', size: 256, seed: 21, base: 5, cut: 0.45 },
];

/** Ajustes del dado 3D y su física. */
export const DICE = {
  size: 1.4, // más pequeño = más espacio para rebotar (sobre todo en móvil)
  cornerRadius: 0.16, // proporción del tamaño
  maxPixelRatio: 2,

  // Más lejos = dado más pequeño en pantalla pero más mesa para rebotar
  camera: { fov: 32, position: [0, 13.75, 7.5] },

  /** Paredes invisibles: hueco hasta el borde de la pantalla (proporción del dado)
   *  y hasta dónde llegan arriba/abajo (1 = borde exacto del área del dado). */
  walls: { margin: 0.1, verticalReach: 0.97 },
  colors: { faceLight: '#E8323F', faceDark: '#A80F1C', pip: '#FFFFFF', rim: 0xE8B54A },

  physics: {
    gravity: -26,
    step: 1 / 120,
    maxDelta: 1 / 30,
    maxSubSteps: 8,
    floor: { friction: 0.1, restitution: 0.62 },
    wall: { friction: 0.05, restitution: 0.8 },
    linearDamping: 0.05,
    angularDamping: 0.04,
    sleepSpeedLimit: 0.12,
    sleepTimeLimit: 0.5,
  },

  /** Rangos aleatorios del lanzamiento [mín, máx]. */
  throw: {
    height: [2.5, 3.5],
    speedX: [10, 14],
    speedY: [4, 7],
    speedZ: [-6, 2],
    spin: 40,
  },

  /** Por si el dado nunca llega a «dormirse», se lee el resultado tras este tiempo (ms). */
  settleTimeoutMs: 6000,
};
