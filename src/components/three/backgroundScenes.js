import * as THREE from 'three';
import {
  PALETTE,
  getToonGradientMap,
  createStarGeometry,
  createRoundedBoxGeometry,
} from './toonUtils';

/**
 * Helper to create a soft, eye-pleasing pastel cel-shaded shape WITHOUT heavy dark outlines
 * so section backgrounds feel airy, deep, and never compete with foreground text/cards.
 */
function createSoftToon(geometry, color, opacity = 0.72) {
  const material = new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGradientMap(),
    transparent: opacity < 1,
    opacity,
  });
  return new THREE.Mesh(geometry, material);
}

/**
 * Helper to make a puffy pastel 3D cloud cluster.
 */
function createPastelCloud(color = PALETTE.ivory, opacity = 0.78) {
  const group = new THREE.Group();
  const geo = new THREE.SphereGeometry(0.55, 16, 14);
  [
    [-0.58, 0, 0, 0.78],
    [0.58, 0, 0, 0.76],
    [0, 0.22, 0.05, 1.0],
    [-0.28, 0.14, -0.15, 0.8],
    [0.3, 0.12, -0.15, 0.78],
  ].forEach(([x, y, z, s]) => {
    const puff = createSoftToon(geo, color, opacity);
    puff.position.set(x, y, z);
    puff.scale.set(s, s * 0.72, s * 0.72);
    group.add(puff);
  });
  return group;
}

/**
 * Generic ambient animator for floating background props with gentle pointer parallax.
 */
function makeAmbientUpdater(group, items) {
  return (elapsed, pointer) => {
    if (pointer) {
      group.position.x = THREE.MathUtils.lerp(group.position.x, pointer.x * 0.28, 0.05);
      group.position.y = THREE.MathUtils.lerp(group.position.y, pointer.y * 0.18, 0.05);
    }

    items.forEach(item => {
      const { mesh, basePos, floatAmp, floatSpeed, rotSpeed, phase } = item;
      mesh.position.y = basePos[1] + Math.sin(elapsed * floatSpeed + phase) * floatAmp;
      mesh.position.x = basePos[0] + Math.cos(elapsed * floatSpeed * 0.6 + phase) * (floatAmp * 0.45);
      mesh.rotation.x += rotSpeed[0];
      mesh.rotation.y += rotSpeed[1];
      mesh.rotation.z += rotSpeed[2];
    });
  };
}

function addProp(group, items, mesh, pos, rot = [0, 0, 0], floatAmp = 0.2, floatSpeed = 0.8, rotSpeed = [0, 0.002, 0], phase = 0) {
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  group.add(mesh);
  items.push({ mesh, basePos: pos, floatAmp, floatSpeed, rotSpeed, phase });
}

/**
 * 1. HERO 3D BACKGROUND: Airy warm cream clouds, marigold arches, soft spheres & tiny stars
 */
