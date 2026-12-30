// FORENSYRA walk — photoreal three.js scene (desktop and phone). Units in metres.
// three.js is vendored under ./vendor/three so the strict CSP needs no CDN.
import * as THREE from './vendor/three/three.module.js';
import { Reflector } from './vendor/three/addons/objects/Reflector.js';
import { EffectComposer } from './vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from './vendor/three/addons/postprocessing/ShaderPass.js';
import { FXAAShader } from './vendor/three/addons/shaders/FXAAShader.js';
import { RectAreaLightUniformsLib } from './vendor/three/addons/lights/RectAreaLightUniformsLib.js';
import { BokehPass } from './vendor/three/addons/postprocessing/BokehPass.js';
import { AfterimagePass } from './vendor/three/addons/postprocessing/AfterimagePass.js';

const GOLD = 0xd6b068;
const GOLD_LIGHT = 0xecd49b;
const NAVY = 0x080d15;

export const STOPS = [
  { p: 0.00, pos: [0.9, 1.58, 8.6], look: [-0.6, 1.30, -4.0], fov: 44 },
  { p: 0.16, pos: [1.1, 1.58, 1.0], look: [-0.4, 1.15, -8.4], fov: 42 },
  { p: 0.30, pos: [0.85, 1.46, -6.4], look: [-0.15, 0.98, -11.2], fov: 40 },
  { p: 0.43, pos: [-0.5, 1.55, -12.4], look: [0.3, 1.35, -17.0], fov: 40 },
  { p: 0.55, pos: [1.6, 1.62, -18.2], look: [-3.0, 1.50, -23.2], fov: 42 },
  { p: 0.68, pos: [0.0, 1.56, -25.8], look: [0.0, 1.50, -29.8], fov: 40 },
  { p: 0.79, pos: [0.0, 1.52, -31.0], look: [0.0, 1.30, -34.8], fov: 40 },
  { p: 0.90, pos: [1.55, 1.82, -36.0], look: [-0.2, 1.70, -40.2], fov: 50 },
  { p: 1.00, pos: [0.75, 1.86, -35.6], look: [-0.1, 1.90, -40.2], fov: 52 },
];

const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (t) => t * t * (3 - 2 * t);

function samplePath(p) {
  p = Math.min(1, Math.max(0, p));
  let i = 0;
  while (i < STOPS.length - 2 && p > STOPS[i + 1].p) i++;
  const a = STOPS[i], b = STOPS[i + 1];
  const t = smoothstep((p - a.p) / Math.max(1e-6, b.p - a.p));
  const L = (k) => lerp(a[k], b[k], t);
  return {
    pos: [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)],
    look: [lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t)],
    fov: L('fov'),
  };
}

