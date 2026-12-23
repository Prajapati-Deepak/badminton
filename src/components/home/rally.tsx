"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { rally } from "@/lib/rally";
import { drawRally, flightShare } from "./rally-court";

const steps = rally.length;
const stillQuery = "(prefers-reduced-motion: reduce)";

/** Scrolling plays one rally, shot by shot. The buttons jump to a shot. */
export function Rally() {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const speed = useRef<HTMLSpanElement>(null);
  const meters = useRef<(HTMLSpanElement | null)[]>([]);
  /** Where the rally stands when motion is reduced: the end of the chosen shot. */
  const chosen = useRef(0);
  const refresh = useRef(() => {});

  useEffect(() => {
    const area = section.current, board = canvas.current;
    const ctx = board?.getContext("2d");
    if (!area || !board || !ctx) return;
    const still = matchMedia(stillQuery);
    const size = { w: 0, h: 0 };
    let shown = 0, frame = 0, last = 0, visible = false;

    const wanted = () => {
      if (still.matches) return chosen.current + flightShare;
      const travel = area.offsetHeight - innerHeight;
      const share = Math.min(1, Math.max(0, -area.getBoundingClientRect().top / travel));
      return share * (steps - 1 + flightShare + 0.12);
    };
    const paint = () => {
      const now = drawRally(ctx, size.w, size.h, shown);
      setActive(now.step);
      if (speed.current) speed.current.textContent = String(Math.round(now.speed));
      meters.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${i < now.step ? 1 : i > now.step ? 0 : now.flown})`;
      });
    };
    // Ease towards the scroll position, so a notched mouse wheel looks as smooth as a finger.
    const tick = (time: number) => {
      const gap = Math.min(0.05, (time - last) / 1000);
      last = time;
      const goal = wanted();
      shown = still.matches || Math.abs(goal - shown) < 0.0008 ? goal : shown + (goal - shown) * (1 - Math.exp(-11 * gap));
      paint();
      frame = visible && shown !== goal ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame || !visible || !size.w) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    refresh.current = wake;

    const fit = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const density = Math.min(2, devicePixelRatio || 1);
      size.w = width;
      size.h = height;
      board.width = Math.round(width * density);
      board.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      shown = wanted();
      paint();
    });
    fit.observe(board);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    }, { rootMargin: "20%" });
    seen.observe(area);
    addEventListener("scroll", wake, { passive: true });
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      fit.disconnect();
      seen.disconnect();
      removeEventListener("scroll", wake);
      still.removeEventListener("change", wake);
    };
  }, []);

  function choose(step: number) {
    chosen.current = step;
    const area = section.current;
    if (!area) return;
    if (matchMedia(stillQuery).matches) return refresh.current();
    const travel = area.offsetHeight - innerHeight;
    const share = (step + flightShare - 0.04) / (steps - 1 + flightShare + 0.12);
    scrollTo({ top: area.offsetTop + share * travel, behavior: "smooth" });
  }

  return (
    <section ref={section} id="strokes" aria-labelledby="strokes-title" className="on-night relative -scroll-mt-20 motion-safe:h-[560svh]">
      <div className="sticky top-0 h-svh min-h-[20rem] overflow-clip">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-night)_18rem,transparent_26rem)] wide:bg-[linear-gradient(to_right,rgb(21_13_46/0.95)_28%,transparent_50%)]" />
        <div className="wrap relative flex h-full flex-col justify-between pt-20 pb-5 lg:pt-28 lg:pb-12 short:pt-5 short:pb-3">
          <div className="max-w-[24rem]">
            <h2 id="strokes-title" className="type-heading">Five shots, one rally</h2>
            <p className="mt-3 text-soft max-lg:hidden short:hidden">Every shot sets up the next. Scroll to play the point, or pick a shot.</p>
          </div>

          <div className="grid gap-5 wide:max-w-[25rem] short:max-w-[22rem] short:gap-2.5">
            <div className="grid items-end">
              {rally.map((shot, i) => (
                <div
                  key={shot.id}
                  className={cn(
                    "col-start-1 row-start-1 self-end transition-[opacity,transform] ease-out",
                    i === active ? "opacity-100 delay-100 duration-300" : cn("pointer-events-none opacity-0 duration-100", i > active ? "translate-y-4" : "-translate-y-4"),
                  )}
                >
                  <h3 className="type-title text-lime">{shot.label}</h3>
                  <p className="mt-1.5 lg:text-lg">{shot.text}</p>
                  <p className="mt-1.5 text-soft short:hidden">{shot.when}</p>
                </div>
              ))}
            </div>
            <p aria-hidden="true" className="flex items-baseline gap-2 text-soft">
              <span ref={speed} className="min-w-[1.9ch] font-display text-[2.25rem] leading-none font-bold text-ink">{Math.round(rally[0].path[0].speed)}</span>
              km/h, slowing as it flies
            </p>
            <div role="group" aria-label="Choose a shot" className="grid grid-cols-[1fr_1fr_1.35fr_1fr_1.15fr] gap-1.5 sm:gap-2">
              {rally.map((shot, i) => (
                <button
                  key={shot.id}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => choose(i)}
                  className={cn("cursor-pointer pt-3 pb-2 text-left type-small font-semibold whitespace-nowrap transition-colors", i === active ? "text-ink" : "text-soft hover:text-ink")}
                >
                  <span aria-hidden="true" className="mb-2 block h-1 overflow-hidden rounded-full bg-white/20">
                    <span ref={(el) => { meters.current[i] = el; }} className="block h-full origin-left bg-lime" style={{ transform: "scaleX(0)" }} />
                  </span>
                  {shot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
