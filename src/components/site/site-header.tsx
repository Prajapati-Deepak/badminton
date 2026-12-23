"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { enquireHref, navLinks } from "@/lib/site";

const loadMenu = () => import("./mobile-menu");
const MobileMenu = dynamic(() => loadMenu().then((m) => m.MobileMenu), { ssr: false });
const linkStyles = "text-base font-medium text-soft transition-colors hover:text-ink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menuWanted, setMenuWanted] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  /** Clear over the hero, then tucked away while reading down and back on the way up. */
  const [place, setPlace] = useState<"top" | "shown" | "hidden">("top");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 24) setPlace("top");
      else if (Math.abs(y - last) < 6) return;
      else setPlace(y > last ? "hidden" : "shown");
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fetch the menu once the page has settled, so the first tap opens it at once.
  useEffect(() => {
    if (!window.matchMedia("(max-width: 63.98rem)").matches) return;
    const timer = window.setTimeout(() => void loadMenu(), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[translate,background-color] duration-300 ease-out focus-within:translate-y-0",
        place === "top" ? "on-violet bg-transparent! [--logo-ground:var(--color-night)]" : "on-white",
        place === "hidden" && "-translate-y-full",
      )}
    >
      <div className="wrap flex h-18 items-center justify-between gap-3 lg:gap-8">
        <Link href="/"><Logo /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}><Link href={link.href} className={linkStyles}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-6 lg:flex">
          <Link href="/login" className={linkStyles}>Log in</Link>
          <Link href={enquireHref} className={buttonStyles({ size: "sm" })}>Enquire</Link>
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => {
            setMenuWanted(true);
            setOpen(true);
          }}
          className={buttonStyles({ variant: "outline", size: "sm", className: "lg:hidden" })}
        >
          Menu
        </button>
        {menuWanted && <MobileMenu open={open} onOpenChange={setOpen} returnFocusTo={menuButton} />}
      </div>
    </header>
  );
}
