# Priya Biswas — Robotics Portfolio

Static single-page site (plain HTML/CSS/JS, no build step).

## Preview locally
```bash
cd portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages
1. Create a repo on GitHub (e.g. `priyabiswas-cmd.github.io` for a site at https://priyabiswas-cmd.github.io/).
2. Upload the **contents** of this `portfolio/` folder (`index.html`, `style.css`, `main.js`, `assets/`) to the repo root.
3. Repo → Settings → Pages → Source: "Deploy from a branch" → branch `main`, folder `/ (root)` → Save.

## Things to fill in
- **LinkedIn:** set to https://www.linkedin.com/in/priya-biswas-009069250/
- **Hidden video slots** (search `VIDEO SLOT` in `index.html`):
  - `assets/video/spray-sim.mp4` + `assets/img/poster-spray-sim.webp` (spray-painting simulation)
  - `assets/video/roco-sim.mp4` + `assets/img/poster-roco.webp` (RoCo assembly in simulation)
  Add the files, then delete the `hidden` attribute on that `<figure>`.

Compress new videos the same way:
```bash
ffmpeg -i input.mp4 -an -vf "fps=30,scale='min(1280,iw)':-2" -c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -movflags +faststart assets/video/NAME.mp4
ffmpeg -ss 3 -i input.mp4 -frames:v 1 -vf "scale='min(1280,iw)':-2" -c:v libwebp -quality 75 assets/img/poster-NAME.webp
```
