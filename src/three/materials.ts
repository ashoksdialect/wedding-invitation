import * as THREE from 'three';

/**
 * Generates a warm carved temple sandstone texture with subtle horizontal chiseled bands.
 */
export function createSandstoneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#7b4530';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 3600; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(245, 205, 148, 0.1)' : 'rgba(35, 10, 6, 0.16)';
    ctx.fillRect(x, y, 2, 2);
  }

  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = 'rgba(255, 214, 145, 0.12)';
    ctx.fillRect(0, y, 256, 2);
    ctx.fillStyle = 'rgba(20, 6, 4, 0.2)';
    ctx.fillRect(0, y + 3, 256, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a carved temple granite/sandstone courtyard tile texture with golden inlay borders.
 */
export function createTempleFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#361316';
  ctx.fillRect(0, 0, size, size);

  // Stone grain
  for (let i = 0; i < 4500; i++) {
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(235, 185, 120, 0.05)' : 'rgba(10, 2, 3, 0.18)';
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }

  // Tile grid (2x2 large temple flagstones)
  ctx.strokeStyle = 'rgba(218, 165, 58, 0.24)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, size - 8, size - 8);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  // Subtle corner lotus diamond motif in each quadrant
  const centers = [
    [size * 0.25, size * 0.25],
    [size * 0.75, size * 0.25],
    [size * 0.25, size * 0.75],
    [size * 0.75, size * 0.75],
  ];
  for (const [cx, cy] of centers) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(234, 184, 57, 0.14)';
    ctx.lineWidth = 2;
    for (let k = 0; k < 4; k++) {
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-32, -32, 64, 64);
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a royal crimson velvet/silk Red Carpet texture with rich golden zari borders.
 */
export function createSilkBrocadeTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Rich royal red carpet center sheen
  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#6e070c');
  grad.addColorStop(0.18, '#a6121b');
  grad.addColorStop(0.5, '#c41a24');
  grad.addColorStop(0.82, '#a6121b');
  grad.addColorStop(1, '#6e070c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Plush velvet / silk cross-weave
  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255, 220, 175, 0.04)' : 'rgba(25, 0, 2, 0.08)';
    ctx.fillRect(0, y, size, 1.5);
  }

  // Subtle woven diamond motifs down the carpet
  ctx.strokeStyle = 'rgba(242, 195, 78, 0.28)';
  ctx.lineWidth = 1.4;
  for (let y = 32; y < size; y += 64) {
    for (let x = 48; x < size - 40; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, y - 12);
      ctx.lineTo(x + 10, y);
      ctx.lineTo(x, y + 12);
      ctx.lineTo(x - 10, y);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Ornate gold zari carpet side borders
  ctx.fillStyle = 'rgba(236, 184, 54, 0.9)';
  ctx.fillRect(0, 0, 18, size);
  ctx.fillRect(size - 18, 0, 18, size);
  ctx.fillStyle = 'rgba(130, 14, 18, 0.92)';
  ctx.fillRect(5, 0, 5, size);
  ctx.fillRect(size - 10, 0, 5, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an intricate sacred Hindu Rangoli / Kolam Ashtadala Padma mandala texture.
 */
export function createKolamTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  const drawRing = (r: number, width: number, color: string, dashed = false) => {
    ctx.save();
    ctx.beginPath();
    if (dashed) ctx.setLineDash([8, 8]);
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  };

  drawRing(240, 4, 'rgba(234, 184, 57, 0.92)');
  drawRing(226, 2, 'rgba(251, 245, 230, 0.7)', true);
  drawRing(196, 3, 'rgba(195, 46, 32, 0.9)');

  const drawPetals = (
    count: number,
    innerR: number,
    outerR: number,
    fill: string,
    stroke: string
  ) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, -innerR);
      const spread = (Math.PI / count) * 0.9;
      ctx.quadraticCurveTo(Math.sin(spread) * outerR * 0.72, -outerR * 0.75, 0, -outerR);
      ctx.quadraticCurveTo(-Math.sin(spread) * outerR * 0.72, -outerR * 0.75, 0, -innerR);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  };

  drawPetals(16, 130, 218, 'rgba(182, 36, 28, 0.48)', 'rgba(234, 184, 57, 0.95)');
  drawPetals(8, 72, 152, 'rgba(234, 184, 57, 0.42)', 'rgba(251, 245, 230, 0.9)');

  const drawTriangle = (rot: number, r: number, color: string) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  };

  drawTriangle(0, 72, 'rgba(251, 245, 230, 0.88)');
  drawTriangle(Math.PI, 72, 'rgba(234, 184, 57, 0.96)');

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 233, cy + Math.sin(a) * 233, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFF7DC';
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#D4A024';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#B8241C';
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a luminous golden Sri Chakra / Lotus Aura Mandala for temple arch backdrops.
 */
