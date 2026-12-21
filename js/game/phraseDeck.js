// Baraja de frases: salen todas sin repetir; al acabar se vuelve a barajar.
// Se guarda en localStorage para no repetir aunque se cierre la app.
import { FRASES } from '../data/frases.js';
import { STORAGE_KEYS } from '../config.js';
import { loadJSON, saveJSON } from '../utils/storage.js';
import { shuffle } from '../utils/random.js';

const isValidDeck = (d) =>
  Array.isArray(d) && d.every((n) => Number.isInteger(n) && n >= 0 && n < FRASES.length);

let deck = loadJSON(STORAGE_KEYS.phraseDeck, []);
if (!isValidDeck(deck)) deck = [];
let lastIndex = -1;

function refill() {
  deck = shuffle(FRASES.map((_, i) => i));
  // Evita que la primera frase de la nueva baraja sea la última de la anterior
  if (deck[deck.length - 1] === lastIndex) {
    [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
  }
}

/** Devuelve la siguiente frase de la baraja. */
export function nextPhrase() {
  if (!deck.length) refill();
  const i = deck.pop();
  saveJSON(STORAGE_KEYS.phraseDeck, deck);
  lastIndex = i;
  return FRASES[i];
}
