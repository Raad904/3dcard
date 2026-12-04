import * as THREE from "three";
// Card art: draw the API's Unsplash photos into the same canvases, with the
// generated placeholder art as fallback when an image fails to load.
const CREAM = "#efe6d6", INK = "#2a2623";
const PAL = [["#8d8a86", "#cdbfa8"], ["#b58b5e", "#e3d3b8"], ["#d8cfc0", "#9c978f"], ["#6e6b66", "#bdb5a8"], ["#a07850", "#d9c7a6"]];
const HEAD = ["Modern Tailoring", "New Arrivals", "Fine Materials", "Winter Essentials", "The Collection", "A Wilder View", "Quiet Camel", "Fog Layer"];

function tex(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Load a card photo (CORS-enabled so the canvas stays readable). Resolves to
// null on any failure so callers can fall back to the generated art.
export function loadImage(url) {
  if (!url) return Promise.resolve(null);
  const sep = url.includes("?") ? "&" : "?";
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const done = (v) => resolve(v);
    img.onload = () => done(img);
    img.onerror = () => done(null);
    setTimeout(() => done(img.complete && img.naturalWidth ? img : null), 8000);
    img.src = `${url}${sep}w=900&q=80&auto=format&fit=crop`;
  });
}
export const loadImages = (looks) => Promise.all(looks.map((l) => loadImage(l.imageUrl)));

// Cover-fit an image into a rect (like CSS object-fit: cover).
function drawPhoto(x, img, X, Y, W, H) {
  const r = Math.max(W / img.naturalWidth, H / img.naturalHeight);
  const w = img.naturalWidth * r, h = img.naturalHeight * r;
  x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
  x.drawImage(img, X + (W - w) / 2, Y + (H - h) / 2, w, h);
  x.restore();
}
function photo(x, X, Y, W, H, pal, seed) {
  const g = x.createLinearGradient(X, Y, X, Y + H);
  g.addColorStop(0, pal[1]); g.addColorStop(1, pal[0]); x.fillStyle = g; x.fillRect(X, Y, W, H);
  const cx = X + W * (0.4 + 0.2 * (((seed * 37) % 10) / 10));
  x.fillStyle = INK;
  x.beginPath(); x.arc(cx, Y + H * 0.26, W * 0.07, 0, 7); x.fill();
  x.beginPath(); x.moveTo(cx - W * 0.09, Y + H * 0.33); x.lineTo(cx + W * 0.09, Y + H * 0.33);
  x.lineTo(cx + W * 0.22, Y + H); x.lineTo(cx - W * 0.22, Y + H); x.fill();
}
// Draw the photo region: real photo when available, generated art otherwise.
function art(x, X, Y, W, H, pal, seed, img) {
  photo(x, X, Y, W, H, pal, seed);
  if (img) drawPhoto(x, img, X, Y, W, H);
}
export function makeAtlas(imgs = []) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 1280;
  const x = c.getContext("2d");
  for (let i = 0; i < 16; i++) {
    const w = 256, h = 320;
    x.save(); x.translate((i % 4) * w, Math.floor(i / 4) * h);
    x.fillStyle = CREAM; x.fillRect(0, 0, w, h);
    x.fillStyle = INK; x.font = "500 9px Jost, sans-serif"; x.fillText("MAISON ARDENT", 14, 18); x.fillText("SHOP    JOURNAL", w - 96, 18);
    x.font = '600 30px "Playfair Display", serif';
    HEAD[i % 8].split(" ").forEach((wd, k) => x.fillText(wd, 14, 52 + k * 32));
    x.fillRect(14, 124, 58, 16); x.fillStyle = CREAM; x.font = "500 7px Jost, sans-serif"; x.fillText("DISCOVER", 21, 135);
    art(x, 14, 150, w - 28, h - 164, PAL[(i >> 1) % 5], i, imgs.length ? imgs[i % imgs.length] : null);
    x.restore();
  }
  return tex(c);
}
// Wrap text to a max width using the context's current font.
function wrap(x, text, maxW) {
  const lines = [];
  let cur = "";
  for (const w of String(text).split(" ")) {
    const t = cur ? `${cur} ${w}` : w;
    if (cur && x.measureText(t).width > maxW) { lines.push(cur); cur = w; }
    else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
const COL_X = 40, COL_W = 240; // left column — the photo starts at x=300
export function makeHero(look, i, img) {
  const c = document.createElement("canvas"); c.width = 640; c.height = 800;
  const x = c.getContext("2d");
  x.fillStyle = CREAM; x.fillRect(0, 0, 640, 800);
  art(x, 300, 60, 300, 680, PAL[look.pal], i + 3, img);
  x.fillStyle = INK; x.font = "500 13px Jost, sans-serif";
  x.fillText("MAISON ARDENT", COL_X, 40); x.fillText(`LOOK ${String(i + 1).padStart(2, "0")}`, COL_X, 64);

  // Name: shrink until every line fits inside the left column (never over the photo).
  let size = 84, lines;
  while (size >= 32) {
    x.font = `700 ${size}px "Playfair Display", serif`;
    lines = wrap(x, look.name, COL_W);
    if (lines.length <= 3 && lines.every((l) => x.measureText(l).width <= COL_W)) break;
    size -= 4;
  }
  if (size < 32) { size = 32; x.font = `700 ${size}px "Playfair Display", serif`; lines = wrap(x, look.name, COL_W).slice(0, 3); }
  const lineH = size * 1.06;
  let top = 430; // first baseline
  const lastBase = top + (lines.length - 1) * lineH;
  if (lastBase > 560) top -= lastBase - 560; // keep clear of the tag + button below
  lines.forEach((ln, k) => x.fillText(ln, COL_X, top + k * lineH));

  // Tag: wrapped under the name, bottom-anchored above the button.
  x.font = "400 17px Jost, sans-serif";
  const tagLines = wrap(x, look.tag, COL_W);
  const shown = tagLines.slice(0, 3);
  if (tagLines.length > 3) shown[2] += "…";
  const tagH = 21;
  shown.forEach((ln, k) => x.fillText(ln, COL_X, 646 - (shown.length - 1 - k) * tagH));

  x.fillStyle = INK; x.fillRect(COL_X, 668, 170, 44); x.fillStyle = CREAM; x.font = "500 12px Jost, sans-serif"; x.fillText("VIEW LOOKBOOK", 62, 695);
  return tex(c);
}