// ---------------- procedural noise + texture factory ----------------
const hash2 = (x, y, s) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
  return n - Math.floor(n);
};
function vnoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function heightCanvas(size, freq, seed, oct = 4) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'); const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let h = 0, amp = 0.55, f = freq;
    for (let o = 0; o < oct; o++) { h += amp * vnoise(x / size * f, y / size * f, seed + o * 3); amp *= 0.52; f *= 2.03; }
    const v = Math.max(0, Math.min(255, h * 255));
    const i = (y * size + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0); return c;
}
function normalFromHeight(src, strength = 2.2, repeat = 4) {
  const size = src.width;
  const d = src.getContext('2d').getImageData(0, 0, size, size).data;
  const out = document.createElement('canvas'); out.width = out.height = size;
  const octx = out.getContext('2d'); const o = octx.createImageData(size, size);
  const H = (x, y) => d[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
    const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
    const nx = -dx, ny = -dy, nz = 1, len = Math.hypot(nx, ny, nz);
    const i = (y * size + x) * 4;
    o.data[i] = (nx / len * 0.5 + 0.5) * 255;
    o.data[i + 1] = (ny / len * 0.5 + 0.5) * 255;
    o.data[i + 2] = (nz / len * 0.5 + 0.5) * 255;
    o.data[i + 3] = 255;
  }
  octx.putImageData(o, 0, 0);
  const t = new THREE.CanvasTexture(out);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = 8; return t;
}
function roughnessFromHeight(src, lo = 0.35, hi = 0.85, repeat = 4) {
  const size = src.width;
  const d = src.getContext('2d').getImageData(0, 0, size, size).data;
  const out = document.createElement('canvas'); out.width = out.height = size;
  const octx = out.getContext('2d'); const o = octx.createImageData(size, size);
  for (let i = 0; i < d.length; i += 4) {
    const v = (lo + (d[i] / 255) * (hi - lo)) * 255;
    o.data[i] = o.data[i + 1] = o.data[i + 2] = v; o.data[i + 3] = 255;
  }
  octx.putImageData(o, 0, 0);
  const t = new THREE.CanvasTexture(out);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); return t;
}
function flutesNormal(size = 256, count = 12) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'); const img = ctx.createImageData(size, size);
  for (let x = 0; x < size; x++) {
    const h = 0.5 + 0.5 * Math.sin((x / size) * Math.PI * 2 * count);
    for (let y = 0; y < size; y++) {
      const i = (y * size + x) * 4; const v = h * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0); return c;
}
function circuitCanvas(size = 2048) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#fff'; ctx.lineCap = 'round';
  const step = 64;
  for (let k = 0; k < 190; k++) {
    let x = Math.floor(Math.random() * (size / step)) * step + step / 2;
    let y = Math.floor(Math.random() * (size / step)) * step + step / 2;
    ctx.lineWidth = Math.random() < 0.25 ? 4 : 2;
    ctx.beginPath(); ctx.moveTo(x, y);
    const legs = 2 + Math.floor(Math.random() * 4);
    for (let l = 0; l < legs; l++) {
      if (Math.random() < 0.5) x += (Math.random() < 0.5 ? -1 : 1) * step * (1 + Math.floor(Math.random() * 3));
      else y += (Math.random() < 0.5 ? -1 : 1) * step * (1 + Math.floor(Math.random() * 3));
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function etchedPanel(lines, opts = {}) {
  const w = opts.w || 512, h = opts.h || 512;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = opts.bg || '#000'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = opts.fg || '#fff';
  const fs = opts.size || 16;
  ctx.font = `${fs}px ui-monospace, monospace`;
  let y = fs * 2;
  for (const ln of lines) {
    ctx.globalAlpha = 0.35 + Math.random() * 0.6;
    ctx.fillText(ln, fs, y); y += fs * 1.5;
    if (y > h - fs) break;
  }
  const t = new THREE.CanvasTexture(c); return t;
}
const hexLines = (n, seed = 1) => {
  const out = [];
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    let row = '';
    for (let k = 0; k < 8; k++) row += Math.floor(rnd() * 65535).toString(16).padStart(4, '0').toUpperCase() + ' ';
    out.push(row.trim());
  }
  return out;
};
function envCanvas() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#0a121c'); g.addColorStop(0.45, '#16202c'); g.addColorStop(0.62, '#241d14'); g.addColorStop(1, '#05080d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 512);
  // warm ceiling bands, like the strips in the room
  for (let i = 0; i < 7; i++) {
    const y = 90 + i * 34;
    const rg = ctx.createLinearGradient(0, y - 12, 0, y + 12);
    rg.addColorStop(0, 'rgba(255,214,150,0)'); rg.addColorStop(0.5, 'rgba(255,214,150,0.55)'); rg.addColorStop(1, 'rgba(255,214,150,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, y - 12, 1024, 24);
  }
  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------- materials ----------------
function makeMaterials(renderer) {
  const stoneH = heightCanvas(512, 6, 11);
  const ivoryH = heightCanvas(512, 4, 27);
  const stoneMap = new THREE.CanvasTexture(stoneH);
  stoneMap.wrapS = stoneMap.wrapT = THREE.RepeatWrapping; stoneMap.repeat.set(3, 14);
  stoneMap.colorSpace = THREE.SRGBColorSpace;

  const floorMat = new THREE.MeshPhysicalMaterial({
    color: 0x2b333e,
    normalMap: normalFromHeight(stoneH, 1.4, 3), normalScale: new THREE.Vector2(0.35, 0.35),
    roughnessMap: roughnessFromHeight(stoneH, 0.12, 0.5, 3),
    roughness: 0.26, metalness: 0.0, clearcoat: 0.5, clearcoatRoughness: 0.25,
    envMapIntensity: 0.8, transparent: true, opacity: 0.62,
  });
  const ivoryMap = new THREE.CanvasTexture(ivoryH);
  ivoryMap.wrapS = ivoryMap.wrapT = THREE.RepeatWrapping; ivoryMap.repeat.set(2, 2);
  ivoryMap.colorSpace = THREE.SRGBColorSpace;
  const ivoryMat = new THREE.MeshPhysicalMaterial({
    color: 0xece6d8,
    normalMap: normalFromHeight(ivoryH, 0.9, 2), normalScale: new THREE.Vector2(0.22, 0.22),
    roughnessMap: roughnessFromHeight(ivoryH, 0.3, 0.7, 2),
    roughness: 0.55, metalness: 0.0, clearcoat: 0.12, clearcoatRoughness: 0.6,
    envMapIntensity: 0.5,
  });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: GOLD, metalness: 1.0, roughness: 0.28, envMapIntensity: 1.5,
    normalMap: normalFromHeight(ivoryH, 0.5, 1), normalScale: new THREE.Vector2(0.08, 0.08),
  });
  const goldRough = new THREE.MeshPhysicalMaterial({ color: 0xb08d52, metalness: 1.0, roughness: 0.5, envMapIntensity: 1.1 });
  const emissiveMat = (c = GOLD_LIGHT, i = 2.4) => new THREE.MeshStandardMaterial({
    color: 0x000000, emissive: new THREE.Color(c), emissiveIntensity: i, roughness: 1, metalness: 0,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdfe8ef, metalness: 0, roughness: 0.06, transmission: 0.94, thickness: 0.35,
    ior: 1.46, transparent: true, opacity: 1, envMapIntensity: 1.2,
    normalMap: normalFromHeight(ivoryH, 0.35, 1), normalScale: new THREE.Vector2(0.06, 0.06),
    clearcoat: 1, clearcoatRoughness: 0.05,
  });
  const darkGlass = new THREE.MeshPhysicalMaterial({
    color: 0x0d131c, metalness: 0.2, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.4,
  });
  const vitrine = new THREE.MeshPhysicalMaterial({
    color: 0x9db0c4, metalness: 0.0, roughness: 0.07, transparent: true, opacity: 0.17,
    clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.8, side: THREE.DoubleSide,
    normalMap: normalFromHeight(ivoryH, 0.25, 1), normalScale: new THREE.Vector2(0.04, 0.04),
  });
  return { floorMat, ivoryMat, goldMat, goldRough, emissiveMat, glassMat, darkGlass, vitrine };
}

