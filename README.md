# Own Your Stack — Campus

Static website. No build command or dependencies to install.

## GitHub Pages
1. Extract this ZIP. Upload its contents to the repository root (index.html and assets/ must be siblings).
2. In Settings > Pages, choose Deploy from a branch, main, / (root), and Save.
3. Open the Pages URL once deployment completes.

## Vercel
Import the repository, select Other as the framework preset, leave the build command empty, and use the repository root as the site.

## Local preview
Run `python -m http.server 8000` in this folder and open http://localhost:8000.

The campus is the reconstructed version from the supplied site package. External CTA links and any externally hosted fonts require connectivity. Live deployment has not been tested.

## 3D campus
The campus above "Tear off every line" is a live 3D scene in `assets/campus-3d.js` (one self-contained script with Three.js
bundled in, so it also runs when index.html is opened straight from disk). Its source is `src/campus-3d.js` (with `src/screen-learn.webp`). After editing
the source, rebuild with:

    npm i three esbuild
    npx esbuild src/campus-3d.js --bundle --minify --format=iife --target=es2019 --loader:.webp=dataurl --outfile=assets/campus-3d.js

Visitors with Data Saver on, or on a device too slow to animate it smoothly, get the rendered stills (`assets/campus-stills.js`).
Add `?world=0` to the URL to see the stills version.
