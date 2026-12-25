import { PAGE } from './mirror.js';
/** Draws the floor, the sheet and the tumbler by following one ray per dot. It knows nothing about the picture: if the picture shows up in the steel, the sheet is right. */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 size, middle; uniform vec3 eye, ax, ay, az; uniform float mat, focal, base, slope, tall, lift; uniform sampler2D sheet; uniform vec4 page; out vec4 color;
int pass = 0; const vec3 SUN = normalize(vec3(-.55, -.5, .95));
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float cloud(vec2 p){ return noise(p) * .5 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 3.) * .2; }
// both places a line meets the cone, as distances
vec2 cone(vec3 o, vec3 d, float grow){ o.z -= lift; float r = base + grow + slope * o.z, a = dot(d.xy, d.xy) - slope * slope * d.z * d.z, b = dot(o.xy, d.xy) - r * slope * d.z, c = dot(o.xy, o.xy) - r * r, q = b * b - a * c; if (q < 0.) return vec2(1e9); q = sqrt(q); return vec2(-b - q, -b + q) / a; }
float shade(vec3 p){ // sun blocked by the tumbler, with a soft edge
  float lit = 0., turn = hash(gl_FragCoord.xy + float(pass) * 31.) * 6.283; for (int i = 0; i < 10; i++) { float a = float(i) * 2.4 + turn, r = .06 * sqrt((float(i) + .5) / 10.); vec3 d = normalize(SUN + vec3(cos(a), sin(a), 0.) * r); vec2 t = cone(p, d, 0.); float z0 = p.z + d.z * t.x - lift, z1 = p.z + d.z * t.y - lift; bool out0 = t.x > 1e8 || t.y < 0. || (max(z0, z1) < 0.) || (min(z0, z1) > tall); lit += out0 ? 1. : 0.; } return lit / 10.; }
vec3 room(vec3 d){ // what the steel and the polish see above the floor: a pale wall and a window
  vec3 wall = mix(vec3(.62, .55, .47), vec3(.93, .9, .84), smoothstep(-.05, .8, d.z)); float a = atan(d.x, -d.y), w = smoothstep(.03, .0, abs(a + .75) - .3) * smoothstep(.03, .0, abs(d.z - .62) - .22); w *= 1. - .75 * smoothstep(.018, .0, abs(a + .75)) ; return wall + w * vec3(1.1, 1.1, 1.05); }
vec3 ground(vec3 p, vec3 d, float blur){
  float sun = shade(vec3(p.xy, 0.)), r = length(p.xy), touch = lift < 6. ? mix(1., smoothstep(base * .92, base + 1.3, r) * .55 + .45, 1. - lift / 6.) : 1.; vec2 q = vec2(p.x + page.z, page.w - p.y), uv = q / page.xy; bool on = r < mat;
  float under = on ? 1. : .6 + .4 * smoothstep(0., .45, length(p.xy - vec2(.12, .1)) - mat);
  vec3 c; if (on) { c = textureLod(sheet, uv, blur).rgb; c = pow(c, vec3(2.2)) * vec3(.97, .96, .93); } else {
    float n = cloud(p.xy * .16), s = cloud(p.xy * 1.3 + 9.); c = mix(vec3(.186, .0135, .0065), vec3(.222, .017, .0085), n) * (.95 + .1 * s); c *= .94 + .06 * smoothstep(.0, .05, abs(noise(p.xy * .22 + 40.) - .5)); }
  vec3 light = vec3(.50, .47, .46) + vec3(.74, .69, .60) * sun; c *= light * touch * under;
  if (!on) { float f = .035 + .5 * pow(1. - abs(d.z), 5.); vec3 g = reflect(d, vec3(0, 0, 1)); g.xy += (noise(p.xy * .5) - .5) * .05; c += max(room(g) - .95, 0.) * f * 2.2 * (.5 + .5 * sun); } return c; }
vec3 steel(vec3 p, vec3 d, vec3 n, float dim){ vec3 r = reflect(d, n); vec3 c; float spread = 0.;
  if (r.z < -.002) { float t = -p.z / r.z; c = ground(p + r * t, r, clamp(log2(1. + t * .12), 0., 2.)); c = mix(c, room(vec3(r.xy, .05)) * .5, smoothstep(30., 90., t)); } else c = room(r);
  float side = abs(dot(n.xy, normalize(eye.xy))), h = p.z - lift, brush = noise(vec2(h * 34., atan(p.y, p.x) * 1.5)) - .5; float turn = atan(n.x, -n.y) - atan(eye.x, -eye.y); c *= vec3(.60, .62, .65) * (1. + brush * .1) * mix(.36, 1., smoothstep(.02, .6, side)); c += vec3(.36, .37, .38) * exp(-pow((turn + .78) * 5.5, 2.)) * (1. + brush * .5) + vec3(.10) * exp(-pow((turn - .95) * 9., 2.)); c *= mix(.32, 1., smoothstep(.12, .62, tall - h)); for (int k = 0; k < 3; k++) { float g = h - (k == 2 ? .42 : tall - .95 - float(k) * .2); c *= 1. - .5 * smoothstep(.045, .0, abs(g)); c += .16 * smoothstep(.035, .0, abs(g + .05)); } c += pow(max(dot(r, SUN), 0.), 60.) * 1.2; return c * dim + .012; }
