// Scroll progress (0-1) -> chapters, character path and camera keyframes.
import { looks } from "../data/looks";
const N = looks.length;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (x) => { x = cl(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export const charZ = (p) => -8 - 50 * cl((p - 0.4) / 0.5);
export const lookIndex = (p) => cl(Math.floor(((p - 0.4) / 0.5) * N), 0, N - 1);
export const chapter = (p) => (p < 0.15 ? 0 : p < 0.3 ? 1 : p < 0.4 ? 2 : p < 0.9 ? 3 : 4);
export const liftAmount = (p) => ss((p - 0.37) / 0.05) * ss((0.94 - p) / 0.04);

export function camAt(p, mobile, pos, look) {
  const fd = mobile ? 9 : 7, f1 = charZ(0.46) + fd, f2 = charZ(0.9) + fd;
  const K = [
    [0, [0, 8, 30], [0, 3, -30]],
    [0.15, [0, 6, 20], [0, 2.5, -20]],
    [0.3, [2.4, 2.4, 0], [0, 1.4, -8]],
    [0.4, [0, 20, -6], [0, 0, -9]],
    [0.46, [0, 2.7, f1], [0, 3, f1 - 20], 1], // linear segment: camera walks with her
    [0.9, [0, 2.7, f2], [0, 3, f2 - 20]],
    [1, [0, 10, 32], [0, 3, -40]],
  ];
  let i = 0;
  while (i < K.length - 2 && p >= K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1];
  const u = cl((p - a[0]) / (b[0] - a[0]));
  const e = a[3] ? u : ss(u);
  pos.set(a[1][0] + (b[1][0] - a[1][0]) * e, a[1][1] + (b[1][1] - a[1][1]) * e, a[1][2] + (b[1][2] - a[1][2]) * e);
  look.set(a[2][0] + (b[2][0] - a[2][0]) * e, a[2][1] + (b[2][1] - a[2][1]) * e, a[2][2] + (b[2][2] - a[2][2]) * e);
}
