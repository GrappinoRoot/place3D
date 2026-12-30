import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshNormalMaterial()
);
scene.add(mesh);

const clock = new THREE.Clock();
function tic() {
  const t = clock.getElapsedTime();
  mesh.rotation.x = t;
  mesh.rotation.y = t * 0.7;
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
  mesh.geometry.dispose();
  mesh.material.dispose();
});