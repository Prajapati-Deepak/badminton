import { look, type Seen } from "@/lib/camera";
import { court } from "@/lib/flight";
import { courtLines, courtWidth, rally, type Vec } from "@/lib/rally";

/** Share of each step spent in flight; the rest is the camera swinging round to the next player. */
export const flightShare = 0.72;
const colors = { floor: "#4f2bc6", apron: "#22154d", lime: "#d6f24b", feather: "#f7f5ff", cork: "#f0dcb4" };

/** Azimuth and elevation in degrees, distance in metres. One view per shot, then a closing one. */
type View = { az: number; el: number; dist: number; x: number; y: number; z: number };
const mid = courtWidth / 2;
const wide: View[] = [
  { az: 100, el: 13, dist: 18, x: 6.7, y: 2.7, z: mid },
  { az: 42, el: 20, dist: 15.5, x: 7, y: 1.2, z: mid },
  { az: 74, el: 9, dist: 8.2, x: 6.7, y: 1.1, z: 1.8 },
  { az: 118, el: 20, dist: 17, x: 6, y: 1.8, z: mid },
  { az: 34, el: 12, dist: 13.5, x: 6.8, y: 1.3, z: mid },
  { az: 54, el: 24, dist: 17, x: 6.8, y: 0.8, z: mid },
];
/** A phone is tall, so it looks down the length of the court instead of across it. */
const tall: View[] = [
  { az: 152, el: 24, dist: 19, x: 7, y: 2.4, z: mid },
  { az: 30, el: 26, dist: 18, x: 7, y: 1, z: mid },
  { az: 66, el: 14, dist: 10, x: 6.7, y: 1, z: 2 },
  { az: 38, el: 24, dist: 18.5, x: 6.4, y: 1.8, z: mid },
  { az: 24, el: 18, dist: 17, x: 6.6, y: 1.1, z: mid },
  { az: 14, el: 32, dist: 19, x: 6.8, y: 0.4, z: mid },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function stateAt(progress: number) {
  const step = Math.min(rally.length - 1, Math.max(0, Math.floor(progress)));
  const within = clamp(progress - step);
  const flown = clamp(within / flightShare);
  const path = rally[step].path;
  const at = flown * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(at));
  const a = path[i], b = path[i + 1], f = at - i;
  const at3 = (key: "x" | "y" | "z" | "speed" | "vx" | "vy") => mix(a[key], b[key], f);
  return { step, within, flown, index: at, position: { x: at3("x"), y: at3("y"), z: at3("z") }, speed: at3("speed"), vx: at3("vx"), vy: at3("vy") };
}

