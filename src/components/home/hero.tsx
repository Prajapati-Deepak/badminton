import Image from "next/image";
import soumya from "@/assets/soumya-cutout.png";
import { buttonStyles } from "@/components/ui/button";
import { Shuttle } from "@/components/ui/shuttle";
import { enquireHref, site } from "@/lib/site";
import { Hall } from "./hall";

export const Hero = () => (
  <section aria-labelledby="hero-title" className="hero on-violet">
    <div className="sticky top-0 h-svh min-h-[36rem] overflow-clip">
      {/* The hall's vanishing point sits behind the figure: centred on a phone, to the right on a desktop. */}
      <div className="absolute inset-y-0 left-1/2 w-[max(240vw,190svh)] -translate-x-1/2 lg:left-[70%] lg:w-[max(150vw,190svh)]">
        <Hall className="hero-hall size-full origin-[50%_51%]" />
      </div>

      <div className="wrap relative flex h-full flex-col lg:justify-center">
        <div className="hero-copy relative z-10 max-w-[38rem] pt-24 lg:max-w-[46%] lg:pt-14">
          <h1 id="hero-title" className="type-display">From first grip to match day</h1>
          <p className="mt-4 max-w-[31rem] type-lead text-soft lg:mt-6">
            Badminton coaching in {site.address} with {site.mentor}: sound technique, steady discipline and a calm head under pressure.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-9">
            <a href={enquireHref} className={buttonStyles({ className: "max-sm:flex-1" })}>Ask about batches</a>
            <a href={site.phone.href} aria-label={`Call ${site.phone.display}`} className={buttonStyles({ variant: "outline", className: "max-sm:flex-1" })}>
              Call<span className="hidden sm:inline">&nbsp;{site.phone.display}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero-figure absolute bottom-0 left-1/2 aspect-[440/924] -translate-x-1/2 lg:left-[70%]">
        <div className="hero-figure-move relative size-full origin-bottom">
          <Image
            src={soumya}
            alt={`${site.mentor} with a racket raised, ready to play an overhead stroke`}
            preload
            sizes="(min-width: 1024px) 26rem, 62vw"
            className="size-full object-contain object-bottom"
          />
          {/* Comes in on load to meet the racket, then flies out past the visitor on scroll. */}
          <div aria-hidden="true" className="absolute top-[6.5%] left-[44%] w-[17%]">
            <div className="hero-shuttle-hit"><div className="hero-shuttle-x"><div className="hero-shuttle-y"><Shuttle className="w-full rotate-[14deg]" /></div></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
