import * as THREE from 'three';
import {
  PALETTE,
  INK_COLOR,
  createToonMesh,
  createCartoonFace,
  createHeartGeometry,
  createStarGeometry,
  createRoundedBoxGeometry,
} from './toonUtils';

/**
 * Helper to build a cute stylized 3D cartoon character for the consultation scene.
 */
function createCartoonPerson({
  shirtColor,
  hairColor,
  skinColor = 0xffd7ba,
  stoolColor,
  accessory = 'headset',
  facing = 1,
}) {
  const person = new THREE.Group();

  // Cute round studio stool
  const seat = createToonMesh(new THREE.CylinderGeometry(0.46, 0.44, 0.16, 20), stoolColor, {
    outlineScale: 1.08,
  });
  seat.position.set(0, -0.78, 0);
  person.add(seat);

  const legGeo = new THREE.CylinderGeometry(0.055, 0.045, 0.48, 10);
  [
    [-0.24, -1.04, 0.18],
    [0.24, -1.04, 0.18],
    [0, -1.04, -0.26],
  ].forEach(([lx, ly, lz]) => {
    const leg = createToonMesh(legGeo, PALETTE.ink, { withOutline: false });
    leg.position.set(lx, ly, lz);
    person.add(leg);
  });

  // Body pivot for gentle breathing/bobbing
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, -0.22, 0);
  person.add(bodyGroup);

  // Rounded Hoodie / Sweater Torso
  const torso = createToonMesh(new THREE.CapsuleGeometry(0.44, 0.34, 10, 20), shirtColor, {
    outlineScale: 1.06,
  });
  torso.position.set(0, -0.1, 0);
  torso.scale.set(1.06, 1, 0.88);
  bodyGroup.add(torso);

  // Cute white collar / hoodie string accent
  const collar = createToonMesh(new THREE.TorusGeometry(0.24, 0.06, 8, 20), PALETTE.ivory, {
    outlineScale: 1.08,
  });
  collar.rotation.x = Math.PI / 2 - 0.15;
  collar.position.set(0, 0.28, 0.04);
  bodyGroup.add(collar);

  // Arms
  const armGeo = new THREE.CapsuleGeometry(0.115, 0.38, 6, 12);
  const handGeo = new THREE.SphereGeometry(0.125, 14, 14);

  // Outer arm (gestures / waves while chatting)
  const outerArmPivot = new THREE.Group();
  outerArmPivot.position.set(-facing * 0.46, 0.14, 0.04);
  const outerArm = createToonMesh(armGeo, shirtColor, { outlineScale: 1.1 });
  outerArm.position.set(-facing * 0.12, -0.2, 0.12);
  outerArm.rotation.z = -facing * 0.48;
  outerArm.rotation.x = -0.35;
  outerArmPivot.add(outerArm);
  const outerHand = createToonMesh(handGeo, skinColor, { outlineScale: 1.1 });
  outerHand.position.set(-facing * 0.22, -0.36, 0.24);
  outerArmPivot.add(outerHand);
  bodyGroup.add(outerArmPivot);

  // Inner arm (reaches forward toward the studio table)
  const innerArmPivot = new THREE.Group();
  innerArmPivot.position.set(facing * 0.46, 0.1, 0.1);
  const innerArm = createToonMesh(armGeo, shirtColor, { outlineScale: 1.1 });
  innerArm.position.set(facing * 0.16, -0.18, 0.24);
  innerArm.rotation.z = facing * 0.35;
  innerArm.rotation.x = -0.95;
  innerArmPivot.add(innerArm);
  const innerHand = createToonMesh(handGeo, skinColor, { outlineScale: 1.1 });
  innerHand.position.set(facing * 0.24, -0.22, 0.48);
  innerArmPivot.add(innerHand);
  bodyGroup.add(innerArmPivot);

  // Head pivot for nodding & tilting
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.52, 0.02);
  bodyGroup.add(headPivot);

  // Warm round head
  const head = createToonMesh(new THREE.SphereGeometry(0.5, 24, 24), skinColor, {
    outlineScale: 1.055,
  });
  head.position.set(0, 0.22, 0);
  head.scale.set(1.04, 0.98, 0.98);
  headPivot.add(head);

  // Little ears
  [-0.5, 0.5].forEach(ex => {
    const ear = createToonMesh(new THREE.SphereGeometry(0.11, 12, 12), skinColor, {
      outlineScale: 1.1,
    });
    ear.position.set(ex, 0.2, 0);
    headPivot.add(ear);
  });

  // Hair cap
  const hairCap = createToonMesh(
    new THREE.SphereGeometry(0.525, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairColor,
    { outlineScale: 1.05 }
  );
  hairCap.position.set(0, 0.26, -0.02);
  hairCap.rotation.x = -0.18;
  hairCap.scale.set(1.05, 1.0, 1.04);
  headPivot.add(hairCap);

  // Cute front hair puff / bangs
  const bang1 = createToonMesh(new THREE.SphereGeometry(0.24, 14, 14), hairColor, {
    outlineScale: 1.08,
  });
  bang1.position.set(-0.18, 0.52, 0.34);
  bang1.scale.set(1.2, 0.65, 0.72);
  headPivot.add(bang1);

  const bang2 = createToonMesh(new THREE.SphereGeometry(0.2, 14, 14), hairColor, {
    outlineScale: 1.08,
  });
  bang2.position.set(0.22, 0.5, 0.35);
  bang2.scale.set(1.1, 0.6, 0.68);
  headPivot.add(bang2);

  // Eyes (saved separately so they can blink!)
  const blinkGroup = new THREE.Group();
  blinkGroup.position.set(0, 0.2, 0.47);
  const eyeGeo = new THREE.SphereGeometry(0.068, 14, 14);
  const glintGeo = new THREE.SphereGeometry(0.024, 8, 8);
  const eyeMat = new THREE.MeshBasicMaterial({ color: INK_COLOR });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-0.19, 0.19].forEach(ex => {
    const eg = new THREE.Group();
    eg.position.set(ex, 0, 0);
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.scale.set(1, 1.18, 0.55);
    eg.add(eye);
    const glint = new THREE.Mesh(glintGeo, glintMat);
    glint.position.set(0.02, 0.025, 0.032);
    eg.add(glint);
    blinkGroup.add(eg);
  });
  headPivot.add(blinkGroup);

  // Rosy cheeks
  const cheekGeo = new THREE.SphereGeometry(0.075, 10, 10);
  const cheekMat = new THREE.MeshBasicMaterial({ color: PALETTE.blush });
  [-0.31, 0.31].forEach(cx => {
    const cheek = new THREE.Mesh(cheekGeo, cheekMat);
    cheek.position.set(cx, 0.1, 0.42);
    cheek.scale.set(1.2, 0.65, 0.35);
    headPivot.add(cheek);
  });

  // Warm Smile
  const smileGeo = new THREE.TorusGeometry(0.085, 0.02, 8, 16, Math.PI);
  const smile = new THREE.Mesh(smileGeo, new THREE.MeshBasicMaterial({ color: INK_COLOR }));
  smile.position.set(0, 0.1, 0.475);
  smile.rotation.z = Math.PI;
  headPivot.add(smile);

  // Role-specific accessories
  if (accessory === 'headset') {
    const band = createToonMesh(
      new THREE.TorusGeometry(0.555, 0.048, 10, 28, Math.PI),
      PALETTE.cobalt,
      { outlineScale: 1.09 }
    );
    band.position.set(0, 0.25, 0);
    headPivot.add(band);

    [-0.55, 0.55].forEach(ex => {
      const cup = createToonMesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 16), PALETTE.cobalt, {
        outlineScale: 1.09,
      });
      cup.rotation.z = Math.PI / 2;
      cup.position.set(ex, 0.21, 0.02);
      headPivot.add(cup);
    });

    // Tiny mic boom
    const micBoom = createToonMesh(new THREE.BoxGeometry(0.32, 0.036, 0.036), PALETTE.ink, {
      withOutline: false,
    });
    micBoom.position.set(0.38, 0.09, 0.32);
    micBoom.rotation.y = -0.7;
    headPivot.add(micBoom);
    const micTip = createToonMesh(new THREE.SphereGeometry(0.055, 10, 10), PALETTE.marigold, {
      outlineScale: 1.15,
    });
    micTip.position.set(0.24, 0.08, 0.44);
    headPivot.add(micTip);
  } else {
    // Stylish playful mint hairclip / beanie tuft on client
    const pin = createToonMesh(createRoundedBoxGeometry(0.22, 0.09, 0.08, 0.04), PALETTE.matcha, {
      outlineScale: 1.14,
    });
    pin.position.set(-0.26, 0.58, 0.36);
    pin.rotation.z = 0.28;
    headPivot.add(pin);
  }

  return {
    root: person,
    bodyGroup,
    headPivot,
    outerArmPivot,
    innerArmPivot,
    blinkGroup,
  };
}

