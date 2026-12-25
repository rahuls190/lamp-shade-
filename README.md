# Lamp shade workbench

A single web page for designing lamp shades: set the sizes, see the shade in 3D, and save the cutting patterns, drawings and CAD files.

- Hard and soft shades: drum, empire, bell, pagoda, square, hexagon, oval, scalloped and pleated
- Fabric and trim rolled round the ring wires, top and bottom diffusers, fitters, harps and bulbs
- Two-page A3 drawing with section, edge details and ring sizes
- STEP, DXF, PDF and SVG files, for the whole shade or part by part

## Files

- `index.html`: the whole page
- `hardware.json`: shapes of the sockets, bulbs, harp and ceiling cup used in the 3D view

## Open it

The page loads `hardware.json` next to it, so open it from a web server, not by double-clicking:

    python3 -m http.server

Then go to http://localhost:8000. It needs the internet for the 3D library.

The page was made as a Claude artifact. Saved designs and shared settings use Claude's own storage, so those parts may not work outside Claude.
