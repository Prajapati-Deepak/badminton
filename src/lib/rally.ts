import { court, landing, simulate, type FlightState } from "@/lib/flight";

/** Metres. x runs along the court, y is up, z runs across it. */
export type Vec = { x: number; y: number; z: number };

/**
 * One textbook rally. Each shot starts where the last one was met, so the five read as a
 * single exchange. The player on the left hits the first, third and fifth.
 */
const shots = [
  { id: "clear", label: "Clear", angle: 36, text: "High and deep. It pushes the opponent to the back line and buys time to recover.", when: "When you need a moment to get back to the centre." },
  { id: "drop", label: "Drop", angle: 2, text: "The same swing, taken off at the last moment, so it falls just over the net.", when: "When the other player is waiting deep." },
  { id: "net", label: "Net shot", angle: 56, text: "A soft touch that only just clears the tape and tumbles down the other side.", when: "When you can reach the net early." },
  { id: "lift", label: "Lift", angle: 57, text: "Sent up from below the tape to the far corner, to escape from the front.", when: "When the shuttle is already too low to attack." },
  { id: "smash", label: "Smash", angle: -12.5, text: "Hit hard and steep from the highest point you can reach, to finish the rally.", when: "When the lift falls short or floats." },
] as const;

const contacts: Vec[] = [
  { x: 1, y: 2.6, z: 2 },
  { x: 12.3, y: 2.6, z: 4.7 },
  { x: 5.8, y: 1.15, z: 1.3 },
  { x: 7.5, y: 0.8, z: 2.2 },
  { x: 2.6, y: 2.85, z: 4.4 },
  { x: 10.9, y: 0, z: 1.4 },
];

const reach = (from: Vec, to: Vec, angle: number, speed: number) =>
  simulate({ from: { x: 0, y: from.y }, angle, speed }, { untilY: to.y, dt: 1 / 240 });

export type Shot = (typeof shots)[number] & { from: Vec; to: Vec; path: (Vec & FlightState & { speed: number })[]; seconds: number };

export const rally: Shot[] = shots.map((shot, i) => {
  const from = contacts[i], to = contacts[i + 1];
  const distance = Math.hypot(to.x - from.x, to.z - from.z);
  // Drag has no closed form, so search for the speed that lands the shuttle on the next racket.
  let slow = 1, fast = 140;
  for (let n = 0; n < 34; n++) {
    const middle = (slow + fast) / 2;
    if (landing(reach(from, to, shot.angle, middle)).x < distance) slow = middle;
    else fast = middle;
  }
  const flight = reach(from, to, shot.angle, fast);
  const seconds = landing(flight).t;
  const samples = 72;
  let k = 0;
  const path = Array.from({ length: samples }, (_, n) => {
    const t = (seconds * n) / (samples - 1);
    while (k < flight.length - 1 && flight[k].t < t) k++;
    const s = flight[k];
    const share = Math.min(1, s.x / distance);
    return { ...s, x: from.x + share * (to.x - from.x), z: from.z + share * (to.z - from.z), speed: Math.hypot(s.vx, s.vy) * 3.6 };
  });
  return { ...shot, from, to, path, seconds };
});

export const courtWidth = 6.1;
const { length, netX, shortService, longServiceDoubles } = court;
const side = 0.46;
/** Every painted line on a doubles court, as pairs of [x, z]. */
export const courtLines: [number, number, number, number][] = [
  [0, 0, length, 0], [0, courtWidth, length, courtWidth], [0, side, length, side], [0, courtWidth - side, length, courtWidth - side],
  [0, 0, 0, courtWidth], [length, 0, length, courtWidth],
  [longServiceDoubles, 0, longServiceDoubles, courtWidth], [length - longServiceDoubles, 0, length - longServiceDoubles, courtWidth],
  [netX - shortService, 0, netX - shortService, courtWidth], [netX + shortService, 0, netX + shortService, courtWidth],
  [0, courtWidth / 2, netX - shortService, courtWidth / 2], [netX + shortService, courtWidth / 2, length, courtWidth / 2],
];
