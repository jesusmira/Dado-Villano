// Dado 3D completo: une escena (Three.js) y física (cannon-es) y expone una API sencilla.
//
// Modos:
//   'showcase'  pantalla de inicio: el dado flota y gira despacio (sin física)
//   'play'      partida: el dado obedece a la física y se puede lanzar
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { DICE } from '../config.js';
import { prefersReducedMotion } from '../utils/dom.js';
import { randomBetween as r, rollDie } from '../utils/random.js';
import { createScene, visibleBounds } from './scene.js';
import { createPhysics } from './physics.js';
import { topValue, UP_ROTATION } from './faces.js';

/**
 * Monta el dado dentro de `container`.
 * @param {HTMLElement} container
 * @param {{ onImpact?: (speed: number) => void }} [options] onImpact: cada golpe contra mesa o pared
 */
export function createDice3D(container, { onImpact } = {}) {
  const { renderer, scene, camera, dieMesh, rim, circle } = createScene();
  const physics = createPhysics();
  const { body } = physics;

  container.appendChild(renderer.domElement);

  let mode = 'showcase';
  let onSettle = null;
  let settleTimer = null;

  function settle() {
    if (!onSettle) return;
    const done = onSettle;
    onSettle = null;
    clearTimeout(settleTimer);
    done(topValue(body.quaternion));
  }
  body.addEventListener('sleep', settle);
  body.addEventListener('collide', (e) => {
    if (mode === 'play' && onImpact) onImpact(Math.abs(e.contact.getImpactVelocityAlongNormal()));
  });

  /** Coloca el dado quieto en el centro mostrando `v` arriba. */
  function showValue(v) {
    const [x, y, z] = UP_ROTATION[v];
    const q = new CANNON.Quaternion().setFromEuler(x, y, z);
    const spin = new CANNON.Quaternion().setFromEuler(0, (Math.random() - 0.5) * 1.2, 0);
    body.quaternion.copy(spin.mult(q));
    body.position.set(0, DICE.size / 2, 0);
    body.velocity.setZero();
    body.angularVelocity.setZero();
    body.sleep();
  }

  /** Lanza el dado y llama a `done(valor)` cuando se detiene. */
  function throwDie(done) {
    if (prefersReducedMotion()) {
      const v = rollDie();
      showValue(v);
      onImpact?.(8); // un único golpe para que también suene
      done(v);
      return;
    }
    const { bounds } = physics;
    const T = DICE.throw;
    body.wakeUp();
    // Sale desde un lado al azar (izquierda o derecha) y cruza la mesa
    const side = Math.random() < 0.5 ? -1 : 1;
    body.position.set(side * (bounds.x - 0.2), r(...T.height), r(bounds.zb * 0.3, bounds.zf * 0.6));
    body.quaternion.setFromEuler(r(0, 6.28), r(0, 6.28), r(0, 6.28));
    body.velocity.set(-side * r(...T.speedX), r(...T.speedY), r(...T.speedZ));
    body.angularVelocity.set(r(-T.spin, T.spin), r(-T.spin, T.spin), r(-T.spin, T.spin));
    onSettle = done;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, DICE.settleTimeoutMs);
  }

  /** Olvida una tirada en curso (no se llamará a su callback). */
  function cancel() {
    onSettle = null;
    clearTimeout(settleTimer);
  }

  /** Cambia entre 'showcase' (inicio) y 'play' (partida). */
  function setMode(m) {
    mode = m;
    dieMesh.scale.setScalar(m === 'showcase' ? DICE.showcase.scale : 1);
  }

  // ---------- Brillo rojo de destino ----------
  const mats = dieMesh.material;
  const danger = new THREE.Color(DICE.colors.danger);
  const rimColor = new THREE.Color(DICE.colors.rim);
  const circleColor = new THREE.Color(DICE.colors.circle);
  const rimIntensity = rim.intensity;
  let glowOn = false;
  let glow = 0; // 0 = normal, 1 = rojo del todo
  mats.forEach((m) => m.emissive.copy(danger));

  /** Enciende o apaga el brillo rojo del dado y del círculo. */
  function setGlow(on) {
    glowOn = on;
  }

  function updateGlow(t, dt) {
    glow += ((glowOn ? 1 : 0) - glow) * Math.min(1, dt * 6); // transición suave
    const pulse = glowOn && !prefersReducedMotion() ? 0.5 + 0.5 * Math.sin(t * 6) : 0.7;
    const emissive = glow * (0.25 + 0.3 * pulse);
    mats.forEach((m) => { m.emissiveIntensity = emissive; });
    rim.color.copy(rimColor).lerp(danger, glow);
    rim.intensity = rimIntensity * (1 + glow * 1.5);
    circle.material.color.copy(circleColor).lerp(danger, glow);
    circle.material.opacity = 0.4 + glow * 0.35 * pulse;
  }

  // ---------- Tamaño ----------
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const b = visibleBounds(camera, DICE.size);
    physics.setBounds(b);
    // El círculo ocupa todo el ancho de la mesa visible
    circle.scale.setScalar(b.x + DICE.size * 0.6);
  }
  new ResizeObserver(resize).observe(container);
  resize();

  // ---------- Bucle de animación ----------
  let last = performance.now();
  function loop(now) {
    const dt = (now - last) / 1000;
    const t = now / 1000;
    last = now;

    if (mode === 'showcase') {
      const S = DICE.showcase;
      const still = prefersReducedMotion();
      const tt = still ? 2 : t; // sin animación: pose fija que enseña tres caras
      dieMesh.position.set(0, DICE.size * S.height + (still ? 0 : Math.sin(t * 1.6) * 0.12), 0);
      dieMesh.rotation.set(tt * S.spin[0], tt * S.spin[1], tt * S.spin[2]);
    } else {
      physics.step(dt);
      dieMesh.position.copy(body.position);
      dieMesh.quaternion.copy(body.quaternion);
    }

    updateGlow(t, Math.min(dt, 0.1));
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  /** Arranca el bucle de animación. */
  function start() {
    last = performance.now();
    requestAnimationFrame(loop);
  }

  setMode('showcase');

  return { throwDie, showValue, cancel, resize, start, setMode, setGlow };
}
