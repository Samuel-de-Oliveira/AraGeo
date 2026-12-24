import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Container and scene //
export const container = document.getElementById("viewer");
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);

// camera and renderer // 
camera.position.set(10, 10, 10);
export const renderer = new THREE.WebGLRenderer({
  antialias: true
});
renderer.setSize(
  container.clientWidth,
  container.clientHeight
);
container.appendChild(renderer.domElement);

// Controls //
const controls = new OrbitControls(
  camera,
  renderer.domElement
);
controls.enableDamping = true;

// Render Solids
export let geometry;
const solid = "Cube";

switch (solid) {
  case "Cube":
    geometry = new THREE.BoxGeometry(6, 6, 6);
    const material = new THREE.MeshNormalMaterial();
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    break;
}

export function animate() {
  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
};

animate();