/**
 * Helper to create a crisp rounded 3D speech bubble with a directional tail.
 */
function createSpeechBubble(color, tailSide = -1) {
  const bubble = new THREE.Group();
  const body = createToonMesh(createRoundedBoxGeometry(1.18, 0.68, 0.2, 0.26), color, {
    outlineScale: 1.06,
  });
  bubble.add(body);

  const tailGeo = new THREE.ConeGeometry(0.16, 0.32, 4);
  const tail = createToonMesh(tailGeo, color, { outlineScale: 1.08 });
  tail.position.set(tailSide * 0.28, -0.38, 0);
  tail.rotation.z = Math.PI + tailSide * 0.35;
  bubble.add(tail);

  return bubble;
}

/**
 * 1. HERO SCENE: Two Cute 3D Cartoon People Chatting for a Consultation!
 */
export function buildHeroScene(scene) {
  const root = new THREE.Group();
  root.position.set(0, -0.1, 0);
  scene.add(root);

  // Clean grounded studio turntable base
  const floorDisc = createToonMesh(new THREE.CylinderGeometry(2.55, 2.7, 0.22, 40), PALETTE.ivory, {
    outlineScale: 1.03,
  });
  floorDisc.position.set(0, -1.32, 0.05);
  root.add(floorDisc);

  const floorRim = new THREE.Mesh(
    new THREE.TorusGeometry(2.58, 0.055, 10, 48),
    new THREE.MeshBasicMaterial({ color: PALETTE.marigold })
  );
  floorRim.rotation.x = Math.PI / 2;
  floorRim.position.set(0, -1.22, 0.05);
  root.add(floorRim);

  // Left Character: Konsultan / Desainer Kyyvora
  const consultant = createCartoonPerson({
    shirtColor: PALETTE.vermilion,
    hairColor: 0x2c223e,
    stoolColor: PALETTE.sky,
    accessory: 'headset',
    facing: 1,
  });
  consultant.root.position.set(-1.35, -0.04, 0.02);
  consultant.root.rotation.y = 0.42;
  root.add(consultant.root);

  // Right Character: Klien
  const client = createCartoonPerson({
    shirtColor: PALETTE.marigold,
    hairColor: 0x4b2e26,
    stoolColor: PALETTE.peach,
    accessory: 'clip',
    facing: -1,
  });
  client.root.position.set(1.35, -0.04, 0.02);
  client.root.rotation.y = -0.42;
  root.add(client.root);

  // Center Café / Studio Consultation Table
  const table = new THREE.Group();
  table.position.set(0, -0.58, 0.32);

  const tabletop = createToonMesh(new THREE.CylinderGeometry(0.82, 0.82, 0.14, 28), PALETTE.butter, {
    outlineScale: 1.06,
  });
  table.add(tabletop);

  const tablePole = createToonMesh(new THREE.CylinderGeometry(0.11, 0.13, 0.62, 14), PALETTE.cobalt, {
    outlineScale: 1.09,
  });
  tablePole.position.set(0, -0.36, 0);
  table.add(tablePole);

  const tableBase = createToonMesh(new THREE.CylinderGeometry(0.46, 0.5, 0.1, 20), PALETTE.cobalt, {
    outlineScale: 1.08,
  });
  tableBase.position.set(0, -0.66, 0);
  table.add(tableBase);

  // Open miniature laptop on table
  const laptop = new THREE.Group();
  laptop.position.set(-0.22, 0.11, -0.05);
  laptop.rotation.y = 0.45;
  const lapBase = createToonMesh(createRoundedBoxGeometry(0.62, 0.05, 0.44, 0.03), PALETTE.ivory, {
    outlineScale: 1.08,
  });
  laptop.add(lapBase);
  const lapScreen = createToonMesh(
    createRoundedBoxGeometry(0.62, 0.42, 0.05, 0.04),
    PALETTE.cobalt,
    { outlineScale: 1.08 }
  );
  lapScreen.position.set(0, 0.2, -0.2);
  lapScreen.rotation.x = -0.18;
  laptop.add(lapScreen);
  const screenGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.28, 0.02),
    new THREE.MeshBasicMaterial({ color: PALETTE.sky })
  );
  screenGlow.position.set(0, 0.2, -0.16);
  screenGlow.rotation.x = -0.18;
  laptop.add(screenGlow);
  table.add(laptop);

  // Coffee Mug + Rising Steam Puffs
  const mug = createToonMesh(new THREE.CylinderGeometry(0.12, 0.1, 0.22, 16), PALETTE.matcha, {
    outlineScale: 1.1,
  });
  mug.position.set(0.38, 0.18, 0.14);
  table.add(mug);

  const steamGeo = new THREE.SphereGeometry(0.06, 10, 10);
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.78,
  });
  const steam1 = new THREE.Mesh(steamGeo, steamMat);
  const steam2 = new THREE.Mesh(steamGeo, steamMat);
  steam1.position.set(0.38, 0.38, 0.14);
  steam2.position.set(0.42, 0.5, 0.14);
  table.add(steam1);
  table.add(steam2);

  // Little Invitation Card on front of table
  const inviteNote = createToonMesh(
    createRoundedBoxGeometry(0.34, 0.04, 0.24, 0.02),
    PALETTE.vermilion,
    { outlineScale: 1.12 }
  );
  inviteNote.position.set(0.06, 0.1, 0.38);
  inviteNote.rotation.y = -0.28;
  table.add(inviteNote);

  root.add(table);

  // Speech Bubble 1 (Consultant - crisp cream with 3 bouncing typing dots)
  const leftBubble = createSpeechBubble(PALETTE.ivory, -1);
  leftBubble.position.set(-1.02, 1.56, 0.22);
  const dots = [];
  const dotColors = [PALETTE.vermilion, PALETTE.marigold, PALETTE.matcha];
  dotColors.forEach((c, idx) => {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.088, 12, 12),
      new THREE.MeshBasicMaterial({ color: c })
    );
    dot.position.set((idx - 1) * 0.26, 0, 0.14);
    leftBubble.add(dot);
    dots.push(dot);
  });
  root.add(leftBubble);

  // Speech Bubble 2 (Client - soft mint with puffy vermilion heart!)
  const rightBubble = createSpeechBubble(PALETTE.mint, 1);
  rightBubble.position.set(1.06, 1.66, 0.24);
  const bubbleHeart = createToonMesh(createHeartGeometry(0.5), PALETTE.vermilion, {
    outlineScale: 1.1,
  });
  bubbleHeart.position.set(0, 0.02, 0.14);
  rightBubble.add(bubbleHeart);
  root.add(rightBubble);

  // Two clean flanking sparkle stars (far away from faces!)
  const starGeo = createStarGeometry(0.24, 0.11, 0.075);
  const starLeft = createToonMesh(starGeo, PALETTE.marigold, { outlineScale: 1.1 });
  starLeft.position.set(-2.35, 1.15, -0.1);
  root.add(starLeft);

  const starRight = createToonMesh(starGeo, PALETTE.sky, { outlineScale: 1.1 });
  starRight.position.set(2.38, 0.92, -0.1);
  starRight.scale.setScalar(0.82);
  root.add(starRight);

  return elapsed => {
    // Gentle breathing
    consultant.bodyGroup.position.y = -0.22 + Math.sin(elapsed * 2.1) * 0.03;
    client.bodyGroup.position.y = -0.22 + Math.sin(elapsed * 2.1 + 1.4) * 0.03;

    // Alternating conversation nodding & arm gestures
    const talkCycle = Math.sin(elapsed * 1.5);
    consultant.headPivot.rotation.x = talkCycle > 0 ? Math.sin(elapsed * 7) * 0.06 : 0;
    consultant.headPivot.rotation.z = Math.sin(elapsed * 1.4) * 0.06;
    consultant.outerArmPivot.rotation.z =
      talkCycle > 0 ? -0.35 - Math.abs(Math.sin(elapsed * 4.2)) * 0.55 : -0.1;

    client.headPivot.rotation.x = talkCycle <= 0 ? Math.sin(elapsed * 7 + 0.5) * 0.07 : 0.03;
    client.headPivot.rotation.z = -Math.sin(elapsed * 1.3) * 0.06;
    client.outerArmPivot.rotation.z =
      talkCycle <= 0 ? 0.35 + Math.abs(Math.sin(elapsed * 4.2)) * 0.45 : 0.08;

    // Natural eye blinking (offset timings)
    const blinkLeft = elapsed % 3.6 > 3.45 ? 0.14 : 1;
    const blinkRight = (elapsed + 1.7) % 4.1 > 3.95 ? 0.14 : 1;
    consultant.blinkGroup.scale.y = blinkLeft;
    client.blinkGroup.scale.y = blinkRight;

    // Alternating popping speech bubbles
    const leftScale = 0.94 + Math.max(0, Math.sin(elapsed * 1.6)) * 0.16;
    const rightScale = 0.94 + Math.max(0, -Math.sin(elapsed * 1.6)) * 0.16;
    leftBubble.scale.setScalar(leftScale);
    leftBubble.position.y = 1.56 + Math.sin(elapsed * 2.3) * 0.08;

    rightBubble.scale.setScalar(rightScale);
    rightBubble.position.y = 1.66 + Math.cos(elapsed * 2.1) * 0.08;

    // Typing dots wave
    dots.forEach((dot, idx) => {
      dot.position.y = Math.sin(elapsed * 5.4 - idx * 0.7) * 0.065;
    });

    // Heart beat inside client bubble
    const hPulse = 1 + Math.sin(elapsed * 3.8) * 0.09;
    bubbleHeart.scale.setScalar(hPulse);

    // Rising coffee steam puffs
    const s1 = (elapsed * 0.65) % 1;
    const s2 = (elapsed * 0.65 + 0.5) % 1;
    steam1.position.y = 0.36 + s1 * 0.45;
    steam1.scale.setScalar(0.75 + s1 * 0.55);
    steam2.position.y = 0.36 + s2 * 0.45;
    steam2.scale.setScalar(0.65 + s2 * 0.55);

    // Clean flanking stars
    starLeft.rotation.y = elapsed * 1.3;
    starLeft.position.y = 1.15 + Math.sin(elapsed * 2) * 0.12;
    starRight.rotation.y = -elapsed * 1.5;
    starRight.position.y = 0.92 + Math.cos(elapsed * 2.2) * 0.12;
  };
}

