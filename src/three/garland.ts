import * as THREE from 'three';
import { SharedMaterials } from './materials';

export interface AnimatedGarland {
  group: THREE.Group;
  update: (time: number, windBoost?: number) => void;
}

/**
 * Shared ruffled marigold blossom geometry (clusters of layered petals, not a plain sphere).
 */
function createMarigoldGeometry(radius = 0.13): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    const theta = Math.atan2(z, x);
    const phi = Math.acos(THREE.MathUtils.clamp(y / len, -1, 1));
    // Ruffled concentric petal ridges
    const ruffle =
      1 +
      0.18 * Math.sin(theta * 9 + phi * 4) +
      0.12 * Math.cos(phi * 11 - theta * 5);
    pos.setXYZ(i, x * ruffle, y * ruffle * 0.85, z * ruffle);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Shared tapered mango leaf geometry with a gentle natural outward curl.
 */
function createMangoLeafGeometry(length = 0.56, width = 0.15): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.85, -length * 0.18, width, -length * 0.58, 0, -length);
  shape.bezierCurveTo(-width, -length * 0.58, -width * 0.85, -length * 0.18, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.abs(y) / length;
    // Midrib V-fold + gentle curl forward
    const midribFold = Math.abs(x) * 0.18;
    const curl = Math.sin(t * Math.PI) * 0.06 - t * t * 0.08;
    pos.setZ(i, midribFold + curl);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Shared temple bell (Ghanti) geometry for garland tips.
 */
function createTempleBellGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.24),
    new THREE.Vector2(0.03, 0.21),
    new THREE.Vector2(0.065, 0.14),
    new THREE.Vector2(0.085, 0.06),
    new THREE.Vector2(0.12, 0.01),
    new THREE.Vector2(0.125, 0.0),
    new THREE.Vector2(0.095, 0.0),
  ];
  return new THREE.LatheGeometry(pts, 16);
}

/**
 * Creates a lush Hindu doorway Torana (Garland) draped in a natural catenary arc
 * with alternating orange & yellow marigold blossoms, jasmine buds, and hanging mango leaves.
 */
export function createToranaGarland(
  materials: SharedMaterials,
  options: {
    span?: number;
    sag?: number;
    blossomCount?: number;
    leafEvery?: number;
    phase?: number;
  } = {}
): AnimatedGarland {
  const {
    span = 4.6,
    sag = 0.95,
    blossomCount = 29,
    leafEvery = 2,
    phase = 0,
  } = options;

  const group = new THREE.Group();
  const marigoldGeo = createMarigoldGeometry(0.13);
  const jasmineGeo = new THREE.SphereGeometry(0.068, 10, 10);
  const leafGeo = createMangoLeafGeometry(0.58, 0.145);

  const items: { mesh: THREE.Object3D; t: number; baseY: number; isLeaf: boolean }[] = [];

  // Subtle golden thread spine along the catenary
  const curvePts: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const x = (u - 0.5) * span;
    const arch = Math.sin(u * Math.PI);
    const y = -sag * arch;
    curvePts.push(new THREE.Vector3(x, y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(curvePts);
  const cord = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 32, 0.018, 6, false),
    materials.brass
  );
  group.add(cord);

  for (let i = 0; i < blossomCount; i++) {
    const t = i / (blossomCount - 1);
    const pt = curve.getPoint(t);

    // Alternate orange marigold, yellow marigold, jasmine spacer
    const cycle = i % 4;
    let mat = materials.marigoldOrange;
    let geo: THREE.BufferGeometry = marigoldGeo;
    if (cycle === 1 || cycle === 3) {
      mat = materials.jasmineWhite;
      geo = jasmineGeo;
    } else if (cycle === 2) {
      mat = materials.marigoldYellow;
    }

    const flower = new THREE.Mesh(geo, mat);
    flower.position.copy(pt);
    flower.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    group.add(flower);
    items.push({ mesh: flower, t, baseY: pt.y, isLeaf: false });

    // Hang mango leaves gracefully beneath blossoms
    if (i > 1 && i < blossomCount - 2 && i % leafEvery === 0) {
      const leaf = new THREE.Mesh(leafGeo, materials.mangoLeaf);
      leaf.position.set(pt.x, pt.y - 0.05, 0.02);
      leaf.rotation.y = (i % 4 === 0 ? 1 : -1) * 0.22;
      leaf.rotation.x = 0.08;
      group.add(leaf);
      items.push({ mesh: leaf, t, baseY: pt.y - 0.05, isLeaf: true });
    }
  }

  return {
    group,
    update(time: number, windBoost = 0) {
      const amp = 1 + Math.min(windBoost * 0.8, 1.5);
      for (const item of items) {
        const edgeWeight = Math.sin(item.t * Math.PI); // Center sways most, pinned ends fixed
        const swayZ =
          Math.sin(time * 1.85 + phase + item.t * 4.5) * 0.09 * edgeWeight * amp;
        item.mesh.position.z = swayZ + (item.isLeaf ? 0.02 : 0);
        if (item.isLeaf) {
          item.mesh.rotation.x = 0.08 + Math.sin(time * 2.3 + phase + item.t * 5) * 0.12 * amp;
          item.mesh.rotation.z = Math.cos(time * 1.6 + phase + item.t * 3) * 0.07 * edgeWeight * amp;
        }
      }
    },
  };
}

