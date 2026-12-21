//// Arageo - Cube model ////
include <units.scad>

// Cube parameters: //
$fn = 10; // Resolution
side = cm(6);
solid_color = "gray";
//////////////////////

// Message
echo("Setting up cube model with", side^3, "cubic millimeters");

// Setup
color(solid_color)
cube([side, side, side], center=true);
