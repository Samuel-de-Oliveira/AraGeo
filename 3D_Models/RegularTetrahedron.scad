//// Arageo - Regular Tetrahedron model ////
include <units.scad>

// Tetrahedron Parameters //
$fn = 10; // Resolution
side = cm(3.5);
////////////////////////////

// Message
echo("This model is on development...");

// TODO: Understand how the command polyhedron works
polyhedron(
    points=[
        [1, 1, 1],
        [1, 3, 2],
        [5, 3, 4],
        [2, 2, 2],
        [3, 3, 3],
        [4, 4, 4]
    ],
    faces=[
        [1, 1, 1],
        [1, 3, 2],
        [5, 3, 2],
        [4, 4, 4],
    ],
    center=true
);
