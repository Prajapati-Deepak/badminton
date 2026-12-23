"use client";

import { useState } from "react";

/** General advice for any beginner, not the academy's own rules. */
const items = [
  { title: "Non-marking indoor shoes", text: "They grip the court and protect the ankles. Running shoes can slip." },
  { title: "A light racket", text: "Beginners do best with a light, flexible one. Ask us before you buy." },
  { title: "Water and a small towel", text: "Badminton is quicker than it looks, and halls get warm." },
  { title: "Ten spare minutes", text: "Time to warm up the shoulders, wrists and ankles before the first shot." },
];

export function KitBag() {
  const [packed, setPacked] = useState<string[]>([]);
  const left = items.length - packed.length;
  return (
    <div className="on-lilac flex flex-col rounded-[1.75rem] p-6 sm:p-10 lg:rounded-[2.25rem] lg:p-12">
      <h2 className="type-heading">Pack for the first session</h2>
      <p role="status" className="mt-3 type-lead">
        {left === 0 ? "All packed. See you on court." : left === items.length ? "Four things. Tick them off as you go." : `${left} to go.`}
      </p>
      <ul className="mt-7 grid gap-2.5">
        {items.map(({ title, text }) => (
          <li key={title}>
            <label className="group flex cursor-pointer gap-4 rounded-2xl bg-white/45 p-4 transition-colors duration-200 hover:bg-white/70 has-checked:bg-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-night sm:p-5">
              <input
                type="checkbox"
                checked={packed.includes(title)}
                onChange={() => setPacked((now) => (now.includes(title) ? now.filter((t) => t !== title) : [...now, title]))}
                className="sr-only"
              />
              <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 border-night transition-colors duration-200 group-has-checked:bg-night">
                <svg viewBox="0 0 20 20" className="size-4">
                  <path d="M4 10.5 8.2 14.5 16 6" pathLength={1} strokeDasharray="1 1" fill="none" stroke="var(--color-lime)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-300 ease-out group-has-checked:[stroke-dashoffset:0]" />
                </svg>
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-soft">{text}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