export function buildHeroBgScene(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const items = [];

  // Far-left warm marigold ring
  addProp(
    group,
    items,
    createSoftToon(new THREE.TorusGeometry(0.95, 0.24, 16, 36), PALETTE.marigold, 0.42),
    [-5.8, 1.85, -1.5],
    [0.5, 0.4, 0.2],
    0.26,
    0.75,
    [0.002, 0.003, 0.001],
    0.2
  );

  // Far-right soft sky sphere
  addProp(
    group,
    items,
    createSoftToon(new THREE.SphereGeometry(0.85, 22, 20), PALETTE.sky, 0.46),
    [6.1, 2.0, -2.2],
    [0, 0, 0],
    0.28,
    0.65,
    [0, 0.002, 0],
    1.5
  );

  // Bottom-left puffy peach cloud
  const cloudL = createPastelCloud(PALETTE.peach, 0.55);
  cloudL.scale.setScalar(1.15);
  addProp(group, items, cloudL, [-5.4, -1.9, -1.2], [0, 0.2, 0], 0.18, 0.55, [0, 0, 0], 0.8);

  // Bottom-right soft mint cloud
  const cloudR = createPastelCloud(PALETTE.mint, 0.55);
  cloudR.scale.setScalar(1.25);
  addProp(group, items, cloudR, [5.6, -2.1, -1.4], [0, -0.2, 0], 0.2, 0.5, [0, 0, 0], 2.1);

  // Top-center subtle butter pill
  addProp(
    group,
    items,
    createSoftToon(createRoundedBoxGeometry(0.7, 0.7, 0.24, 0.22), PALETTE.butter, 0.55),
    [-0.9, 2.75, -1.8],
    [0.3, 0.5, 0.4],
    0.22,
    0.85,
    [0.002, 0.003, 0.002],
    3.0
  );

  // Floating gentle stars on outer corners
  const starGeo = createStarGeometry(0.32, 0.15, 0.08);
  addProp(group, items, createSoftToon(starGeo, PALETTE.vermilion, 0.45), [-4.2, 2.6, -0.8], [0, 0, 0.2], 0.22, 0.9, [0, 0.005, 0.002], 1.1);
  addProp(group, items, createSoftToon(starGeo, PALETTE.matcha, 0.45), [4.3, 2.65, -0.9], [0, 0, -0.2], 0.2, 0.82, [0, -0.004, 0.002], 2.7);
  addProp(group, items, createSoftToon(new THREE.SphereGeometry(0.32, 16, 16), PALETTE.blush, 0.5), [-3.6, -2.35, -0.6], [0, 0, 0], 0.24, 0.95, [0, 0, 0], 4.0);
  addProp(group, items, createSoftToon(new THREE.SphereGeometry(0.28, 16, 16), PALETTE.lavender, 0.48), [3.8, -2.3, -0.6], [0, 0, 0], 0.22, 0.88, [0, 0, 0], 0.4);

  return makeAmbientUpdater(group, items);
}

/**
 * 2. SERVICES 3D BACKGROUND: Floating pastel design blocks, stationery arches & soft dots
 */
export function buildServicesBgScene(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const items = [];

  addProp(
    group,
    items,
    createSoftToon(createRoundedBoxGeometry(1.15, 1.5, 0.24, 0.2), PALETTE.butter, 0.42),
    [-5.8, 1.6, -1.8],
    [0.18, 0.42, -0.25],
    0.24,
    0.65,
    [0.001, 0.002, 0.001],
    0.5
  );

  addProp(
    group,
    items,
    createSoftToon(createRoundedBoxGeometry(1.3, 1.0, 0.24, 0.2), PALETTE.sky, 0.44),
    [5.9, 1.3, -1.9],
    [-0.12, -0.4, 0.2],
    0.26,
    0.72,
    [0.001, -0.002, 0.001],
    1.8
  );

  addProp(
    group,
    items,
    createSoftToon(new THREE.TorusGeometry(0.88, 0.22, 16, 36), PALETTE.peach, 0.5),
    [-5.6, -1.9, -1.3],
    [0.7, 0.3, 0.1],
    0.22,
    0.6,
    [0.002, 0.002, 0.001],
    2.6
  );

  addProp(
    group,
    items,
    createSoftToon(new THREE.TorusGeometry(0.75, 0.2, 14, 32), PALETTE.mint, 0.5),
    [5.7, -2.0, -1.4],
    [0.6, -0.4, 0.2],
    0.2,
    0.7,
    [0.002, -0.002, 0.001],
    0.9
  );

  addProp(
    group,
    items,
    createSoftToon(new THREE.CapsuleGeometry(0.28, 0.72, 10, 16), PALETTE.lavender, 0.44),
    [-0.2, 2.75, -2.0],
    [0.3, 0.2, 0.9],
    0.18,
    0.8,
    [0.001, 0.002, 0.002],
    1.2
  );

  const starGeo = createStarGeometry(0.3, 0.14, 0.08);
  addProp(group, items, createSoftToon(starGeo, PALETTE.marigold, 0.48), [3.8, 2.6, -1.2], [0, 0, 0.1], 0.2, 0.85, [0, 0.004, 0.002], 3.3);
  addProp(group, items, createSoftToon(starGeo, PALETTE.blush, 0.45), [-3.9, 2.55, -1.1], [0, 0, -0.1], 0.22, 0.78, [0, -0.004, 0.002], 2.0);

  return makeAmbientUpdater(group, items);
}

/**
 * 3. ABOUT 3D BACKGROUND: Warm cream & mint studio toy rings floating on butter canvas
 */
