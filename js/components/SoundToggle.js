// Botón para activar o silenciar el sonido (se recuerda entre visitas).
import { el } from '../utils/dom.js';
import { TEXTS } from '../data/texts.js';
import { isMuted, setMuted, onMutedChange, unlockAudio } from '../audio/sound.js';
import { ICON_SOUND_ON, ICON_SOUND_OFF } from './icons.js';

export function createSoundToggle() {
  const root = el(`<button type="button" class="icon-btn sound-toggle"></button>`);

  function render(muted) {
    root.innerHTML = muted ? ICON_SOUND_OFF : ICON_SOUND_ON;
    const label = muted ? TEXTS.soundOff : TEXTS.soundOn;
    root.setAttribute('aria-label', label);
    root.title = label;
  }

  root.addEventListener('click', () => {
    unlockAudio();
    setMuted(!isMuted());
  });
  onMutedChange(render);
  render(isMuted());

  return { el: root };
}
