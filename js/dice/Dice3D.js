// Dado 3D completo: une escena (Three.js) y física (cannon-es) y expone una API sencilla.
import * as CANNON from 'cannon-es';
import { DICE } from '../config.js';
import { prefersReducedMotion } from '../utils/dom.js';
import { randomBetween as r, rollDie } from '../utils/random.js';
import { createScene, visibleBounds } from './scene.js';
import { createPhysics } from './physics.js';
import { topValue, UP_ROTATION } from './faces.js';

/**
 * Monta el dado dentro de `container`.
 * @returns {{ throwDie(done:(v:number)=>void):void, showValue(v:number):void, cancel():void, resize():void, start():void }}
 */
export function createDice3D(container) {
  const { renderer, scene, camera, dieMesh } = createScene();
  const physics = createPhysics();
  const { body } = physics;

  container.appendChild(renderer.domElement);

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

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    physics.setBounds(visibleBounds(camera, DICE.size));
  }
  new ResizeObserver(resize).observe(container);
  resize();

  let last = performance.now();
  function loop(now) {
    const dt = (now - last) / 1000;
    last = now;
    physics.step(dt);
    dieMesh.position.copy(body.position);
    dieMesh.quaternion.copy(body.quaternion);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  /** Arranca el bucle de animación. */
  function start() {
    last = performance.now();
    requestAnimationFrame(loop);
  }

  return { throwDie, showValue, cancel, resize, start };
}