export function buildAboutBgScene(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const items = [];

  addProp(
    group,
    items,
    createSoftToon(new THREE.TorusGeometry(1.1, 0.26, 16, 40), PALETTE.ivory, 0.62),
    [-5.7, 1.8, -1.6],
    [0.4, 0.5, 0],
    0.25,
    0.6,
    [0.002, 0.002, 0.001],
    0.4
  );

  addProp(
    group,
    items,
    createSoftToon(new THREE.SphereGeometry(0.95, 22, 20), PALETTE.peach, 0.48),
    [6.0, 1.9, -2.0],
    [0, 0, 0],
    0.26,
    0.68,
    [0, 0.002, 0],
    1.7
  );

  addProp(
    group,
    items,
    createSoftToon(new THREE.CylinderGeometry(0.65, 0.65, 0.24, 24), PALETTE.mint, 0.55),
    [-5.4, -2.0, -1.3],
    [0.65, 0.25, 0.3],
    0.2,
    0.72,
    [0.001, 0.003, 0.002],
    2.4
  );

  addProp(
    group,
    items,
    createSoftToon(new THREE.TorusGeometry(0.72, 0.2, 14, 32), PALETTE.sky, 0.52),
    [5.8, -1.9, -1.5],
    [0.8, -0.3, 0.1],
    0.22,
    0.75,
    [0.002, -0.002, 0.001],
    0.9
  );

  const cloud = createPastelCloud(PALETTE.ivory, 0.58);
  cloud.scale.setScalar(1.0);
  addProp(group, items, cloud, [0.4, 2.75, -1.9], [0, 0, 0], 0.16, 0.5, [0, 0, 0], 1.1);

  addProp(
    group,
    items,
    createSoftToon(new THREE.SphereGeometry(0.32, 16, 16), PALETTE.blush, 0.5),
    [-3.3, -2.4, -0.9],
    [0, 0, 0],
    0.2,
    0.85,
    [0, 0, 0],
    3.1
  );

  return makeAmbientUpdater(group, items);
}

/**
 * 4. CONTACT 3D BACKGROUND: Welcoming floating sky/peach clouds, capsules & subtle stars
 */
export function buildContactBgScene(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const items = [];

  const cloudL = createPastelCloud(PALETTE.sky, 0.48);
  cloudL.scale.setScalar(1.2);
  addProp(group, items, cloudL, [-5.6, 1.85, -1.6], [0, 0.15, 0], 0.2, 0.52, [0, 0, 0], 0.3);

  const cloudR = createPastelCloud(PALETTE.peach, 0.5);
  cloudR.scale.setScalar(1.15);
  addProp(group, items, cloudR, [5.7, 1.75, -1.5], [0, -0.15, 0], 0.22, 0.58, [0, 0, 0], 2.0);

  addProp(
    group,
    items,
    createSoftToon(new THREE.TorusGeometry(0.85, 0.2, 16, 36), PALETTE.mint, 0.5),
    [-5.5, -2.0, -1.4],
    [0.5, 0.3, 0.2],
    0.24,
    0.7,
    [0.002, 0.002, 0.001],
    1.5
  );

  addProp(
    group,
    items,
    createSoftToon(createRoundedBoxGeometry(0.95, 0.68, 0.2, 0.16), PALETTE.butter, 0.5),
    [5.8, -1.9, -1.4],
    [0.2, -0.35, -0.2],
    0.22,
    0.66,
    [0.001, -0.002, 0.001],
    0.7
  );

  const starGeo = createStarGeometry(0.32, 0.15, 0.08);
  addProp(group, items, createSoftToon(starGeo, PALETTE.marigold, 0.48), [-2.4, 2.7, -1.3], [0, 0, 0.2], 0.18, 0.9, [0, 0.005, 0.002], 0.6);
  addProp(group, items, createSoftToon(starGeo, PALETTE.vermilion, 0.4), [2.6, 2.65, -1.3], [0, 0, -0.2], 0.2, 0.84, [0, -0.004, 0.002], 2.8);

  addProp(
    group,
    items,
    createSoftToon(new THREE.SphereGeometry(0.35, 16, 16), PALETTE.lavender, 0.46),
    [0, -2.6, -1.5],
    [0, 0, 0],
    0.18,
    0.8,
    [0, 0, 0],
    1.9
  );

  return makeAmbientUpdater(group, items);
}
