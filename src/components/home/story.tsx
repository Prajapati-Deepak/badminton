import Image from "next/image";
import photo from "@/assets/coaching-demonstration.jpg";
import { site } from "@/lib/site";

const paragraphs = [
  "I dreamed of representing India in badminton. I trained for it from childhood, through years of rigorous, disciplined practice and many competitions.",
  "Then an unexpected injury stopped me before I could play for my country.",
  "Coaching became my way forward. In every child who commits to the sport, I see the same promise I had made to myself.",
];
const total = paragraphs.join(" ").split(" ").length;
const starts = paragraphs.map((_, i) => paragraphs.slice(0, i).join(" ").split(" ").filter(Boolean).length);

/** Soumya's own words, each lighting up as the reader reaches it. */
export const Story = () => (
  <section id="mentor" aria-labelledby="mentor-title" className="on-night relative z-10 -scroll-mt-20 rounded-t-[2rem] lg:rounded-t-[3rem]">
    <div className="wrap grid gap-x-20 gap-y-10 py-[clamp(4.5rem,3rem+6vw,9rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="drift overflow-hidden rounded-[1.75rem]">
          <Image
            src={photo}
            alt="Soumya Shrivastava showing a young player how to shape an overhead stroke"
            placeholder="blur"
            sizes="(min-width: 1024px) 32rem, 100vw"
            className="aspect-[4/5] w-full object-cover object-[40%_72%] lg:aspect-auto lg:h-[min(40rem,calc(100svh-9rem))]"
          />
        </div>
      </div>
      <div className="story lg:py-[12vh]">
        <h2 id="mentor-title" className="type-title text-lime">{site.mentor}, mentor and founder</h2>
        <div className="mt-6 grid gap-[0.9em] font-display text-[clamp(1.625rem,1.25rem+1.7vw,2.75rem)] leading-[1.22] font-semibold tracking-[-0.018em]">
          {paragraphs.map((text, p) => (
            <p key={text}>
              {text.split(" ").map((word, w) => (
                <span key={w}><span className="story-word" style={{ "--at": ((starts[p] + w) / total).toFixed(3) }}>{word}</span> </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </div>
  </section>
);
