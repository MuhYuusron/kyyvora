import * as THREE from 'three';

export const INK_COLOR = 0x1e182e;

export const PALETTE = {
  ink: 0x1e182e,
  cream: 0xfbf4e8,
  ivory: 0xfffdf8,
  vermilion: 0xff5a36,
  marigold: 0xffb800,
  butter: 0xffe27a,
  matcha: 0x2ab37e,
  mint: 0x9be7c4,
  cobalt: 0x3b5bff,
  sky: 0x8ec5ff,
  blush: 0xff9eb5,
  peach: 0xffcbb5,
  lavender: 0xb99eff,
};

let cachedGradientMap = null;

/**
 * Shared 3-step toon gradient texture for crisp vinyl-toy cel shading.
 */
export function getToonGradientMap() {
  if (cachedGradientMap) return cachedGradientMap;
  const colors = new Uint8Array([
    115, 115, 130, 255, // cool shadow band
    195, 195, 200, 255, // midtone band
    255, 255, 255, 255, // bright highlight band
  ]);
  const texture = new THREE.DataTexture(colors, 3, 1, THREE.RGBAFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  cachedGradientMap = texture;
  return texture;
}

/**
 * Shared inverted-hull outline material for comic/cartoon ink edges.
 */
export function createOutlineMaterial(color = INK_COLOR) {
  return new THREE.MeshBasicMaterial({
    color,
    side: THREE.BackSide,
  });
}

/**
 * Create a cel-shaded cartoon mesh wrapped in a subtle dark ink outline hull.
 */
export function createToonMesh(geometry, color, options = {}) {
  const {
    outlineScale = 1.055,
    outlineColor = INK_COLOR,
    withOutline = true,
    transparent = false,
    opacity = 1,
    doubleSided = false,
  } = options;

  const group = new THREE.Group();

  const material = new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGradientMap(),
    transparent,
    opacity,
    side: doubleSided ? THREE.DoubleSide : THREE.FrontSide,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  group.add(mesh);

  if (withOutline) {
    const outlineMat = createOutlineMaterial(outlineColor);
    const outline = new THREE.Mesh(geometry, outlineMat);
    if (typeof outlineScale === 'number') {
      outline.scale.setScalar(outlineScale);
    } else {
      outline.scale.set(outlineScale[0], outlineScale[1], outlineScale[2]);
    }
    group.add(outline);
  }

  return group;
}

/**
 * Create a cute pair of cartoon eyes with white specular glints and optional rosy cheeks.
 */
export function createCartoonFace({
  eyeSpacing = 0.34,
  eyeSize = 0.085,
  cheekColor = PALETTE.blush,
  withCheeks = true,
  withSmile = true,
} = {}) {
  const face = new THREE.Group();

  const eyeGeo = new THREE.SphereGeometry(eyeSize, 16, 16);
  const glintGeo = new THREE.SphereGeometry(eyeSize * 0.34, 10, 10);
  const eyeMat = new THREE.MeshBasicMaterial({ color: INK_COLOR });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  [-1, 1].forEach(side => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * eyeSpacing, 0.06, 0);

    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.scale.set(1, 1.18, 0.65);
    eyeGroup.add(eye);

    const glint = new THREE.Mesh(glintGeo, glintMat);
    glint.position.set(eyeSize * 0.25, eyeSize * 0.34, eyeSize * 0.52);
    eyeGroup.add(glint);

    face.add(eyeGroup);

    if (withCheeks) {
      const cheekGeo = new THREE.SphereGeometry(eyeSize * 0.72, 12, 12);
      const cheekMat = new THREE.MeshBasicMaterial({ color: cheekColor });
      const cheek = new THREE.Mesh(cheekGeo, cheekMat);
      cheek.position.set(side * (eyeSpacing + eyeSize * 1.45), -eyeSize * 0.75, -0.01);
      cheek.scale.set(1.25, 0.7, 0.4);
      face.add(cheek);
    }
  });

  if (withSmile) {
    const smileGeo = new THREE.TorusGeometry(eyeSpacing * 0.36, eyeSize * 0.22, 8, 20, Math.PI);
    const smileMat = new THREE.MeshBasicMaterial({ color: INK_COLOR });
    const smile = new THREE.Mesh(smileGeo, smileMat);
    smile.position.set(0, -eyeSize * 0.55, 0);
    smile.rotation.z = Math.PI;
    face.add(smile);
  }

  return face;
}

/**
 * Create a puffy 3D cartoon heart shape.
 */
export function createHeartGeometry(scale = 1) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.22);
  shape.bezierCurveTo(0, 0.38, -0.18, 0.48, -0.34, 0.34);
  shape.bezierCurveTo(-0.5, 0.18, -0.45, -0.08, 0, -0.38);
  shape.bezierCurveTo(0.45, -0.08, 0.5, 0.18, 0.34, 0.34);
  shape.bezierCurveTo(0.18, 0.48, 0, 0.38, 0, 0.22);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
  });
  geo.center();
  geo.scale(scale, scale, scale);
  return geo;
}

/**
 * Create a chunky 5-point 3D cartoon star.
 */
export function createStarGeometry(outerR = 0.26, innerR = 0.12, depth = 0.08) {
  const shape = new THREE.Shape();
  const points = 5;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points + Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geo.center();
  return geo;
}

/**
 * Create a rounded rectangle ExtrudeGeometry for cards, screens, and badges.
 */
export function createRoundedBoxGeometry(width, height, depth, radius = 0.12) {
  const r = Math.min(radius, width / 2 - 0.01, height / 2 - 0.01);
  const w = width / 2;
  const h = height / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.035,
    bevelThickness: 0.035,
  });
  geo.center();
  return geo;
}

/**
 * Standard cheerful studio lighting rig for cel-shaded cartoon dioramas.
 */
export function setupCartoonLights(scene) {
  const ambient = new THREE.AmbientLight(0xfff7eb, 0.85);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffcf87, 0.55);
  rimLight.position.set(-5, -2, -4);
  scene.add(rimLight);
}

/**
 * Properly dispose all geometries and materials inside an object tree.
 */
export function disposeScene(root) {
  const sharedGradient = cachedGradientMap;
  root.traverse(obj => {
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      materials.forEach(mat => {
        if (mat.map && mat.map !== sharedGradient) mat.map.dispose();
        mat.dispose();
      });
    }
  });
}
