//// Arageo - Cube model ////
include <units.scad>

// Cube parameters: //
side = cm(6);
solid_color = "gray";
//////////////////////

// Message
echo("Setting up cube model with", side, "millimeters");

// Setup
color(cube_color)
cube([side, side, side], true);