float ring(vec3 p, float R, float w){ return length(vec2(length(p.xy) - R, p.z - lift - tall + w)) - w; }
vec3 scene(vec3 o, vec3 d){
  float best = 1e9; int what = 0; if (d.z < 0.) { best = -o.z / d.z; what = 1; }
  vec2 t = cone(o, d, 0.); float z = o.z + d.z * t.x - lift; if (t.x > 0. && t.x < best && z > 0. && z < tall - .15) { best = t.x; what = 2; }
  z = o.z + d.z * t.y - lift; float brim = tall - 1.; if (t.y > 0. && t.y < best && z > brim && z < tall - .15) { best = t.y; what = 3; }
  float R = base + slope * tall, tc = (lift + brim - o.z) / d.z; vec2 pc = o.xy + d.xy * tc; if (tc > 0. && tc < best && length(pc) < base + slope * brim) { best = tc; what = 4; }
  float w = .15, tr = (lift + tall - w - o.z) / d.z; vec3 at = o + d * tr; if (abs(length(at.xy) - R) < 1.2 || true) { float s = max(tr - 2.5, 0.); for (int i = 0; i < 90; i++) { float h = ring(o + d * s, R, w); if (h < .006) { if (s < best) { best = s; what = 5; } break; } s += h; if (s > tr + 3.) break; } }
  vec3 p = o + d * best; if (what == 0) return room(d); if (what == 1) return ground(p, d, 0.) ;
  if (what == 2) { vec3 n = normalize(vec3(p.xy / length(p.xy), -slope)); float h = p.z - lift; return steel(p, d, n, .92 * mix(.55, 1., smoothstep(0., .35, h))); }
  if (what == 3) { vec3 n = -normalize(vec3(p.xy / length(p.xy), -slope)), r = reflect(d, n); float up = clamp((p.z - lift - brim) / (tall - brim), 0., 1.), lit = .5 + .5 * dot(n.xy, normalize(SUN.xy)); return mix(vec3(.20, .11, .055), vec3(.52, .47, .43), smoothstep(.0, .75, up)) * (.55 + .65 * lit); }
  if (what == 4) { float r = length(p.xy) / (base + slope * brim); vec2 q = p.xy, g0 = q + 1.6 * vec2(cloud(q * .5 + 3.), cloud(q * .5 + 21.)); float swirl = cloud(g0 * .6 + 5.); vec3 c = mix(vec3(.47, .245, .105), vec3(.60, .355, .175), smoothstep(.36, .66, swirl)); float b = 0.;
    for (int k = 0; k < 4; k++) { float s = 1.6 + float(k * k) * .9; vec2 g = q * s + float(k) * 9.7, i = floor(g); float often = .22 + .62 * smoothstep(.62, .98, r); for (int m = 0; m < 9; m++) { vec2 cell = i + vec2(m % 3 - 1, m / 3 - 1); float h = hash(cell + 1.7); if (h > often) continue; vec2 at = cell + vec2(hash(cell + 13.1), hash(cell + 41.9)); float R0 = .10 + .20 * hash(cell + 77.), e = length(g - at); b += smoothstep(.05, .0, abs(e - R0)) * .15 + smoothstep(.05, .0, length(g - at - vec2(-.35, -.35) * R0)) * .25 - smoothstep(R0, .0, e) * .05; } }
    c += b * vec3(1., .82, .6); c *= .6 + .4 * smoothstep(1., .93, r); return c * 1.25 + room(reflect(d, vec3(0, 0, 1))) * .02; }
  vec3 near = vec3(p.xy / length(p.xy) * R, lift + tall - w), n = normalize(p - near), r = reflect(d, n); return mix(vec3(.30, .29, .29), room(r) * vec3(.66, .69, .73), smoothstep(-.25, .2, r.z)) + pow(max(dot(r, SUN), 0.), 60.) * 1.2; }
void main(){ vec3 sum = vec3(0); for (int i = 0; i < 4; i++) { pass = i; vec2 j = vec2(i & 1, i >> 1) * .5 - .25, q = (gl_FragCoord.xy + j - middle) / focal; vec3 c = scene(eye, normalize(ax * q.x + ay * q.y + az)); c = c / (1. + c * .18) * 1.12; sum += pow(clamp(c, 0., 1.), vec3(1. / 2.2)); } color = vec4(sum / 4., 1.); }`;
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
export function stage(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false }); if (!gl) return null; let u, tex, last = null;
  const start = () => { const program = gl.createProgram(); for (const [type, text] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); } gl.linkProgram(program); gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0); u = Object.fromEntries(['size', 'middle', 'eye', 'ax', 'ay', 'az', 'mat', 'focal', 'base', 'slope', 'tall', 'lift', 'sheet', 'page'].map((n) => [n, gl.getUniformLocation(program, n)])); tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (last) lay(last); };
  const lay = (sheet) => { last = sheet; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet); gl.generateMipmap(gl.TEXTURE_2D); };
  start(); return { lay, start, draw({ eye, look, focal, middle, tumbler, lift, mat }) { if (gl.isContextLost()) return; const az = unit(look.map((v, i) => v - eye[i])), ax = unit(cross(az, [0, 0, 1])), ay = cross(ax, az); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u.middle, middle[0], canvas.height - middle[1]); gl.uniform3fv(u.eye, eye); gl.uniform3fv(u.ax, ax); gl.uniform3fv(u.ay, ay); gl.uniform3fv(u.az, az); gl.uniform1f(u.focal, focal); gl.uniform1f(u.mat, mat); gl.uniform1f(u.base, tumbler.base / 2); gl.uniform1f(u.slope, (tumbler.top - tumbler.base) / 2 / tumbler.tall); gl.uniform1f(u.tall, tumbler.tall); gl.uniform1f(u.lift, lift); gl.uniform4f(u.page, PAGE.w, PAGE.h, PAGE.x, PAGE.y); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
}
