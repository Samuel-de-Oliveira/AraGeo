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

//// Solid Material ////
// TODO: Add a smart color system for the solids using the 
// search params.
// Color dictionary:
let colors = {
  yellow: 0xffeb3b,
  red: 0xf01104,
  blue: 0x05a0f6,
  green: 0x05fa10,
  purple: 0xfe02ff,
  orange: 0xff7a05,
  cyan: 0x10f0ae,
  magenta: 0xff70aa, // fix
};

let material = new THREE.MeshStandardMaterial({
  color: colors.yellow,
  roughness: 0.5,
  metalness: 0.1,
});
////////////////////////

//// Render Solids ////
export let geometry;
const solid  = params.get("solid");
const side   = Number(params.get("side"));
const sidex  = Number(params.get("sidex"));
const sidey  = Number(params.get("sidey"));
const sidez  = Number(params.get("sidez"));

console.log(solid, side);

switch (solid) {
  // Cube
  case "Cube":
    geometry = new THREE.BoxGeometry(side, side, side);
    break;

  // Cobblestone
  case "Cobblestone":
    geometry = new THREE.BoxGeometry(sidex, sidey, sidez);
    break;

  // Sphere
  case "Sphere":
    geometry = null;
    break;

  // Cylinder
  case "Cylinder":
    geometry = null;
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
