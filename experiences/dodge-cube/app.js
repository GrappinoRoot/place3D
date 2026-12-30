import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f1a);
scene.fog = new THREE.Fog(0x0b0f1a, 20, 60);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 12, 18);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const dir = new THREE.DirectionalLight(0xffffff, 1.2);
dir.position.set(5, 10, 7);
scene.add(dir);

// Ground grid
const grid = new THREE.GridHelper(40, 40, 0x1a2238, 0x111827);
grid.position.y = -0.5;
scene.add(grid);

// Player
const player = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0x00a878, emissive: 0x003d2a })
);
player.position.set(0, 0.5, 0);
scene.add(player);

// State
let score = 0;
let speed = 8;
let gameOver = false;
let started = false;
let keys = {};
const obstacles = [];
const coins = [];
const SPAWN_INTERVAL = 0.6;
let spawnTimer = 0;

const hud = document.getElementById('hud');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('start-btn');

function spawnObstacle() {
  const geo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
  const mat = new THREE.MeshStandardMaterial({ color: 0xff4444, emissive: 0x440000 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set((Math.random() - 0.5) * 16, 0.6, -30);
  scene.add(mesh);
  obstacles.push(mesh);
}

function spawnCoin() {
  const geo = new THREE.SphereGeometry(0.4, 16, 16);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffcc00, emissive: 0x443300 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set((Math.random() - 0.5) * 16, 0.4, -30);
  scene.add(mesh);
  coins.push(mesh);
}

function resetGame() {
  score = 0;
  speed = 8;
  gameOver = false;
  spawnTimer = 0;
  player.position.x = 0;
  obstacles.forEach(o => scene.remove(o));
  coins.forEach(c => scene.remove(c));
  obstacles.length = 0;
  coins.length = 0;
  hud.textContent = 'Score: 0';
  overlay.classList.add('hidden');
  started = true;
}

function endGame() {
  gameOver = true;
  started = false;
  overlay.classList.remove('hidden');
  overlay.querySelector('h2').textContent = 'Game Over';
  overlay.querySelector('p').textContent = `Punteggio finale: ${score}. Premi "Ricomincia" per riprovare.`;
  startBtn.textContent = 'Ricomincia';
}

startBtn.addEventListener('click', resetGame);

addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === ' ' && !started) resetGame();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
addEventListener('resize', onResize);

const clock = new THREE.Clock();
function tic() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.getElapsedTime();

  if (started && !gameOver) {
    // Player movement
    const moveSpeed = 12;
    if (keys['arrowleft'] || keys['a']) player.position.x -= moveSpeed * dt;
    if (keys['arrowright'] || keys['d']) player.position.x += moveSpeed * dt;
    player.position.x = Math.max(-8, Math.min(8, player.position.x));
    player.rotation.y += dt * 2;

    // Spawn
    spawnTimer += dt;
    if (spawnTimer >= SPAWN_INTERVAL) {
      spawnTimer = 0;
      if (Math.random() < 0.65) spawnObstacle();
      else spawnCoin();
    }

    // Move obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const o = obstacles[i];
      o.position.z += speed * dt;
      o.rotation.x += dt * 2;
      o.rotation.y += dt * 1.5;
      if (o.position.z > 20) {
        scene.remove(o);
        obstacles.splice(i, 1);
        score += 1;
        hud.textContent = `Score: ${score}`;
      }
      // Collision
      const dx = Math.abs(o.position.x - player.position.x);
      const dz = Math.abs(o.position.z - player.position.z);
      if (dx < 1.1 && dz < 1.1) {
        endGame();
      }
    }

    // Move coins
    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i];
      c.position.z += speed * dt;
      c.rotation.y += dt * 3;
      if (c.position.z > 20) {
        scene.remove(c);
        coins.splice(i, 1);
      }
      // Collect
      const dx = Math.abs(c.position.x - player.position.x);
      const dz = Math.abs(c.position.z - player.position.z);
      if (dx < 1.0 && dz < 1.0) {
        scene.remove(c);
        coins.splice(i, 1);
        score += 5;
        hud.textContent = `Score: ${score}`;
      }
    }

    // Difficulty ramp
    speed = 8 + score * 0.05;
  }

  // Camera slight follow
  camera.position.x += (player.position.x * 0.3 - camera.position.x) * 0.05;
  camera.lookAt(player.position.x * 0.3, 0, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(tic);
}
requestAnimationFrame(tic);

addEventListener('beforeunload', () => {
  renderer.dispose();
  obstacles.forEach(o => { o.geometry.dispose(); o.material.dispose(); });
  coins.forEach(c => { c.geometry.dispose(); c.material.dispose(); });
  player.geometry.dispose();
  player.material.dispose();
});