/**
 * Hero scene wrapper with gentle pointer parallax.
 */
export function buildInteractiveHeroScene(scene) {
  const updateBase = buildHeroScene(scene);
  const rig = scene.children[scene.children.length - 1];
  return (elapsed, pointer) => {
    updateBase(elapsed);
    if (rig) {
      rig.rotation.y = pointer.x * 0.26 + Math.sin(elapsed * 0.55) * 0.06;
      rig.rotation.x = -pointer.y * 0.14;
    }
  };
}

/**
 * 2A. SERVICE 1 SCENE: 3D Cartoon Wedding / Digital Invitation Pop-up Card
 */
export function buildInvitationCardScene(scene) {
  const rig = new THREE.Group();
  rig.position.set(0, -0.15, 0);
  scene.add(rig);

  // Open folded card
  const leftCover = new THREE.Group();
  leftCover.position.set(-0.08, 0, 0);
  const leftBoard = createToonMesh(
    createRoundedBoxGeometry(1.5, 2.05, 0.12, 0.14),
    PALETTE.marigold,
    { outlineScale: 1.05 }
  );
  leftBoard.position.set(-0.72, 0, 0);
  leftCover.add(leftBoard);
  leftCover.rotation.y = 0.42;
  rig.add(leftCover);

  const rightCover = new THREE.Group();
  rightCover.position.set(0.08, 0, 0);
  const rightBoard = createToonMesh(
    createRoundedBoxGeometry(1.5, 2.05, 0.12, 0.14),
    PALETTE.ivory,
    { outlineScale: 1.05 }
  );
  rightBoard.position.set(0.72, 0, 0);
  rightCover.add(rightBoard);
  rightCover.rotation.y = -0.35;
  rig.add(rightCover);

  // Golden interlocking wedding rings popping up!
  const ringsGroup = new THREE.Group();
  ringsGroup.position.set(0.45, 0.32, 0.45);
  const ringGeo = new THREE.TorusGeometry(0.32, 0.085, 14, 28);
  const ring1 = createToonMesh(ringGeo, PALETTE.marigold, { outlineScale: 1.1 });
  ring1.position.set(-0.18, 0.05, 0);
  ring1.rotation.y = 0.35;
  ringsGroup.add(ring1);
  const ring2 = createToonMesh(ringGeo, PALETTE.vermilion, { outlineScale: 1.1 });
  ring2.position.set(0.18, -0.05, 0.12);
  ring2.rotation.y = -0.35;
  ringsGroup.add(ring2);
  rig.add(ringsGroup);

  // Puffy Heart Balloon floating above
  const heart = createToonMesh(createHeartGeometry(0.75), PALETTE.vermilion, { outlineScale: 1.07 });
  heart.position.set(-0.68, 1.35, 0.35);
  rig.add(heart);

  // Cute Mini RSVP Badge (matcha circle with check mark)
  const rsvpBadge = new THREE.Group();
  rsvpBadge.position.set(1.18, -0.58, 0.6);
  const badgeDisc = createToonMesh(new THREE.CylinderGeometry(0.38, 0.38, 0.14, 20), PALETTE.matcha, {
    outlineScale: 1.09,
  });
  badgeDisc.rotation.x = Math.PI / 2;
  rsvpBadge.add(badgeDisc);
  const checkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.075, 0.04), checkMat);
  c1.position.set(-0.08, -0.04, 0.1);
  c1.rotation.z = -0.78;
  rsvpBadge.add(c1);
  const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.075, 0.04), checkMat);
  c2.position.set(0.08, 0.02, 0.1);
  c2.rotation.z = 0.78;
  rsvpBadge.add(c2);
  rig.add(rsvpBadge);

  // Little Sparkle Star
  const star = createToonMesh(createStarGeometry(0.26, 0.12, 0.08), PALETTE.sky, {
    outlineScale: 1.1,
  });
  star.position.set(-1.32, -0.65, 0.45);
  rig.add(star);

  // Decorative lines on right card
  const lineMat = new THREE.MeshBasicMaterial({ color: PALETTE.ink });
  [0.2, -0.05, -0.3].forEach((ly, i) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(i === 2 ? 0.58 : 0.86, 0.075, 0.04), lineMat);
    bar.position.set(0.7, ly - 0.38, 0.12);
    rightCover.add(bar);
  });

  // Cute eyes on left cover
  const face = createCartoonFace({ eyeSpacing: 0.28, eyeSize: 0.075, cheekColor: PALETTE.blush });
  face.position.set(-0.72, 0.15, 0.14);
  leftCover.add(face);

  return (elapsed, pointer) => {
    rig.position.y = -0.15 + Math.sin(elapsed * 2.0) * 0.12;
    rig.rotation.y = pointer.x * 0.35 + Math.sin(elapsed * 0.9) * 0.15;
    rig.rotation.x = -pointer.y * 0.18 + 0.08;

    leftCover.rotation.y = 0.42 + Math.sin(elapsed * 1.8) * 0.08;
    rightCover.rotation.y = -0.35 - Math.sin(elapsed * 1.8) * 0.08;

    ringsGroup.position.y = 0.32 + Math.sin(elapsed * 2.5) * 0.14;
    ringsGroup.rotation.y = elapsed * 0.7;

    heart.position.y = 1.35 + Math.sin(elapsed * 2.8 + 0.6) * 0.15;
    heart.rotation.z = Math.sin(elapsed * 1.9) * 0.14;

    rsvpBadge.rotation.z = Math.sin(elapsed * 2.2) * 0.12;
    star.rotation.z = elapsed * 1.3;
  };
}

