// ── Three.js core: scene, camera, renderer, controls, helpers ──
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export let scene, camera, renderer, controls, clock;
export let nodeGroup, edgeGroup, labelGroup, auxGroup;
export let currentTheme = 'dark';

export function initEngine(container) {
  clock = new THREE.Clock();
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.set(0, 80, 150);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'default' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 10;
  controls.maxDistance = 400;

  nodeGroup = new THREE.Group();
  edgeGroup = new THREE.Group();
  labelGroup = new THREE.Group();
  auxGroup = new THREE.Group();
  scene.add(auxGroup);
  scene.add(edgeGroup);
  scene.add(nodeGroup);
  scene.add(labelGroup);

  applyTheme('dark');
  window.addEventListener('resize', onResize);
}

export function applyTheme(theme) {
  currentTheme = theme;
  const dark = theme === 'dark';
  scene.background = new THREE.Color(dark ? 0x0f1824 : 0xdce3ed);
  scene.fog = new THREE.FogExp2(dark ? 0x0f1824 : 0xdce3ed, 0.001);

  scene.children.filter(c => c.isLight).forEach(c => scene.remove(c));
  if (dark) {
    scene.add(new THREE.AmbientLight(0x8898b8, 1.0));
    scene.add(new THREE.HemisphereLight(0x6080c0, 0x203040, 0.7));
    const d1 = new THREE.DirectionalLight(0xffffff, 0.8); d1.position.set(80, 120, 60); scene.add(d1);
    const d2 = new THREE.DirectionalLight(0x5878b0, 0.3); d2.position.set(-60, -40, -80); scene.add(d2);
  } else {
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc8d0e0, 0.5));
    const d1 = new THREE.DirectionalLight(0xffffff, 0.8); d1.position.set(80, 120, 60); scene.add(d1);
    const d2 = new THREE.DirectionalLight(0x90a0c0, 0.3); d2.position.set(-40, 80, -60); scene.add(d2);
  }
}

export function clearAllGroups() {
  [nodeGroup, edgeGroup, labelGroup, auxGroup].forEach(clearGroup);
}

export function clearGroup(g) {
  while (g.children.length) {
    const c = g.children[0]; g.remove(c);
    if (c.geometry) c.geometry.dispose();
    if (c.material) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
  }
}

export function makeLabel(text, color, opts = {}) {
  const w = opts.width || 512, h = opts.height || 64;
  const font = opts.font || '22px';
  const dark = currentTheme === 'dark';
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = w; canvas.height = h;
  ctx.font = font + ' Segoe UI, system-ui, sans-serif';
  ctx.fillStyle = color;
  ctx.textAlign = opts.align || 'center';
  ctx.shadowColor = dark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 4;
  ctx.fillText(text, opts.align === 'left' ? 20 : w / 2, h * 0.7);
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: opts.opacity || 0.9, depthWrite: false, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(opts.scaleX || 18, opts.scaleY || 2.2, 1);
  return sprite;
}

// Standard small node
export function createNodeMesh(color, pos, radius = 1.1) {
  const dark = currentTheme === 'dark';
  const c = new THREE.Color(color);
  const geo = new THREE.SphereGeometry(radius, 16, 16);
  const mat = new THREE.MeshPhongMaterial({
    color: dark ? c : c.clone().offsetHSL(0, 0.1, -0.15),
    emissive: c, emissiveIntensity: dark ? 0.35 : 0.25,
    shininess: 80, transparent: true, opacity: 0.92,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(pos);

  const gg = new THREE.SphereGeometry(radius * 1.7, 10, 10);
  const gm = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: dark ? 0.08 : 0.06, depthWrite: false });
  const glow = new THREE.Mesh(gg, gm);
  glow.position.copy(pos);
  mesh.userData.glow = glow;
  return { mesh, glow };
}

