import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0e1a);
scene.fog = new THREE.Fog(0x0a0e1a, 15, 50);

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 8, 16);
camera.lookAt(0, 2, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight(0x404060, 0.6));
const dir = new THREE.DirectionalLight(0xffeedd, 1.5);
dir.position.set(5, 10, 7);
scene.add(dir);
const rim = new THREE.DirectionalLight(0x4466ff, 0.8);
rim.position.set(-5, 5, -5);
scene.add(rim);
const point = new THREE.PointLight(0xff8800, 1.5, 20);
point.position.set(0, 6, 0);
scene.add(point);

// Ground
const ground = new THREE.Mesh(
  new THREE.CircleGeometry(8, 32),
  new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.8 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.5;
scene.add(ground);

// Character group
const char = new THREE.Group();

// Body (armor)
const body = new THREE.Mesh(
  new THREE.CylinderGeometry(0.6, 0.8, 2.2, 8),
  new THREE.MeshStandardMaterial({ color: 0x3a3a5c, metalness: 0.7, roughness: 0.3 })
);
body.position.y = 1.6;
char.add(body);

// Chest plate
const chest = new THREE.Mesh(
  new THREE.BoxGeometry(1.3, 1.2, 0.4),
  new THREE.MeshStandardMaterial({ color: 0x555577, metalness: 0.8, roughness: 0.2 })
);
chest.position.set(0, 2.0, 0.3);
char.add(chest);

// Head
const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xd4a574, roughness: 0.6 })
);
head.position.y = 3.2;
char.add(head);

// Helmet
const helmet = new THREE.Mesh(
  new THREE.SphereGeometry(0.55, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0x444466, metalness: 0.9, roughness: 0.1 })
);
helmet.position.y = 3.25;
char.add(helmet);

// Visor
const visor = new THREE.Mesh(
  new THREE.BoxGeometry(0.7, 0.15, 0.3),
  new THREE.MeshStandardMaterial({ color: 0x222233, metalness: 0.9, roughness: 0.1 })
);
visor.position.set(0, 3.1, 0.4);
char.add(visor);

// Eyes (glowing)
const eyeMat = new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00ff88, emissiveIntensity: 2 });
const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeMat);
eyeL.position.set(-0.15, 3.15, 0.45);
char.add(eyeL);
const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeMat);
eyeR.position.set(0.15, 3.15, 0.45);
char.add(eyeR);

// Arms
const armGeo = new THREE.CylinderGeometry(0.15, 0.18, 1.6, 8);
const armMat = new THREE.MeshStandardMaterial({ color: 0x3a3a5c, metalness: 0.7, roughness: 0.3 });
const armL = new THREE.Mesh(armGeo, armMat);
armL.position.set(-0.9, 1.8, 0);
armL.rotation.z = 0.3;
char.add(armL);
const armR = new THREE.Mesh(armGeo, armMat);
armR.position.set(0.9, 1.8, 0);
armR.rotation.z = -0.3;
char.add(armR);

// Legs
const legGeo = new THREE.CylinderGeometry(0.2, 0.25, 1.4, 8);
const legMat = new THREE.MeshStandardMaterial({ color: 0x2a2a44, metalness: 0.6, roughness: 0.4 });
const legL = new THREE.Mesh(legGeo, legMat);
legL.position.set(-0.3, 0.2, 0);
char.add(legL);
const legR = new THREE.Mesh(legGeo, legMat);
legR.position.set(0.3, 0.2, 0);
char.add(legR);

// Sword (right hand)
const swordGroup = new THREE.Group();
const blade = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 2.2, 0.25),
  new THREE.MeshStandardMaterial({ color: 0xccccdd, metalness: 0.95, roughness: 0.05, emissive: 0x222244, emissiveIntensity: 0.3 })
);
blade.position.y = 1.1;
swordGroup.add(blade);
const guard = new THREE.Mesh(
  new THREE.BoxGeometry(0.6, 0.1, 0.15),
  new THREE.MeshStandardMaterial({ color: 0x886622, metalness: 0.8, roughness: 0.2 })
);
guard.position.y = 0;
swordGroup.add(guard);
const handle = new THREE.Mesh(
  new THREE.CylinderGeometry(0.06, 0.06, 0.4, 8),
  new THREE.MeshStandardMaterial({ color: 0x442200, roughness: 0.8 })
);
handle.position.y = -0.25;
swordGroup.add(handle);
swordGroup.position.set(1.1, 1.6, 0.3);
swordGroup.rotation.z = -0.4;
char.add(swordGroup);

// Cape
const capeGeo = new THREE.PlaneGeometry(1.8, 2.5, 8, 8);
const capeMat = new THREE.MeshStandardMaterial({
  color: 0x660022,
  side: THREE.DoubleSide,
  roughness: 0.7
});
const cape = new THREE.Mesh(capeGeo, capeMat);
cape.position.set(0, 2.0, -0.5);
cape.rotation.x = 0.1;
char.add(cape);

// Floating particles around character
const particleCount = 60;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 6;
  pPos[i * 3 + 1] = Math.random() * 4;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({ color: 0x00a8ff, size: 0.08, transparent: true, opacity: 0.7 });
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

scene.add(char);

const clock = new THREE.Clock();
function tic() {
  const t = clock.getElapsedTime();
  const dt = clock.getDelta();

  // Idle animation
  char.position.y = Math.sin(t * 1.5) * 0.08;
  char.rotation.y = Math.sin(t * 0.5) * 0.15;

  // Arm sway
  armL.rotation.x = Math.sin(t * 1.2) * 0.15;
  armR.rotation.x = -Math.sin(t * 1.2) * 0.15;

  // Cape wave
  const capePos = cape.geometry.attributes.position;
  for (let i = 0; i < capePos.count; i++) {
    const x = capePos.getX(i);
    const y = capePos.getY(i);
    capePos.setZ(i, Math.sin(x * 2 + t * 2) * 0.15 * (1 - (y + 1.25) / 2.5));
  }
  capePos.needsUpdate = true;

  // Sword glow pulse
  blade.material.emissiveIntensity = 0.3 + Math.sin(t * 3) * 0.2;

  // Particles orbit
  const pp = particles.geometry.attributes.position.array;
  for (let i = 0; i < particleCount; i++) {
    const angle = t * 0.3 + i * 0.5;
    pp[i * 3] = Math.cos(angle) * (2 + Math.sin(i) * 1.5);
    pp[i * 3 + 2] = Math.sin(angle) * (2 + Math.sin(i) * 1.5);
    pp[i * 3 + 1] = 1 + Math.sin(t * 0.8 + i) * 2;
  }
  particles.geometry.attributes.position.needsUpdate = true;

  // Camera orbit
  camera.position.x = Math.sin(t * 0.2) * 4;
  camera.position.z = 16 + Math.cos(t * 0.15) * 2;
  camera.lookAt(0, 2, 0);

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
  ground.geometry.dispose();
  ground.material.dispose();
  // dispose all meshes
  char.traverse(child => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
  });
  particles.geometry.dispose();
  particles.material.dispose();
});