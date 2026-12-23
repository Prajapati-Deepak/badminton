import { look } from "@/lib/camera";
import { court } from "@/lib/flight";
import { courtLines, courtWidth, type Vec } from "@/lib/rally";

/*
 * The training hall as line work, seen from the back of the court. It is drawn once on the
 * server from real court measurements; the lamps switch on from the far end when the page opens.
 */
const board = { w: 2000, h: 1100 };
const view = look(
  { eye: { x: -3.4, y: 1.75, z: courtWidth / 2 }, target: { x: 9, y: 2.2, z: courtWidth / 2 } },
  { focal: 780, cx: board.w / 2, cy: 560 },
);
const n = (v: number) => v.toFixed(1);
const stroke = (a: Vec, b: Vec) => {
  const seen = view.line(a, b);
  return seen ? `M${n(seen[0].x)} ${n(seen[0].y)}L${n(seen[1].x)} ${n(seen[1].y)}` : "";
};
const quad = (corners: Vec[]) => corners.map((c) => view.point(c)!).map((p, i) => `${i ? "L" : "M"}${n(p.x)} ${n(p.y)}`).join("") + "Z";

const painted = courtLines.map(([x1, z1, x2, z2]) => stroke({ x: x1, y: 0, z: z1 }, { x: x2, y: 0, z: z2 })).join("");
const floor = quad([{ x: -3, y: 0, z: -5 }, { x: 17, y: 0, z: -5 }, { x: 17, y: 0, z: courtWidth + 5 }, { x: -3, y: 0, z: courtWidth + 5 }]);
const wall = quad([{ x: 17, y: 0, z: -5 }, { x: 17, y: 8, z: -5 }, { x: 17, y: 8, z: courtWidth + 5 }, { x: 17, y: 0, z: courtWidth + 5 }]);

const { netX, postHeight, netHeight, netDepth } = court;
const mesh = [
  ...Array.from({ length: 41 }, (_, i) => (i / 40) * courtWidth).map((z) => stroke({ x: netX, y: netHeight, z }, { x: netX, y: netHeight - netDepth, z })),
  ...Array.from({ length: 6 }, (_, i) => netHeight - (i / 5) * netDepth).map((y) => stroke({ x: netX, y, z: 0 }, { x: netX, y, z: courtWidth })),
].join("");
const tape = stroke({ x: netX, y: netHeight, z: 0 }, { x: netX, y: netHeight, z: courtWidth });
const posts = [0, courtWidth].map((z) => stroke({ x: netX, y: 0, z }, { x: netX, y: postHeight, z })).join("");

const rows = [14, 11.8, 9.6, 7.4, 5.2];
const lamps = rows.map((x) =>
  [-1.6, courtWidth + 0.2].map((z) => quad([{ x, y: 6.2, z }, { x: x + 1.3, y: 6.2, z }, { x: x + 1.3, y: 6.2, z: z + 1.4 }, { x, y: 6.2, z: z + 1.4 }])).join(""),
);

export const Hall = ({ className }: { className?: string }) => (
  <svg viewBox={`0 0 ${board.w} ${board.h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id="hall-floor" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#6a44e6" />
        <stop offset="1" stopColor="#3f1fa8" />
      </linearGradient>
      <radialGradient id="hall-glow" cx="0.5" cy="0.45" r="0.5">
        <stop offset="0" stopColor="#8f6cff" stopOpacity="0.85" />
        <stop offset="1" stopColor="#8f6cff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d={wall} fill="#6540e2" />
    <rect className="lamp" style={{ "--i": 1 }} width={board.w} height={board.h} fill="url(#hall-glow)" />
    <path d={floor} fill="url(#hall-floor)" />
    <path d={painted} stroke="#fff" strokeOpacity="0.6" strokeWidth="3" fill="none" />
    <path d={mesh} stroke="#fff" strokeOpacity="0.28" strokeWidth="1" fill="none" />
    <path d={tape} stroke="#fff" strokeWidth="5" fill="none" />
    <path d={posts} stroke="#fff" strokeWidth="6" fill="none" />
    <g className="lamps">
      {lamps.map((d, i) => <path key={rows[i]} className="lamp" style={{ "--i": i }} d={d} fill="#fbf9ff" />)}
    </g>
  </svg>
);
