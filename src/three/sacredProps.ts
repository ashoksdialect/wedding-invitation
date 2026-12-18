import * as THREE from 'three';
import { SharedMaterials, createKolamTexture } from './materials';

/**
 * Creates a carved Hindu temple Mandapam pillar with plinth, fluted shaft, and lotus capital.
 */
export function createTemplePillar(materials: SharedMaterials, height = 5.4): THREE.Group {
  const group = new THREE.Group();

  // Base plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.45, 0.76),
    materials.sandstone
  );
  plinth.position.y = 0.225;
  group.add(plinth);

  const brassRingLow = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.035, 10, 24),
    materials.brass
  );
  brassRingLow.rotation.x = Math.PI / 2;
  brassRingLow.position.y = 0.5;
  group.add(brassRingLow);

  // Carved lathe shaft
  const shaftHeight = height - 1.1;
  const shaftPts = [
    new THREE.Vector2(0.28, 0),
    new THREE.Vector2(0.26, shaftHeight * 0.15),
    new THREE.Vector2(0.21, shaftHeight * 0.22),
    new THREE.Vector2(0.23, shaftHeight * 0.5),
    new THREE.Vector2(0.19, shaftHeight * 0.75),
    new THREE.Vector2(0.29, shaftHeight * 0.88),
    new THREE.Vector2(0.36, shaftHeight),
  ];
  const shaft = new THREE.Mesh(
    new THREE.LatheGeometry(shaftPts, 12),
    materials.sandstone
  );
  shaft.position.y = 0.48;
  group.add(shaft);

  // Decorative brass collar near capital
  const brassCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.29, 0.035, 10, 24),
    materials.brass
  );
  brassCollar.rotation.x = Math.PI / 2;
  brassCollar.position.y = height - 0.78;
  group.add(brassCollar);

  // Capital abacus
  const capital = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.34, 0.84),
    materials.sandstone
  );
  capital.position.y = height - 0.32;
  group.add(capital);

  return group;
}

/**
 * Creates a sacred Brass Poorna Kumbham (Kalash) with coconut & 5 mango leaves.
 */
export function createSacredKalash(materials: SharedMaterials): THREE.Group {
  const group = new THREE.Group();

  // Brass pot profile
  const potProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.22, 0.0),
    new THREE.Vector2(0.18, 0.06),
    new THREE.Vector2(0.38, 0.26),
    new THREE.Vector2(0.41, 0.44),
    new THREE.Vector2(0.31, 0.62),
    new THREE.Vector2(0.19, 0.72),
    new THREE.Vector2(0.26, 0.82),
    new THREE.Vector2(0.22, 0.84),
    new THREE.Vector2(0.17, 0.73),
  ];
  const pot = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 24), materials.brass);
  group.add(pot);

  // Coconut
  const coconut = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 16, 14),
    materials.coconutBrown
  );
  coconut.scale.set(0.95, 1.18, 0.95);
  coconut.position.y = 0.88;
  group.add(coconut);

  // Kumkum tilak band on pot front
  const tilak = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 10, 10),
    materials.kumkumRed
  );
  tilak.position.set(0, 0.42, 0.4);
  tilak.scale.set(0.8, 1.3, 0.35);
  group.add(tilak);

  // 5 radial mango leaves tucked around the rim
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.bezierCurveTo(0.12, 0.14, 0.13, 0.42, 0, 0.56);
  leafShape.bezierCurveTo(-0.13, 0.42, -0.12, 0.14, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 6);

  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(angle) * 0.16, 0.77, Math.sin(angle) * 0.16);
    pivot.rotation.y = -angle + Math.PI / 2;

    const leaf = new THREE.Mesh(leafGeo, materials.mangoLeaf);
    leaf.rotation.x = 0.62;
    pivot.add(leaf);
    group.add(pivot);
  }

  return group;
}

/**
 * Creates a glowing sacred Kolam / Ashtadala Padma floor disc.
 */
export function createKolamDisc(radius = 2.6): THREE.Mesh {
  const tex = createKolamTexture();
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 48), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/**
 * Creates a celestial golden Panchang / Muhurat Mandala with concentric rotating rings.
 */
