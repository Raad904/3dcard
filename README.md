# Maison Ardent — 3D lookbook (Next.js App Router, plain JS)

## Install & run
```bash
npm install
npm run dev     # http://localhost:3000
```
Build: `npm run build && npm start`.

## Structure
- `app/` – layout, page, Tailwind globals
- `components/Scene` – Canvas, camera rig, look-viewer card (strip-wipe shader)
- `components/Wall` – InstancedMesh tunnel (1 draw call) + glowing floor
- `components/Character` – procedural figure that walks on scroll (swap in a Mixamo/Sketchfab GLB if you like)
- `components/Overlay` – Tailwind UI + loader
- `data/looks.js`, `hooks/useScrollProgress.js` (Lenis), `lib/path.js` (progress -> camera keyframes), `lib/audio.js`, `lib/textures.js`

## Scroll map
0–.15 establishing · .15–.3 closer · .3–.4 top-down · .4–.9 nine looks · .9–1 pull-back finale.
Edit keyframes in `lib/path.js`. Replace generated card art in `lib/textures.js` with real photos.
