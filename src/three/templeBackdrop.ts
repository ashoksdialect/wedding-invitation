import * as THREE from 'three';
import { SharedMaterials } from './materials';
import { createFloatingDiya, AnimatedDeepam } from './deepam';
import { createSeatedWeddingCrowd } from './guests';

const SKY_VERTEX_SHADER = `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

    vec3 abyss = vec3(0.08, 0.02, 0.04);
    vec3 horizonAmber = vec3(0.58, 0.22, 0.09);
    vec3 duskCrimson = vec3(0.34, 0.07, 0.11);
    vec3 royalPlum = vec3(0.14, 0.04, 0.12);
    vec3 nightIndigo = vec3(0.05, 0.02, 0.08);

    vec3 col = mix(abyss, horizonAmber, smoothstep(0.36, 0.50, h));
    col = mix(col, duskCrimson, smoothstep(0.50, 0.62, h));
    col = mix(col, royalPlum, smoothstep(0.62, 0.78, h));
    col = mix(col, nightIndigo, smoothstep(0.78, 0.98, h));

    float backGlow = pow(max(dot(dir, normalize(vec3(0.0, 0.06, -1.0))), 0.0), 5.0);
    col += vec3(0.58, 0.28, 0.08) * backGlow;

    if (dir.y > 0.08) {
      vec3 cell = floor(dir * 165.0);
      float n = hash(cell);
      if (n > 0.992) {
        float twinkle = 0.55 + 0.45 * sin(uTime * 2.4 + n * 120.0);
        float starMask = smoothstep(0.08, 0.35, dir.y);
        col += vec3(1.0, 0.9, 0.68) * twinkle * starMask * 0.85;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export interface TempleBackdropController {
  group: THREE.Group;
  update: (time: number, camPos: THREE.Vector3) => void;
}

/**
 * Builds the Temple Entrance Gateway (Maha Dwara) at the start of the Red Carpet.
 */
function createTempleEntranceGate(materials: SharedMaterials): THREE.Group {
  const gate = new THREE.Group();

  // Left & Right heavy stone gate jambs
  for (const side of [-1, 1] as const) {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 5.2, 1.1),
      materials.sandstone
    );
    wall.position.set(side * 3.55, 1.0, 0);
    gate.add(wall);
  }

  // Carved Temple Entrance Lintels & Gopuram-style stepped crown above the gate
  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(9.3, 0.65, 1.2),
    materials.sandstone
  );
  lintel.position.set(0, 3.85, 0);
  gate.add(lintel);

  const upperTier = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 0.8, 1.0),
    materials.sandstone
  );
  upperTier.position.set(0, 4.55, 0);
  gate.add(upperTier);

  const brassTrim = new THREE.Mesh(
    new THREE.BoxGeometry(7.0, 0.12, 1.08),
    materials.brass
  );
  brassTrim.position.set(0, 4.18, 0);
  gate.add(brassTrim);

  // 3 golden Kalasham finials crowning the entrance arch
  for (const kx of [-1.2, 0, 1.2]) {
    const finial = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.65, 10),
      materials.brass
    );
    finial.position.set(kx, 5.25, 0);
    gate.add(finial);
  }

  return gate;
}

/**
 * Builds the sacred Garbhagriha (Inner Sanctum Sanctorum) at the end of the Red Carpet:
 * stepped stone shrine enclosure, golden doorway frame, and glowing inner Sanctum Altar.
 */
function createGarbhagrihaSanctum(materials: SharedMaterials): {
  group: THREE.Group;
  sanctumFlame: AnimatedDeepam;
} {
  const sanctum = new THREE.Group();

  // Outer carved stone Garbhagriha side walls narrowing the threshold
  for (const side of [-1, 1] as const) {
    const frontWall = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 5.4, 1.2),
      materials.sandstone
    );
    frontWall.position.set(side * 2.55, 1.1, 0);
    sanctum.add(frontWall);

    // Side walls of the inner sanctum chamber
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 5.2, 7.2),
      materials.sandstone
    );
    sideWall.position.set(side * 3.1, 1.0, -3.6);
    sanctum.add(sideWall);
  }

  // Sanctum back wall
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(7.0, 5.6, 0.9),
    materials.sandstone
  );
  backWall.position.set(0, 1.2, -7.1);
  sanctum.add(backWall);

  // Golden Garbhagriha Door Frame (Dwara Shakha) & Prabhavali Arch
  for (const side of [-1, 1] as const) {
    const doorPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 3.85, 0.35),
      materials.brass
    );
    doorPost.position.set(side * 1.28, 0.3, 0.55);
    sanctum.add(doorPost);
  }
  const doorLintel = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 0.28, 0.38),
    materials.brass
  );
  doorLintel.position.set(0, 2.28, 0.55);
  sanctum.add(doorLintel);

  // Makara Torana / Semi-circular golden arch crowning the Garbhagriha doorway
  const prabhavali = new THREE.Mesh(
    new THREE.TorusGeometry(1.28, 0.08, 12, 32, Math.PI),
    materials.brass
  );
  prabhavali.position.set(0, 2.32, 0.58);
  sanctum.add(prabhavali);

  // Stepped Sanctum Shikhara / Vimana Roof above the Garbhagriha
  for (let t = 0; t < 5; t++) {
    const frac = t / 4;
    const w = 7.4 - frac * 3.8;
    const d = 6.2 - frac * 3.2;
    const y = 3.9 + t * 0.95;

    const tier = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.85, d),
      materials.sandstone
    );
    tier.position.set(0, y, -3.2);
    sanctum.add(tier);

    const goldBand = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.16, 0.1, d + 0.16),
      materials.brass
    );
    goldBand.position.set(0, y + 0.44, -3.2);
    sanctum.add(goldBand);
  }

  // Crowning Golden Kalasham spire atop Garbhagriha Vimana
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 16, 12),
    materials.brass
  );
  dome.position.set(0, 8.45, -3.2);
  sanctum.add(dome);

  const spire = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 1.0, 12),
    materials.brass
  );
  spire.position.set(0, 9.65, -3.2);
  sanctum.add(spire);

  // Inner Garbhagriha Stepped Altar (Peetham)
  const altarBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.55, 1.8),
    materials.sandstone
  );
  altarBase.position.set(0, -1.34, -4.4);
  sanctum.add(altarBase);

  const altarTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.45, 1.3),
    materials.brass
  );
  altarTop.position.set(0, -0.84, -4.4);
  sanctum.add(altarTop);

  // Sacred Sanctum Deepam glowing inside Garbhagriha
  const sanctumFlame = createFloatingDiya(materials, 0.3, true);
  sanctumFlame.group.position.set(0, -0.58, -4.2);
  sanctumFlame.group.scale.setScalar(2.4);
  sanctum.add(sanctumFlame.group);

  // Radiant Sri Chakra Aura inside the Garbhagriha
  const innerAura = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4),
    new THREE.MeshBasicMaterial({
      map: materials.auraTex,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  innerAura.position.set(0, 1.0, -5.9);
  sanctum.add(innerAura);

  // Warm golden sanctum light spilling outward through the Garbhagriha doorway
  const sanctumLight = new THREE.PointLight(0xffa436, 7.5, 18, 1.3);
  sanctumLight.position.set(0, 1.2, -3.4);
  sanctum.add(sanctumLight);

  return { group: sanctum, sanctumFlame };
}

/**
 * Builds an ornate side Mandapam wall screen with pleated silk curtains & temple rail.
 */
function createMandapamSideWall(
  materials: SharedMaterials,
  side: -1 | 1,
  zLength = 9.5
): THREE.Group {
  const wall = new THREE.Group();

  const drapeGeo = new THREE.PlaneGeometry(zLength, 5.2, 18, 1);
  const pos = drapeGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    pos.setZ(i, Math.sin(x * 3.8) * 0.14);
  }
  drapeGeo.computeVertexNormals();

  const drape = new THREE.Mesh(drapeGeo, materials.silkBrocade);
  drape.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
  drape.position.set(side * 4.45, 1.0, 0);
  wall.add(drape);

  return wall;
}

/**
 * Builds a suspended hanging brass temple lamp (Thooku Vilakku) from ceiling chain.
 */
function createHangingBrassLamp(materials: SharedMaterials, phase: number) {
  const pivot = new THREE.Group();

  const chain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 1.3, 6),
    materials.brass
  );
  chain.position.y = -0.65;
  pivot.add(chain);

  const diya: AnimatedDeepam = createFloatingDiya(materials, phase, true);
  diya.group.position.y = -1.35;
  diya.group.scale.setScalar(1.15);
  pivot.add(diya.group);

  return {
    pivot,
    update(time: number) {
      diya.update(time);
      pivot.rotation.z = Math.sin(time * 1.15 + phase) * 0.04;
      pivot.rotation.x = Math.cos(time * 0.9 + phase) * 0.03;
    },
  };
}

/**
 * Creates the complete Hindu Wedding Procession backdrop:
 * Temple Entrance Gate -> Red Carpet flanked by Seated Wedding Guests -> Garbhagriha Sanctum.
 */
export function createTempleBackdrop(
  materials: SharedMaterials
): TempleBackdropController {
  const group = new THREE.Group();

  // 1. Twilight Sky Dome
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX_SHADER,
    fragmentShader: SKY_FRAGMENT_SHADER,
    uniforms: { uTime: { value: 0 } },
    side: THREE.BackSide,
    depthWrite: false,
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(95, 32, 24), skyMat);
  group.add(skyDome);

  // 2. Carved Stone Courtyard Floor & Wide Royal Red Carpet Runner
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 92),
    materials.templeFloor
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.62, -26);
  group.add(floor);

  // Prominent plush Red Carpet leading from outside Temple Entrance into the Garbhagriha
  const redCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(2.65, 68),
    materials.silkBrocade
  );
  redCarpet.rotation.x = -Math.PI / 2;
  redCarpet.position.set(0, -1.59, -22.5);
  group.add(redCarpet);

  // Raised golden brass runner rails framing both edges of the Red Carpet
  for (const side of [-1, 1] as const) {
    const carpetEdge = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.03, 68),
      materials.brass
    );
    carpetEdge.position.set(side * 1.34, -1.59, -22.5);
    group.add(carpetEdge);
  }

  // 3. Temple Entrance Gate (Maha Dwara) at z = 4.2
  const entranceGate = createTempleEntranceGate(materials);
  entranceGate.position.set(0, -1.62, 4.2);
  group.add(entranceGate);

  // 4. Seated Wedding Guests along both sides of the Red Carpet
  const crowd = createSeatedWeddingCrowd(materials);
  group.add(crowd.group);

  // 5. Mandapam Overhead Beams, Side Silk Drapes & Hanging Brass Lamps
  const bayZPositions = [-4.5, -14.0, -24.0, -34.0, -43.5];
  const hangingLamps: ReturnType<typeof createHangingBrassLamp>[] = [];
  const auraMeshes: THREE.Mesh[] = [];

  for (let i = 0; i < bayZPositions.length; i++) {
    const bz = bayZPositions[i];

    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 0.36, 0.55),
      materials.sandstone
    );
    beam.position.set(0, 3.85, bz);
    group.add(beam);

    const beamTrim = new THREE.Mesh(
      new THREE.BoxGeometry(9.1, 0.08, 0.6),
      materials.brass
    );
    beamTrim.position.set(0, 3.65, bz);
    group.add(beamTrim);

    const wallL = createMandapamSideWall(materials, -1, 9.6);
    wallL.position.z = bz;
    const wallR = createMandapamSideWall(materials, 1, 9.6);
    wallR.position.z = bz;
    group.add(wallL, wallR);

    for (const side of [-1, 1] as const) {
      const lamp = createHangingBrassLamp(materials, i * 1.1 + side);
      lamp.pivot.position.set(side * 2.15, 3.65, bz + 0.3);
      group.add(lamp.pivot);
      hangingLamps.push(lamp);
    }
  }

  // Subtle rotating golden aura behind Varmala & Panchang stations
  for (const az of [-9.8, -19.8]) {
    const aura = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 5.2),
      new THREE.MeshBasicMaterial({
        map: materials.auraTex,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    aura.position.set(0, 1.35, az);
    group.add(aura);
    auraMeshes.push(aura);
  }

  // 6. Garbhagriha (Inner Sanctum) at the end of the Red Carpet (z = -53.5)
  const garbhagriha = createGarbhagrihaSanctum(materials);
  garbhagriha.group.position.set(0, 0, -53.5);
  group.add(garbhagriha.group);

  return {
    group,
    update(time: number, camPos: THREE.Vector3) {
      skyMat.uniforms.uTime.value = time;
      skyDome.position.copy(camPos);

      crowd.update(time);
      garbhagriha.sanctumFlame.update(time);

      for (const lamp of hangingLamps) {
        lamp.update(time);
      }
      for (let i = 0; i < auraMeshes.length; i++) {
        auraMeshes[i].rotation.z = time * (i % 2 === 0 ? 0.06 : -0.06);
      }
    },
  };
}
