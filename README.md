# Lamp shade workbench

Live at **https://lampshade.huescript.com**

A single web page for designing lamp shades: set the sizes, see the shade in 3D, and save the cutting patterns, drawings and CAD files.

- Hard and soft shades: drum, empire, bell, pagoda, square, hexagon, oval, scalloped and pleated
- Fabric and trim rolled round the ring wires, top and bottom diffusers, fitters, harps and bulbs
- Two-page A3 drawing with section, edge details and ring sizes
- STEP, DXF, PDF and SVG files, for the whole shade or part by part

## Files

- `site/index.html`: the whole page
- `site/hardware.json`: shapes of the sockets, bulbs, harp and ceiling cup used in the 3D view

## Open it

The page loads `hardware.json` next to it, so open it from a web server, not by double-clicking:

    cd site
    python3 -m http.server

Then go to http://localhost:8000. It needs the internet for the 3D library.

Designs, your own parts and fabric photos are saved in the browser you use. They do not move between devices.

## Put it online

The live site is the Cloudflare Worker `lampshade-huescript-site` (`src/index.js`), which holds the files in `site/`. After a change:

    npx wrangler deploy
