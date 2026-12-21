// Mundo físico cannon-es: suelo, paredes invisibles y cuerpo del dado.
import * as CANNON from 'cannon-es';
import { DICE } from '../config.js';

export function createPhysics() {
  const P = DICE.physics;
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, P.gravity, 0) });
  world.allowSleep = true;

  const floorMat = new CANNON.Material('floor');
  const dieMat = new CANNON.Material('die');
  const wallMat = new CANNON.Material('wall');
  world.addContactMaterial(new CANNON.ContactMaterial(floorMat, dieMat, P.floor));
  world.addContactMaterial(new CANNON.ContactMaterial(wallMat, dieMat, P.wall));

  const ground = new CANNON.Body({ mass: 0, material: floorMat, shape: new CANNON.Plane() });
  ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  world.addBody(ground);

  // Paredes invisibles que se ajustan a lo que se ve en pantalla (ver setBounds)
  const walls = {};
  const wallRotation = { back: 0, front: Math.PI, left: Math.PI / 2, right: -Math.PI / 2 };
  for (const [k, rotY] of Object.entries(wallRotation)) {
    walls[k] = new CANNON.Body({ mass: 0, material: wallMat, shape: new CANNON.Plane() });
    walls[k].quaternion.setFromEuler(0, rotY, 0);
    world.addBody(walls[k]);
  }

  const half = DICE.size / 2;
  const body = new CANNON.Body({ mass: 1, material: dieMat, shape: new CANNON.Box(new CANNON.Vec3(half, half, half)) });
  body.linearDamping = P.linearDamping;
  body.angularDamping = P.angularDamping;
  body.sleepSpeedLimit = P.sleepSpeedLimit;
  body.sleepTimeLimit = P.sleepTimeLimit;
  world.addBody(body);

  const bounds = { x: 2, zb: -1.5, zf: 1.5 };

  /** Mueve las paredes a los nuevos límites { x, zb, zf }. */
  function setBounds(b) {
    Object.assign(bounds, b);
    walls.back.position.set(0, 0, bounds.zb);
    walls.front.position.set(0, 0, bounds.zf);
    walls.left.position.set(-bounds.x, 0, 0);
    walls.right.position.set(bounds.x, 0, 0);
  }

  /** Avanza la simulación dt segundos. */
  function step(dt) {
    world.step(P.step, Math.min(dt, P.maxDelta), P.maxSubSteps);
  }

  return { world, body, bounds, setBounds, step };
}