// ---------------- volumetric shaft ----------------
const shaftShader = {
  vertex: `
    varying vec3 vN; varying vec3 vV; varying vec2 vUv;
    void main(){
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position,1.0);
      vN = normalize(mat3(modelMatrix) * normal);
      vV = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,
  fragment: `
    uniform vec3 uColor; uniform float uOpacity; uniform float uTime;
    varying vec3 vN; varying vec3 vV; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){
      float facing = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
      float fall = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
      float dust = 0.75 + 0.25 * n(vec2(vUv.x*7.0, vUv.y*4.0 - uTime*0.06));
      float a = uOpacity * facing * fall * dust;
      gl_FragColor = vec4(uColor, a);
    }`,
};
function makeShaft(m, { rTop = 0.25, rBottom = 1.4, h = 3.2, color = GOLD_LIGHT, opacity = 0.11, seg = 28 }) {
  const g = new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, true);
  const mat = new THREE.ShaderMaterial({
    vertexShader: shaftShader.vertex, fragmentShader: shaftShader.fragment,
    uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity }, uTime: { value: 0 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.position.copy(m); mesh.renderOrder = 2;
  return mesh;
}

// ---------------- architecture ----------------
function buildArchitecture(scene, M, W = 4.6, LEN = 54, CEIL = 5.0, lite = false) {
  const z0 = 10, z1 = z0 - LEN;

  // polished stone over a true mirror: reflection reads through the stone.
  // Phones skip the mirror: it renders the scene a second time every frame.
  if (!lite) {
    const mirror = new Reflector(new THREE.PlaneGeometry(W * 2 + 4, LEN + 6), {
      clipBias: 0.003, textureWidth: 1024, textureHeight: 1024, color: 0x39424e,
    });
    mirror.rotation.x = -Math.PI / 2; mirror.position.set(0, 0, z0 - LEN / 2); scene.add(mirror);
  }

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W * 2 + 4, LEN + 6), M.floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.02, z0 - LEN / 2);
  floor.receiveShadow = true; scene.add(floor);

  // golden circuit inlay, alpha-mapped additive decal
  const circuit = circuitCanvas(2048);
  const inlayMat = new THREE.MeshStandardMaterial({
    color: 0x000000, emissive: new THREE.Color(GOLD), emissiveIntensity: 1.1,
    alphaMap: circuit, transparent: true, opacity: 0.16, depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  circuit.repeat.set(3, 14);
  const inlay = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, LEN), inlayMat);
  inlay.rotation.x = -Math.PI / 2; inlay.position.set(0, 0.03, z0 - LEN / 2);
  inlay.renderOrder = 1; scene.add(inlay);

  // side walls, ivory stone panels with navy shadow gaps between
  const wallGeo = new THREE.PlaneGeometry(LEN, CEIL);
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(wallGeo, M.ivoryMat);
    w.rotation.y = -s * Math.PI / 2;
    w.position.set(s * W, CEIL / 2, z0 - LEN / 2);
    w.receiveShadow = true; scene.add(w);
    // instanced pilaster ribs
    const n = Math.floor(LEN / 2.4);
    const ribs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, CEIL - 0.2, 0.34), M.ivoryMat, n);
    ribs.castShadow = true; ribs.receiveShadow = true;
    const mtx = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      mtx.makeTranslation(s * (W - 0.08), CEIL / 2, z0 - 1.2 - i * 2.4);
      ribs.setMatrixAt(i, mtx);
    }
    scene.add(ribs);
  }

  // ceiling plane + instanced beams + instanced emissive strips
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, LEN), new THREE.MeshStandardMaterial({ color: 0x1c232d, roughness: 0.85 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CEIL, z0 - LEN / 2); scene.add(ceil);

  const beamN = Math.floor(LEN / 2.2);
  const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(W * 2, 0.26, 0.24), M.ivoryMat, beamN);
  const strips = new THREE.InstancedMesh(new THREE.BoxGeometry(W * 0.72, 0.03, 0.07), M.emissiveMat(GOLD_LIGHT, 0.95), Math.ceil(beamN / 2));
  beams.castShadow = true; beams.receiveShadow = true;
  const m4 = new THREE.Matrix4();
  let si = 0;
  for (let i = 0; i < beamN; i++) {
    const z = z0 - 0.8 - i * 2.2;
    m4.makeTranslation(0, CEIL - 0.14, z); beams.setMatrixAt(i, m4);
    if (i % 2 === 0) { m4.makeTranslation(0, CEIL - 0.3, z); strips.setMatrixAt(si++, m4); }
  }
  scene.add(beams, strips);

  // instanced ivory columns with fluted normal map and gold collars
  const colN = 10;
  const colGeo = new THREE.CylinderGeometry(0.36, 0.4, CEIL - 0.1, 28, 1);
  const colMat = M.ivoryMat.clone();
  colMat.normalMap = normalFromHeight(flutesNormal(256, 18), 1.1, 1);
  colMat.normalMap.repeat.set(1, 1);
  colMat.normalScale = new THREE.Vector2(0.22, 0.22);
  const cols = new THREE.InstancedMesh(colGeo, colMat, colN);
  const collarGeo = new THREE.TorusGeometry(0.42, 0.028, 10, 30);
  const collars = new THREE.InstancedMesh(collarGeo, M.goldMat, colN * 3);
  cols.castShadow = true; cols.receiveShadow = true; collars.castShadow = true;
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
  let ci = 0;
  for (let i = 0; i < colN / 2; i++) {
    for (const s of [-1, 1]) {
      const z = z0 - 3.0 - i * 5.2;
      m4.compose(new THREE.Vector3(s * (W - 0.55), (CEIL - 0.1) / 2, z), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1));
      cols.setMatrixAt(ci, m4);
      for (let k = 0; k < 3; k++) {
        m4.compose(new THREE.Vector3(s * (W - 0.55), 0.5 + k * 1.7, z), q, new THREE.Vector3(1, 1, 1));
        collars.setMatrixAt(ci * 3 + k, m4);
      }
      ci++;
    }
  }
  scene.add(cols, collars);

  // far wall with an etched gold sigil, and the apse behind the walk's end
  const farMat = M.ivoryMat.clone();
  farMat.color = new THREE.Color(0xd9d2c2);
  const far = new THREE.Mesh(new THREE.PlaneGeometry(W * 2 + 4, CEIL + 1), farMat);
  far.position.set(0, CEIL / 2, z1 - 1); far.receiveShadow = true; scene.add(far);

  const sigilTex = etchedPanel(hexLines(26, 7), { w: 512, h: 512, size: 18, fg: '#f7e6c0' });
  const sigil = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 4.2),
    new THREE.MeshStandardMaterial({
      color: 0x000000, emissive: new THREE.Color(GOLD_LIGHT), emissiveIntensity: 0.55,
      alphaMap: sigilTex, transparent: true, opacity: 0.85, depthWrite: false,
    })
  );
  sigil.position.set(0, 2.5, z1 - 0.9); sigil.renderOrder = 1; scene.add(sigil);

  // brass stanchions and a rope at the threshold, for foreground depth
  const postGeo = new THREE.CylinderGeometry(0.035, 0.05, 1.02, 16);
  const capGeo = new THREE.SphereGeometry(0.055, 16, 12);
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(postGeo, M.goldMat);
    post.position.set(sx * 1.75, 0.51, 7.0); post.castShadow = true; scene.add(post);
    const cap = new THREE.Mesh(capGeo, M.goldMat);
    cap.position.set(sx * 1.75, 1.04, 7.0); scene.add(cap);
  }
  const ropeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.75, 0.98, 7.0),
    new THREE.Vector3(0, 0.80, 7.02),
    new THREE.Vector3(1.75, 0.98, 7.0),
  ]);
  const rope = new THREE.Mesh(new THREE.TubeGeometry(ropeCurve, 40, 0.012, 8, false),
    new THREE.MeshPhysicalMaterial({ color: 0x8f2f2f, roughness: 0.85, metalness: 0 }));
  rope.castShadow = true; scene.add(rope);

  return { z0, z1 };
}

// ---------------- props ----------------
function buildEvidenceTable(scene, M, { x = 0, z = -10.4 } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.09, 1.15), M.ivoryMat);
  top.position.y = 0.92; top.castShadow = true; top.receiveShadow = true; g.add(top);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.02, 1.19), M.goldMat);
  edge.position.y = 0.965; g.add(edge);
  const legGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.9, 12);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const leg = new THREE.Mesh(legGeo, M.goldMat);
    leg.position.set(sx * 1.05, 0.45, sz * 0.5); leg.castShadow = true; g.add(leg);
  }
  // laptop, closed
  const lap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.022, 0.24), new THREE.MeshPhysicalMaterial({ color: 0x2a3038, metalness: 0.9, roughness: 0.32 }));
  lap.position.set(-0.62, 0.977, 0.02); lap.rotation.y = 0.24; lap.castShadow = true; g.add(lap);
  // sealed evidence case with a drive
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.3), new THREE.MeshPhysicalMaterial({ color: 0x11161d, metalness: 0.35, roughness: 0.45 }));
  box.position.set(0.05, 1.04, -0.02); box.rotation.y = -0.12; box.castShadow = true; g.add(box);
  const seal = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.02), M.emissiveMat(GOLD_LIGHT, 0.9));
  seal.position.set(0.05, 1.045, 0.132); seal.rotation.y = -0.12; g.add(seal);
  const drive = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.075), new THREE.MeshPhysicalMaterial({ color: 0x3a424c, metalness: 0.8, roughness: 0.35 }));
  drive.position.set(0.46, 0.975, 0.14); drive.rotation.y = 0.5; drive.castShadow = true; g.add(drive);
  // evidence tag, standing, with etched hex
  const tagTex = etchedPanel(hexLines(6, 3), { w: 256, h: 256, size: 20, fg: '#0b1017', bg: '#e7dfcd' });
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14),
    new THREE.MeshStandardMaterial({ map: tagTex, roughness: 0.85, metalness: 0, side: THREE.DoubleSide }));
  tag.position.set(0.72, 1.0, -0.18); tag.rotation.set(-0.25, 0.35, 0.05); g.add(tag);

  // hanging lamp above the table
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.4, 6), new THREE.MeshStandardMaterial({ color: 0x1a1a1a }));
  cord.position.set(0.1, 3.6, 0); g.add(cord);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.22, 24, 1, true), M.goldRough);
  shade.position.set(0.1, 2.85, 0); shade.castShadow = true; g.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), M.emissiveMat(0xffe3b0, 4));
  bulb.position.set(0.1, 2.76, 0); g.add(bulb);
  const lampLight = new THREE.PointLight(0xffd9a0, 2.2, 4.5, 2);
  lampLight.position.set(0.1, 2.72, 0); g.add(lampLight);
  scene.add(g);
  return g;
}

function buildArtefactPlinths(scene, M, z = -17.2) {
  const n = 3;
  const plinthGeo = new THREE.BoxGeometry(0.7, 1.0, 0.7);
  const plinths = new THREE.InstancedMesh(plinthGeo, M.ivoryMat, n);
  const cases = new THREE.InstancedMesh(new THREE.BoxGeometry(0.62, 0.72, 0.62), M.vitrine, n);
  const halos = new THREE.InstancedMesh(new THREE.TorusGeometry(0.22, 0.008, 8, 40), M.emissiveMat(GOLD_LIGHT, 1.2), n);
  plinths.castShadow = true; plinths.receiveShadow = true;
  const m4 = new THREE.Matrix4(); const q = new THREE.Quaternion();
  for (let i = 0; i < n; i++) {
    const x = (i - 1) * 1.9, zz = z + (i % 2 ? -0.5 : 0.3);
    m4.makeTranslation(x, 0.5, zz); plinths.setMatrixAt(i, m4);
    m4.makeTranslation(x, 1.36, zz); cases.setMatrixAt(i, m4);
    q.setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
    m4.compose(new THREE.Vector3(x, 1.1, zz), q, new THREE.Vector3(1, 1, 1));
    halos.setMatrixAt(i, m4);
  }
  scene.add(plinths, cases, halos);
  // floating drive slabs inside the cases
  const slabGeo = new THREE.BoxGeometry(0.2, 0.026, 0.14);
  const slabs = new THREE.InstancedMesh(slabGeo, new THREE.MeshPhysicalMaterial({ color: 0x2f3944, metalness: 0.85, roughness: 0.3 }), n);
  for (let i = 0; i < n; i++) {
    m4.makeRotationY(0.4 + i * 0.3); m4.setPosition((i - 1) * 1.9, 1.1, z + (i % 2 ? -0.5 : 0.3));
    slabs.setMatrixAt(i, m4);
  }
  scene.add(slabs);
}

function buildTimelineWall(scene, M, z = -23.4, W = 4.6) {
  const n = 7;
  const plates = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.5, 0.9), M.ivoryMat, n);
  const glows = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.03, 0.9), M.emissiveMat(GOLD_LIGHT, 1.2), n);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) {
    const zz = z + 3.2 - i * 1.05, y = 1.5 + Math.sin(i * 0.7) * 0.35;
    m4.makeTranslation(-W + 0.09, y, zz); plates.setMatrixAt(i, m4);
    m4.makeTranslation(-W + 0.07, y + 0.28, zz); glows.setMatrixAt(i, m4);
  }
  scene.add(plates, glows);
  // connecting spine of light along the wall
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 7.4), M.emissiveMat(GOLD_LIGHT, 1.4));
  spine.position.set(-W + 0.06, 1.5, z); scene.add(spine);
}

function buildNetwork(scene, M, z = -29.5) {
  const grp = new THREE.Group(); grp.position.set(0, 0, z);
  const N = 46;
  const nodeGeo = new THREE.IcosahedronGeometry(0.045, 1);
  const nodes = new THREE.InstancedMesh(nodeGeo, M.emissiveMat(GOLD_LIGHT, 1.05), N);
  const m4 = new THREE.Matrix4();
  const pts = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 * 2.2, r = 0.7 + (i % 7) * 0.28;
    const x = Math.cos(a) * r * 0.9, y = 1.2 + Math.sin(a * 1.7) * 0.75 + (i % 5) * 0.12, zz = Math.sin(a) * r * 0.5;
    pts.push(new THREE.Vector3(x, y, zz));
    m4.makeTranslation(x, y, zz); nodes.setMatrixAt(i, m4);
  }
  grp.add(nodes);
  const segs = [];
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      if (pts[i].distanceTo(pts[j]) < 1.05) segs.push(pts[i], pts[j]);
    }
  }
  const lg = new THREE.BufferGeometry().setFromPoints(segs);
  const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({
    color: new THREE.Color(GOLD_LIGHT), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  grp.add(lines);
  const core = new THREE.PointLight(0xffcf92, 1.4, 6, 2);
  core.position.set(0, 1.6, 0); grp.add(core);
  scene.add(grp);
}

function buildReportPanels(scene, M, z = -34.4) {
  const n = 4;
  const panelMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f1620, metalness: 0.1, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08,
    transparent: true, opacity: 0.92, envMapIntensity: 1.3,
  });
  const geo = new THREE.PlaneGeometry(0.62, 0.86);
  const edges = new THREE.InstancedMesh(new THREE.BoxGeometry(0.66, 0.014, 0.014), M.emissiveMat(GOLD_LIGHT, 1.2), n * 2);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 0.95, y = 1.35 + Math.sin(i * 1.1) * 0.18, zz = z + (i % 2 ? 0.35 : -0.2);
    const p = new THREE.Mesh(geo, panelMat);
    p.position.set(x, y, zz); p.rotation.y = -0.22 + i * 0.12; scene.add(p);
    m4.makeTranslation(x, y + 0.43, zz); edges.setMatrixAt(i * 2, m4);
    m4.makeTranslation(x, y - 0.43, zz); edges.setMatrixAt(i * 2 + 1, m4);
    const txt = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.7), new THREE.MeshStandardMaterial({
      color: 0x000000, emissive: new THREE.Color(0xbfd0e0), emissiveIntensity: 0.5,
      alphaMap: etchedPanel(hexLines(16, 11 + i), { w: 256, h: 340, size: 12 }),
      transparent: true, opacity: 0.75, depthWrite: false,
    }));
    txt.position.set(x, y, zz + 0.011); txt.rotation.y = -0.22 + i * 0.12; scene.add(txt);
  }
  scene.add(edges);
}

// ---------------- GPU particles ----------------
function buildParticles(scene, count = 1700) {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 9.0;
    pos[i * 3 + 1] = Math.random() * 4.8;
    pos[i * 3 + 2] = 10 - Math.random() * 54;
    seed[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0xffdca8) }, uSize: { value: 0.75 } },
    vertexShader: `
      attribute float aSeed; uniform float uTime; uniform float uSize; varying float vA;
      void main(){
        vec3 p = position;
        p.y += sin(uTime*0.22 + aSeed*18.0)*0.22;
        p.x += sin(uTime*0.16 + aSeed*31.0)*0.28;
        p.z += cos(uTime*0.13 + aSeed*24.0)*0.20;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (46.0 / max(0.5, -mv.z));
        vA = 0.035 + 0.075*aSeed;
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vA;
      void main(){
        vec2 d = gl_PointCoord - 0.5;
        float r = length(d);
        if (r > 0.5) discard;
        float a = smoothstep(0.5, 0.0, r) * vA;
        gl_FragColor = vec4(uColor, a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false; scene.add(pts);
  return mat;
}

// ---------------- post ----------------
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null }, uTime: { value: 0 }, uVignette: { value: 0.55 },
    uGrain: { value: 0.022 }, uContrast: { value: 1.06 }, uSat: { value: 1.02 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime, uVignette, uGrain, uContrast, uSat;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126,0.7152,0.0722));
      vec3 shadowTint = vec3(0.92,0.97,1.06);
      vec3 highTint   = vec3(1.01,1.00,0.985);
      c *= mix(shadowTint, highTint, smoothstep(0.04,0.62,l));
      c = (c - 0.18) * uContrast + 0.18;
      l = dot(c, vec3(0.2126,0.7152,0.0722));
      c = mix(vec3(l), c, uSat);
      float d = distance(vUv, vec2(0.5));
      c *= 1.0 - uVignette * pow(d, 2.4);
      c += (h(vUv*vec2(1440.0,810.0) + uTime*37.0) - 0.5) * uGrain;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

