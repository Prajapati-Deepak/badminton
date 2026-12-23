import type { Metadata } from "next";
import Link from "next/link";
import { Hall } from "@/components/home/hall";
import { buttonStyles } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="on-violet relative grid min-h-svh overflow-clip [--logo-ground:var(--color-night)]">
      <Hall className="absolute inset-0 size-full opacity-45" />
      <div className="wrap relative flex flex-col">
        <div className="flex h-18 items-center"><Link href="/"><Logo /></Link></div>
        <div className="my-auto max-w-[34rem] py-16">
          <h1 className="type-display">That one landed out</h1>
          <p className="mt-5 type-lead">This page doesn’t exist, or it has moved.</p>
          <Link href="/" className={buttonStyles({ className: "mt-8" })}>Back to the home page</Link>
        </div>
      </div>
    </main>
  );
}