/**
 * 2B. SERVICE 2 SCENE: 3D Cartoon Chunky Studio Monitor + Floating UI Blocks
 */
export function buildWebsiteMonitorScene(scene) {
  const rig = new THREE.Group();
  rig.position.set(0, -0.12, 0);
  scene.add(rig);

  // Monitor body
  const monitor = new THREE.Group();
  const body = createToonMesh(
    createRoundedBoxGeometry(2.35, 1.65, 0.52, 0.18),
    PALETTE.cobalt,
    { outlineScale: 1.045 }
  );
  monitor.add(body);

  // Cream screen bezel
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(1.94, 1.24, 0.06),
    new THREE.MeshBasicMaterial({ color: PALETTE.ivory })
  );
  screen.position.set(0, 0.04, 0.28);
  monitor.add(screen);

  // Cute face right on the screen!
  const face = createCartoonFace({ eyeSpacing: 0.36, eyeSize: 0.085, cheekColor: PALETTE.blush });
  face.position.set(0, 0.1, 0.34);
  monitor.add(face);

  // Colorful tiny UI header pills
  [
    [-0.68, 0.48, PALETTE.vermilion],
    [-0.48, 0.48, PALETTE.marigold],
    [-0.28, 0.48, PALETTE.matcha],
  ].forEach(([dx, dy, c]) => {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshBasicMaterial({ color: c })
    );
    dot.position.set(dx, dy, 0.34);
    monitor.add(dot);
  });

  // Chunky Monitor Stand & Base
  const neck = createToonMesh(new THREE.CylinderGeometry(0.22, 0.26, 0.58, 16), PALETTE.sky, {
    outlineScale: 1.09,
  });
  neck.position.set(0, -1.04, -0.05);
  monitor.add(neck);

  const base = createToonMesh(
    createRoundedBoxGeometry(1.42, 0.18, 0.82, 0.09),
    PALETTE.vermilion,
    { outlineScale: 1.07 }
  );
  base.position.set(0, -1.32, 0.05);
  monitor.add(base);

  rig.add(monitor);

  // Floating UI Card Block (Matcha)
  const uiCard = createToonMesh(
    createRoundedBoxGeometry(0.78, 0.62, 0.12, 0.09),
    PALETTE.matcha,
    { outlineScale: 1.08 }
  );
  uiCard.position.set(1.42, 0.72, 0.48);
  rig.add(uiCard);

  // Floating UI Pill (Marigold)
  const uiPill = createToonMesh(
    createRoundedBoxGeometry(0.86, 0.36, 0.12, 0.16),
    PALETTE.marigold,
    { outlineScale: 1.08 }
  );
  uiPill.position.set(-1.38, 0.82, 0.42);
  rig.add(uiPill);

  // Cute 3D Pointer Cursor Arrow
  const cursorShape = new THREE.Shape();
  cursorShape.moveTo(0, 0.34);
  cursorShape.lineTo(0.28, -0.14);
  cursorShape.lineTo(0.08, -0.12);
  cursorShape.lineTo(0.16, -0.34);
  cursorShape.lineTo(0.02, -0.38);
  cursorShape.lineTo(-0.06, -0.16);
  cursorShape.lineTo(-0.22, -0.26);
  cursorShape.closePath();
  const cursorGeo = new THREE.ExtrudeGeometry(cursorShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  cursorGeo.center();
  const cursor = createToonMesh(cursorGeo, PALETTE.ivory, { outlineScale: 1.12 });
  cursor.position.set(1.18, -0.62, 0.72);
  cursor.rotation.z = 0.28;
  rig.add(cursor);

  // Floating Globe Sphere Ring
  const globe = new THREE.Group();
  globe.position.set(-1.36, -0.58, 0.5);
  const sphere = createToonMesh(new THREE.SphereGeometry(0.32, 18, 18), PALETTE.sky, {
    outlineScale: 1.09,
  });
  globe.add(sphere);
  const eqRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.04, 8, 24),
    new THREE.MeshBasicMaterial({ color: INK_COLOR })
  );
  eqRing.rotation.x = 1.15;
  globe.add(eqRing);
  rig.add(globe);

  return (elapsed, pointer) => {
    rig.position.y = -0.12 + Math.sin(elapsed * 2.1) * 0.11;
    rig.rotation.y = pointer.x * 0.35 + Math.sin(elapsed * 0.85) * 0.12;
    rig.rotation.x = -pointer.y * 0.18 + 0.05;

    uiCard.position.y = 0.72 + Math.sin(elapsed * 2.6) * 0.14;
    uiCard.rotation.z = -0.14 + Math.cos(elapsed * 1.9) * 0.08;

    uiPill.position.y = 0.82 + Math.cos(elapsed * 2.4 + 0.7) * 0.12;
    uiPill.rotation.z = 0.12 + Math.sin(elapsed * 2.1) * 0.07;

    cursor.position.x = 1.18 + Math.sin(elapsed * 2.2) * 0.1;
    cursor.position.y = -0.62 + Math.cos(elapsed * 2.2) * 0.1;

    globe.rotation.y = elapsed * 1.1;
    globe.rotation.z = 0.25;
  };
}

