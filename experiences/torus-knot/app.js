import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f1a);
scene.fog = new THREE.Fog(0x0b0f1a, 20, 60);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 8, 16);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dir = new THREE.DirectionalLight(0xffffff, 1.5);
dir.position.set(5, 10, 7);
scene.add(dir);

const point = new THREE.PointLight(0x00a8ff, 2, 30);
point.position.set(-5, 5, 5);
scene.add(point);

// Torus Knot
const knot = new THREE.Mesh(
  new THREE.TorusKnotGeometry(3, 1, 128, 32),
  new THREE.MeshStandardMaterial({ color: 0x00a878, metalness: 0.6, roughness: 0.2, emissive: 0x003d2a })
);
scene.add(knot);

// Orbiting spheres
const spheres = [];
for (let i = 0; i < 8; i++) {
  const s = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffcc00, emissive: 0x443300 })
  );
  s.userData.angle = (i / 8) * Math.PI * 2;
  s.userData.radius = 6;
  s.userData.speed = 0.5 + Math.random() * 0.5;
  scene.add(s);
  spheres.push(s);
}

const clock = new THREE.Clock();
function tic() {
  const t = clock.getElapsedTime();
  const dt = clock.getDelta();

  knot.rotation.x = t * 0.3;
  knot.rotation.y = t * 0.5;

  spheres.forEach(s => {
    s.userData.angle += s.userData.speed * dt;
    s.position.x = Math.cos(s.userData.angle) * s.userData.radius;
    s.position.z = Math.sin(s.userData.angle) * s.userData.radius;
    s.position.y = Math.sin(t * 2 + s.userData.angle) * 1.5;
  });

  point.position.x = Math.cos(t) * 8;
  point.position.z = Math.sin(t) * 8;

  camera.position.x = Math.sin(t * 0.2) * 3;
  camera.position.y = 8 + Math.sin(t * 0.3) * 2;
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
  knot.geometry.dispose();
  knot.material.dispose();
  spheres.forEach(s => { s.geometry.dispose(); s.material.dispose(); });
});
