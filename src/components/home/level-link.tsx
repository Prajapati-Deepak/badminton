"use client";

import { buttonStyles } from "@/components/ui/button";
import { chooseLevelEvent, type LevelId } from "@/lib/levels";
import { enquireHref } from "@/lib/site";

/** Goes to the enquiry form with this level already chosen. */
export const LevelLink = ({ id, name }: { id: LevelId; name: string }) => (
  <a
    href={enquireHref}
    onClick={() => window.dispatchEvent(new CustomEvent(chooseLevelEvent, { detail: id }))}
    className={buttonStyles({ className: "self-start max-sm:w-full" })}
  >
    Ask about {name.toLowerCase()} level
  </a>
);