// Big container node (for processes) — translucent bubble
export function createContainerMesh(color, pos, radius) {
  const dark = currentTheme === 'dark';
  const c = new THREE.Color(color);

  // Outer shell
  const geo = new THREE.SphereGeometry(radius, 24, 24);
  const mat = new THREE.MeshPhongMaterial({
    color: dark ? c : c.clone().offsetHSL(0, 0.05, -0.1),
    emissive: c, emissiveIntensity: dark ? 0.15 : 0.1,
    shininess: 40, transparent: true, opacity: dark ? 0.12 : 0.15,
    side: THREE.FrontSide, depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(pos);

  // Wire overlay
  const wireGeo = new THREE.SphereGeometry(radius * 1.01, 16, 16);
  const wireMat = new THREE.MeshBasicMaterial({
    color: c, transparent: true, opacity: dark ? 0.08 : 0.1, wireframe: true, depthWrite: false,
  });
  const wire = new THREE.Mesh(wireGeo, wireMat);
  wire.position.copy(pos);

  // Glow
  const glowGeo = new THREE.SphereGeometry(radius * 1.3, 12, 12);
  const glowMat = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: dark ? 0.04 : 0.03, depthWrite: false });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.position.copy(pos);

  mesh.userData.glow = glow;
  mesh.userData.wire = wire;
  return { mesh, wire, glow };
}

// Circular disc layer plane
export function createLayerDisc(color, pos, radius, opacity) {
  const dark = currentTheme === 'dark';
  const geo = new THREE.CircleGeometry(radius, 48);
  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color), transparent: true,
    opacity: opacity || (dark ? 0.035 : 0.055),
    side: THREE.DoubleSide, depthWrite: false,
  });
  const disc = new THREE.Mesh(geo, mat);
  disc.position.copy(pos);
  disc.rotation.x = -Math.PI / 2;

  // Subtle ring edge
  const ringGeo = new THREE.RingGeometry(radius - 0.3, radius, 48);
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color), transparent: true,
    opacity: dark ? 0.1 : 0.12, side: THREE.DoubleSide, depthWrite: false,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.copy(pos);
  ring.rotation.x = -Math.PI / 2;

  return { disc, ring };
}

export function createEdgeCurve(srcPos, tgtPos, color, opacity = 0.2) {
  const mid = new THREE.Vector3().addVectors(srcPos, tgtPos).multiplyScalar(0.5);
  mid.y += 1.5 + Math.random() * 1;
  const curve = new THREE.QuadraticBezierCurve3(srcPos.clone(), mid, tgtPos.clone());
  const pts = curve.getPoints(14);
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity });
  return new THREE.Line(geo, mat);
}

export function flyTo(target, distance) {
  const start = camera.position.clone();
  const dir = new THREE.Vector3().subVectors(camera.position, target).normalize();
  const end = target.clone().add(dir.multiplyScalar(distance));
  const st = controls.target.clone();
  let t = 0;
  const fly = () => {
    t += 0.035;
    if (t >= 1) { camera.position.copy(end); controls.target.copy(target); controls.update(); return; }
    const ease = t * t * (3 - 2 * t);
    camera.position.lerpVectors(start, end, ease);
    controls.target.lerpVectors(st, target, ease);
    controls.update();
    requestAnimationFrame(fly);
  };
  fly();
}

export function flowParticle(from, to) {
  const g = new THREE.SphereGeometry(0.4, 6, 6);
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1 });
  const p = new THREE.Mesh(g, m);
  p.position.copy(from); scene.add(p);
  let t = 0;
  const mv = () => {
    t += 0.04;
    if (t >= 1) { scene.remove(p); g.dispose(); m.dispose(); return; }
    p.position.lerpVectors(from, to, t);
    m.opacity = 1 - t * 0.5;
    p.scale.setScalar(1 + t);
    requestAnimationFrame(mv);
  };
  mv();
}

export function animate(callback) {
  const loop = () => {
    requestAnimationFrame(loop);
    callback(clock.getElapsedTime());
    controls.update();
    renderer.render(scene, camera);
  };
  loop();
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
