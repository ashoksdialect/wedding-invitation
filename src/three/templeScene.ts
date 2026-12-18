import * as THREE from 'three';
import { createSharedMaterials } from './materials';
import { createKuthuvilakku, createFloatingDiya, AnimatedDeepam } from './deepam';
import {
  createToranaGarland,
  createVerticalGarland,
  createVarmalaCoupleRings,
  AnimatedGarland,
} from './garland';
import {
  createTemplePillar,
  createSacredKalash,
  createKolamDisc,
  createPanchangMandala,
  createMapBeacon,
  createDriftingPetals,
} from './sacredProps';
import { createTempleBackdrop } from './templeBackdrop';

export interface TempleSceneController {
  setScrollProgress: (progress: number) => void;
  dispose: () => void;
}

/**
 * Initializes the full-screen Three.js Hindu wedding Mandapam 3D experience.
 * Camera travels along a sacred corridor as the user scrolls from top to bottom.
 */
export function initTempleScene(canvas: HTMLCanvasElement): TempleSceneController {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  // Soft warm dusk haze so distant temple Gopuram, silk drapes, and garlands stay richly visible
  scene.fog = new THREE.FogExp2(0x280a0f, 0.021);

  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 140);
  camera.position.set(0, 1.35, 9.2);

  const materials = createSharedMaterials();

  // Full Hindu Temple Mandapam backdrop (Sandhya twilight sky, Gopuram, silk drapes, stone floor, hanging brass lamps)
  const backdrop = createTempleBackdrop(materials);
  scene.add(backdrop.group);

  // Warm ambient & temple dusk lighting
  const hemiLight = new THREE.HemisphereLight(0xffe1b5, 0x4b1219, 1.15);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffd48f, 1.45);
  keyLight.position.set(3, 8, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff7733, 0.85);
  rimLight.position.set(-4, 4, -8);
  scene.add(rimLight);

  // Subtle camera-carried warm lantern so foreground carvings & silk brocade stay crisp everywhere
  const cameraLantern = new THREE.PointLight(0xffcf84, 1.85, 19, 1.45);
  scene.add(cameraLantern);

  const deepams: AnimatedDeepam[] = [];
  const garlands: AnimatedGarland[] = [];

  // ------------------------------------------------------------------
  // STAGE 0 & 1 (z = 4.5 to 0): Grand Torana Entrance & Welcoming Family
  // ------------------------------------------------------------------
  const stageEntrance = new THREE.Group();
  scene.add(stageEntrance);

  const entrancePillarL = createTemplePillar(materials, 5.2);
  entrancePillarL.position.set(-2.35, -1.6, 3.6);
  const entrancePillarR = createTemplePillar(materials, 5.2);
  entrancePillarR.position.set(2.35, -1.6, 3.6);
  stageEntrance.add(entrancePillarL, entrancePillarR);

  // Main upper Mango Leaf + Marigold Torana Garland
  const heroTorana = createToranaGarland(materials, {
    span: 4.9,
    sag: 0.92,
    blossomCount: 31,
    leafEvery: 2,
    phase: 0,
  });
  heroTorana.group.position.set(0, 3.15, 3.65);
  stageEntrance.add(heroTorana.group);
  garlands.push(heroTorana);

  // Secondary layered back torana for depth
  const innerTorana = createToranaGarland(materials, {
    span: 4.2,
    sag: 0.65,
    blossomCount: 25,
    leafEvery: 3,
    phase: 1.4,
  });
  innerTorana.group.position.set(0, 3.25, 1.2);
  stageEntrance.add(innerTorana.group);
  garlands.push(innerTorana);

  // Vertical hanging floral Ladi strands with brass bells
  const ladiL = createVerticalGarland(materials, { length: 3.1, count: 15, phase: 0.4 });
  ladiL.group.position.set(-1.75, 3.05, 3.55);
  const ladiR = createVerticalGarland(materials, { length: 3.1, count: 15, phase: 2.1 });
  ladiR.group.position.set(1.75, 3.05, 3.55);
  stageEntrance.add(ladiL.group, ladiR.group);
  garlands.push(ladiL, ladiR);

  // Twin ornate standing brass Kuthuvilakku Deepams on low carved pedestals
  const pedestalGeo = new THREE.CylinderGeometry(0.54, 0.62, 0.42, 16);
  const pedL = new THREE.Mesh(pedestalGeo, materials.sandstone);
  pedL.position.set(-1.35, -1.4, 3.1);
  const pedR = new THREE.Mesh(pedestalGeo, materials.sandstone);
  pedR.position.set(1.35, -1.4, 3.1);
  stageEntrance.add(pedL, pedR);

  const deepamL = createKuthuvilakku(materials, {
    scale: 1.0,
    phase: 0.2,
    lightIntensity: 3.1,
  });
  deepamL.group.position.set(-1.35, -1.19, 3.1);
  const deepamR = createKuthuvilakku(materials, {
    scale: 1.0,
    phase: 2.5,
    lightIntensity: 3.1,
  });
  deepamR.group.position.set(1.35, -1.19, 3.1);
  stageEntrance.add(deepamL.group, deepamR.group);
  deepams.push(deepamL, deepamR);

  // Sacred Kolam floor & Poorna Kumbham Kalash welcoming guests
  const entranceKolam = createKolamDisc(2.55);
  entranceKolam.position.set(0, -1.575, 0.2);
  stageEntrance.add(entranceKolam);

  const kalashPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.6, 0.55, 16),
    materials.sandstone
  );
  kalashPedestal.position.set(0, -1.32, -0.3);
  stageEntrance.add(kalashPedestal);

  const kalash = createSacredKalash(materials);
  kalash.position.set(0, -1.04, -0.3);
  kalash.scale.setScalar(1.12);
  stageEntrance.add(kalash);

  // ------------------------------------------------------------------
  // STAGE 2 (z = -9): Who Is Getting Married — Intertwined Varmala Rings
  // ------------------------------------------------------------------
  const stageCouple = new THREE.Group();
  stageCouple.position.set(0, 0.2, -9.2);
  scene.add(stageCouple);

  const varmalaRings = createVarmalaCoupleRings(materials);
  varmalaRings.group.position.set(0, 1.35, 0);
  stageCouple.add(varmalaRings.group);
  garlands.push(varmalaRings);

  const coupleLadiL = createVerticalGarland(materials, { length: 3.4, count: 16, phase: 1.0 });
  coupleLadiL.group.position.set(-1.9, 3.1, 0.5);
  const coupleLadiR = createVerticalGarland(materials, { length: 3.4, count: 16, phase: 3.1 });
  coupleLadiR.group.position.set(1.9, 3.1, 0.5);
  stageCouple.add(coupleLadiL.group, coupleLadiR.group);
  garlands.push(coupleLadiL, coupleLadiR);

  const coupleLight = new THREE.PointLight(0xffb44c, 2.4, 10, 1.6);
  coupleLight.position.set(0, 1.6, 1.2);
  stageCouple.add(coupleLight);

  // ------------------------------------------------------------------
  // STAGE 3 (z = -19): Date & Time — Celestial Panchang Mandala
  // ------------------------------------------------------------------
  const stageMuhurat = new THREE.Group();
  stageMuhurat.position.set(0, 0.3, -19.2);
  scene.add(stageMuhurat);

  const panchang = createPanchangMandala(materials);
  panchang.group.position.set(0, 1.35, -0.4);
  stageMuhurat.add(panchang.group);

  const muhuratTorana = createToranaGarland(materials, {
    span: 4.5,
    sag: 0.72,
    blossomCount: 25,
    leafEvery: 2,
    phase: 0.8,
  });
  muhuratTorana.group.position.set(0, 3.1, 0.6);
  stageMuhurat.add(muhuratTorana.group);
  garlands.push(muhuratTorana);

  // ------------------------------------------------------------------
  // STAGE 4 (z = -29.5): Venue — Grand Mandapam Colonnade
  // ------------------------------------------------------------------
  const stageVenue = new THREE.Group();
  stageVenue.position.set(0, 0, -29.5);
  scene.add(stageVenue);

  const vPillarL = createTemplePillar(materials, 5.4);
  vPillarL.position.set(-2.25, -1.6, 0);
  const vPillarR = createTemplePillar(materials, 5.4);
  vPillarR.position.set(2.25, -1.6, 0);
  stageVenue.add(vPillarL, vPillarR);

  const venueTorana = createToranaGarland(materials, {
    span: 4.7,
    sag: 0.88,
    blossomCount: 29,
    leafEvery: 2,
    phase: 2.3,
  });
  venueTorana.group.position.set(0, 3.2, 0.1);
  stageVenue.add(venueTorana.group);
  garlands.push(venueTorana);

  const vDeepamL = createKuthuvilakku(materials, {
    scale: 0.88,
    phase: 1.1,
    lightIntensity: 2.4,
  });
  vDeepamL.group.position.set(-1.55, -1.55, 0.45);
  const vDeepamR = createKuthuvilakku(materials, {
    scale: 0.88,
    phase: 3.7,
    lightIntensity: 2.4,
  });
  vDeepamR.group.position.set(1.55, -1.55, 0.45);
  stageVenue.add(vDeepamL.group, vDeepamR.group);
  deepams.push(vDeepamL, vDeepamR);

  const venueKolam = createKolamDisc(2.35);
  venueKolam.position.set(0, -1.575, 0.2);
  stageVenue.add(venueKolam);

  // ------------------------------------------------------------------
  // STAGE 5 (z = -39.5): Special Thanks — Circle of Floating Aarti Diyas
  // ------------------------------------------------------------------
  const stageThanks = new THREE.Group();
  stageThanks.position.set(0, 0, -39.5);
  scene.add(stageThanks);

  const diyaCount = 7;
  const floatingDiyas: { diya: AnimatedDeepam; angle: number; radius: number; baseY: number }[] = [];
  for (let i = 0; i < diyaCount; i++) {
    const angle = (i / diyaCount) * Math.PI * 2;
    const radius = 1.45 + (i % 2) * 0.32;
    const baseY = -0.35 + (i % 3) * 0.45;
    const diya = createFloatingDiya(materials, i * 0.9, i % 2 === 0);
    diya.group.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius * 0.65);
    diya.group.scale.setScalar(1.25);
    stageThanks.add(diya.group);
    deepams.push(diya);
    floatingDiyas.push({ diya, angle, radius, baseY });
  }

  const thanksGlow = new THREE.PointLight(0xff9f38, 2.5, 11, 1.5);
  thanksGlow.position.set(0, 0.6, 0);
  stageThanks.add(thanksGlow);

  // ------------------------------------------------------------------
  // STAGE 6 (z = -50): Directions & Map Beacon
  // ------------------------------------------------------------------
  const stageMap = new THREE.Group();
  stageMap.position.set(0, 0.2, -50.2);
  scene.add(stageMap);

  const mapBeacon = createMapBeacon(materials);
  mapBeacon.group.position.set(0, 0.22, 0.4);
  mapBeacon.group.scale.setScalar(0.8);
  stageMap.add(mapBeacon.group);

  const mapLadiL = createVerticalGarland(materials, { length: 2.8, count: 14, phase: 0.7 });
  mapLadiL.group.position.set(-1.9, 2.9, 0.6);
  const mapLadiR = createVerticalGarland(materials, { length: 2.8, count: 14, phase: 2.6 });
  mapLadiR.group.position.set(1.9, 2.9, 0.6);
  stageMap.add(mapLadiL.group, mapLadiR.group);
  garlands.push(mapLadiL, mapLadiR);

  const mapLight = new THREE.PointLight(0xffc154, 2.4, 11, 1.6);
  mapLight.position.set(0, 1.8, 1.2);
  stageMap.add(mapLight);

  // ------------------------------------------------------------------
  // Ambient Drifting Petals & Sacred Gold Dust
  // ------------------------------------------------------------------
  const petals = createDriftingPetals(materials, 135);
  scene.add(petals.mesh);

  const dustCount = 260;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 8.5;
    dustPos[i * 3 + 1] = Math.random() * 6.5 - 1.6;
    dustPos[i * 3 + 2] = 9 - Math.random() * 66;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: materials.glowTex,
    color: 0xffd57a,
    size: 0.14,
    transparent: true,
    opacity: 0.68,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  // ------------------------------------------------------------------
  // Responsive Mobile-First Viewport & Camera Path
  // ------------------------------------------------------------------
  let targetScroll = 0;
  let currentScroll = 0;
  let scrollVelocity = 0;
  let pointerX = 0;
  let pointerY = 0;
  let isPortrait = true;

  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / Math.max(h, 1);
    isPortrait = aspect < 0.85;

    // On narrow mobile portrait screens, widen FOV slightly so flanking pillars & deepams stay visible
    camera.fov = isPortrait ? THREE.MathUtils.clamp(68 - aspect * 14, 56, 66) : 50;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  handleResize();
  window.addEventListener('resize', handleResize);

  const onPointerMove = (e: PointerEvent) => {
    pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // Camera waypoint spline from Entrance (z=9.2) down the Mandapam to Map (z=-44.2)
  // Look targets sit slightly low so 3D garlands, deepams & mandalas frame the upper half above mobile cards.
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.38, 9.2),     // Hero arrival outside Torana
    new THREE.Vector3(0, 1.15, 5.5),     // Welcoming Family beneath garlands & deepams
    new THREE.Vector3(0.22, 1.35, -3.5), // Bride & Groom Varmala sanctum
    new THREE.Vector3(-0.18, 1.45, -13.2),// Date & Time Panchang Mandala
    new THREE.Vector3(0, 1.25, -23.4),   // Venue Mandapam colonnade
    new THREE.Vector3(0.12, 1.3, -33.6), // Special Thanks floating diyas
    new THREE.Vector3(0, 1.35, -44.2),   // Directions & Google Map beacon
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.05, 1.5),
    new THREE.Vector3(0, 0.45, -0.8),
    new THREE.Vector3(0, 0.85, -9.2),
    new THREE.Vector3(0, 0.95, -19.2),
    new THREE.Vector3(0, 0.45, -29.5),
    new THREE.Vector3(0, 0.05, -39.5),
    new THREE.Vector3(0, 0.25, -50.2),
  ]);

  const clock = new THREE.Clock();
  let rafId = 0;

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Smooth scroll damping
    const prevScroll = currentScroll;
    currentScroll += (targetScroll - currentScroll) * Math.min(1, dt * 6.5);
    scrollVelocity = Math.abs(currentScroll - prevScroll) * 60;

    const u = THREE.MathUtils.clamp(currentScroll, 0, 1);
    const camPt = camCurve.getPointAt(u);
    const lookPt = lookCurve.getPointAt(u);

    // Gentle parallax sway + camera breathing
    const swayX = pointerX * (isPortrait ? 0.18 : 0.35) + Math.sin(elapsed * 0.45) * 0.08;
    const swayY = -pointerY * 0.12 + Math.cos(elapsed * 0.35) * 0.05;

    camera.position.set(camPt.x + swayX, camPt.y + swayY, camPt.z);
    camera.lookAt(lookPt.x, lookPt.y, lookPt.z);
    cameraLantern.position.copy(camera.position).add(new THREE.Vector3(0, 0.4, -1.2));

    backdrop.update(elapsed, camera.position);

    // Animate deepams, garlands, mandalas, petals, and diyas
    for (const d of deepams) d.update(elapsed);
    for (const g of garlands) g.update(elapsed, scrollVelocity);

    entranceKolam.rotation.z = elapsed * 0.08;
    venueKolam.rotation.z = -elapsed * 0.08;
    kalash.rotation.y = Math.sin(elapsed * 0.4) * 0.25;

    panchang.update(elapsed);
    mapBeacon.update(elapsed);
    petals.update(elapsed, dt);

    // Orbit floating diyas serenely
    for (const fd of floatingDiyas) {
      const a = fd.angle + elapsed * 0.22;
      fd.diya.group.position.x = Math.cos(a) * fd.radius;
      fd.diya.group.position.z = Math.sin(a) * fd.radius * 0.62;
      fd.diya.group.position.y = fd.baseY + Math.sin(elapsed * 1.6 + fd.angle) * 0.1;
    }

    // Subtle shimmer on dust
    dustPoints.rotation.z = Math.sin(elapsed * 0.1) * 0.015;

    renderer.render(scene, camera);
  };

  animate();

  return {
    setScrollProgress(progress: number) {
      targetScroll = THREE.MathUtils.clamp(progress, 0, 1);
    },
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
    },
  };
}