export function createScene(canvas, opts = {}) {
  const W = opts.width || 1440, H = opts.height || 810;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = !opts.lite;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = opts.lite ? 1.12 : 1.02;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  RectAreaLightUniformsLib.init();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(NAVY);
  scene.fog = new THREE.FogExp2(0x070b12, 0.017);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = envCanvas();
  scene.environment = pmrem.fromEquirectangular(envTex).texture;
  scene.environmentIntensity = opts.lite ? 1.05 : 0.85;

  const camera = new THREE.PerspectiveCamera(42, W / H, 0.05, 220);

  const lite = Boolean(opts.lite);
  const M = makeMaterials(renderer);
  const arch = buildArchitecture(scene, M, 4.6, 54, 5.0, lite);
  buildEvidenceTable(scene, M, { x: 0, z: -10.4 });
  chapterArtefacts(scene, M, -17.0);
  chapterTimeline(scene, M, -23.6);
  chapterNetwork(scene, M, -29.6);
  chapterReport(scene, M, -34.6);
  chapterFinale(scene, M, -40.2);

  // continuous lit skirting along both walls: no black gap between chapters
  for (const sgn of [-1, 1]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 52), M.emissiveMat(GOLD_LIGHT, 0.75));
    sk.position.set(sgn * 4.52, 0.07, -18); scene.add(sk);
    const skl = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 52), new THREE.MeshStandardMaterial({
      color: 0x0a1018, emissive: new THREE.Color(0xf3e8d2), emissiveIntensity: 0.35, roughness: 1,
    }));
    skl.position.set(sgn * 4.5, 0.42, -18); scene.add(skl);
  }

  // volumetric shafts: one strong over the table, faint ones along the ceiling
  const shafts = [];
  const s0 = makeShaft(new THREE.Vector3(0.1, 2.0, -10.4), { rTop: 0.18, rBottom: 1.05, h: 2.2, opacity: 0.055 });
  scene.add(s0); shafts.push(s0);
  const particles = buildParticles(scene, lite ? 420 : 1700);

  // lighting
  scene.add(new THREE.HemisphereLight(0x6a7d96, 0x1a212b, 1.35));
  // warm ceiling line lights: real point lights so the strips wash the stone
  for (let i = 0; i < (lite ? 5 : 9); i++) {
    const pl = new THREE.PointLight(0xfff1dc, lite ? 3.6 : 3.0, 14, 2);
    pl.position.set(0, 4.55, 6 - i * (lite ? 11 : 5.6));
    scene.add(pl);
  }
  const desk = new THREE.SpotLight(0xfff6e6, 9, 7, 0.7, 0.7, 1.6);
  desk.position.set(0.4, 3.4, -8.6); desk.target.position.set(0, 0.95, -10.4);
  scene.add(desk, desk.target);
  const key = new THREE.SpotLight(0xfff0d6, 12, 18, 0.55, 0.85, 1.5);
  key.position.set(0.2, 5.0, -9.6);
  key.target.position.set(0.1, 0.9, -10.4);
  key.castShadow = !lite;
  key.shadow.mapSize.set(lite ? 512 : 2048, lite ? 512 : 2048);
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);

  // wall washes aimed straight at the ivory walls
  for (const sgn of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const wash = new THREE.RectAreaLight(0xfff4e6, 2.5, 1.8, 11.0);
      wash.position.set(sgn * 2.6, 3.4, -2 - i * 16);
      wash.lookAt(sgn * 4.6, 2.0, -2 - i * 16);
      scene.add(wash);
    }
  }
  const topFill = new THREE.DirectionalLight(0xc8dbee, 0.55);
  topFill.position.set(0, 8, -6); scene.add(topFill);

  // post chain: bloom, depth of field, motion blur, colour grade, AA
  const composer = new EffectComposer(renderer);
  composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  // Bloom runs at half resolution on the phone: it is a soft glow, nobody can
  // see the missing pixels, and it is a quarter of the fill.
  const bloomScale = lite ? 0.5 : 1;
  const bloomSize = () => new THREE.Vector2(Math.max(1, Math.round(W * bloomScale)), Math.max(1, Math.round(H * bloomScale)));
  const bloom = new UnrealBloomPass(bloomSize(), 0.12, 0.7, 1.0);
  composer.addPass(bloom);
  const bokeh = lite ? null : new BokehPass(scene, camera, { focus: 6.0, aperture: 0.00007, maxblur: 0.0032 });
  if (bokeh) composer.addPass(bokeh);
  const after = lite ? null : new AfterimagePass(0.42);
  if (after) composer.addPass(after);
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  const fxaa = new ShaderPass(FXAAShader);
  fxaa.material.uniforms.resolution.value.set(1 / W, 1 / H);
  composer.addPass(fxaa);

  function render(progress, time = 0) {
    const s = samplePath(progress);
    const portrait = W / H < 1;
    let px = s.pos[0], py = s.pos[1], pz = s.pos[2];
    let lx = s.look[0], ly = s.look[1], lz = s.look[2];
    if (portrait) {
      // Portrait: fov is vertical, so the horizontal field collapses. Pull the
      // camera back, cut the lateral sway and lift the subject into the upper
      // half so the chapter card never sits on top of the thing being shown.
      px *= 0.35; lx *= 0.35; ly -= 0.30;
      const dx = px - lx, dy = py - ly, dz = pz - lz;
      const d = Math.hypot(dx, dy, dz) || 1;
      const k = 1.2;
      px += (dx / d) * d * k; py += (dy / d) * d * k; pz += (dz / d) * d * k;
      // stay inside the room: never back through the entry wall, and past the
      // report panels once the walk reaches the finale
      pz = progress > 0.82 ? Math.min(pz, -35.2) : Math.min(pz, 9.0);
    }
    camera.position.set(px, py, pz);
    camera.lookAt(lx, ly, lz);
    camera.fov = portrait ? 62 : s.fov;
    camera.updateProjectionMatrix();
    for (const sh of shafts) sh.material.uniforms.uTime.value = time;
    particles.uniforms.uTime.value = time;
    grade.uniforms.uTime.value = time;
    const focusDist = camera.position.distanceTo(new THREE.Vector3(s.look[0], s.look[1], s.look[2]));
    if (bokeh) bokeh.uniforms.focus.value = focusDist;
    composer.render();
  }
  function resize(w, h) {
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    if (bloomScale !== 1) bloom.setSize(Math.max(1, Math.round(w * bloomScale)), Math.max(1, Math.round(h * bloomScale)));
    camera.aspect = w / h; camera.updateProjectionMatrix();
    fxaa.material.uniforms.resolution.value.set(1 / w, 1 / h);
  }
  return { render, resize, renderer, scene, camera };
}

