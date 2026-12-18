import * as THREE from 'three';
import { SharedMaterials } from './materials';

const FLAME_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    vUv = uv;
    vHeight = clamp((position.y + 0.02) / 0.34, 0.0, 1.0);

    vec3 pos = position;
    float sway = sin(uTime * 6.5 + uPhase + vHeight * 4.5) * 0.028 * vHeight * vHeight;
    float swayZ = cos(uTime * 5.2 + uPhase * 1.7 + vHeight * 3.8) * 0.02 * vHeight * vHeight;
    float stretch = 1.0 + sin(uTime * 9.0 + uPhase) * 0.06 * vHeight;

    pos.x += sway;
    pos.z += swayZ;
    pos.y *= stretch;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FLAME_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    float flicker = 0.9 + 0.1 * sin(uTime * 12.0 + uPhase);
    // Core blue-white at base -> golden amber -> deep orange tip
    vec3 baseCore = vec3(0.65, 0.85, 1.0);
    vec3 innerGold = vec3(1.0, 0.92, 0.55);
    vec3 midAmber = vec3(1.0, 0.58, 0.12);
    vec3 tipCrimson = vec3(0.95, 0.22, 0.02);

    vec3 col = mix(baseCore, innerGold, smoothstep(0.0, 0.25, vHeight));
    col = mix(col, midAmber, smoothstep(0.22, 0.65, vHeight));
    col = mix(col, tipCrimson, smoothstep(0.65, 1.0, vHeight));

    float alpha = (1.0 - smoothstep(0.75, 1.0, vHeight)) * 0.95;
    gl_FragColor = vec4(col * flicker * 1.35, alpha);
  }
