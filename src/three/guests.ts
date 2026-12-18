import * as THREE from 'three';
import { SharedMaterials } from './materials';

export interface SeatedCrowdController {
  group: THREE.Group;
  update: (time: number) => void;
}

const FESTIVE_SILK_COLORS = [
  0xd98c1a, // Haldi gold
  0x176b5a, // Peacock emerald
  0xa31b4c, // Rani pink / magenta
  0x1f4b82, // Royal neela blue
  0xc94f1c, // Sindoor saffron
  0xe8d8b5, // Kanjeevaram cream
  0x6b2259, // Jamun purple
  0x366e2a, // Parrot leaf green
];

/**
 * Builds a single dignified, stylized 3D seated Hindu wedding guest figure
 * draped in festive silk attire with a golden zari sash and folded Namaskara hands.
 */
function createSeatedGuest(
  silkMat: THREE.MeshStandardMaterial,
  skinMat: THREE.MeshStandardMaterial,
  hairMat: THREE.MeshStandardMaterial,
  materials: SharedMaterials,
  isWoman: boolean,
  sharedGeos: {
    baseDhoti: THREE.LatheGeometry;
    torso: THREE.LatheGeometry;
    head: THREE.SphereGeometry;
    bun: THREE.SphereGeometry;
    arm: THREE.CapsuleGeometry;
    sash: THREE.TorusGeometry;
  }
) {
  const guest = new THREE.Group();

  // Seated draped lower garment (saree / veshti folds)
  const lower = new THREE.Mesh(sharedGeos.baseDhoti, silkMat);
  lower.position.y = 0;
  guest.add(lower);

  // Upper torso
  const upperPivot = new THREE.Group();
  upperPivot.position.y = 0.32;
  guest.add(upperPivot);

  const torso = new THREE.Mesh(sharedGeos.torso, silkMat);
  upperPivot.add(torso);

  // Golden zari pallu / angavastram sash draped across shoulder
  const sash = new THREE.Mesh(sharedGeos.sash, materials.brass);
  sash.position.set(0, 0.25, 0.02);
  sash.rotation.set(0.65, 0.2, 0.52);
  upperPivot.add(sash);

  // Folded welcoming arms (Namaskara posture)
  const armL = new THREE.Mesh(sharedGeos.arm, silkMat);
  armL.position.set(-0.15, 0.22, 0.14);
  armL.rotation.set(1.1, 0, -0.55);
  const armR = new THREE.Mesh(sharedGeos.arm, silkMat);
  armR.position.set(0.15, 0.22, 0.14);
  armR.rotation.set(1.1, 0, 0.55);
  upperPivot.add(armL, armR);

  // Head
  const head = new THREE.Mesh(sharedGeos.head, skinMat);
  head.position.set(0, 0.58, 0.01);
  upperPivot.add(head);

  // Hair crown + bun (with jasmine gajra ring for women)
  const hair = new THREE.Mesh(sharedGeos.head, hairMat);
  hair.scale.set(1.06, 1.02, 1.06);
  hair.position.set(0, 0.6, -0.02);
  upperPivot.add(hair);

  if (isWoman) {
    const bun = new THREE.Mesh(sharedGeos.bun, hairMat);
    bun.position.set(0, 0.58, -0.14);
    upperPivot.add(bun);

    const gajra = new THREE.Mesh(
      new THREE.TorusGeometry(0.068, 0.018, 6, 14),
      materials.jasmineWhite
    );
    gajra.position.set(0, 0.58, -0.12);
    upperPivot.add(gajra);
  }

  return { guest, upperPivot };
}

/**
 * Creates cushioned seating benches and rows of wedding guests seated on both sides
 * of the red carpet from after the Temple Entrance up to the Garbhagriha threshold.
 */
