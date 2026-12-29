import { useEffect } from "react";
import { Header, Footer } from "../components/navbar";
import { Hero } from "../components/hero";
import { Services } from "../components/services";
import { Reveal, display, sub, metal } from "../components/ui";
import { startScroll } from "../lib/scroll";

const heading = `${display} text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-[0.01em] text-balance bg-linear-to-b from-white via-[#D8DAE0] to-[#A3A6B0] bg-clip-text text-transparent`;
const body = `${sub} text-[18px] leading-relaxed tracking-[0.02em] text-[#9A9DA6]`;

const model = [
  {
    name: "Consult",
    text: "We study how your business works and agree a plan with you.",
    problems: ["No clear direction for growth"],
    get: "A clear plan with priorities",
  },
  {
    name: "Build",
    text: "Our software team builds your website, business system or automation.",
    problems: ["Slow, inefficient work", "Systems that don’t connect"],
    get: "Tools that fit the way you work",
  },
  {
    name: "Grow",
    text: "We run your social media and marketing campaigns.",
    problems: ["Too few new customers"],
    get: "More ways to reach customers",
  },
];

const steps = [
  { name: "Discover", text: "Understand your business, objectives and current challenges.", tech: "We map your workflow to see where time and enquiries get lost." },
  { name: "Strategize", text: "Identify opportunities and agree a plan.", tech: "We sketch the screens and automations before anything is built." },
  { name: "Execute", text: "Carry out the agreed strategy, marketing or technology.", tech: "We build with Bini.js, our own open-source React framework." },
  { name: "Optimize", text: "Review outcomes and find the next improvements.", tech: "We track agreed measures and improve what the numbers show." },
];

// the business model: what we solve, what we do, what you get
function Model() {
  return (
    <section aria-label="How we help" className="bg-black px-5 py-24 sm:px-8 md:py-32">
      <Reveal className="mx-auto max-w-6xl">
        <h2 className={`${heading} max-w-3xl`}>A software company that also plans and markets.</h2>
        <p className={`${body} mt-5 max-w-xl`}>One team to solve the problem, from the plan to the software to the marketing.</p>

        <div className="mt-14 divide-y divide-[#1D2025] border-y border-[#1D2025]">
          {model.map((m) => (
            <article key={m.name} className="grid gap-5 py-10 md:grid-cols-[1fr_1fr_1.4fr] md:gap-10">
              <h3 className={`${display} text-[clamp(2rem,4vw,3rem)] font-semibold leading-none text-white`}>{m.name}</h3>
              <div>
                <p className={`${sub} text-[14px] text-[#12A2EA]`}>When you have</p>
                {m.problems.map((p) => (
                  <p key={p} className={`${sub} mt-2 text-[18px] leading-snug text-[#ECEDF1]`}>{p}</p>
                ))}
              </div>
              <div>
                <p className={body}>{m.text}</p>
                <p className={`${sub} mt-4 text-[17px] text-[#ECEDF1]`}>
                  <span className="text-[#12A2EA]">You get: </span>
                  {m.get}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// cards that stack on top of each other while you scroll
function Process() {
  return (
    <section aria-label="Our process" className="bg-black px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className={heading}>From problem to progress.</h2>
        <p className={`${body} mt-5 max-w-xl`}>Each step pairs business thinking with a technology tool.</p>

        <div className="mt-14">
          {steps.map((step, i) => (
            <article
              key={step.name}
              style={{ top: `calc(5rem + ${i * 1.25}rem)` }}
              className="sticky mb-[12vh] grid min-h-72 gap-8 rounded-3xl border border-[#23272E] bg-linear-to-b from-[#12151A] to-[#08090B] p-7 shadow-[0_-20px_40px_rgba(0,0,0,0.6)] last:mb-0 md:grid-cols-2 md:p-12"
            >
              <div>
                <h3 className={`${display} text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-none text-white`}>{step.name}</h3>
                <p className={`${body} mt-5 max-w-sm`}>{step.text}</p>
              </div>
              <div className="self-end rounded-2xl bg-[#12A2EA]/10 p-6">
                <span aria-hidden className="mb-4 block h-0.5 w-10 bg-[#12A2EA]" />
                <p className={`${sub} text-[18px] leading-snug text-[#ECEDF1]`}>{step.tech}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// no entrance animation here, so the fade above is used only once
function Closing() {
  return (
    <section aria-label="Contact" className="relative bg-black px-5 pb-32 pt-8 text-center sm:px-8 md:pb-44">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <h2 className={heading}>Ready to grow your business?</h2>
        <p className={`${sub} ${metal} mt-5 max-w-md text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-snug tracking-[0.04em]`}>
          Tell us what you sell, who you want to reach, and where you want to go next.
        </p>
        <a
          href="/contact"
          className="mt-9 inline-flex items-center justify-center rounded-md border border-[#2A2D33] bg-black/30 px-5 py-2 font-sub text-[15px] font-medium uppercase tracking-widest text-[#ECEDF1] transition-colors hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none"
        >
          Contact
        </a>
      </div>
    </section>
  );
}

export default function Page() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return startScroll(reduced);
  }, []);

  return (
    <main className="min-h-screen bg-black antialiased">
      <Header />
      <Hero />
      <Model />
      <Services />
      <Process />
      <Closing />
      <Footer />
    </main>
  );
}