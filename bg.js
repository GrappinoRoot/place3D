import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

// ─── Setup ──────────────────────────────────────────────────────
const canvas = document.getElementById('bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); // cap for performance
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x0b0f1a);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b0f1a, 0.025);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 5, 5);
camera.lookAt(0, 0, -1);

// ─── Lights ─────────────────────────────────────────────────────
scene.add(new THREE.AmbientLight(0x334466, 0.8));

const pointLight = new THREE.PointLight(0x6c5ce7, 2, 60);
pointLight.position.set(3, 1, 5);
scene.add(pointLight);

// ─── Hollow boxes ───────────────────────────────────────────────
const TUNNEL_LENGTH = 160;      // how far ahead boxes spawn
const BOX_COUNT = 220;
const SPEED = 13;

// palette matching the video vibe but tuned for dark background
const COLORS = [
  0xc44569, // rosa
  0x6c5ce7, // viola
  0xe17055, // arancio
  0x546de5, // blu
  0xf78fb3, // rosa chiaro
  0x574b90, // viola scuro
];

// each box is an EdgesGeometry → LineSegments (wireframe look, hollow inside)
const boxes = [];

function randomBox() {
  const w = 1 + Math.random() * 4;
  const h = 1 + Math.random() * 4;
  const d = 1 + Math.random() * 6;
  return new THREE.BoxGeometry(w, h, d);
}

function spawnBox(z) {
  const geo = randomBox();
  const edges = new THREE.EdgesGeometry(geo);
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.2 + Math.random() * 0.4 });
  const line = new THREE.LineSegments(edges, mat);

  // spread around the tunnel
  const spread = 14;
  line.position.set(
    (Math.random() - 0.5) * spread,
    (Math.random() - 0.5) * spread,
    -(Math.random() * TUNNEL_LENGTH + 10)
  );

  // random rotation
  line.rotation.set(
    Math.random() * Math.PI,
    Math.random() * Math.PI,
    Math.random() * Math.PI
  );

  // store spin speeds
  line.userData = {
    rx: (Math.random() - 0.5) * 0.3,
    ry: (Math.random() - 0.5) * 0.3,
    rz: (Math.random() - 0.5) * 0.1,
    baseGeo: geo,
  };

  scene.add(line);
  boxes.push(line);
}

// initial fill
for (let i = 0; i < BOX_COUNT; i++) {
  spawnBox();
}

// ─── Animate ────────────────────────────────────────────────────
const clock = new THREE.Clock();

function recycle(box) {
  // move back to the far end
  const spread = 14;
  box.position.z = -(TUNNEL_LENGTH * 0.8 + Math.random() * TUNNEL_LENGTH * 0.2);
  box.position.x = (Math.random() - 0.5) * spread;
  box.position.y = (Math.random() - 0.5) * spread;

  // new shape
  box.userData.baseGeo.dispose();
  box.geometry.dispose();
  const newGeo = randomBox();
  box.geometry = new THREE.EdgesGeometry(newGeo);
  box.userData.baseGeo = newGeo;

  // new color
  box.material.color.setHex(COLORS[Math.floor(Math.random() * COLORS.length)]);
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);

  // move all boxes toward camera (simulates camera flying forward)
  for (const box of boxes) {
    box.position.z += SPEED * dt;
    box.rotation.x += box.userData.rx * dt;
    box.rotation.y += box.userData.ry * dt;
    box.rotation.z += box.userData.rz * dt;

    // recycle when behind camera
    if (box.position.z > 15) {
      recycle(box);
    }
  }

  // gentle camera sway
  const t = clock.getElapsedTime();
  camera.position.x = Math.sin(t * 0.15) * 1.2;
  camera.position.y = Math.cos(t * 0.12) * 0.8;
  camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, -20);

  // move point light with camera
  pointLight.position.copy(camera.position);

  renderer.render(scene, camera);
}

animate();

// ─── Resize ─────────────────────────────────────────────────────
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
