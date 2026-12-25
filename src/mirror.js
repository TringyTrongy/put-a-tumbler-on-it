/** Where to put ink on a table so that a steel tumbler shows a picture. Centimetres. x is right, y is away from you, z is up, and the tumbler stands at 0, 0. */
export const PAGE = { w: 21, h: 29.7, x: 10.5, y: 13.2 }; // an A4 sheet, and where the tumbler stands on it, from its top left corner
export const MOST = 9.9; // the biggest round mat an A4 sheet holds, in centimetres from the middle
export const TUMBLER = { base: 5.4, top: 7.2, tall: 8.6 }, EYE = { back: 32, up: 30 };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const slope = (t) => (t.top - t.base) / 2 / t.tall;
/** The first place a ray meets the outside of the tumbler, or null. */
export function hit(from, way, t, endless = false) {
  const k = slope(t), r = t.base / 2 + k * from[2], a = way[0] ** 2 + way[1] ** 2 - (k * way[2]) ** 2, b = from[0] * way[0] + from[1] * way[1] - r * k * way[2], c = from[0] ** 2 + from[1] ** 2 - r * r, q = b * b - a * c; if (q < 0) return null;
  const s = (-b - Math.sqrt(q)) / a, p = from.map((v, i) => v + way[i] * s); return s > 0 && (endless || (p[2] >= 0 && p[2] <= t.tall)) ? p : null;
}
/** Which way the steel faces there. It widens towards the top, so it faces a little down. */
export const facing = (p, t) => { const r = Math.hypot(p[0], p[1]); return unit([p[0] / r, p[1] / r, -slope(t)]); };
/** The picture floats in the tumbler, square on to the eye, as big as the steel allows: its lower corners just above the foot, its top below the lip. Gives its middle, its up and half its size. */
export function frame(t, eye, share = 1) {
  const from = [0, -eye.back, eye.up], tilt = Math.atan2(eye.up - t.tall / 2, eye.back), up = [0, Math.sin(tilt), Math.cos(tilt)], base = [0, 0, t.tall / 2], height = (x, y) => hit(from, unit(sub([x, up[1] * y, base[2] + up[2] * y], from)), t, true)?.[2];
  const find = (x, z) => { let a = -t.tall, b = t.tall; for (let k = 0; k < 40; k++) { const m = (a + b) / 2, h = height(x, m) ?? (m < 0 ? -1 : 99); if (h < z) a = m; else b = m; } return b; }, top = find(0, 0.25 + (t.tall - 1.55) * share);
  let a = 0, b = t.base / 2 * 0.86; if (find(b, 0.25) + 2 * b > top) for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (find(m, 0.25) + 2 * m > top) b = m; else a = m; } const half = a || b, mid = (find(half, 0.25) + top) / 2;
  return { from, up, middle: base.map((v, i) => v + up[i] * mid), half };
}
/** Follow the light: eye, picture, steel, table. u and v run from -1 to 1. Gives the spot on the table, or null. */
export function spot(u, v, t = TUMBLER, eye = EYE, f = frame(t, eye)) {
  const through = [f.middle[0] + u * f.half, f.middle[1] + v * f.half * f.up[1], f.middle[2] + v * f.half * f.up[2]], way = unit(sub(through, f.from)), p = hit(f.from, way, t); if (!p) return null;
  const n = facing(p, t), d = 2 * dot(way, n), out = way.map((w, i) => w - d * n[i]); if (out[2] >= -1e-3) return null; const s = -p[2] / out[2]; return { at: [p[0] + out[0] * s, p[1] + out[1] * s], steel: p, way, out, n };
}
/** The biggest frame whose ink stays on an A4 sheet. A tall tumbler or a low eye throws the top of the picture far out, so it gets a smaller one. */
export function best(t, eye) {
  for (let share = 1; share > 0.35; share -= 0.04) { const f = frame(t, eye, share); let far = 0; for (let i = -4; i <= 4; i++) for (const [u, v] of [[i / 4, 1], [1, i / 4]]) { const s = spot(u, v, t, eye, f); far = Math.max(far, s ? Math.hypot(...s.at) : 99); } if (far <= MOST - 0.05) return f; } return frame(t, eye);
}
/** A table of where every dot of the sheet looks in the picture: two numbers from 0 to 1 per dot, or -1 where there is no picture. */
export function chart(wide, t = TUMBLER, eye = EYE, N = 72) {
  const high = Math.round(wide * PAGE.h / PAGE.w), dot = wide / PAGE.w, map = new Float32Array(wide * high * 2).fill(-1), f = best(t, eye), pts = []; let left = 1e9, right = -1e9, near = 1e9, far = -1e9, missed = false;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, v = j / N * 2 - 1, s = spot(u, v, t, eye, f); if (s) { left = Math.min(left, s.at[0]); right = Math.max(right, s.at[0]); near = Math.min(near, s.at[1]); far = Math.max(far, s.at[1]); } else missed = true; pts.push(s && [(PAGE.x + s.at[0]) * dot, (PAGE.y - s.at[1]) * dot, i / N, 1 - j / N]); }
  const tri = (a, b, c) => { if (!a || !b || !c) return; const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (!area) return;
    const x0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]))), x1 = Math.min(wide - 1, Math.floor(Math.max(a[0], b[0], c[0]))), y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]))), y1 = Math.min(high - 1, Math.floor(Math.max(a[1], b[1], c[1])));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const p = ((b[0] - x) * (c[1] - y) - (b[1] - y) * (c[0] - x)) / area, q = ((c[0] - x) * (a[1] - y) - (c[1] - y) * (a[0] - x)) / area, r = 1 - p - q; if (p < -1e-6 || q < -1e-6 || r < -1e-6) continue; const at = (y * wide + x) * 2; map[at] = Math.min(1, Math.max(0, p * a[2] + q * b[2] + r * c[2])); map[at + 1] = Math.min(1, Math.max(0, p * a[3] + q * b[3] + r * c[3])); } };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; tri(pts[a], pts[a + 1], pts[a + N + 1]); tri(pts[a + 1], pts[a + N + 2], pts[a + N + 1]); }
  const reach = Math.max(...pts.filter(Boolean).map((p) => Math.hypot(p[0] / dot - PAGE.x, p[1] / dot - PAGE.y))), mat = Math.min(MOST, Math.max(9.6, reach + 0.35));
  return { wide, high, dot, map, missed, frame: f, reach, mat, box: { left, right, near, far } };
}
/** Ink the sheet: a round mat in the picture's own ground colour, and every dot of the picture looked up in its place. */
export function ink(chart, picture, size, out, ground = [255, 255, 255]) {
  const { map, wide, dot, mat } = chart, r2 = (mat * dot) ** 2; for (let i = 0, o = 0; i < map.length; i += 2, o += 4) { out[o + 3] = 255; if (map[i] < 0) { const n = i / 2, dx = n % wide - PAGE.x * dot, dy = Math.floor(n / wide) - PAGE.y * dot, on = dx * dx + dy * dy < r2; for (let c = 0; c < 3; c++) out[o + c] = on ? ground[c] : 255; continue; } const x = map[i] * (size - 1), y = map[i + 1] * (size - 1), x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, a = (y0 * size + x0) * 4, r = x0 < size - 1 ? 4 : 0, d = y0 < size - 1 ? size * 4 : 0; for (let c = 0; c < 3; c++) out[o + c] = (picture[a + c] * (1 - fx) + picture[a + r + c] * fx) * (1 - fy) + (picture[a + d + c] * (1 - fx) + picture[a + d + r + c] * fx) * fy; }
  return out;
}
/** Does the sheet hold it? */
export const fits = ({ reach, missed }) => !missed && reach <= MOST;
