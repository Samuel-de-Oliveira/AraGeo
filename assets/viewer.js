import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Search params //
const params = new URLSearchParams(window.location.search);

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

// Solid Material
let material = new THREE.MeshStandardMaterial({
  color: 0xffeb3b,
  roughness: 0.5,
  metalness: 0.1,
});

//// Render Solids ////
export let geometry;
const solid = params.get("solid");
const side  = Number(params.get("side"));

console.log(solid, side);

switch (solid) {
  // Cube
  case "Cube":
    geometry = new THREE.BoxGeometry(side, side, side);
    break;

  // Error
  default:
    console.error("Oh no! The solid isn't avalible: ", solid);
    break;
}

console.log("Geometria:", geometry);
const solid_3D = new THREE.Mesh(geometry, material);
scene.add(solid_3D);
////////////////////////

// Add lights, for a easy solid view //
// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);
///////////////////////////////////////

export function animate() {
  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
};

animate();
