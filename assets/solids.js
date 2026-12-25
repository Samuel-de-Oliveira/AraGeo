/* Solids.js
 *
 *  This is the modules that keep all
 *  the solids fuction that will be shown
 *  to the "solid-info" tag
 *
 */

import * as translation from "./translations.js";

// TODO: Include translations for the page

export function renderCube(Solid) {
  const realVolume = Number(Solid.side) ** 3;
  const realArea = (Number(Solid.side) ** 2) * 6;

  return `
  <p id="definition">
    <b>${translation.translate["definition"]}</b> ${translation.definitions["Cube"]}
  </p>

  <ul>
    <li><b>${translation.translate["side_value"]}</b> ${Solid.side.replace(/\./g, ",")} <i>cm</i>;</li>
    <li><b>${translation.translate["volume_formula"]}</b> \\( l^{3} \\);</li>
    <li><b>${translation.translate["area_formula"]}</b> \\( 6l^{2} \\);</li>
    <li><b>${translation.translate["volume"]}</b> ${realVolume.toFixed(2).replace(/\./g, ",")} <i>cm³;</i></li>
    <li><b>${translation.translate["area"]}</b> ${realArea.toFixed(2).replace(/\./g, ",")} <i>cm²</i>;</li>
    <li><b>${translation.translate["faces"]}</b> 6;</li>
    <li><b>${translation.translate["edges"]}</b> 12;</li>
    <li><b>${translation.translate["vertex"]}</b> 8;</li>
    <li><b>${translation.translate["platon"]}</b></li>
  </ul>
  `;
}


export function renderCylinder(Solid) {
  const baseArea = (Number(Solid.radius) ** 2) * Math.PI;
  const sideArea = Number(Solid.radius) * 2 * Math.PI * Number(Solid.height); 
  const realVolume = baseArea * Number(Solid.height);
  const realArea = 2 * baseArea + sideArea;

  // TODO: Add translation for Radius and height of cylinder
  return `
  <p id="definition">
    <b>${translation.translate["definition"]}</b> O cilindro é um sólido geométrico limitado por duas bases circulares congruentes e paralelas, conectadas por uma superfície lateral curva.
  </p>

  <ul>
    <li><b>Raio da Base:</b> ${Solid.radius} <i>cm</i>;</li>
    <li><b>Altura do Cilindro:</b> ${Solid.height} <i>cm</i>;</li>
    <li><b>${translation.translate["volume_formula"]}</b> \\( \\pi r^{2} h \\);</li>
    <li><b>${translation.translate["area_formula"]}</b> \\( 2 \\pi r^{2} + 2 \\pi r h \\);</li>
    <li><b>${translation.translate["volume"]}</b> ${realVolume.toFixed(2).replace(/\./g, ",")} <i>cm³</i>;</li>
    <li><b>${translation.translate["area"]}</b> ${realArea.toFixed(2).replace(/\./g, ",")} <i>cm²</i>;</li>
    <li><b>${translation.translate["faces"]}</b> 3;</li>
    <li><b>${translation.translate["edges"]}</b> 3;</li>
    <li><b>${translation.translate["vertex"]}</b> 0.</li>
  </ul>
  `;
} 


export function renderRegularTetrahedron(Solid) {
  const realVolume = (Number(Solid.side) ** 3 * Math.sqrt(2)) / 12;
  const aSideArea  = (Number(Solid.side) ** 2 * Math.sqrt(3)) / 4;
  const realArea   = Number(aSideArea) * 4;

  return `
  <p id="definition">
    <b>${translation.translate["definition"]}</b> Poliedro regular composto por 4 faces de forma de um triangulo equilátero.
  </p>

  <ul>
    <li><b>${translation.translate["side_value"]}</b> ${Solid.side.replace(/\./g, ",")} <i>cm</i>;</li>
    <li><b>${translation.translate["volume_formula"]}</b> \\( \\frac{l^{3} \\sqrt{2}}{12} \\);</li>
    <li><b>${translation.translate["area_formula"]}</b> \\( \\frac{l^{2} \\sqrt{3}}{4} \\);</li>
    <li><b>${translation.translate["volume"]}</b> ${realVolume.toFixed(2).replace(/\./g, ",")} <i>cm³</i>;</li>
    <li><b>${translation.translate["area"]}</b> ${realArea.toFixed(2).replace(/\./g, ",")} <i>cm²</i>;</li>
    <li><b>${translation.translate["faces"]}</b> 4;</li>
    <li><b>${translation.translate["edges"]}</b> 6;</li>
    <li><b>${translation.translate["vertex"]}</b> 4;</li>
    <li><b>${translation.translate["platon"]}</b>.</li>
  </ul>
  `;
}


export function renderRegularDodecahedron(Solid) {
  return `
  <p id="definition">
    <b>${translation.translate["definition"]}</b> Poliédro de 12 faces onde cada
    face é um pentágono regular.
  </p>

  <ul>
    <li><b>${translation.translate["side_value"]}</b> ${Solid.side.replace(/\./g, ",")} <i>cm</i>;</li>
    <li><b>${translation.translate["faces"]}</b> 12;</li>
    <li><b>${translation.translate["edges"]}</b> 30;</li>
    <li><b>${translation.translate["vertex"]}</b> 20;</li>
    <li><b>${translation.translate["platon"]}</b>.</li>
  <ul>
  `;
}

export function renderSphere(Solid) {
  const realVolume = 4/3 * Math.PI * (Number(Solid.radius) ** 3);
  const realArea = 4 * Math.PI * (Number(Solid.radius) ** 2);

  return `
   <p id="definition">
       <b>${translation.translate["definition"]}</b> Uma esfera é o conjunto dos pontos do espaço que estão à mesma distância de um ponto fixo chamado centro..
   </p>

   <ul>
     <li><b>Raio real da esfera:</b> ${Solid.radius} <i>cm</i>;</li>
     <li><b>${translation.translate["volume_formula"]}</b> \\( 4/3 \\cdot \\pi r^{3} \\);</li>
     <li><b>${translation.translate["area_formula"]}</b> \\( 4 \\pi r^{2} \\);</li>
     <li><b>${translation.translate["volume"]}</b> ${realVolume.toFixed(3)} <i>cm³</i>;</li>
     <li><b>${translation.translate["area"]}</b> ${realArea.toFixed(3)} <i>cm²</i>;</li>
     <li><b>Não possui face, aresta e nem vertice</b>;</li>
     <li><b>Mas se considera que tenha uma surperficie curva.</b></li>
   </ul>
  `;
}

export function renderCobblestone(Solid) {
  const realVolume = Number(Solid.sidex) * Number(Solid.sidey) * Number(Solid.sidez);
  const faceA = Number(Solid.sidex) * Number(Solid.sidey);
  const faceB = Number(Solid.sidey) * Number(Solid.sidez);
  const faceC = Number(Solid.sidez) * Number(Solid.sidex);
  const realArea = 2 * faceA + 2 * faceB + 2 * faceC;

  // Add translations and informations about the cobblestone
  return `
    <p>
      <b>${translation.translate["definition"]}</b> Not finished.
    </p> 

    <ul>
      <li><b>${translation.translate["volume"]}</b> ${realVolume.toFixed(3)} <i>cm³</i>;</li>
      <li><b>${translation.translate["area"]}</b> ${realArea.toFixed(3)} <i>cm²</i>;</li>
    </ul>
  `;
}
