import Image from "next/image";
import line from "@/assets/group-session.jpg";

const principles = [
  { title: "Fundamentals first", text: "A sound grip, footwork and technique. A strong base makes every advanced skill easier to learn." },
  { title: "Mental strength", text: "Matches are won under pressure. Players learn to compete hard and take something from every result." },
  { title: "Character and discipline", text: "Respect, punctuality, accountability and self-belief, on court and off it." },
  { title: "Health for life", text: "Badminton is a way into a fit, balanced life that lasts well beyond the court." },
];

/** The training photo opens to the full screen; on a phone the view then walks along the line of players. */
export const Walk = () => (
  <section id="approach" aria-labelledby="approach-title" className="on-night">
    <div className="walk">
      <div className="walk-stage">
        <div className="walk-window">
          <Image
            src={line}
            alt="Soumya lunging to demonstrate a low shot to a line of young players holding rackets"
            placeholder="blur"
            sizes="(max-aspect-ratio: 157/100) 157vh, 100vw"
            className="walk-photo object-cover object-[50%_80%]"
          />
          <div aria-hidden="true" className="walk-shade absolute inset-0 bg-[linear-gradient(to_top,rgb(21_13_46/0.96),rgb(21_13_46/0.72)_24%,rgb(21_13_46/0)_52%,rgb(21_13_46/0)_62%,rgb(21_13_46/0.72)_88%)]" />
        </div>
        <div className="walk-copy wrap py-14">
          <h2 id="approach-title" className="max-w-[15ch] type-heading">Good strokes are only half of the training</h2>
          <ul className="walk-captions max-w-[34rem] max-lg:mt-8">
            {principles.map((p, i) => (
              <li key={p.title} className="walk-caption" style={{ "--i": i }}>
                <h3 className="type-title">{p.title}</h3>
                <p className="mt-2 type-lead text-soft">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
