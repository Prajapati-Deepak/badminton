import type { Vec } from "@/lib/rally";

export type Camera = { eye: Vec; target: Vec };
export type Lens = { focal: number; cx: number; cy: number };
export type Seen = { x: number; y: number; depth: number };

const near = 0.25;

/** A pinhole camera, shared by the drawn hall in the hero and the live court. */
export function look({ eye, target }: Camera, { focal, cx, cy }: Lens) {
  const f = unit(target.x - eye.x, target.y - eye.y, target.z - eye.z);
  const r = unit(-f.z, 0, f.x);
  const u = { x: r.y * f.z - r.z * f.y, y: r.z * f.x - r.x * f.z, z: r.x * f.y - r.y * f.x };
  const toView = (p: Vec) => {
    const d = { x: p.x - eye.x, y: p.y - eye.y, z: p.z - eye.z };
    return { a: d.x * r.x + d.y * r.y + d.z * r.z, b: d.x * u.x + d.y * u.y + d.z * u.z, c: d.x * f.x + d.y * f.y + d.z * f.z };
  };
  const flat = (v: { a: number; b: number; c: number }): Seen => ({ x: cx + (focal * v.a) / v.c, y: cy - (focal * v.b) / v.c, depth: v.c });
  return {
    point: (p: Vec): Seen | null => {
      const v = toView(p);
      return v.c < near ? null : flat(v);
    },
    /** A line, trimmed where it passes behind the camera. */
    line: (p: Vec, q: Vec): [Seen, Seen] | null => {
      const v = toView(p), w = toView(q);
      if (v.c < near && w.c < near) return null;
      const trim = (from: typeof v, to: typeof v) => {
        const s = (near - from.c) / (to.c - from.c);
        return { a: from.a + s * (to.a - from.a), b: from.b + s * (to.b - from.b), c: near };
      };
      return [flat(v.c < near ? trim(v, w) : v), flat(w.c < near ? trim(w, v) : w)];
    },
  };
}

function unit(x: number, y: number, z: number): Vec {
  const size = Math.hypot(x, y, z) || 1;
  return { x: x / size, y: y / size, z: z / size };
}