export function createPanchangMandala(materials: SharedMaterials) {
  const group = new THREE.Group();

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.035, 10, 64),
    materials.brass
  );
  const midRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.025, 10, 48),
    materials.antiqueBronze
  );
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.022, 10, 36),
    materials.brass
  );

  // 12 zodiac / hour spokes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const bead = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.06, 0),
      i % 3 === 0 ? materials.kumkumRed : materials.brass
    );
    bead.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0);
    outerRing.add(bead);
  }

  // 8 lotus star rays on midRing
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const ray = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34, 4), materials.brass);
    ray.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0);
    ray.rotation.z = a - Math.PI / 2;
    midRing.add(ray);
  }

  group.add(outerRing, midRing, innerRing);

  return {
    group,
    update(time: number) {
      outerRing.rotation.z = time * 0.14;
      midRing.rotation.z = -time * 0.22;
      innerRing.rotation.z = time * 0.35;
    },
  };
}

/**
 * Creates a golden 3D Location Pin hovering above a sacred compass disc for the Map section.
 */
export function createMapBeacon(materials: SharedMaterials) {
  const group = new THREE.Group();

  // Golden compass ring
  const compassDisc = createKolamDisc(1.55);
  compassDisc.position.y = -0.75;
  group.add(compassDisc);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.1, 0.03, 12, 48),
    materials.brass
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.72;
  group.add(ring);

  // Sculpted 3D Pin + Lotus Crown
  const pinGroup = new THREE.Group();
  const pinHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 20, 16),
    materials.kumkumRed
  );
  pinHead.position.y = 0.25;
  pinGroup.add(pinHead);

  const pinRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.33, 0.038, 12, 32),
    materials.brass
  );
  pinRim.position.y = 0.25;
  pinGroup.add(pinRim);

  const pinTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.62, 18),
    materials.brass
  );
  pinTip.rotation.x = Math.PI;
  pinTip.position.y = -0.18;
  pinGroup.add(pinTip);

  group.add(pinGroup);

  return {
    group,
    update(time: number) {
      pinGroup.position.y = Math.sin(time * 2.1) * 0.14;
      pinGroup.rotation.y = time * 0.75;
      compassDisc.rotation.z = time * 0.12;
    },
  };
}

/**
 * Instanced drifting rose & marigold petals across the whole temple corridor.
 */
export function createDriftingPetals(
  materials: SharedMaterials,
  count = 130
) {
  const petalShape = new THREE.Shape();
  petalShape.moveTo(0, 0);
  petalShape.bezierCurveTo(0.08, 0.06, 0.09, 0.16, 0, 0.2);
  petalShape.bezierCurveTo(-0.09, 0.16, -0.08, 0.06, 0, 0);
  const geo = new THREE.ShapeGeometry(petalShape, 4);

  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.6,
    metalness: 0.05,
    side: THREE.DoubleSide,
    emissive: 0x331008,
    emissiveIntensity: 0.25,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  const palette = [
    new THREE.Color(0xff7417), // Marigold saffron
    new THREE.Color(0xffbe24), // Turmeric yellow
    new THREE.Color(0xc9262c), // Rose kumkum
    new THREE.Color(0xfff1d6), // Jasmine cream
  ];

  interface PetalState {
    x: number;
    y: number;
    z: number;
    speedY: number;
    swayFreq: number;
    phase: number;
    rotSpeed: number;
    scale: number;
  }

  const states: PetalState[] = [];
  for (let i = 0; i < count; i++) {
    states.push({
      x: (Math.random() - 0.5) * 7.5,
      y: Math.random() * 7.5 - 1.5,
      z: 10 - Math.random() * 68,
      speedY: 0.35 + Math.random() * 0.45,
      swayFreq: 0.8 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 2.2,
      scale: 0.65 + Math.random() * 0.75,
    });
    mesh.setColorAt(i, palette[i % palette.length]);
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  // Keep reference to materials so unused param warning doesn't trigger
  void materials;

  return {
    mesh,
    update(time: number, dt: number) {
      for (let i = 0; i < count; i++) {
        const s = states[i];
        s.y -= s.speedY * dt;
        if (s.y < -2.4) {
          s.y = 5.4;
          s.x = (Math.random() - 0.5) * 7.5;
        }
        const x = s.x + Math.sin(time * s.swayFreq + s.phase) * 0.35;
        dummy.position.set(x, s.y, s.z);
        dummy.rotation.set(
          time * s.rotSpeed + s.phase,
          time * s.rotSpeed * 0.7,
          Math.sin(time + s.phase) * 0.8
        );
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