/**
 * 3. ABOUT SCENE: Kyyvora Creative Studio Buddy Robot wearing a tilted beret!
 */
export function buildAboutMascotScene(scene) {
  const rig = new THREE.Group();
  rig.position.set(0, -0.35, 0);
  scene.add(rig);

  // Turntable Pedestal
  const pedestal = createToonMesh(new THREE.CylinderGeometry(1.45, 1.6, 0.32, 28), PALETTE.marigold, {
    outlineScale: 1.05,
  });
  pedestal.position.set(0, -1.25, 0);
  rig.add(pedestal);

  const buddy = new THREE.Group();
  rig.add(buddy);

  // Round Torso
  const torso = createToonMesh(
    createRoundedBoxGeometry(1.22, 1.15, 0.92, 0.35),
    PALETTE.ivory,
    { outlineScale: 1.06 }
  );
  torso.position.set(0, -0.25, 0);
  buddy.add(torso);

  // Little Heart Badge on chest
  const chestHeart = createToonMesh(createHeartGeometry(0.4), PALETTE.vermilion, {
    outlineScale: 1.12,
  });
  chestHeart.position.set(0, -0.18, 0.56);
  buddy.add(chestHeart);

  // Big Chunky Cute Head
  const head = new THREE.Group();
  head.position.set(0, 0.85, 0);
  const headBox = createToonMesh(
    createRoundedBoxGeometry(1.62, 1.24, 1.12, 0.36),
    PALETTE.butter,
    { outlineScale: 1.05 }
  );
  head.add(headBox);

  // Visor Screen Faceplate
  const visor = createToonMesh(
    createRoundedBoxGeometry(1.3, 0.82, 0.14, 0.24),
    PALETTE.ivory,
    { outlineScale: 1.05 }
  );
  visor.position.set(0, 0, 0.56);
  head.add(visor);

  const face = createCartoonFace({ eyeSpacing: 0.32, eyeSize: 0.095, cheekColor: PALETTE.blush });
  face.position.set(0, 0.02, 0.68);
  head.add(face);

  // Artist Beret Cap tilted playfully
  const beret = new THREE.Group();
  beret.position.set(0.16, 0.72, 0.02);
  beret.rotation.z = -0.22;
  const beretDisc = createToonMesh(new THREE.SphereGeometry(0.76, 20, 14), PALETTE.vermilion, {
    outlineScale: 1.06,
  });
  beretDisc.scale.set(1.18, 0.36, 1.05);
  beret.add(beretDisc);
  const beretStem = createToonMesh(new THREE.CylinderGeometry(0.06, 0.08, 0.22, 10), PALETTE.vermilion, {
    outlineScale: 1.18,
  });
  beretStem.position.set(0, 0.28, 0);
  beret.add(beretStem);
  head.add(beret);

  // Side Headphones / Ear Muffs
  [-0.86, 0.86].forEach(x => {
    const ear = createToonMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 16), PALETTE.cobalt, {
      outlineScale: 1.09,
    });
    ear.rotation.z = Math.PI / 2;
    ear.position.set(x, 0, 0);
    head.add(ear);
  });

  buddy.add(head);

  // Waving Arms
  const armGeo = new THREE.CapsuleGeometry(0.14, 0.48, 6, 12);
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.74, 0.05, 0.05);
  const leftArm = createToonMesh(armGeo, PALETTE.cobalt, { outlineScale: 1.09 });
  leftArm.position.set(-0.22, 0.22, 0);
  leftArm.rotation.z = 0.7;
  leftArmPivot.add(leftArm);
  buddy.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.74, 0.05, 0.05);
  const rightArm = createToonMesh(armGeo, PALETTE.cobalt, { outlineScale: 1.09 });
  rightArm.position.set(0.2, -0.22, 0.15);
  rightArm.rotation.z = 0.45;
  rightArmPivot.add(rightArm);
  // Giant Stylus / Paintbrush held in right hand!
  const pen = createToonMesh(new THREE.CylinderGeometry(0.06, 0.03, 0.95, 10), PALETTE.matcha, {
    outlineScale: 1.15,
  });
  pen.position.set(0.32, 0.12, 0.35);
  pen.rotation.z = -0.35;
  rightArmPivot.add(pen);
  buddy.add(rightArmPivot);

  // Stubby Feet
  [-0.36, 0.36].forEach(x => {
    const foot = createToonMesh(new THREE.SphereGeometry(0.24, 14, 14), PALETTE.vermilion, {
      outlineScale: 1.09,
    });
    foot.position.set(x, -0.96, 0.12);
    foot.scale.set(1.1, 0.75, 1.35);
    buddy.add(foot);
  });

  // Orbiting Sparkle Stars
  const starGeo = createStarGeometry(0.22, 0.1, 0.07);
  const orbitStars = [
    createToonMesh(starGeo, PALETTE.matcha, { outlineScale: 1.12 }),
    createToonMesh(starGeo, PALETTE.lavender, { outlineScale: 1.12 }),
    createToonMesh(starGeo, PALETTE.sky, { outlineScale: 1.12 }),
  ];
  orbitStars.forEach(s => rig.add(s));

  return (elapsed, pointer) => {
    rig.rotation.y = pointer.x * 0.45 + Math.sin(elapsed * 0.7) * 0.16;
    rig.rotation.x = -pointer.y * 0.15;

    buddy.position.y = Math.sin(elapsed * 2.5) * 0.08;
    head.rotation.z = Math.sin(elapsed * 1.8) * 0.06;
    leftArmPivot.rotation.z = 0.25 + Math.sin(elapsed * 4.2) * 0.34;
    rightArmPivot.rotation.x = Math.sin(elapsed * 2.1) * 0.14;

    orbitStars.forEach((star, idx) => {
      const a = elapsed * 0.9 + (idx * Math.PI * 2) / 3;
      star.position.set(Math.cos(a) * 1.85, 0.4 + Math.sin(elapsed * 2 + idx) * 0.35, Math.sin(a) * 0.85);
      star.rotation.y = elapsed * 2 + idx;
    });
  };
}

