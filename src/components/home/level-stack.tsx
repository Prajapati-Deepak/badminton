import Image, { type StaticImageData } from "next/image";
import grip from "@/assets/grip-correction.jpg";
import trophies from "@/assets/players-with-trophies.jpg";
import band from "@/assets/resistance-band-footwork.jpg";
import { cn } from "@/lib/cn";
import { court, project, simulate } from "@/lib/flight";
import { levels, type LevelId } from "@/lib/levels";
import { LevelLink } from "./level-link";

/* Each level gets a longer shot, all drawn to one scale: a net shot, a drive, a clear. */
const launches = {
  net: { from: { x: 6.3, y: 1.25 }, angle: 72, speed: 3.54 },
  drive: { from: { x: 4.4, y: 1.45 }, angle: 8, speed: 23.18 },
  clear: { from: { x: 0.9, y: 2.6 }, angle: 38, speed: 46.81 },
};
const box = { w: 360, h: 132, floor: 124, margin: 8, sy: 16 };
const sx = (box.w - 2 * box.margin) / court.length;
const X = (m: number) => box.margin + m * sx;

function Reach({ stroke }: { stroke: keyof typeof launches }) {
  const route = project(simulate(launches[stroke]), { origin: { x: 0, y: 0 }, screenOrigin: { x: box.margin, y: box.floor }, sx, sy: box.sy }, 60);
  const end = route[route.length - 1];
  return (
    <svg viewBox={`0 0 ${box.w} ${box.h}`} aria-hidden="true" className="w-full max-w-[17rem] lg:max-w-[24rem]">
      <path d={`M${box.margin} ${box.floor}H${box.w - box.margin}M${X(court.netX)} ${box.floor}V${box.floor - court.netHeight * box.sy}`} stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.5" />
      <path className="reach-line" d={route.map((f, i) => `${i ? "L" : "M"}${f.x.toFixed(1)} ${f.y.toFixed(1)}`).join("")} pathLength={1} strokeDasharray="1 1" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx={end.x} cy={end.y} r="6.5" fill="currentColor" />
    </svg>
  );
}

const look: Record<LevelId, { surface: string; photo: StaticImageData; alt: string; crop: string }> = {
  student: { surface: "on-lime", photo: grip, alt: "Soumya guiding a young boy’s racket arm while other children wait behind", crop: "object-[50%_92%]" },
  athlete: { surface: "on-lilac", photo: band, alt: "A player lunging against a resistance band held by a coach", crop: "object-[55%_78%]" },
  champion: { surface: "on-orange", photo: trophies, alt: "Five young players in a row, each holding a trophy and a certificate", crop: "object-[45%_40%] origin-[72%_50%] scale-110" },
};

export const LevelStack = () => (
  <ol className="stack mt-12 grid gap-5 lg:mt-16">
    {levels.map((level, i) => {
      const { surface, photo, alt, crop } = look[level.id];
      return (
        <li key={level.id} className="stack-item" style={{ "--i": i }}>
          <article className={cn("stack-card grid grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-[1.75rem] p-3 lg:grid-cols-2 lg:grid-rows-1 short:min-h-0! short:grid-cols-2 short:grid-rows-1 lg:rounded-[2.25rem] lg:p-4", surface)}>
            <div className="relative min-h-40 overflow-hidden rounded-[1.25rem] short:order-2 lg:order-2 lg:rounded-[1.5rem]">
              <Image src={photo} alt={alt} fill placeholder="blur" sizes="(min-width: 1024px) 42rem, 100vw" className={cn("object-cover", crop)} />
            </div>
            <div className="flex flex-col justify-between gap-5 px-2 pt-5 pb-2 lg:px-8 lg:py-7">
              <div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-semibold">{level.who}</p>
                    <h3 className="type-heading">{level.name}</h3>
                  </div>
                  <div className="w-28 sm:w-40 lg:hidden"><Reach stroke={level.stroke} /></div>
                </div>
                <p className="mt-2 max-w-[26rem] type-lead">{level.text}</p>
              </div>
              <div className="hidden lg:block"><Reach stroke={level.stroke} /></div>
              <div className="flex flex-col gap-5">
                <ul className="flex flex-wrap gap-2 type-small font-medium">
                  {level.focus.map((item) => <li key={item} className="rounded-full border border-current/40 px-3 py-1">{item}</li>)}
                </ul>
                <LevelLink id={level.id} name={level.name} />
              </div>
            </div>
          </article>
        </li>
      );
    })}
  </ol>
);
