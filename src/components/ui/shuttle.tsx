import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/* Drawn flying right: feathers on the left, cork on the right, in a 100 by 64 box. */
const scallop = 61 / 8;
const feathers = Array.from({ length: 8 }, (_, i) => {
  const from = 62.5 - i * scallop;
  const to = from - scallop;
  return `Q 0.6 ${(from + to) / 2} 5 ${to}`;
}).join(" ");
const skirt = `M 5 1.5 Q 37.5 9.6 70 21 L 70 43 Q 37.5 54.4 5 62.5 ${feathers} Z`;
const quills = Array.from({ length: 7 }, (_, i) => {
  const y = 1.5 + (i + 1) * scallop;
  return `M 6 ${y.toFixed(2)} L 69 ${(21 + (22 / 61) * (y - 1.5)).toFixed(2)}`;
}).join(" ");
const thread = (x: number) => {
  const inset = 19.5 * ((x - 5) / 65);
  return `M ${x} ${(1.5 + inset - 0.6).toFixed(2)} Q ${x + 3} 32 ${x} ${(62.5 - inset + 0.6).toFixed(2)}`;
};
const cork = "M 70 20.5 H 85 A 11.5 11.5 0 0 1 85 43.5 H 70 Z";

export const shuttleAspect = 0.64;

export const Shuttle = ({ className, ...props }: ComponentProps<"svg">) => (
  <svg viewBox="0 0 100 64" aria-hidden="true" focusable="false" className={cn("block overflow-visible", className)} {...props}>
    <path d={skirt} fill="#f5f7f3" />
    <path d="M 5 32 L 70 32 L 70 43 Q 37.5 54.4 5 62.5 Z" fill="#c4d0c8" opacity="0.5" />
    <path d={quills} stroke="#9fb0a6" strokeWidth="0.7" fill="none" />
    <path d={`${thread(28)} ${thread(47)}`} stroke="#7d9086" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    <path d={skirt} fill="none" stroke="#7d9086" strokeWidth="0.8" strokeLinejoin="round" />
    <path d={cork} fill="#ead9b8" />
    <path d="M 70 32 H 96.5 A 11.5 11.5 0 0 1 85 43.5 H 70 Z" fill="#c2a77c" opacity="0.6" />
    <rect x="70" y="20.5" width="5" height="23" fill="#5a34d6" />
    <ellipse cx="88" cy="26.5" rx="4.5" ry="2" fill="#fffaf0" opacity="0.7" />
    <path d={cork} fill="none" stroke="#8f7a55" strokeWidth="0.8" />
  </svg>
);