// ---------------- dressed chapters ----------------
function chapterArtefacts(scene, M, z = -17.0) {
  const g = new THREE.Group(); g.position.set(0, 0, z);
  const plinthGeo = new THREE.BoxGeometry(0.74, 1.0, 0.74);
  const caseGeo = new THREE.BoxGeometry(0.66, 0.74, 0.66);
  const labelTex = etchedPanel(hexLines(5, 21), { w: 256, h: 128, size: 14, fg: '#0b1017', bg: '#e7dfcd' });
  const objMat = new THREE.MeshPhysicalMaterial({ color: 0x707d8b, metalness: 0.8, roughness: 0.24, envMapIntensity: 1.5 });
  const objMat2 = new THREE.MeshPhysicalMaterial({ color: 0x2c3540, metalness: 0.45, roughness: 0.28, clearcoat: 1, envMapIntensity: 1.4 });
  const layouts = [
    [-1.95, 0.0], [0.0, -0.15], [1.95, 0.0],
    [-1.95, -2.1], [0.0, -1.95], [1.95, -2.1],
  ];
  layouts.forEach(([x, zz], i) => {
    const plinth = new THREE.Mesh(plinthGeo, M.ivoryMat);
    plinth.position.set(x, 0.5, zz); plinth.castShadow = true; plinth.receiveShadow = true; g.add(plinth);
    const kase = new THREE.Mesh(caseGeo, M.vitrine);
    kase.position.set(x, 1.37, zz); g.add(kase);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.006, 8, 40), M.emissiveMat(GOLD_LIGHT, 1.1));
    halo.rotation.x = Math.PI / 2; halo.position.set(x, 1.02, zz); g.add(halo);
    const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.74, 0.012), M.goldMat, 4);
    const mb = new THREE.Matrix4();
    [[-0.33, -0.33], [0.33, -0.33], [-0.33, 0.33], [0.33, 0.33]].forEach(([dx, dz], bi) => {
      mb.makeTranslation(x + dx, 1.37, zz + dz); bars.setMatrixAt(bi, mb);
    });
    g.add(bars);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.15),
      new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.9, metalness: 0 }));
    label.position.set(x, 0.72, zz + 0.376); g.add(label);
    // the artefact itself: drive, phone, SD, laptop, camera, USB
    let obj;
    if (i === 0) { obj = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.032, 0.12), objMat); }
    else if (i === 1) { obj = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.012), objMat2); }
    else if (i === 2) { obj = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.005), objMat); }
    else if (i === 3) { obj = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.022, 0.21), objMat2); }
    else if (i === 4) {
      obj = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.075), objMat2); obj.add(body);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 20), objMat);
      lens.rotation.x = Math.PI / 2; lens.position.z = 0.06; obj.add(lens);
    } else { obj = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.014, 0.022), objMat); }
    obj.position.set(x, 1.16, zz); obj.rotation.y = 0.4 + i * 0.5;
    obj.traverse(o => { if (o.isMesh) o.castShadow = true; });
    obj.castShadow = true; g.add(obj);
  });
  // two spotlight pools so each row of cases reads
  for (const [x, zz] of layouts) {
    const l = new THREE.PointLight(0xfff2de, 1.1, 1.7, 2);
    l.position.set(x, 1.66, zz); g.add(l);
  }
  scene.add(g);
}

