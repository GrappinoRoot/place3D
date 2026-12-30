import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f1a);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 12, 20);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.3));
const dir = new THREE.DirectionalLight(0x00a8ff, 1.5);
dir.position.set(5, 10, 7);
scene.add(dir);

// Particle grid
const COUNT = 80;
const SPACING = 0.8;
const total = COUNT * COUNT;
const positions = new Float32Array(total * 3);
const colors = new Float32Array(total * 3);
const sizes = new Float32Array(total);

for (let i = 0; i < COUNT; i++) {
  for (let j = 0; j < COUNT; j++) {
    const idx = i * COUNT + j;
    positions[idx * 3] = (i - COUNT / 2) * SPACING;
    positions[idx * 3 + 1] = 0;
    positions[idx * 3 + 2] = (j - COUNT / 2) * SPACING;

    const dist = Math.sqrt(
      Math.pow(i - COUNT / 2, 2) + Math.pow(j - COUNT / 2, 2)
    ) / (COUNT / 2);
    colors[idx * 3] = 0.0 + dist * 0.2;
    colors[idx * 3 + 1] = 0.4 + (1 - dist) * 0.4;
    colors[idx * 3 + 2] = 0.8 + (1 - dist) * 0.2;
    sizes[idx] = 0.08 + (1 - dist) * 0.06;
  }
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const material = new THREE.PointsMaterial({
  size: 0.15,
  vertexColors: true,
  sizeAttenuation: true,
  transparent: true,
  opacity: 0.85
});

const points = new THREE.Points(geometry, material);
scene.add(points);

const clock = new THREE.Clock();
function tic() {
  const t = clock.getElapsedTime();

  const pos = geometry.attributes.position.array;
  for (let i = 0; i < COUNT; i++) {
    for (let j = 0; j < COUNT; j++) {
      const idx = i * COUNT + j;
      const x = (i - COUNT / 2) * SPACING;
      const z = (j - COUNT / 2) * SPACING;
      const wave1 = Math.sin(x * 0.3 + t * 1.2) * 2;
      const wave2 = Math.cos(z * 0.3 + t * 0.8) * 1.5;
      const wave3 = Math.sin((x + z) * 0.2 + t * 1.5) * 1;
      pos[idx * 3 + 1] = wave1 + wave2 + wave3;
    }
  }
  geometry.attributes.position.needsUpdate = true;

  camera.position.x = Math.sin(t * 0.15) * 5;
  camera.position.z = 20 + Math.cos(t * 0.1) * 3;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(tic);
}
requestAnimationFrame(tic);

function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
addEventListener('resize', onResize);

addEventListener('beforeunload', () => {
  renderer.dispose();
  geometry.dispose();
  material.dispose();
});
