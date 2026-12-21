//// Arageo - Cobblestone model ////
include <units.scad>

// Cobblestone parameters: //
$fn = 10; // resolution
sideX = cm(5); 
sideY = cm(8); 
sideZ = cm(3);
solid_color = [0.5, 0, 1];
////////////////////////////

// message
echo(
  "setting up a cobblestone with",
  sideX, "X",
  sideY, "X",
  sideZ,
  "cubic millimeters."
);

// Setup
color(solid_color)
cube([sideX, sideY, sideZ], center=true);
