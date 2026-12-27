// Escena Three.js: renderizador, cámara, luces, suelo, círculo mágico y malla del dado.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { DICE } from '../config.js';
import { FACE_VALUES } from './faces.js';
import { faceTexture } from './faceTextures.js';
import { createMagicCircle } from './magicCircle.js';

export function createScene() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, DICE.maxPixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(DICE.camera.fov, 1, 0.1, 100);
  camera.position.set(...DICE.camera.position);
  camera.lookAt(0, 0, 0);

  const rim = addLights(scene);
  addFloor(scene);

  const circle = createMagicCircle();
  scene.add(circle);

  const dieMesh = createDieMesh();
  scene.add(dieMesh);

  return { renderer, scene, camera, dieMesh, rim, circle };
}

function addLights(scene) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));

  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 10, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  // Cubre toda la mesa visible para que la sombra no se corte en los bordes
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  scene.add(sun);

  const rim = new THREE.PointLight(DICE.colors.rim, 18, 20);
  rim.position.set(-4, 3, -2);
  scene.add(rim);
  return rim;
}

function addFloor(scene) {
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.45 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
}

function createDieMesh() {
  const mats = FACE_VALUES.map((v) =>
    new THREE.MeshStandardMaterial({ map: faceTexture(v), roughness: 0.35, metalness: 0.05 }));
  const s = DICE.size;
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 6, s * DICE.cornerRadius), mats);
  mesh.castShadow = true;
  return mesh;
}

/**
 * Calcula los límites de la mesa visibles en pantalla (a la altura del dado),
 * para colocar las paredes invisibles justo en el borde de lo que se ve.
 */
export function visibleBounds(camera, size) {
  const hitPlane = (nx, ny, h) => {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(nx, ny), camera);
    const p = new THREE.Vector3();
    ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -h), p);
    return p;
  };
  const m = size * DICE.walls.margin;
  const edge = DICE.walls.verticalReach;
  return {
    x: Math.min(Math.abs(hitPlane(-1, -1, size).x), Math.abs(hitPlane(1, -1, size).x)) - m,
    zb: hitPlane(0, edge, size).z + m,
    zf: hitPlane(0, -edge, size).z - m,
  };
}