/**
 * 4. CONTACT SCENE: 3D Cartoon Mailbox + Flying Paper Airplane!
 */
export function buildContactMailboxScene(scene) {
  const rig = new THREE.Group();
  rig.position.set(0, -0.35, 0);
  scene.add(rig);

  // Post pole
  const pole = createToonMesh(new THREE.CylinderGeometry(0.16, 0.2, 1.35, 16), PALETTE.marigold, {
    outlineScale: 1.09,
  });
  pole.position.set(0, -0.95, 0);
  rig.add(pole);

  // Ground puff
  const mound = createToonMesh(new THREE.CylinderGeometry(0.95, 1.1, 0.24, 22), PALETTE.mint, {
    outlineScale: 1.06,
  });
  mound.position.set(0, -1.6, 0);
  rig.add(mound);

  // Mailbox rounded vault body
  const mailbox = new THREE.Group();
  mailbox.position.set(0, 0.08, 0);

  const boxLower = createToonMesh(
    createRoundedBoxGeometry(1.75, 0.86, 1.12, 0.12),
    PALETTE.matcha,
    { outlineScale: 1.05 }
  );
  mailbox.add(boxLower);

  const roof = createToonMesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.75, 22),
    PALETTE.matcha,
    { outlineScale: 1.05 }
  );
  roof.rotation.z = Math.PI / 2;
  roof.position.set(0, 0.42, 0);
  mailbox.add(roof);

  // Cute Front Door Flap & Face
  const door = createToonMesh(
    createRoundedBoxGeometry(0.14, 0.72, 0.82, 0.06),
    PALETTE.ivory,
    { outlineScale: 1.06 }
  );
  door.position.set(0.88, 0.02, 0);
  mailbox.add(door);

  const face = createCartoonFace({ eyeSpacing: 0.26, eyeSize: 0.08, cheekColor: PALETTE.blush });
  face.position.set(0, 0.14, 0.62);
  mailbox.add(face);

  // Red Mailbox Flag (animated!)
  const flagPivot = new THREE.Group();
  flagPivot.position.set(0.32, 0.18, 0.64);
  const flagStick = createToonMesh(new THREE.BoxGeometry(0.08, 0.78, 0.08), PALETTE.vermilion, {
    outlineScale: 1.18,
  });
  flagStick.position.set(0, 0.35, 0);
  flagPivot.add(flagStick);
  const flagHead = createToonMesh(new THREE.BoxGeometry(0.38, 0.26, 0.08), PALETTE.vermilion, {
    outlineScale: 1.15,
  });
  flagHead.position.set(-0.18, 0.66, 0);
  flagPivot.add(flagHead);
  mailbox.add(flagPivot);

  rig.add(mailbox);

  // 3D Cartoon Paper Airplane orbiting in figure-8!
  const plane = new THREE.Group();
  const planeGeo = new THREE.ConeGeometry(0.34, 0.95, 3);
  const planeMesh = createToonMesh(planeGeo, PALETTE.ivory, { outlineScale: 1.1 });
  planeMesh.rotation.x = Math.PI / 2;
  planeMesh.scale.set(1.25, 1, 0.32);
  plane.add(planeMesh);
  // Stripe accent
  const tailHeart = createToonMesh(createHeartGeometry(0.28), PALETTE.vermilion, {
    outlineScale: 1.15,
  });
  tailHeart.position.set(0, 0.08, -0.35);
  plane.add(tailHeart);
  rig.add(plane);

  // Floating Mini Stars
  const star = createToonMesh(createStarGeometry(0.22, 0.1, 0.07), PALETTE.marigold, {
    outlineScale: 1.12,
  });
  star.position.set(-1.35, 1.05, 0.25);
  rig.add(star);

  return (elapsed, pointer) => {
    rig.rotation.y = pointer.x * 0.35 + Math.sin(elapsed * 0.6) * 0.1;
    rig.rotation.x = -pointer.y * 0.15;

    // Gentle bounce
    mailbox.position.y = 0.08 + Math.sin(elapsed * 2.2) * 0.08;
    // Flag waves excitedly
    flagPivot.rotation.z = -0.35 + Math.sin(elapsed * 3.4) * 0.38;

    // Paper plane figure-8 loop
    const t = elapsed * 1.15;
    const x = Math.sin(t) * 1.95;
    const y = 1.05 + Math.sin(t * 2) * 0.42;
    const z = Math.cos(t) * 0.95 + 0.15;
    const nextX = Math.sin(t + 0.05) * 1.95;
    const nextY = 1.05 + Math.sin((t + 0.05) * 2) * 0.42;
    const nextZ = Math.cos(t + 0.05) * 0.95 + 0.15;
    plane.position.set(x, y, z);
    plane.lookAt(rig.localToWorld(new THREE.Vector3(nextX, nextY, nextZ)));

    star.rotation.z = elapsed * 1.5;
    star.position.y = 1.05 + Math.sin(elapsed * 2.5) * 0.15;
  };
}

/**
 * 5. NAVBAR SCENE: Cute compact 3D cartoon studio buddy icon next to the Kyyvora logo!
 */