function chapterTimeline(scene, M, z = -23.6, W = 4.6) {
  const g = new THREE.Group(); g.position.set(0, 0, z);
  const side = -1;
  const n = 6;
  const plateGeo = new THREE.BoxGeometry(0.06, 0.88, 1.55);
  const plateMat = new THREE.MeshStandardMaterial({
    map: etchedPanel(hexLines(7, 61), { w: 512, h: 256, size: 22, fg: '#161d2a', bg: '#ece6d8' }),
    color: 0xffffff, roughness: 0.72, metalness: 0.0,
  });
  const plates = new THREE.InstancedMesh(plateGeo, plateMat, n);
  const frames = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.024, 1.60), M.emissiveMat(GOLD_LIGHT, 0.9), n * 2);
  const m4 = new THREE.Matrix4();
  const zs = [];
  for (let i = 0; i < n; i++) {
    const zz = 4.0 - i * 1.72;
    zs.push(zz);
    const y = 1.5 + Math.sin(i * 0.6) * 0.22;
    m4.makeTranslation(side * (W - 0.16), y, zz); plates.setMatrixAt(i, m4);
    m4.makeTranslation(side * (W - 0.13), y + 0.46, zz); frames.setMatrixAt(i * 2, m4);
    m4.makeTranslation(side * (W - 0.13), y - 0.46, zz); frames.setMatrixAt(i * 2 + 1, m4);
  }
  g.add(plates, frames);
  // the light band that ties the plates together
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.014, 11.6), M.emissiveMat(GOLD_LIGHT, 1.3));
  band.position.set(side * (W - 0.1), 0.98, -1.6); g.add(band);
  const wash = new THREE.PointLight(0xfff8f0, 2.0, 12, 2);
  wash.position.set(side * (W - 1.5), 3.5, -1.8); g.add(wash);
  for (const zz of [2.2, -3.0, -8.2]) {
    const l = new THREE.PointLight(0xfff6ec, 6.0, 9.0, 2);
    l.position.set(side * (W - 1.15), 2.15, zz); g.add(l);
  }
  scene.add(g);
}

