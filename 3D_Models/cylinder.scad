//// Arageo - Cylinder model ////
include <units.scad>

// Cylinder parameters: //
$fn = 250; // resolution
base_radius = cm(5);
height = cm(8);
solid_color = "yellow";
//////////////////////

// Message
echo(
  "Setting up cylinder model with",
  (PI * base_radius ^ 2) * height,
  "cubic millimeters"
);

// Setup
color(solid_color)
cylinder(
  r1=base_radius,
  r2=base_radius,
  h=height,
  center=true
);