export function buildNavbarMascotScene(scene) {
  const rig = new THREE.Group();
  rig.position.set(0, -0.05, 0);
  scene.add(rig);

  // Cute rounded vermilion toy cube body
  const head = createToonMesh(
    createRoundedBoxGeometry(1.55, 1.38, 1.18, 0.34),
    PALETTE.vermilion,
    { outlineScale: 1.07 }
  );
  rig.add(head);

  // Cream front faceplate so eyes pop super crisply at small sizes
  const facePlate = createToonMesh(
    createRoundedBoxGeometry(1.22, 0.92, 0.18, 0.24),
    PALETTE.ivory,
    { outlineScale: 1.06 }
  );
  facePlate.position.set(0, -0.02, 0.56);
  rig.add(facePlate);

  // Expressive blinking eyes
  const blinkGroup = new THREE.Group();
  blinkGroup.position.set(0, 0.06, 0.7);
  const eyeGeo = new THREE.SphereGeometry(0.12, 14, 14);
  const glintGeo = new THREE.SphereGeometry(0.044, 10, 10);
  const eyeMat = new THREE.MeshBasicMaterial({ color: INK_COLOR });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-0.29, 0.29].forEach(ex => {
    const eg = new THREE.Group();
    eg.position.set(ex, 0, 0);
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.scale.set(1, 1.16, 0.55);
    eg.add(eye);
    const glint = new THREE.Mesh(glintGeo, glintMat);
    glint.position.set(0.036, 0.042, 0.055);
    eg.add(glint);
    blinkGroup.add(eg);
  });
  rig.add(blinkGroup);

  // Rosy cheeks
  const cheekGeo = new THREE.SphereGeometry(0.11, 10, 10);
  const cheekMat = new THREE.MeshBasicMaterial({ color: PALETTE.blush });
  [-0.43, 0.43].forEach(cx => {
    const cheek = new THREE.Mesh(cheekGeo, cheekMat);
    cheek.position.set(cx, -0.14, 0.67);
    cheek.scale.set(1.2, 0.65, 0.35);
    rig.add(cheek);
  });

  // Happy smile
  const smileGeo = new THREE.TorusGeometry(0.13, 0.032, 8, 16, Math.PI);
  const smile = new THREE.Mesh(smileGeo, new THREE.MeshBasicMaterial({ color: INK_COLOR }));
  smile.position.set(0, -0.14, 0.7);
  smile.rotation.z = Math.PI;
  rig.add(smile);

  // Cute marigold antenna star on top!
  const antenna = new THREE.Group();
  antenna.position.set(0, 0.72, 0);
  const stem = createToonMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.34, 10), PALETTE.ink, {
    withOutline: false,
  });
  stem.position.set(0, 0.14, 0);
  antenna.add(stem);
  const topStar = createToonMesh(createStarGeometry(0.32, 0.15, 0.1), PALETTE.marigold, {
    outlineScale: 1.12,
  });
  topStar.position.set(0, 0.42, 0);
  antenna.add(topStar);
  rig.add(antenna);

  // Cute tiny mint headphones/ears on sides
  [-0.86, 0.86].forEach(ex => {
    const ear = createToonMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 16), PALETTE.matcha, {
      outlineScale: 1.1,
    });
    ear.rotation.z = Math.PI / 2;
    ear.position.set(ex, 0.02, 0);
    rig.add(ear);
  });

  return (elapsed, pointer) => {
    // Playful idle bob + follows mouse smoothly!
    rig.position.y = -0.08 + Math.sin(elapsed * 2.8) * 0.09;
    rig.rotation.y = pointer.x * 0.55 + Math.sin(elapsed * 1.4) * 0.16;
    rig.rotation.x = -pointer.y * 0.32;
    rig.rotation.z = Math.sin(elapsed * 2.1) * 0.06;

    // Blink every few seconds
    blinkGroup.scale.y = elapsed % 3.4 > 3.24 ? 0.12 : 1;

    // Antenna star gently spins
    topStar.rotation.y = elapsed * 2.2;
    antenna.rotation.z = Math.sin(elapsed * 3.1) * 0.1;
  };
}

/**
 * Helper to build one uniform-sized mini 3D walking cartoon person.
 */
function createMiniWalkerPerson({ shirtColor, capColor, packColor, shoeColor, hairColor }) {
  const walker = new THREE.Group();
  walker.scale.setScalar(0.62); // Larger, super crisp & EXACT same fixed size for all 3 characters

  // Cute round torso
  const body = createToonMesh(new THREE.CapsuleGeometry(0.46, 0.36, 10, 18), shirtColor, {
    outlineScale: 1.07,
  });
  body.position.set(0, -0.05, 0);
  walker.add(body);

  // Tiny backpack
  const pack = createToonMesh(createRoundedBoxGeometry(0.54, 0.58, 0.28, 0.12), packColor, {
    outlineScale: 1.09,
  });
  pack.position.set(0, 0.02, -0.44);
  walker.add(pack);

  // Head
  const head = new THREE.Group();
  head.position.set(0, 0.72, 0.02);
  const skull = createToonMesh(new THREE.SphereGeometry(0.54, 22, 20), 0xffd7ba, {
    outlineScale: 1.06,
  });
  head.add(skull);

  // Hair cap
  const hair = createToonMesh(
    new THREE.SphereGeometry(0.56, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairColor,
    { outlineScale: 1.05 }
  );
  hair.position.set(0, 0.06, -0.02);
  hair.rotation.x = -0.2;
  head.add(hair);

  // Cap visor + dome
  const visor = createToonMesh(createRoundedBoxGeometry(0.62, 0.12, 0.42, 0.06), capColor, {
    outlineScale: 1.09,
  });
  visor.position.set(0, 0.28, 0.38);
  visor.rotation.x = 0.14;
  head.add(visor);

  const capTop = createToonMesh(
    new THREE.SphereGeometry(0.575, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.46),
    capColor,
    { outlineScale: 1.05 }
  );
  capTop.position.set(0, 0.12, -0.01);
  head.add(capTop);

  // Eyes + blink
  const blinkGroup = new THREE.Group();
  blinkGroup.position.set(0, -0.02, 0.51);
  const eyeGeo = new THREE.SphereGeometry(0.082, 12, 12);
  const glintGeo = new THREE.SphereGeometry(0.028, 8, 8);
  const eyeMat = new THREE.MeshBasicMaterial({ color: INK_COLOR });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-0.2, 0.2].forEach(ex => {
    const eg = new THREE.Group();
    eg.position.set(ex, 0, 0);
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.scale.set(1, 1.15, 0.55);
    eg.add(eye);
    const glint = new THREE.Mesh(glintGeo, glintMat);
    glint.position.set(0.024, 0.028, 0.036);
    eg.add(glint);
    blinkGroup.add(eg);
  });
  head.add(blinkGroup);

  // Rosy cheeks
  const cheekGeo = new THREE.SphereGeometry(0.085, 10, 10);
  const cheekMat = new THREE.MeshBasicMaterial({ color: PALETTE.blush });
  [-0.33, 0.33].forEach(cx => {
    const cheek = new THREE.Mesh(cheekGeo, cheekMat);
    cheek.position.set(cx, -0.14, 0.45);
    cheek.scale.set(1.2, 0.65, 0.35);
    head.add(cheek);
  });

  // Happy smile
  const smileGeo = new THREE.TorusGeometry(0.095, 0.024, 8, 16, Math.PI);
  const smile = new THREE.Mesh(smileGeo, new THREE.MeshBasicMaterial({ color: INK_COLOR }));
  smile.position.set(0, -0.13, 0.51);
  smile.rotation.z = Math.PI;
  head.add(smile);

  walker.add(head);

  // Tiny floating chat bubble right above head
  const chatBubble = new THREE.Group();
  chatBubble.position.set(0.28, 1.72, 0.15);
  const bubBody = createToonMesh(createRoundedBoxGeometry(0.56, 0.34, 0.12, 0.14), PALETTE.ivory, {
    outlineScale: 1.09,
  });
  chatBubble.add(bubBody);
  const dotMat = new THREE.MeshBasicMaterial({ color: shirtColor });
  [-0.14, 0, 0.14].forEach(dx => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), dotMat);
    dot.position.set(dx, 0, 0.09);
    chatBubble.add(dot);
  });
  walker.add(chatBubble);

  // Arms
  const armGeo = new THREE.CapsuleGeometry(0.11, 0.38, 6, 10);
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.52, 0.16, 0);
  const leftArm = createToonMesh(armGeo, shirtColor, { outlineScale: 1.1 });
  leftArm.position.set(0, -0.22, 0);
  leftArmPivot.add(leftArm);
  walker.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.52, 0.16, 0);
  const rightArm = createToonMesh(armGeo, shirtColor, { outlineScale: 1.1 });
  rightArm.position.set(0, -0.22, 0);
  rightArmPivot.add(rightArm);
  walker.add(rightArmPivot);

  // Legs + Shoes
  const legGeo = new THREE.CapsuleGeometry(0.13, 0.28, 6, 10);
  const shoeGeo = new THREE.SphereGeometry(0.2, 12, 12);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.22, -0.5, 0);
  const leftLeg = createToonMesh(legGeo, PALETTE.ink, { withOutline: false });
  leftLeg.position.set(0, -0.2, 0);
  leftLegPivot.add(leftLeg);
  const leftShoe = createToonMesh(shoeGeo, shoeColor, { outlineScale: 1.1 });
  leftShoe.position.set(0, -0.42, 0.12);
  leftShoe.scale.set(0.95, 0.65, 1.35);
  leftLegPivot.add(leftShoe);
  walker.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.22, -0.5, 0);
  const rightLeg = createToonMesh(legGeo, PALETTE.ink, { withOutline: false });
  rightLeg.position.set(0, -0.2, 0);
  rightLegPivot.add(rightLeg);
  const rightShoe = createToonMesh(shoeGeo, shoeColor, { outlineScale: 1.1 });
  rightShoe.position.set(0, -0.42, 0.12);
  rightShoe.scale.set(0.95, 0.65, 1.35);
  rightLegPivot.add(rightShoe);
  walker.add(rightLegPivot);

  return {
    root: walker,
    head,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    blinkGroup,
    chatBubble,
  };
}