function chapterNetwork(scene, M, z = -29.6) {
  const g = new THREE.Group(); g.position.set(0, 0, z);
  const N = 84;
  const nodes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.022, 1), M.emissiveMat(GOLD_LIGHT, 0.5), N);
  const m4 = new THREE.Matrix4();
  const pts = [];
  for (let i = 0; i < N; i++) {
    const ring = i % 3;
    const a = (i / N) * Math.PI * 2 * 3 + ring * 0.7;
    const r = 0.55 + ring * 0.62;
    const x = Math.cos(a) * r;
    const y = 1.55 + Math.sin(a * 1.6) * 0.55 * (1 - ring * 0.15);
    const zz = Math.sin(a) * r * 0.62;
    pts.push(new THREE.Vector3(x, y, zz));
    m4.makeTranslation(x, y, zz); nodes.setMatrixAt(i, m4);
  }
  g.add(nodes);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 2), M.emissiveMat(0xfff0d0, 2.2));
  core.position.set(0, 1.55, 0); g.add(core);
  const segs = [];
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const d = pts[i].distanceTo(pts[j]);
      if (d < 0.62) segs.push(pts[i], pts[j]);
      if (i === j - 1 && d < 1.4) segs.push(pts[i], pts[j]);
    }
    if (i % 3 === 0) segs.push(new THREE.Vector3(0, 1.55, 0), pts[i]);
  }
  const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(segs), new THREE.LineBasicMaterial({
    color: new THREE.Color(0xd6b068), transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  g.add(lines);
  const glow = new THREE.PointLight(0xffe6bd, 2.0, 5.5, 2);
  glow.position.set(0, 1.55, 0); g.add(glow);
  scene.add(g);
}

function chapterReport(scene, M, z = -34.6) {
  const g = new THREE.Group(); g.position.set(0, 0, z);
  const panelMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b2532, metalness: 0.15, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.06,
    transparent: false, opacity: 1.0, envMapIntensity: 1.4,
  });
  const geo = new THREE.PlaneGeometry(0.66, 0.92);
  const n = 6;
  const edges = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.014, 0.014), M.emissiveMat(GOLD_LIGHT, 1.1), n * 2);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2);
    const x = t * 0.78;
    const y = 1.42 + Math.sin(i * 0.9) * 0.16;
    const zz = (i % 2 ? 0.3 : -0.15) - Math.abs(t) * 0.22;
    const p = new THREE.Mesh(geo, panelMat);
    p.position.set(x, y, zz); p.rotation.y = -t * 0.13; g.add(p);
    const txt = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.76), new THREE.MeshStandardMaterial({
      color: 0x000000, emissive: new THREE.Color(0xd6e4f2), emissiveIntensity: 0.95,
      alphaMap: etchedPanel(hexLines(18, 51 + i), { w: 256, h: 360, size: 11 }),
      transparent: true, opacity: 0.55, depthWrite: false,
    }));
    txt.position.set(x, y, zz + 0.012); txt.rotation.y = -t * 0.13; g.add(txt);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.88), new THREE.MeshStandardMaterial({
      color: 0x0b1119, emissive: new THREE.Color(0xf6efdf), emissiveIntensity: 0.28, roughness: 1,
    }));
    back.position.set(x, y, zz - 0.03); back.rotation.y = -t * 0.13; g.add(back);
    m4.makeTranslation(x, y + 0.46, zz); edges.setMatrixAt(i * 2, m4);
    m4.makeTranslation(x, y - 0.46, zz); edges.setMatrixAt(i * 2 + 1, m4);
  }
  g.add(edges);
  const panelLight = new THREE.PointLight(0xdce9f6, 1.5, 7, 2);
  panelLight.position.set(0, 1.6, 1.6); g.add(panelLight);
  // signing desk with a lit tablet
  const desk = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.55), M.ivoryMat);
  desk.position.set(0, 0.92, -1.4); desk.castShadow = true; g.add(desk);
  for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 12), M.goldMat);
    leg.position.set(sx * 0.52, 0.45, -1.4); g.add(leg);
  }
  const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x0a1018, emissive: new THREE.Color(0x9fc0e0), emissiveIntensity: 0.9, roughness: 0.3 }));
  tablet.position.set(0, 0.955, -1.38); tablet.rotation.x = -0.08; g.add(tablet);
  scene.add(g);
}

