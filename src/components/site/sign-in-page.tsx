import Image from "next/image";
import Link from "next/link";
import soumya from "@/assets/soumya-cutout.png";
import { Hall } from "@/components/home/hall";
import { textLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/placeholder";
import { SignInForm } from "./sign-in-form";

const copy = {
  login: { title: "Welcome back", lead: "Log in with your email.", ask: "New here?", link: "Sign up", href: "/signup" },
  signup: { title: "Join the academy", lead: "Create an account with your email.", ask: "Already have an account?", link: "Log in", href: "/login" },
  admin: { title: "Admin sign in", lead: "For the academy’s owner.", ask: "Not the owner?", link: "Log in here", href: "/login" },
};
export type SignInMode = keyof typeof copy;

export function SignInPage({ mode }: { mode: SignInMode }) {
  const text = copy[mode];
  return (
    <main id="main" className="on-white grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-[clamp(1.25rem,4vw,2.5rem)] pb-12">
        <div className="flex h-18 items-center justify-between">
          <Link href="/"><Logo /></Link>
          <Link href="/" className={`${textLink} text-base`}>Back to the site</Link>
        </div>
        <div className="m-auto w-full max-w-[25rem] py-12">
          <h1 className="type-heading">{text.title}</h1>
          <p className="mt-2 text-soft">{text.lead}</p>
          <SignInForm mode={mode} />
          <p className="mt-4 text-soft">
            {text.ask} <Link href={text.href} className={`${textLink} text-violet`}>{text.link}</Link>
          </p>
        </div>
      </div>
      <div className="hidden p-4 lg:block">
        <div className="on-violet relative size-full overflow-hidden rounded-[2.25rem]">
          <Hall className="absolute inset-0 size-full" />
          <Image src={soumya} alt="" preload sizes="30rem" className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2" />
        </div>
      </div>
    </main>
  );
}