export function drawRally(ctx: CanvasRenderingContext2D, w: number, h: number, progress: number) {
  const isWide = w >= 1.25 * h;
  const views = isWide ? wide : tall;
  const now = stateAt(progress);
  const { step, within } = now;
  const turn = smooth(clamp((within - 0.55) / 0.45));
  const from = views[step], to = views[step + 1];
  const v = (key: keyof View) => mix(from[key], to[key], turn);
  const az = (v("az") * Math.PI) / 180, el = (v("el") * Math.PI) / 180, dist = v("dist");
  const target = { x: v("x"), y: v("y"), z: v("z") };
  const eye = {
    x: target.x + dist * Math.cos(el) * Math.cos(az),
    y: target.y + dist * Math.sin(el),
    z: target.z + dist * Math.cos(el) * Math.sin(az),
  };
  const lens = isWide
    ? { focal: Math.min(0.82 * w, 1.55 * h), cx: 0.63 * w, cy: 0.55 * h }
    : { focal: Math.min(1.42 * w, 0.95 * h), cx: 0.5 * w, cy: 0.43 * h };
  const camera = look({ eye, target }, lens);

  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const line = (p: Vec, q: Vec) => {
    const seen = camera.line(p, q);
    if (!seen) return;
    ctx.moveTo(seen[0].x, seen[0].y);
    ctx.lineTo(seen[1].x, seen[1].y);
  };
  const fill = (corners: Vec[], color: string) => {
    const seen = corners.map(camera.point);
    if (seen.some((s) => !s)) return;
    ctx.beginPath();
    seen.forEach((s, i) => (i ? ctx.lineTo(s!.x, s!.y) : ctx.moveTo(s!.x, s!.y)));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };
  const ground = (edge: number, color: string) =>
    fill([{ x: -edge, y: 0, z: -edge }, { x: court.length + edge, y: 0, z: -edge }, { x: court.length + edge, y: 0, z: courtWidth + edge }, { x: -edge, y: 0, z: courtWidth + edge }], color);

  ground(1.5, colors.apron);
  ground(0, colors.floor);
  ctx.beginPath();
  for (const [x1, z1, x2, z2] of courtLines) line({ x: x1, y: 0, z: z1 }, { x: x2, y: 0, z: z2 });
  ctx.strokeStyle = "rgb(255 255 255 / 0.82)";
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Where each player meets the shuttle.
  const ring = (at: Vec, radius: number, alpha: number) => {
    ctx.beginPath();
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * 2 * Math.PI;
      const s = camera.point({ x: at.x + radius * Math.cos(a), y: 0, z: at.z + radius * Math.sin(a) });
      if (s) ctx.lineTo(s.x, s.y);
    }
    ctx.strokeStyle = colors.lime;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
  const shot = rally[step];
  ring(shot.from, 0.42 + 0.5 * clamp(now.flown * 3), 1 - clamp(now.flown * 3));
  ring(shot.from, 0.42, 0.45);
  ring(shot.to, mix(0.8, 0.42, now.flown), 0.3 + 0.7 * now.flown);

  drawNet(ctx, line);

  // Earlier shots stay as faint lines, so the rally builds up.
  const trace = (path: Vec[], until: number, end?: Vec) => {
    ctx.beginPath();
    for (let i = 0; i <= Math.floor(until); i++) {
      const s = camera.point(path[i]);
      if (s) ctx.lineTo(s.x, s.y);
    }
    const s = end && camera.point(end);
    if (s) ctx.lineTo(s.x, s.y);
  };
  ctx.strokeStyle = "rgb(205 188 255 / 0.38)";
  ctx.lineWidth = 1.8;
  for (const past of rally.slice(0, step)) {
    trace(past.path, past.path.length - 1);
    ctx.stroke();
  }
  trace(shot.path, now.index, now.position);
  ctx.strokeStyle = colors.lime;
  ctx.lineWidth = isWide ? 4 : 3.2;
  ctx.stroke();

  // The shadow says where over the court the shuttle is.
  const shade = camera.point({ ...now.position, y: 0 });
  if (shade) {
    ctx.beginPath();
    ctx.ellipse(shade.x, shade.y, (0.24 * lens.focal) / shade.depth, (0.09 * lens.focal) / shade.depth, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "rgb(10 5 26 / 0.5)";
    ctx.fill();
  }
  drawShuttle(ctx, camera.point, now.position, heading(shot.from, shot.to, now.vx, now.vy));
  return now;
}

function drawNet(ctx: CanvasRenderingContext2D, line: (p: Vec, q: Vec) => void) {
  const { netX: x, netHeight: top, netDepth, postHeight } = court;
  ctx.beginPath();
  for (let i = 0; i <= 36; i++) line({ x, y: top, z: (i / 36) * courtWidth }, { x, y: top - netDepth, z: (i / 36) * courtWidth });
  for (let i = 1; i <= 5; i++) line({ x, y: top - (i / 5) * netDepth, z: 0 }, { x, y: top - (i / 5) * netDepth, z: courtWidth });
  ctx.strokeStyle = "rgb(255 255 255 / 0.24)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.beginPath();
  line({ x, y: top, z: 0 }, { x, y: top, z: courtWidth });
  line({ x, y: 0, z: 0 }, { x, y: postHeight, z: 0 });
  line({ x, y: 0, z: courtWidth }, { x, y: postHeight, z: courtWidth });
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function heading(from: Vec, to: Vec, along: number, up: number): Vec {
  const flat = Math.hypot(to.x - from.x, to.z - from.z);
  const size = Math.hypot(along, up) || 1;
  return { x: ((to.x - from.x) / flat) * (along / size), y: up / size, z: ((to.z - from.z) / flat) * (along / size) };
}

/** A shuttle flies cork first. Drawn several times life size, or it would be a dot. */
function drawShuttle(ctx: CanvasRenderingContext2D, see: (p: Vec) => Seen | null, at: Vec, d: Vec) {
  const length = 0.62, flare = 0.25, neck = 0.1, feathers = 14;
  const sideways = Math.hypot(d.x, d.z) || 1e-6;
  const r = { x: -d.z / sideways, y: 0, z: d.x / sideways };
  const u = { x: r.y * d.z - r.z * d.y, y: r.z * d.x - r.x * d.z, z: r.x * d.y - r.y * d.x };
  const around = (along: number, radius: number, a: number) =>
    see({
      x: at.x + d.x * along + radius * (r.x * Math.cos(a) + u.x * Math.sin(a)),
      y: at.y + d.y * along + radius * (r.y * Math.cos(a) + u.y * Math.sin(a)),
      z: at.z + d.z * along + radius * (r.z * Math.cos(a) + u.z * Math.sin(a)),
    });
  const loop = (along: number, radius: number, count = feathers) =>
    Array.from({ length: count }, (_, i) => around(along, radius, (i / count) * 2 * Math.PI));
  const skirt = loop(-length, flare), waist = loop(0, neck), cork = loop(0.02, neck * 1.12, 18), nose = see({ x: at.x + d.x * 0.17, y: at.y + d.y * 0.17, z: at.z + d.z * 0.17 });
  if (!nose || [...skirt, ...waist, ...cork].some((p) => !p)) return;

  const blade = (i: number) => {
    const next = (i + 1) % feathers;
    ctx.beginPath();
    ctx.moveTo(waist[i]!.x, waist[i]!.y);
    ctx.lineTo(skirt[i]!.x, skirt[i]!.y);
    ctx.lineTo(skirt[next]!.x, skirt[next]!.y);
    ctx.lineTo(waist[next]!.x, waist[next]!.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = "rgb(90 70 150 / 0.55)";
  // Far feathers first, so the near ones cover them.
  Array.from({ length: feathers }, (_, i) => i)
    .sort((a, b) => skirt[b]!.depth - skirt[a]!.depth)
    .forEach((i, order) => {
      ctx.fillStyle = order < feathers / 2 ? "#cfc6ea" : colors.feather;
      blade(i);
    });

  const middle = see(at)!;
  const size = Math.max(...cork.map((p) => Math.hypot(p!.x - middle.x, p!.y - middle.y)));
  ctx.beginPath();
  ctx.moveTo(middle.x, middle.y);
  ctx.lineTo(nose.x, nose.y);
  ctx.strokeStyle = colors.cork;
  ctx.lineWidth = 2 * size;
  ctx.lineCap = "round";
  ctx.stroke();
}