/**
 * Creates a vertical hanging floral Ladi strand (jasmine, marigold, rose accent, brass bell tip).
 */
export function createVerticalGarland(
  materials: SharedMaterials,
  options: {
    length?: number;
    count?: number;
    phase?: number;
    withBell?: boolean;
  } = {}
): AnimatedGarland {
  const { length = 3.2, count = 16, phase = 0, withBell = true } = options;
  const group = new THREE.Group();

  const marigoldGeo = createMarigoldGeometry(0.105);
  const jasmineGeo = new THREE.SphereGeometry(0.058, 8, 8);
  const bellGeo = createTempleBellGeometry();

  const nodes: { obj: THREE.Object3D; frac: number }[] = [];

  for (let i = 0; i < count; i++) {
    const frac = i / (count - 1);
    const y = -frac * length;

    let geo: THREE.BufferGeometry = jasmineGeo;
    let mat = materials.jasmineWhite;

    if (i % 5 === 0) {
      geo = marigoldGeo;
      mat = materials.marigoldOrange;
    } else if (i % 5 === 3) {
      geo = marigoldGeo;
      mat = materials.marigoldYellow;
    } else if (i === count - 2) {
      geo = marigoldGeo;
      mat = materials.kumkumRed;
    }

    const blossom = new THREE.Mesh(geo, mat);
    blossom.position.set(0, y, 0);
    blossom.rotation.set(i * 0.7, i * 1.1, 0);
    group.add(blossom);
    nodes.push({ obj: blossom, frac });
  }

  if (withBell) {
    const bell = new THREE.Mesh(bellGeo, materials.brass);
    bell.position.set(0, -length - 0.25, 0);
    group.add(bell);
    nodes.push({ obj: bell, frac: 1.05 });
  }

  return {
    group,
    update(time: number, windBoost = 0) {
      const amp = 1 + Math.min(windBoost * 0.8, 1.4);
      for (const node of nodes) {
        const weight = node.frac * node.frac;
        node.obj.position.x = Math.sin(time * 1.7 + phase - node.frac * 2.4) * 0.11 * weight * amp;
        node.obj.position.z = Math.cos(time * 1.35 + phase - node.frac * 2.0) * 0.08 * weight * amp;
      }
    },
  };
}

/**
 * Creates two intertwined sacred golden & floral Varmala rings for the Bride & Groom chapter.
 */
export function createVarmalaCoupleRings(materials: SharedMaterials): AnimatedGarland {
  const group = new THREE.Group();
  const marigoldGeo = createMarigoldGeometry(0.085);
  const jasmineGeo = new THREE.SphereGeometry(0.048, 8, 8);

  const buildRing = (offsetX: number, tiltZ: number, tiltY: number, primaryMat: THREE.Material) => {
    const ringGroup = new THREE.Group();
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.045, 14, 48),
      materials.brass
    );
    ringGroup.add(torus);

    const beadCount = 24;
    for (let i = 0; i < beadCount; i++) {
      const a = (i / beadCount) * Math.PI * 2;
      const isMarigold = i % 3 === 0;
      const bead = new THREE.Mesh(
        isMarigold ? marigoldGeo : jasmineGeo,
        isMarigold ? primaryMat : materials.jasmineWhite
      );
      bead.position.set(Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0);
      ringGroup.add(bead);
    }

    ringGroup.position.x = offsetX;
    ringGroup.rotation.set(0.2, tiltY, tiltZ);
    return ringGroup;
  };

  const ringA = buildRing(-0.46, 0.25, 0.35, materials.marigoldOrange);
  const ringB = buildRing(0.46, -0.25, -0.35, materials.kumkumRed);
  group.add(ringA, ringB);

  return {
    group,
    update(time: number) {
      group.rotation.y = Math.sin(time * 0.65) * 0.38;
      group.position.y = Math.sin(time * 1.1) * 0.08;
      ringA.rotation.z = 0.25 + Math.sin(time * 0.9) * 0.05;
      ringB.rotation.z = -0.25 - Math.sin(time * 0.9) * 0.05;
    },
  };
}
