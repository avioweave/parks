// AvioWeave Parks demo. window.demo exposes a small API for the headless tests and screenshots.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { VERSION, CATALOG, TYPE_KEYS, generateProp, propStats } from './src/index.js';

const $ = (id) => document.getElementById(id);
const canvas = $('scene');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
} catch (e) { $('scene').hidden = true; document.querySelector('.nogl').hidden = false; throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = false;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.3, 2000);
camera.position.set(14, 9, 16);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 1.5, 0);
controls.enableDamping = false;
controls.maxPolarAngle = Math.PI * 0.495;

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xfff4e0, 2.6);
sun.position.set(20, 30, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.12;
sun.shadow.camera.left = -40; sun.shadow.camera.right = 40; sun.shadow.camera.top = 40; sun.shadow.camera.bottom = -40;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xbcd6ff, 0x5a5040, 0.9);
scene.add(hemi);
const groundMat = new THREE.MeshStandardMaterial({ color: 0x6f8a52, roughness: 0.95 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), groundMat);
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true;
scene.add(ground);

const content = new THREE.Group();
scene.add(content);

for (const k of TYPE_KEYS) { const o = document.createElement('option'); o.value = k; o.textContent = CATALOG[k].label; $('type').append(o); }
$('type').value = 'playground_wood';

const state = { view: 'single', type: 'playground_wood', seed: 7 };
function readUI() { state.view = $('viewSel').value; state.type = $('type').value; state.seed = Number($('seed').value) || 0; }
function writeUI() { $('viewSel').value = state.view; $('type').value = state.type; $('seed').value = state.seed; }

function clear() { content.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); content.clear(); }

let lastStats = { triangles: 0 };
function frameCamera(bb, centerX = 0) {
  const [w, h, d] = bb;
  const vHalf = THREE.MathUtils.degToRad(camera.fov / 2);
  const hHalf = Math.atan(Math.tan(vHalf) * camera.aspect);
  const horiz = Math.sqrt(w * w + d * d) * 0.75; // 0.75: a 3/4-angle view doesn't need the full diagonal
  const distV = (h / 2) / Math.tan(vHalf);
  const distH = (horiz / 2) / Math.tan(hHalf);
  const dist = Math.max(distV, distH, 3) * 1.25 + 1;
  const targetY = h / 2;
  const elevAngle = THREE.MathUtils.degToRad(28), az = THREE.MathUtils.degToRad(42);
  camera.position.set(centerX + dist * Math.cos(elevAngle) * Math.sin(az), targetY + dist * Math.sin(elevAngle), dist * Math.cos(elevAngle) * Math.cos(az));
  controls.target.set(centerX, targetY, 0);
  camera.lookAt(controls.target);
  camera.near = Math.max(0.1, dist / 300);
  camera.far = dist * 50;
  camera.updateProjectionMatrix();
}
function build() {
  clear();
  renderer.info.reset();
  if (state.view === 'catalog') {
    let x = 0; let total = 0; let maxH = 0; let maxD = 0;
    for (const t of TYPE_KEYS) {
      const g = generateProp({ type: t, seed: state.seed });
      const bb = propStats(g);
      g.position.set(x - bb.min[0], 0, 0);
      content.add(g);
      shadowsOn(g);
      x += bb.size[0] + 4;
      total += bb.triangles;
      maxH = Math.max(maxH, bb.size[1]); maxD = Math.max(maxD, bb.size[2]);
    }
    lastStats = { triangles: total };
    frameCamera([x, maxH, maxD], x / 2);
  } else {
    const g = generateProp({ type: state.type, seed: state.seed });
    const bb = propStats(g);
    g.position.set(-(bb.min[0] + bb.size[0] / 2), 0, -(bb.min[2] + bb.size[2] / 2));
    content.add(g);
    shadowsOn(g);
    lastStats = propStats(g);
    frameCamera(bb.size);
  }
  $('specOut').textContent = JSON.stringify({ version: VERSION, view: state.view, type: state.type, seed: state.seed, ...lastStats }, null, 1);
}
function shadowsOn(obj) { obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }

function resize() {
  const r = canvas.parentElement.getBoundingClientRect();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(r.width, r.height, false);
  camera.aspect = r.width / r.height;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas.parentElement);
resize();

let paused = false;
function render() {
  const info = renderer.info;
  $('stats').textContent = `tris ${Math.round(lastStats.triangles)}  draws ${info.render.calls}`;
  renderer.render(scene, camera);
}
function tick() { if (!paused) render(); requestAnimationFrame(tick); }
requestAnimationFrame(tick);

$('viewSel').addEventListener('change', () => { readUI(); build(); });
$('type').addEventListener('change', () => { readUI(); build(); });
$('seed').addEventListener('change', () => { readUI(); build(); });
$('randomize').addEventListener('click', () => { state.seed = Math.floor(Math.random() * 1e6); writeUI(); build(); });

build();

// ------------------------------------------------------------------ headless test/demo API
window.demo = {
  renderer, scene, camera, controls,
  types: TYPE_KEYS,
  pause() { paused = true; },
  resume() { paused = false; },
  render,
  set(partial) { Object.assign(state, partial); writeUI(); build(); },
  info() { return { triangles: lastStats.triangles, calls: renderer.info.render.calls }; },
  gpu() {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    return dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  },
  look(pos, target) { camera.position.set(...pos); controls.target.set(...target); camera.lookAt(controls.target); },
};
