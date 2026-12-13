import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

/**
 * Detect software WebGL renderers (SwiftShader, llvmpipe, WARP) from the GPU renderer string.
 * Used strictly for rendering cost tuning (pixel ratio, shadows, AA, loop pacing).
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

/**
 * Create a physically calibrated WebGLRenderer with ACESFilmic tone mapping and SRGB output.
 */
export function createStudioRenderer(
  width: number,
  height: number,
  isSoftwareGl: boolean
): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(Math.max(1, width), Math.max(1, height));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return renderer;
}

/**
 * Populate scene.environment with a zero-dependency procedural RoomEnvironment reflection map.
 */
export function applyStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRoom = new RoomEnvironment();
  const rt = pmremGenerator.fromScene(envRoom, 0.04);
  scene.environment = rt.texture;
  envRoom.dispose();
  pmremGenerator.dispose();
  return rt.texture;
}

/**
 * Wait for software WebGL draw commands to finish before scheduling the next frame,
 * keeping the main thread responsive on GPU-less devices.
 */
export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  registerTimer: (id: number) => void
): void {
  const gl = renderer.getContext();
  if (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        registerTimer(window.setTimeout(poll, 5));
      } else {
        if (sync) gl.deleteSync(sync);
        registerTimer(window.setTimeout(cb, 80));
      }
    };
    registerTimer(window.setTimeout(poll, 5));
  } else {
    registerTimer(window.setTimeout(cb, 90));
  }
}

/**
 * Convert geographic latitude/longitude (degrees) to a 3D point on a SphereGeometry
 * matching equirectangular CanvasTexture UV coordinates exactly.
 */
export function latLngToVector3(
  lat: number,
  lng: number,
  radius: number,
  target: THREE.Vector3 = new THREE.Vector3()
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  target.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return target;
}

/**
 * Create a soft radial contact shadow texture for grounding 3D studio objects.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.06,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Simplified accurate geographic continent polygons [lng, lat] for procedural Earth rendering.
 */
