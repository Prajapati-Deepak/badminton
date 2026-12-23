"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type MouseEvent, type RefObject } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Logo } from "@/components/ui/placeholder";
import { accountLinks, enquireHref, navLinks } from "@/lib/site";

export function MobileMenu({
  open,
  onOpenChange,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}) {
  const router = useRouter();
  const destination = useRef<string | null>(null);

  // The page can't scroll while the menu is open, so go only once it has closed.
  function follow(event: MouseEvent, href: string) {
    event.preventDefault();
    destination.current = href;
    onOpenChange(false);
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(nowOpen) => {
        if (nowOpen || !destination.current) return;
        router.push(destination.current);
        destination.current = null;
      }}
    >
      <Dialog.Portal>
        <Dialog.Popup
          finalFocus={returnFocusTo}
          className="on-violet fixed inset-0 z-50 [--logo-ground:var(--color-night)] flex flex-col overflow-y-auto transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="wrap flex h-18 shrink-0 items-center justify-between border-b border-rule">
            <Logo />
            <Dialog.Close className={buttonStyles({ variant: "outline", size: "sm" })}>Close</Dialog.Close>
          </div>
          <nav aria-label="Main" className="wrap flex flex-1 flex-col gap-8 pt-4 pb-8">
            <ul>
              {[...navLinks, ...accountLinks].map((link) => (
                <li key={link.href} className="border-b border-rule">
                  <Link href={link.href} onClick={(e) => follow(e, link.href)} className="block py-3.5 font-display text-[1.625rem] leading-snug font-semibold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={enquireHref} onClick={(e) => follow(e, enquireHref)} className={buttonStyles({ className: "mt-auto w-full" })}>
              Enquire about batches
            </Link>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
