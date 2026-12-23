import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** Marks a fact the owner still has to supply. */
export const Placeholder = ({ children }: { children: ReactNode }) => (
  <span data-placeholder className="inline-block rounded-md border border-dashed border-current/50 px-2 py-0.5">
    <span className="sr-only">Placeholder: </span>
    {children}
  </span>
);

/** The mark is a shuttle's flight: up fast, down steeply. */
export const Logo = () => (
  <span className="flex items-center gap-3 font-display text-lg font-bold tracking-tight">
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-9 shrink-0">
      <rect width="32" height="32" rx="8" fill="var(--logo-ground, var(--color-violet))" />
      <path d="M6 23C10 8 21 5 25 22" fill="none" stroke="var(--color-lime)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="25" cy="23" r="2.8" fill="#fff" />
    </svg>
    <span>{site.academyName ?? <Placeholder>Academy name</Placeholder>}</span>
  </span>
);
