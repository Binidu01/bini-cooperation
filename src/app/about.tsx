import { useEffect } from "react";
import { Header, Footer } from "../components/navbar";
import { Reveal, display, sub, metal } from "../components/ui";
import { startScroll } from "../lib/scroll";

const intro = {
  heading: "About Bini Cooperation",
  body: "We’re a business consulting company. We help businesses plan, market and grow.",
};

const story = {
  heading: "Growth starts with understanding.",
  paragraphs: [
    "Every business is different, so we start by learning how yours works.",
    "Then we plan your marketing, run your campaigns and build the digital tools you need.",
  ],
};

const principles = {
  heading: "How we think",
  items: [
    { title: "Listen first", body: "We learn your business and goals before we suggest anything." },
    { title: "Keep it simple", body: "Clear plans in plain language, so you know what happens next." },
    { title: "Do the work", body: "We don’t stop at advice. We help you put the plan into action." },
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

function Intro() {
  return (
    <section aria-label="About" className="relative bg-black px-5 pt-40 pb-16 sm:px-8 md:pt-48 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h1 className={`${display} max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[0.01em] text-balance ${gradientText}`}>
            {intro.heading}
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className={`${sub} mt-6 max-w-2xl text-[19px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>{intro.body}</p>
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section aria-label="Our approach" className="relative bg-black px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 border-t border-[#15171B] py-16 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-start md:gap-16 md:py-24">
        <Reveal>
          <h2 className={headingClass}>{story.heading}</h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="space-y-5">
            {story.paragraphs.map((p) => (
              <p key={p} className={`${sub} max-w-md text-[19px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section aria-label="What we believe" className="relative bg-black px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-[#15171B] py-16 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16 md:py-24">
        <Reveal>
          <h2 className={`${headingClass} md:sticky md:top-32`}>{principles.heading}</h2>
        </Reveal>

        <Reveal delay={120}>
          <ul className="divide-y divide-[#15171B] border-y border-[#15171B]">
            {principles.items.map((p) => (
              <li key={p.title} className="py-8">
                <h3 className={`${display} text-[22px] font-medium leading-snug tracking-[0.01em] text-[#ECEDF1]`}>{p.title}</h3>
                <p className={`${sub} mt-2 max-w-lg text-[17px] leading-relaxed tracking-[0.02em] text-[#9A9DA6]`}>{p.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section aria-label="Contact" className="relative bg-black px-5 pb-32 sm:px-8 md:pb-44">
      <div className="mx-auto max-w-6xl border-t border-[#15171B] pt-16 md:pt-24">
        <Reveal className="flex max-w-3xl flex-col items-start">
          <h2 className={headingClass}>{finale.heading}</h2>
          <p className={`${sub} ${metal} mt-5 max-w-xl text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-snug tracking-[0.04em]`}>{finale.body}</p>
          <a
            href={finale.href}
            className="group relative mt-9 inline-flex items-center justify-center overflow-hidden rounded-md border border-[#2A2D33] bg-black/30 px-5 py-2 font-sub text-[15px] font-medium uppercase tracking-widest text-[#ECEDF1] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none"
          >
            <span aria-hidden="true" className="absolute inset-0 h-full w-full -translate-x-full bg-linear-to-r from-[#12A2EA]/0 via-[#12A2EA]/10 to-[#12A2EA]/0 transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
            <span className="relative z-10">{finale.label}</span>
          </a>
        </Reveal>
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