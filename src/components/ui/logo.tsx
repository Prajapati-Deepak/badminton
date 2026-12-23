import { site } from "@/lib/site";

/** The mark is a shuttle's flight: up fast, down steeply. */
export const Logo = () => (
  <span className="flex items-center gap-2.5 font-display text-lg leading-tight font-bold tracking-tight">
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-9 shrink-0">
      <rect width="32" height="32" rx="8" fill="var(--logo-ground, var(--color-violet))" />
      <path d="M6 23C10 8 21 5 25 22" fill="none" stroke="var(--color-lime)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="25" cy="23" r="2.8" fill="#fff" />
    </svg>
    <span>{site.academyName ?? site.mentor}</span>
  </span>
);
