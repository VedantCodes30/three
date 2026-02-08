import * as THREE from "three";

// Scene Setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
  antialias: true,
  alpha: true,
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.setZ(30);
camera.position.setX(-3);

// Lights
const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(5, 5, 5);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(pointLight, ambientLight);

// Particles
const starsGeometry = new THREE.BufferGeometry();
const starsMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.1,
});

const starsVertices = [];
for (let i = 0; i < 15000; i++) {
  const x = THREE.MathUtils.randFloatSpread(100);
  const y = THREE.MathUtils.randFloatSpread(100);
  const z = THREE.MathUtils.randFloatSpread(100);
  starsVertices.push(x, y, z);
}

starsGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(starsVertices, 3),
);
const starField = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starField);

// Main Object: Wireframe Torus Knot
const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
const material = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  wireframe: true,
  emissive: 0xffffff,
  emissiveIntensity: 0.2,
});
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// Helpers
// const gridHelper = new THREE.GridHelper(200, 50);
// scene.add(gridHelper);

// Mouse Interactivity
let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX / window.innerWidth - 0.5;
  mouseY = event.clientY / window.innerHeight - 0.5;

  // Update coordinate UI
  const coordUI = document.querySelector("#coordinate");
  if (coordUI) {
    coordUI.innerText = `X: ${event.clientX.toString().padStart(4, "0")} Y: ${event.clientY.toString().padStart(4, "0")}`;
  }
});

function animate() {
  requestAnimationFrame(animate);

  torusKnot.rotation.x += 0.001;
  torusKnot.rotation.y += 0.005;
  torusKnot.rotation.z += 0.001;

  // Parallax effect
  camera.position.x += (mouseX * 10 - camera.position.x) * 0.05;
  camera.position.y += (-mouseY * 10 - camera.position.y) * 0.05;
  camera.lookAt(scene.position);

  starField.rotation.y += 0.0005;

  renderer.render(scene, camera);
}

animate();

// Handle Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