/**
 * 6. NAVBAR WALKER: 3 uniform-sized 3D cartoon buddies strolling & chatting in front of navbar!
 */
export function buildNavbarWalkerScene(scene) {
  const trioGroup = new THREE.Group();
  scene.add(trioGroup);

  const configs = [
    {
      shirtColor: PALETTE.vermilion,
      capColor: PALETTE.cobalt,
      packColor: PALETTE.marigold,
      shoeColor: PALETTE.matcha,
      hairColor: PALETTE.ink,
      offsetX: -1.35,
      phase: 0,
      turnOffset: 0.25,
    },
    {
      shirtColor: PALETTE.marigold,
      capColor: PALETTE.matcha,
      packColor: PALETTE.cobalt,
      shoeColor: PALETTE.vermilion,
      hairColor: 0x4b2e26,
      offsetX: 0,
      phase: 2.1,
      turnOffset: -0.2,
    },
    {
      shirtColor: PALETTE.cobalt,
      capColor: PALETTE.vermilion,
      packColor: PALETTE.mint,
      shoeColor: PALETTE.marigold,
      hairColor: 0x2c223e,
      offsetX: 1.35,
      phase: 4.2,
      turnOffset: -0.35,
    },
  ];

  const buddies = configs.map(cfg => {
    const person = createMiniWalkerPerson(cfg);
    person.root.position.set(cfg.offsetX, -0.28, 0);
    trioGroup.add(person.root);
    return { ...person, cfg };
  });

  // Group patrol state so all 3 walk together & turn smoothly at edges
  let groupX = 0;
  let dir = 1;
  let lastElapsed = 0;
  let currentYaw = 0.72;

  return (elapsed, _pointer, camera) => {
    const dt = Math.min(0.05, Math.max(0, elapsed - lastElapsed));
    lastElapsed = elapsed;

    let limit = 2.0;
    if (camera) {
      const halfHeight =
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfWidth = halfHeight * camera.aspect;
      // Dynamically scale the 3-character group down slightly on narrow mobile navbars
      // so all 3 buddies always stay fully visible between Kyyvora and the menu button
      const formationHalfWidth = 1.95;
      const autoScale =
        halfWidth < formationHalfWidth
          ? Math.max(0.45, halfWidth / (formationHalfWidth + 0.2))
          : 1;
      trioGroup.scale.setScalar(autoScale);

      // Stay strictly inside the lane between "Kyyvora" (a) and "Beranda" (B)
      limit = Math.max(0, halfWidth - formationHalfWidth * autoScale);
    }

    const walkSpeed = limit > 0.1 ? Math.max(0.85, Math.min(1.55, limit * 0.36)) : 0;
    groupX += dir * walkSpeed * dt;
    if (groupX > limit) {
      groupX = limit;
      dir = -1;
    } else if (groupX < -limit) {
      groupX = -limit;
      dir = 1;
    }

    const targetYaw = dir > 0 ? 0.75 : -0.75;
    currentYaw += (targetYaw - currentYaw) * 0.1;

    // Determine who is actively chatting right now (cycles 0 -> 1 -> 2)
    const activeSpeaker = Math.floor(elapsed * 0.85) % 3;

    buddies.forEach((b, idx) => {
      const { offsetX, phase, turnOffset } = b.cfg;
      const walkWave = elapsed * 8.2 + phase;
      const swing = Math.sin(walkWave);

      b.root.position.x = groupX + offsetX;
      b.root.position.y = -0.52 + Math.abs(swing) * 0.12;
      b.root.rotation.y = currentYaw + (idx === activeSpeaker ? turnOffset : 0);
      b.root.rotation.z = swing * 0.055;

      // Walk cycle
      b.leftLegPivot.rotation.x = swing * 0.72;
      b.rightLegPivot.rotation.x = -swing * 0.72;
      b.leftArmPivot.rotation.x = -swing * 0.6;
      b.rightArmPivot.rotation.x = swing * 0.6;

      // Active speaker nods & pops their tiny speech bubble!
      const isTalking = idx === activeSpeaker;
      b.head.rotation.x = isTalking ? Math.sin(elapsed * 12) * 0.08 : 0;
      b.head.rotation.z = Math.sin(elapsed * 4.1 + phase) * 0.07;

      const targetBubbleScale = isTalking ? 1.0 + Math.sin(elapsed * 7) * 0.08 : 0.001;
      const nextScale =
        b.chatBubble.scale.x + (targetBubbleScale - b.chatBubble.scale.x) * 0.18;
      b.chatBubble.scale.setScalar(nextScale);

      // Blinking eyes
      b.blinkGroup.scale.y = (elapsed + idx * 1.1) % 3.6 > 3.44 ? 0.12 : 1;
    });
  };
}