function chapterFinale(scene, M, z = -40.2, W = 4.6) {
  const g = new THREE.Group(); g.position.set(0, 0, z);
  // dais with a gold ring inlay
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.18, 64), M.ivoryMat);
  dais.position.y = 0.09; dais.receiveShadow = true; dais.castShadow = true; g.add(dais);
  for (const r of [1.1, 1.9, 2.5]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 8, 96), M.emissiveMat(GOLD_LIGHT, 1.2));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.19; g.add(ring);
  }
  // centrepiece: the record itself - a standing sheet of etched glass in a gold
  // frame, canted toward the walk, with a second record behind it for depth. The
  // card below is the same document, so the ending hands over instead of cutting.
  const SC = 1.32;                       // sheet scale: it has to hold the desktop frame
  const HALF = 1.1 * SC;
  const ledger = new THREE.Group();
  ledger.position.set(0, 0.2 + HALF, 0); ledger.rotation.y = -0.5; ledger.scale.setScalar(SC);
  const goldSheet = new THREE.MeshPhysicalMaterial({ color: 0xe2c184, metalness: 0.95, roughness: 0.3, envMapIntensity: 2.0, clearcoat: 0.5 });
  for (const [dz, sc, op] of [[-0.16, 0.94, 0.5], [0, 1, 0.95]]) {
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.16 * sc, 2.2 * sc), new THREE.MeshStandardMaterial({
      color: 0x0a1018, emissive: new THREE.Color(0xf4e8cc), emissiveIntensity: 1.25,
      alphaMap: etchedPanel(hexLines(20, 91 + Math.round(dz * 100)), { w: 128, h: 512, size: 9 }),
      transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide,
    }));
    paper.position.z = dz; ledger.add(paper);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.2 * sc, 2.24 * sc, 0.05), new THREE.MeshPhysicalMaterial({
      color: 0x0e151e, metalness: 0.35, roughness: 0.3, envMapIntensity: 1.3, transparent: true, opacity: 0.72,
    }));
    slab.position.z = dz - 0.03; ledger.add(slab);
    for (const [w, h, y, x] of [[1.26 * sc, 0.03, 1.12 * sc, 0], [1.26 * sc, 0.03, -1.12 * sc, 0], [0.03, 2.26 * sc, 0, -0.62 * sc], [0.03, 2.26 * sc, 0, 0.62 * sc]]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), goldSheet);
      bar.position.set(x, y, dz); ledger.add(bar);
    }
  }
  // a low ivory pedestal with a gold rim: the sheet stands on something, and the
  // base does not compete with the record for attention
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.1, 6), M.ivoryMat);
  foot.position.set(0, -1.06, 0); foot.castShadow = true; foot.receiveShadow = true; ledger.add(foot);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.008, 8, 48), M.emissiveMat(GOLD_LIGHT, 1.0));
  rim.rotation.x = Math.PI / 2; rim.position.set(0, -1.0, 0); ledger.add(rim);
  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.06), goldSheet);
  stem.position.set(0, -0.96, 0); ledger.add(stem);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.26, 0.07), M.emissiveMat(GOLD_LIGHT, 1.0));
  spine.position.set(-0.64, 0, 0.03); ledger.add(spine);
  g.add(ledger);
  // base fill: spread wide and lifted off the dais, so it reads as spill from the
  // record rather than a lamp under the floor
  const base = new THREE.PointLight(0xfff4e2, 0.55, 7.0, 1.6);
  base.position.set(0, 1.0, 1.15); g.add(base);
  const obLight = new THREE.PointLight(0xfff2dc, 1.8, 7, 2);
  obLight.position.set(0, 3.0, 1.6); g.add(obLight);
  for (const sx of [-1, 1]) {
    const rim = new THREE.PointLight(0xfff8ee, 3.0, 9, 2);
    rim.position.set(sx * 2.2, 2.4, 2.2); g.add(rim);
  }
  const fill = new THREE.PointLight(0xfff6ea, 3.4, 16, 2);
  fill.position.set(0, 4.4, -3.2); g.add(fill);
  // light well from above
  const well = makeShaft(new THREE.Vector3(0, 2.4, 0), { rTop: 0.5, rBottom: 2.4, h: 4.6, opacity: 0.07 });
  g.add(well);
  const beamLight = new THREE.SpotLight(0xfff2dc, 11, 14, 0.88, 0.95, 1.2);
  beamLight.position.set(0, 5.0, 0); beamLight.target.position.set(0, 0, 0);
  g.add(beamLight, beamLight.target);
  // a low parapet framing the drop, so the ending reads as a place
  for (const sx of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.95, 3.4), M.ivoryMat);
    rail.position.set(sx * 2.9, 0.47, 0.6); rail.castShadow = true; g.add(rail);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 3.5), M.goldMat);
    cap.position.set(sx * 2.9, 0.96, 0.6); g.add(cap);
  }
  scene.add(g);
}