export function createSacredAuraTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const halo = ctx.createRadialGradient(cx, cy, 16, cx, cy, 250);
  halo.addColorStop(0, 'rgba(255, 214, 102, 0.45)');
  halo.addColorStop(0.45, 'rgba(218, 128, 34, 0.18)');
  halo.addColorStop(1, 'rgba(120, 20, 15, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255, 215, 115, 0.55)';
  ctx.lineWidth = 2;
  for (const r of [90, 145, 195, 224]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sunburst rays
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 95, cy + Math.sin(a) * 95);
    ctx.lineTo(cx + Math.cos(a) * 238, cy + Math.sin(a) * 238);
    ctx.strokeStyle =
      i % 2 === 0 ? 'rgba(255, 210, 105, 0.36)' : 'rgba(255, 160, 60, 0.18)';
    ctx.lineWidth = i % 2 === 0 ? 2 : 1;
    ctx.stroke();
  }

  // 12 lotus petals
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -145);
    ctx.quadraticCurveTo(28, -172, 0, -195);
    ctx.quadraticCurveTo(-28, -172, 0, -145);
    ctx.strokeStyle = 'rgba(255, 222, 130, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft radial glow sprite texture for deepam flames and sacred sparks.
 */
export function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 248, 210, 1)');
  grad.addColorStop(0.22, 'rgba(255, 196, 75, 0.78)');
  grad.addColorStop(0.55, 'rgba(255, 108, 24, 0.25)');
  grad.addColorStop(1, 'rgba(255, 60, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface SharedMaterials {
  brass: THREE.MeshStandardMaterial;
  antiqueBronze: THREE.MeshStandardMaterial;
  sandstone: THREE.MeshStandardMaterial;
  mangoLeaf: THREE.MeshStandardMaterial;
  marigoldOrange: THREE.MeshStandardMaterial;
  marigoldYellow: THREE.MeshStandardMaterial;
  jasmineWhite: THREE.MeshStandardMaterial;
  kumkumRed: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  coconutBrown: THREE.MeshStandardMaterial;
  silkBrocade: THREE.MeshStandardMaterial;
  templeFloor: THREE.MeshStandardMaterial;
  glowTex: THREE.CanvasTexture;
  auraTex: THREE.CanvasTexture;
}

export function createSharedMaterials(): SharedMaterials {
  const sandstoneTex = createSandstoneTexture();
  const floorTex = createTempleFloorTexture();
  const silkTex = createSilkBrocadeTexture();
  const glowTex = createGlowTexture();
  const auraTex = createSacredAuraTexture();

  return {
    brass: new THREE.MeshStandardMaterial({
      color: 0xe6b43c,
      metalness: 0.86,
      roughness: 0.24,
      emissive: 0x361d00,
      emissiveIntensity: 0.26,
    }),
    antiqueBronze: new THREE.MeshStandardMaterial({
      color: 0x996329,
      metalness: 0.78,
      roughness: 0.36,
    }),
    sandstone: new THREE.MeshStandardMaterial({
      map: sandstoneTex,
      color: 0xcf946d,
      roughness: 0.78,
      metalness: 0.06,
    }),
    mangoLeaf: new THREE.MeshStandardMaterial({
      color: 0x2e6b27,
      roughness: 0.44,
      metalness: 0.05,
      side: THREE.DoubleSide,
      emissive: 0x0c240a,
      emissiveIntensity: 0.28,
    }),
    marigoldOrange: new THREE.MeshStandardMaterial({
      color: 0xff720c,
      roughness: 0.65,
      metalness: 0.02,
      emissive: 0x631e00,
      emissiveIntensity: 0.3,
    }),
    marigoldYellow: new THREE.MeshStandardMaterial({
      color: 0xffbc18,
      roughness: 0.62,
      metalness: 0.02,
      emissive: 0x5c3900,
      emissiveIntensity: 0.28,
    }),
    jasmineWhite: new THREE.MeshStandardMaterial({
      color: 0xfff8e8,
      roughness: 0.54,
      metalness: 0.02,
      emissive: 0x42331f,
      emissiveIntensity: 0.25,
    }),
    kumkumRed: new THREE.MeshStandardMaterial({
      color: 0xc21e1e,
      roughness: 0.56,
      metalness: 0.06,
      emissive: 0x420505,
      emissiveIntensity: 0.28,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      color: 0xb0532e,
      roughness: 0.76,
      metalness: 0.05,
    }),
    coconutBrown: new THREE.MeshStandardMaterial({
      color: 0x5c3419,
      roughness: 0.88,
      metalness: 0.02,
    }),
    silkBrocade: new THREE.MeshStandardMaterial({
      map: silkTex,
      roughness: 0.58,
      metalness: 0.16,
      side: THREE.DoubleSide,
      emissive: 0x290407,
      emissiveIntensity: 0.25,
    }),
    templeFloor: new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.64,
      metalness: 0.12,
    }),
    glowTex,
    auraTex,
  };
}
