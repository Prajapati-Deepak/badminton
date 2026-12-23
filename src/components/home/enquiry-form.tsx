"use client";

import { useEffect, useState, type FormEvent } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/field";
import { chooseLevelEvent, levels, type LevelId } from "@/lib/levels";
import { site } from "@/lib/site";

/** There is no server behind the site: this writes the email and hands it to the visitor's own mail app. */
export function EnquiryForm() {
  const [level, setLevel] = useState<LevelId>("student");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const choose = (event: Event) => setLevel((event as CustomEvent<LevelId>).detail);
    window.addEventListener(chooseLevelEvent, choose);
    return () => window.removeEventListener(chooseLevelEvent, choose);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const chosen = levels.find((l) => l.id === level)!;
    const body = [
      `Name: ${get("name")}`,
      `Player's age: ${get("age")}`,
      `Level: ${chosen.name} (${chosen.who.toLowerCase()})`,
      get("message") && `\n${get("message")}`,
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Enquiry about batches")}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} className="grid gap-6 on-white rounded-[1.75rem] p-6 sm:p-9 lg:rounded-[2.25rem] lg:p-10">
      <div className="grid gap-6 sm:grid-cols-[1fr_8rem]">
        <Input id="name" label="Your name" autoComplete="name" required />
        <Input id="age" label="Player’s age" type="number" inputMode="numeric" min={3} max={99} required />
      </div>
      <fieldset>
        <legend className="mb-1.5 text-base font-semibold">Player’s level</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {levels.map((l) => (
            <label
              key={l.id}
              className="flex min-h-12 cursor-pointer items-center rounded-xl border border-[color-mix(in_oklab,var(--ink)_30%,transparent)] px-3.5 py-2 text-base leading-snug transition-colors hover:border-ink has-checked:border-violet has-checked:bg-violet has-checked:font-semibold has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-violet"
            >
              <input type="radio" name="level" value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)} className="sr-only" />
              {l.who}
            </label>
          ))}
        </div>
      </fieldset>
      <Textarea id="message" label="Anything else? (optional)" />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className={buttonStyles({ className: "max-sm:w-full" })}>Write the email</button>
        <p role="status" className="max-w-[22rem] flex-1 basis-56 type-small text-soft">
          {opened
            ? "Your mail app should have opened with the message ready. If it didn’t, call or email us directly."
            : "Opens your mail app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
