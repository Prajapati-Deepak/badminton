"use client";

import { useState } from "react";
import { buttonStyles, textLink } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { site } from "@/lib/site";
import type { SignInMode } from "./sign-in-page";

/** Accounts aren't built yet. Nothing typed here is sent or kept; submitting only says so. */
export function SignInForm({ mode }: { mode: SignInMode }) {
  const [tried, setTried] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
      }}
      className="mt-8 grid gap-5"
    >
      {mode === "signup" && <Input id="name" label="Name" autoComplete="name" required />}
      <Input id="email" label="Email" type="email" autoComplete="email" required />
      <Input id="password" label="Password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} required />
      <button type="submit" className={buttonStyles()}>
        {mode === "signup" ? "Create account" : "Log in"}
      </button>
      <p role="status" className="type-small empty:hidden">
        {tried && (
          <>
            Accounts aren’t open yet. To join a batch, call{" "}
            <a href={site.phone.href} className={textLink}>{site.phone.display}</a>.
          </>
        )}
      </p>
    </form>
  );
}