export function createSeatedWeddingCrowd(
  materials: SharedMaterials
): SeatedCrowdController {
  const group = new THREE.Group();

  const sharedGeos = {
    baseDhoti: new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.32, 0.0),
        new THREE.Vector2(0.3, 0.18),
        new THREE.Vector2(0.22, 0.34),
        new THREE.Vector2(0.0, 0.36),
      ],
      14
    ),
    torso: new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.16, 0.0),
        new THREE.Vector2(0.19, 0.2),
        new THREE.Vector2(0.21, 0.36),
        new THREE.Vector2(0.12, 0.44),
        new THREE.Vector2(0.0, 0.45),
      ],
      14
    ),
    head: new THREE.SphereGeometry(0.115, 12, 10),
    bun: new THREE.SphereGeometry(0.065, 10, 8),
    arm: new THREE.CapsuleGeometry(0.042, 0.18, 4, 8),
    sash: new THREE.TorusGeometry(0.18, 0.024, 6, 18),
  };

  const skinTones = [
    new THREE.MeshStandardMaterial({ color: 0xa66e46, roughness: 0.72 }),
    new THREE.MeshStandardMaterial({ color: 0x8d5836, roughness: 0.72 }),
    new THREE.MeshStandardMaterial({ color: 0xb88156, roughness: 0.72 }),
  ];
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x170e0d, roughness: 0.85 });
  const cushionMat = new THREE.MeshStandardMaterial({
    color: 0xf0dec0,
    roughness: 0.78,
  });
  const silkMats = FESTIVE_SILK_COLORS.map(
    (c) =>
      new THREE.MeshStandardMaterial({
        color: c,
        roughness: 0.52,
        metalness: 0.12,
      })
  );

  // Cushioned Mandapam seating platforms on left & right sides (z = -2 to -34)
  for (const side of [-1, 1] as const) {
    // Low wooden/stone bench base
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.34, 31.5),
      materials.sandstone
    );
    bench.position.set(side * 2.55, -1.45, -18.0);
    group.add(bench);

    // Cream & gold cushioned mattress along top
    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.1, 31.3),
      cushionMat
    );
    mattress.position.set(side * 2.55, -1.24, -18.0);
    group.add(mattress);

    // Gold trim edge along aisle side of bench
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.08, 31.3),
      materials.brass
    );
    trim.position.set(side * 1.84, -1.26, -18.0);
    group.add(trim);
  }

  const animatedGuests: { upperPivot: THREE.Group; phase: number }[] = [];

  // Place two staggered rows of guests on both sides along the red carpet (-3.2 to -32.6)
  let colorIdx = 0;
  for (let z = -3.2; z >= -32.4; z -= 1.85) {
    for (const side of [-1, 1] as const) {
      // Skip exact pillar positions around -29.5 so guests never clip pillars
      if (Math.abs(z + 29.5) < 1.1) continue;

      // Front row guest (closer to red carpet)
      const silkA = silkMats[colorIdx % silkMats.length];
      const skinA = skinTones[colorIdx % skinTones.length];
      const gA = createSeatedGuest(
        silkA,
        skinA,
        hairMat,
        materials,
        colorIdx % 2 === 0,
        sharedGeos
      );
      gA.guest.position.set(
        side * (2.22 + (colorIdx % 3) * 0.06),
        -1.2,
        z + (side === 1 ? 0.35 : -0.15)
      );
      // Angled respectfully toward the red carpet & approaching camera
      gA.guest.rotation.y = side === -1 ? Math.PI * 0.42 : -Math.PI * 0.42;
      group.add(gA.guest);
      animatedGuests.push({ upperPivot: gA.upperPivot, phase: colorIdx * 0.7 });
      colorIdx++;

      // Second row guest slightly behind (creates lush wedding gathering depth)
      if (Math.abs(z % 3.7) < 2.0) {
        const silkB = silkMats[(colorIdx + 3) % silkMats.length];
        const skinB = skinTones[(colorIdx + 1) % skinTones.length];
        const gB = createSeatedGuest(
          silkB,
          skinB,
          hairMat,
          materials,
          (colorIdx + 1) % 2 === 0,
          sharedGeos
        );
        gB.guest.position.set(
          side * 2.95,
          -1.15,
          z + (side === -1 ? 0.55 : -0.45)
        );
        gB.guest.rotation.y = side === -1 ? Math.PI * 0.46 : -Math.PI * 0.46;
        group.add(gB.guest);
        animatedGuests.push({
          upperPivot: gB.upperPivot,
          phase: colorIdx * 0.9 + 1.2,
        });
        colorIdx++;
      }
    }
  }

  return {
    group,
    update(time: number) {
      for (const ag of animatedGuests) {
        ag.upperPivot.rotation.x = Math.sin(time * 1.4 + ag.phase) * 0.035;
        ag.upperPivot.rotation.z = Math.cos(time * 1.1 + ag.phase) * 0.025;
      }
    },
  };
}
