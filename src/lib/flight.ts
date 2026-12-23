/**
 * Shuttle flight with quadratic drag, in metres and seconds. A feather shuttle's terminal
 * speed is about 6.8 m/s, which is why it leaves the racket fast and then drops steeply.
 */
const gravity = 9.81;
const terminalSpeed = 6.8;
const drag = gravity / terminalSpeed ** 2;

export type Point = { x: number; y: number };
export type FlightState = Point & { t: number; vx: number; vy: number };
export type Launch = { from: Point; angle: number; speed: number; direction?: 1 | -1 };

const acceleration = (vx: number, vy: number) => {
  const speed = Math.hypot(vx, vy);
  return { ax: -drag * speed * vx, ay: -gravity - drag * speed * vy };
};

/** Fourth-order Runge-Kutta, until the shuttle falls through `untilY`. */
export function simulate(launch: Launch, { untilY = 0, dt = 1 / 600, maxTime = 8 } = {}): FlightState[] {
  const radians = (launch.angle * Math.PI) / 180;
  let { x, y } = launch.from;
  let vx = (launch.direction ?? 1) * launch.speed * Math.cos(radians);
  let vy = launch.speed * Math.sin(radians);
  let t = 0;
  const path: FlightState[] = [{ t, x, y, vx, vy }];

  while (t < maxTime) {
    const k1 = acceleration(vx, vy);
    const vx2 = vx + (k1.ax * dt) / 2, vy2 = vy + (k1.ay * dt) / 2;
    const k2 = acceleration(vx2, vy2);
    const vx3 = vx + (k2.ax * dt) / 2, vy3 = vy + (k2.ay * dt) / 2;
    const k3 = acceleration(vx3, vy3);
    const vx4 = vx + k3.ax * dt, vy4 = vy + k3.ay * dt;
    const k4 = acceleration(vx4, vy4);

    const nextX = x + (dt / 6) * (vx + 2 * vx2 + 2 * vx3 + vx4);
    const nextY = y + (dt / 6) * (vy + 2 * vy2 + 2 * vy3 + vy4);
    const nextVx = vx + (dt / 6) * (k1.ax + 2 * k2.ax + 2 * k3.ax + k4.ax);
    const nextVy = vy + (dt / 6) * (k1.ay + 2 * k2.ay + 2 * k3.ay + k4.ay);

    if (nextVy < 0 && nextY <= untilY) {
      // Land exactly on the line rather than one step below it.
      const f = (y - untilY) / (y - nextY);
      path.push({ t: t + f * dt, x: x + f * (nextX - x), y: untilY, vx: vx + f * (nextVx - vx), vy: vy + f * (nextVy - vy) });
      break;
    }
    t += dt;
    x = nextX;
    y = nextY;
    vx = nextVx;
    vy = nextVy;
    path.push({ t, x, y, vx, vy });
  }
  return path;
}

export const landing = (path: FlightState[]) => path[path.length - 1];
export const apex = (path: FlightState[]) => path.reduce((top, p) => (p.y > top.y ? p : top));

export type Projection = { origin: Point; screenOrigin: Point; sx: number; sy: number };
export type Frame = Point & { progress: number; angle: number };

/** Samples a flight evenly in time and maps it to screen pixels, with the shuttle's heading. */
export function project(path: FlightState[], to: Projection, samples = 48): Frame[] {
  const total = landing(path).t || 1;
  let i = 1;
  return Array.from({ length: samples }, (_, n) => {
    const t = (total * n) / (samples - 1);
    while (i < path.length - 1 && path[i].t < t) i++;
    const a = path[i - 1], b = path[i];
    const f = b.t === a.t ? 0 : (t - a.t) / (b.t - a.t);
    const mix = (key: "x" | "y" | "vx" | "vy") => a[key] + f * (b[key] - a[key]);
    return {
      progress: t / total,
      x: to.screenOrigin.x + (mix("x") - to.origin.x) * to.sx,
      y: to.screenOrigin.y - (mix("y") - to.origin.y) * to.sy,
      angle: (Math.atan2(-mix("vy") * to.sy, mix("vx") * to.sx) * 180) / Math.PI,
    };
  });
}

/** A side view of a regulation court, in metres. */
export const court = {
  length: 13.4,
  netX: 6.7,
  netHeight: 1.524,
  postHeight: 1.55,
  netDepth: 0.76,
  shortService: 1.98,
  longServiceDoubles: 0.76,
};
