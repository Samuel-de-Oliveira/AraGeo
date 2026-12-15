// Arageo - Cube model
include <units.scad>

side = cm(6);

echo("Setting up cube model with", side, "millimeters");

cube([side, side, side]);
