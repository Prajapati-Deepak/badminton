import { EnquiryForm } from "@/components/home/enquiry-form";
import { Hero } from "@/components/home/hero";
import { KitBag } from "@/components/home/kit-bag";
import { LevelStack } from "@/components/home/level-stack";
import { Rally } from "@/components/home/rally";
import { Story } from "@/components/home/story";
import { Walk } from "@/components/home/walk";
import { buttonStyles, textLink } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";
import { enquireHref, site } from "@/lib/site";

export default function HomePage() {
  const [mailbox, mailDomain] = site.email.split("@");
  const contact = [
    { label: "Phone", value: <a href={site.phone.href} className={textLink}>{site.phone.display}</a> },
    { label: "Email", value: <a href={`mailto:${site.email}`} className={textLink}>{mailbox}@<wbr />{mailDomain}</a> },
    { label: "Address", value: site.address },
    { label: "Training hours", value: site.trainingHours ?? <Placeholder>Training hours</Placeholder> },
  ];

  return (
    <>
      <Hero />
      <Story />

      <section id="levels" aria-labelledby="levels-title" className="on-white section-space">
        <div className="wrap">
          <h2 id="levels-title" className="type-heading">Start where the player is</h2>
          <p className="mt-4 max-w-[38rem] type-lead text-soft">
            Every player moves from student to athlete to champion. Training changes with them, and so does how far they can reach.
          </p>
          <LevelStack />
        </div>
      </section>

      <Walk />
      <Rally />

      <div className="on-white section-space pb-32! lg:pb-44!">
        <div className="wrap grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <KitBag />
          <section id="tournaments" aria-labelledby="tournaments-title" className="on-orange flex flex-col justify-between gap-16 rounded-[1.75rem] p-6 sm:p-10 lg:rounded-[2.25rem] lg:p-12">
            <div>
              <h2 id="tournaments-title" className="type-heading">Tournaments</h2>
              <p className="mt-3 type-lead">Match days are where the training shows.</p>
            </div>
            <div>
              <p className="type-title">No tournaments coming up right now</p>
              <p className="mt-2 text-soft">New ones appear here as soon as they’re announced.</p>
              <a href={enquireHref} className={buttonStyles({ className: "mt-6 max-sm:w-full" })}>Ask about the next one</a>
            </div>
          </section>
        </div>
      </div>

      <section id="contact" aria-labelledby="contact-title" className="on-lime section-space relative -mt-8 rounded-t-[2rem] lg:rounded-t-[3rem]">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 id="contact-title" className="type-heading">Ask about batches</h2>
            <p className="mt-4 max-w-[28rem] type-lead">
              Tell us who wants to play, and ask about timings, fees and which batch would fit.
            </p>
            <dl className="mt-9 max-w-[30rem]">
              {contact.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-baseline border-t border-rule py-3.5">
                  <dt className="text-soft">{label}</dt>
                  <dd className="font-semibold wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
