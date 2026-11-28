# Nearwatch demo

A mock-up of a personalised disaster early-warning app: pick a general area and it shows only the warnings around you. Three presenter scenarios: bushfire, cyclone (with the eye passing over) and a near-shore tsunami.

All data is simulated.

- `index.html`: presenter page with scenario tabs and speaker notes
- `nearwatch.html`: the app, loaded into the presenter page's iframe
- `nearwatch-sounds.js`: alert tones, generated in the browser
- `docs/`: the copy GitHub Pages serves. Rebuild it with `./build-site.sh` after editing the files above.
