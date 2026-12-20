//// Arageo - Sphere model ////
include <units.scad>

// sphere parameters: //
radius = cm(2);
solid_color = "gray";
//////////////////////

// Message
echo(
  "Setting up sphere model with",
  PI * radius ^ 2,
  "cubic millimeters"
);

// Setup
color(solid_color)
sphere(r=radius, center=true);