const CONTINENT_POLYGONS: Array<{
  coords: Array<[number, number]>;
  tint: string;
  ridge?: string;
}> = [
  // North America
  {
    tint: '#2d5a43',
    ridge: '#6d7a58',
    coords: [
      [-166, 66], [-152, 71], [-128, 70], [-96, 68], [-78, 63], [-64, 59],
      [-55, 51], [-66, 44], [-71, 41], [-76, 35], [-81, 25], [-84, 30],
      [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-83, 15], [-79, 9],
      [-85, 10], [-93, 15], [-105, 20], [-110, 24], [-117, 32], [-124, 40],
      [-125, 49], [-136, 58], [-152, 60], [-162, 55]
    ]
  },
  // Greenland
  {
    tint: '#94a8b0',
    coords: [
      [-44, 60], [-36, 66], [-20, 74], [-24, 82], [-52, 82], [-70, 76], [-56, 68]
    ]
  },
  // South America
  {
    tint: '#2b5d40',
    ridge: '#6e7b50',
    coords: [
      [-79, 9], [-72, 12], [-61, 10], [-50, 1], [-35, -6], [-39, -15],
      [-43, -23], [-53, -34], [-65, -42], [-68, -54], [-74, -52], [-72, -37],
      [-71, -18], [-81, -5], [-79, 2]
    ]
  },
  // Europe (including Iberia, France, Italy, Poland, Scandinavia)
  {
    tint: '#376246',
    ridge: '#6f7c5c',
    coords: [
      [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57],
      [6, 61], [15, 68], [28, 71], [42, 67], [56, 68], [60, 56], [48, 47],
      [38, 45], [29, 41], [23, 37], [18, 40], [14, 45], [16, 40], [12, 42],
      [8, 44], [3, 43], [-1, 38], [-5, 36]
    ]
  },
  // UK & Ireland
  {
    tint: '#3c6a4a',
    coords: [[-6, 50], [1, 51], [1, 55], [-4, 58], [-7, 54]]
  },
  // Africa (Mediterranean to Cape of Good Hope & South Africa)
  {
    tint: '#7d6b47',
    ridge: '#536d45',
    coords: [
      [-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31],
      [43, 12], [51, 11], [41, -1], [40, -15], [35, -24], [31, -30],
      [25, -34], [18, -34], [15, -26], [12, -16], [12, -6], [9, 4],
      [-4, 5], [-15, 11]
    ]
  },
  // Madagascar
  {
    tint: '#4a6e46',
    coords: [[44, -25], [47, -25], [50, -13], [45, -16]]
  },
  // Asia (Middle East, India, China, Hong Kong coast, Siberia, SE Asia)
  {
    tint: '#4d6748',
    ridge: '#7e7657',
    coords: [
      [35, 36], [42, 42], [52, 46], [60, 56], [68, 70], [105, 76], [142, 72],
      [172, 66], [162, 56], [140, 54], [136, 44], [128, 36], [121, 31],
      [120, 24], [114, 22], [108, 16], [104, 10], [101, 2], [98, 15],
      [90, 22], [80, 14], [77, 8], [72, 21], [66, 25], [57, 25], [50, 29],
      [58, 22], [52, 16], [44, 13], [36, 28]
    ]
  },
  // Japan
  {
    tint: '#41694a',
    coords: [[130, 32], [136, 34], [141, 38], [144, 44], [140, 41], [135, 36]]
  },
  // Indonesia / Borneo / Maritime SE Asia
  {
    tint: '#2e6243',
    coords: [[96, 5], [106, -6], [118, -8], [120, 2], [110, 2], [103, 0]]
  },
  // Australia (Mainland)
  {
    tint: '#9c6844',
    ridge: '#6d7047',
    coords: [
      [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
      [153, -27], [151, -34], [149, -38], [141, -38], [135, -35], [129, -32],
      [121, -34], [115, -34], [113, -27]
    ]
  },
  // Tasmania
  {
    tint: '#3c6e4c',
    coords: [[144.6, -40.7], [148.3, -41.0], [147.8, -43.5], [145.4, -43.2]]
  },
  // New Zealand (North Island + South Island)
  {
    tint: '#2f7a53',
    coords: [[172.7, -34.5], [178.4, -37.7], [175.4, -41.5], [173.8, -39.2]]
  },
  {
    tint: '#2f7a53',
    coords: [[173.9, -41.0], [174.1, -42.5], [170.5, -45.9], [167.0, -46.2], [166.5, -45.0], [171.6, -41.6]]
  },
  // Antarctica
  {
    tint: '#b8c4cc',
    coords: [
      [-180, -72], [-120, -73], [-62, -64], [-40, -74], [0, -70],
      [60, -68], [120, -67], [170, -72], [180, -72], [180, -90], [-180, -90]
    ]
  }
];

/**
 * Procedurally generate crisp equirectangular Earth albedo, bump, and roughness textures
 * with zero external image dependencies.
 */
export function createProceduralEarthTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const width = 2048;
  const height = 1024;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const ctx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d')!;

  // 1. Deep ocean bathymetry gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#102438');
  oceanGrad.addColorStop(0.22, '#0c233a');
  oceanGrad.addColorStop(0.5, '#0b2b46');
  oceanGrad.addColorStop(0.78, '#0c233a');
  oceanGrad.addColorStop(1, '#122638');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Ocean base for bump (low) & roughness (glossy water ~ 0.30)
  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, width, height);
  rCtx.fillStyle = '#4c4c4c';
  rCtx.fillRect(0, 0, width, height);

  // Subtle bathymetric ocean current rings & depth contours
  ctx.strokeStyle = 'rgba(72, 165, 210, 0.08)';
  ctx.lineWidth = 1.2;
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  for (let lng = -165; lng <= 180; lng += 15) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Equator & Tropics subtle brass-gold hairlines
  ctx.strokeStyle = 'rgba(245, 183, 0, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  const toXY = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * width,
    ((90 - lat) / 180) * height
  ];

  // 2. Draw continents onto Albedo, Bump, and Roughness maps
  CONTINENT_POLYGONS.forEach((poly) => {
    const tracePath = (targetCtx: CanvasRenderingContext2D) => {
      targetCtx.beginPath();
      poly.coords.forEach(([lng, lat], i) => {
        const [x, y] = toXY(lng, lat);
        if (i === 0) targetCtx.moveTo(x, y);
        else targetCtx.lineTo(x, y);
      });
      targetCtx.closePath();
    };

    // Coastal shallow shelf glow
    ctx.save();
    tracePath(ctx);
    ctx.shadowColor = 'rgba(46, 152, 185, 0.38)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = poly.tint;
    ctx.fill();
    ctx.restore();

    // Subtle topographic interior shading
    ctx.save();
    tracePath(ctx);
    ctx.clip();
    if (poly.ridge) {
      const [firstX, firstY] = toXY(poly.coords[0][0], poly.coords[0][1]);
      const landGrad = ctx.createRadialGradient(
        firstX + 80,
        firstY + 40,
        15,
        firstX + 80,
        firstY + 40,
        320
      );
      landGrad.addColorStop(0, poly.ridge);
      landGrad.addColorStop(1, poly.tint);
      ctx.fillStyle = landGrad;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.restore();

    // Crisp coastline stroke
    tracePath(ctx);
    ctx.strokeStyle = 'rgba(232, 206, 140, 0.45)';
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Bump elevation for land
    tracePath(bCtx);
    bCtx.fillStyle = '#c8c8c8';
    bCtx.fill();
    bCtx.strokeStyle = '#606060';
    bCtx.lineWidth = 4;
    bCtx.stroke();

    // Matte roughness for land (~0.84) vs glossy ocean (~0.30)
    tracePath(rCtx);
    rCtx.fillStyle = '#d8d8d8';
    rCtx.fill();
  });

  // Subtle Sahara / Outback warm desert washes & Polar ice softness
  const addBiomeWash = (lng: number, lat: number, r: number, color: string) => {
    const [x, y] = toXY(lng, lat);
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  addBiomeWash(15, 23, 130, 'rgba(186, 146, 92, 0.35)');
  addBiomeWash(133, -25, 95, 'rgba(196, 118, 72, 0.32)');
  addBiomeWash(-62, -6, 110, 'rgba(34, 108, 66, 0.36)');

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAnisotropy;

  return { map, bumpMap, roughnessMap };
}

/**
 * Procedurally generate a razor-sharp engraved 360-degree Explorer Compass Rose Dial texture.
 */
export function createCompassDialTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Deep obsidian enamel base with warm subtle radial sheen
  const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.5);
  bg.addColorStop(0, '#1a1d1b');
  bg.addColorStop(0.7, '#101211');
  bg.addColorStop(1, '#080909');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Concentric brass engraved rings
  const drawCircle = (r: number, stroke: string, lw: number) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  };
  drawCircle(472, '#d6a637', 4);
  drawCircle(450, 'rgba(245, 183, 0, 0.5)', 2);
  drawCircle(375, 'rgba(245, 183, 0, 0.35)', 2);
  drawCircle(240, 'rgba(245, 183, 0, 0.25)', 1.5);
  drawCircle(115, 'rgba(245, 183, 0, 0.45)', 2);

  // 360 degree precision tick marks
  for (let deg = 0; deg < 360; deg += 2) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMid = deg % 10 === 0;
    const inner = isMajor ? 412 : isMid ? 428 : 440;
    const outer = 468;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
    ctx.lineTo(cx + Math.cos(rad) * outer, cy + Math.sin(rad) * outer);
    ctx.strokeStyle = isMajor ? '#f5b700' : isMid ? '#d8c593' : 'rgba(216, 197, 147, 0.45)';
    ctx.lineWidth = isMajor ? 3.2 : isMid ? 2 : 1.1;
    ctx.stroke();

    if (isMajor && deg % 90 !== 0) {
      ctx.save();
      ctx.translate(cx + Math.cos(rad) * 388, cy + Math.sin(rad) * 388);
      ctx.rotate(rad + Math.PI / 2);
      ctx.fillStyle = '#d4c8a8';
      ctx.font = '600 22px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(deg).padStart(3, '0'), 0, 0);
      ctx.restore();
    }
  }

  // 8-point compass rose star
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const isCardinal = i % 2 === 0;
    const tipR = isCardinal ? 325 : 225;
    const wingR = isCardinal ? 54 : 38;

    // Bright half of each star point
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * tipR, cy + Math.sin(angle) * tipR);
    ctx.lineTo(
      cx + Math.cos(angle + Math.PI / 8) * wingR,
      cy + Math.sin(angle + Math.PI / 8) * wingR
    );
    ctx.closePath();
    ctx.fillStyle = isCardinal ? '#f5b700' : '#a8873c';
    ctx.fill();

    // Shaded half of each star point
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * tipR, cy + Math.sin(angle) * tipR);
    ctx.lineTo(
      cx + Math.cos(angle - Math.PI / 8) * wingR,
      cy + Math.sin(angle - Math.PI / 8) * wingR
    );
    ctx.closePath();
    ctx.fillStyle = isCardinal ? '#7c5d19' : '#4a3d22';
    ctx.fill();
  }

  // Cardinal Letters (N / E / S / W)
  const cardinals: Array<{ label: string; deg: number; accent?: boolean }> = [
    { label: 'N', deg: 0, accent: true },
    { label: 'E', deg: 90 },
    { label: 'S', deg: 180 },
    { label: 'W', deg: 270 }
  ];
  cardinals.forEach((c) => {
    const rad = ((c.deg - 90) * Math.PI) / 180;
    ctx.save();
    ctx.translate(cx + Math.cos(rad) * 372, cy + Math.sin(rad) * 372);
    ctx.fillStyle = c.accent ? '#f5b700' : '#f3efe6';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.label, 0, 0);
    ctx.restore();
  });

  // Engraved brand & Maker of Truth motto
  ctx.fillStyle = '#e5c158';
  ctx.font = '600 22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ETHIXAIM', cx, cy - 148);
  ctx.fillStyle = 'rgba(243, 239, 230, 0.72)';
  ctx.font = '500 17px monospace';
  ctx.fillText('MAKER OF TRUTH · 5 CONTINENTS', cx, cy + 162);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Recursively dispose geometries, materials, and textures in a Three.js scene or group.
 */
export function disposeSceneResources(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (!mat) return;
        for (const value of Object.values(mat)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        mat.dispose();
      });
    }
  });
}