`;

export interface AnimatedDeepam {
  group: THREE.Group;
  update: (time: number) => void;
}

/**
 * Creates a sculpted teardrop geometry for a traditional oil lamp flame.
 */
function createFlameGeometry(height = 0.3, radius = 0.065): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(radius * 0.72, height * 0.12),
    new THREE.Vector2(radius, height * 0.32),
    new THREE.Vector2(radius * 0.78, height * 0.56),
    new THREE.Vector2(radius * 0.36, height * 0.82),
    new THREE.Vector2(0.0, height),
  ];
  return new THREE.LatheGeometry(pts, 14);
}

/**
 * Creates an ornate standing South Indian brass Kuthuvilakku (Deepam)
 * with sculpted stepped base, ribbed stem, scalloped oil bowl, finial, and multi-wick flames.
 */
export function createKuthuvilakku(
  materials: SharedMaterials,
  options: {
    scale?: number;
    phase?: number;
    withPointLight?: boolean;
    lightIntensity?: number;
  } = {}
): AnimatedDeepam {
  const {
    scale = 1,
    phase = Math.random() * Math.PI * 2,
    withPointLight = true,
    lightIntensity = 2.6,
  } = options;

  const group = new THREE.Group();

  // Lathe profile for standing brass lamp (height ~2.4 units)
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.44, 0.07),
    new THREE.Vector2(0.36, 0.13),
    new THREE.Vector2(0.22, 0.2),
    new THREE.Vector2(0.11, 0.32),
    // Ribbed stem
    new THREE.Vector2(0.075, 0.52),
    new THREE.Vector2(0.13, 0.62),
    new THREE.Vector2(0.075, 0.72),
    new THREE.Vector2(0.07, 1.05),
    new THREE.Vector2(0.14, 1.16),
    new THREE.Vector2(0.07, 1.27),
    new THREE.Vector2(0.08, 1.55),
    // Oil bowl (Agal)
    new THREE.Vector2(0.22, 1.62),
    new THREE.Vector2(0.38, 1.72),
    new THREE.Vector2(0.41, 1.78),
    new THREE.Vector2(0.36, 1.81),
    new THREE.Vector2(0.14, 1.74),
    // Central spire (Kalash crown)
    new THREE.Vector2(0.065, 1.82),
    new THREE.Vector2(0.09, 1.98),
    new THREE.Vector2(0.045, 2.12),
    new THREE.Vector2(0.08, 2.2),
    new THREE.Vector2(0.025, 2.34),
    new THREE.Vector2(0.0, 2.42),
  ];

  const lampGeo = new THREE.LatheGeometry(profile, 28);
  const lampMesh = new THREE.Mesh(lampGeo, materials.brass);
  group.add(lampMesh);

  // Add 5 scalloped brass wick spouts + glowing flames around the bowl
  const flameMat = new THREE.ShaderMaterial({
    vertexShader: FLAME_VERTEX_SHADER,
    fragmentShader: FLAME_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPhase: { value: phase },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

  const flameGeo = createFlameGeometry(0.26, 0.052);
  const spoutGeo = new THREE.ConeGeometry(0.055, 0.14, 6);
  const glowSprites: THREE.Sprite[] = [];
  const wickCount = 5;

  for (let i = 0; i < wickCount; i++) {
    const angle = (i / wickCount) * Math.PI * 2;
    const rx = Math.cos(angle) * 0.37;
    const rz = Math.sin(angle) * 0.37;

    const spout = new THREE.Mesh(spoutGeo, materials.brass);
    spout.position.set(rx * 1.05, 1.77, rz * 1.05);
    spout.rotation.z = -Math.cos(angle) * 1.15;
    spout.rotation.x = Math.sin(angle) * 1.15;
    group.add(spout);

    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(rx * 1.08, 1.79, rz * 1.08);
    group.add(flame);

    const spriteMat = new THREE.SpriteMaterial({
      map: materials.glowTex,
      color: 0xffb84d,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.set(rx * 1.08, 1.9, rz * 1.08);
    sprite.scale.set(0.45, 0.55, 1);
    group.add(sprite);
    glowSprites.push(sprite);
  }

  let light: THREE.PointLight | null = null;
  if (withPointLight) {
    light = new THREE.PointLight(0xffa438, lightIntensity, 9.5, 1.8);
    light.position.set(0, 2.05, 0);
    group.add(light);
  }

  group.scale.setScalar(scale);

  return {
    group,
    update(time: number) {
      flameMat.uniforms.uTime.value = time;
      const flicker =
        1 +
        0.12 * Math.sin(time * 9.5 + phase) +
        0.07 * Math.cos(time * 15.3 + phase * 1.3);
      if (light) {
        light.intensity = lightIntensity * flicker;
      }
      glowSprites.forEach((s, idx) => {
        const pulse = 0.44 + 0.08 * Math.sin(time * 8 + phase + idx);
        s.scale.set(pulse, pulse * 1.25, 1);
      });
    },
  };
}

/**
 * Creates a smaller traditional clay/brass Aarti Diya lamp with a single animated flame.
 */
export function createFloatingDiya(
  materials: SharedMaterials,
  phase = 0,
  useBrass = false
): AnimatedDeepam {
  const group = new THREE.Group();

  const bowlProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.16, 0.0),
    new THREE.Vector2(0.24, 0.07),
    new THREE.Vector2(0.28, 0.14),
    new THREE.Vector2(0.24, 0.15),
    new THREE.Vector2(0.14, 0.08),
    new THREE.Vector2(0.0, 0.07),
  ];

  const bowl = new THREE.Mesh(
    new THREE.LatheGeometry(bowlProfile, 20),
    useBrass ? materials.brass : materials.terracotta
  );
  group.add(bowl);

  const flameMat = new THREE.ShaderMaterial({
    vertexShader: FLAME_VERTEX_SHADER,
    fragmentShader: FLAME_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPhase: { value: phase },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

  const flame = new THREE.Mesh(createFlameGeometry(0.22, 0.048), flameMat);
  flame.position.set(0, 0.1, 0.18);
  group.add(flame);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: materials.glowTex,
      color: 0xffb347,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  glow.position.set(0, 0.2, 0.18);
  glow.scale.set(0.45, 0.52, 1);
  group.add(glow);

  return {
    group,
    update(time: number) {
      flameMat.uniforms.uTime.value = time;
      const pulse = 0.43 + 0.07 * Math.sin(time * 8.5 + phase);
      glow.scale.set(pulse, pulse * 1.18, 1);
    },
  };
}
