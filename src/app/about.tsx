import { useEffect } from "react";
import { Header, Footer } from "../components/navbar";
import { Reveal, display, sub, metal } from "../components/ui";
import { startScroll } from "../lib/scroll";

const intro = {
  heading: "About Bini Cooperation",
  body: "We’re a software company that also consults and markets. We help businesses plan, build and grow.",
};

const story = {
  heading: "Growth starts with understanding.",
  paragraphs: [
    "Every business is different, so we start by learning how yours works.",
    "Then we agree a plan, build the software you need and run your social media and marketing campaigns.",
    "We build with Bini.js, our own open-source React framework.",
  ],
};

const principles = {
  heading: "How we think",
  items: [
    { title: "Listen first", body: "We learn your business and goals before we suggest anything." },
    { title: "Keep it simple", body: "Clear plans in plain language, so you know what happens next." },
    { title: "Do the work", body: "We don’t stop at advice. We build the tools and run the campaigns." },
    { title: "Keep improving", body: "We check the results and adjust the plan." },
  ],
};

const finale = {
  heading: "Let’s grow your business.",
  body: "Tell us where you want to go next.",
  label: "Contact",
  href: "/contact",
};

const gradientText = "bg-linear-to-b from-white via-[#D8DAE0] to-[#A3A6B0] bg-clip-text text-transparent";
const headingClass = `${display} text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-[0.01em] text-balance ${gradientText}`;

// the only entrance animation on this page
function Intro() {
  return (
    <section aria-label="About" className="relative bg-black px-5 pt-40 pb-16 sm:px-8 md:pt-48 md:pb-24">
      <Reveal className="mx-auto max-w-6xl">
        <h1 className={`${display} max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[0.01em] text-balance ${gradientText}`}>
          {intro.heading}
        </h1>
        <p className={`${sub} mt-6 max-w-2xl text-[19px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>{intro.body}</p>
      </Reveal>
    </section>
  );
}

function Story() {
  return (
    <section aria-label="Our approach" className="relative bg-black px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 border-t border-[#15171B] py-16 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-start md:gap-16 md:py-24">
        <h2 className={headingClass}>{story.heading}</h2>
        <div className="space-y-5">
          {story.paragraphs.map((p) => (
            <p key={p} className={`${sub} max-w-md text-[19px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section aria-label="What we believe" className="relative bg-black px-5 sm:px-8">
      <div className="mx-auto max-w-6xl border-t border-[#15171B] py-16 md:py-24">
        <h2 className={headingClass}>{principles.heading}</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {principles.items.map((p) => (
            <article key={p.title} className="rounded-3xl border border-[#23272E] bg-linear-to-b from-[#12151A] to-[#08090B] p-7">
              <h3 className={`${display} text-[22px] font-medium leading-snug text-[#ECEDF1]`}>{p.title}</h3>
              <p className={`${sub} mt-3 text-[17px] leading-relaxed text-[#9A9DA6]`}>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section aria-label="Contact" className="relative bg-black px-5 pb-32 sm:px-8 md:pb-44">
      <div className="mx-auto flex max-w-6xl flex-col items-start border-t border-[#15171B] pt-16 md:pt-24">
        <h2 className={headingClass}>{finale.heading}</h2>
        <p className={`${sub} ${metal} mt-5 max-w-xl text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-snug tracking-[0.04em]`}>{finale.body}</p>
        <a
          href={finale.href}
          className="mt-9 inline-flex rounded-md border border-[#2A2D33] bg-black/30 px-5 py-2 font-sub text-[15px] font-medium uppercase tracking-widest text-[#ECEDF1] transition-colors hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none"
        >
          {finale.label}
        </a>
      </div>
    </section>
  );
}

export default function AboutPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return startScroll(reduced);
  }, []);

  return (
    <main className="min-h-screen bg-black antialiased">
      <Header />
      <Intro />
      <Story />
      <Principles />
      <Closing />
      <Footer />
    </main>
  );
}