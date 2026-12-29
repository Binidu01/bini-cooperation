import { useEffect, useRef } from "react";
import { Header, Footer } from "../components/navbar";
import { Visual, type VisualKind } from "../components/services";
import { Icon, Reveal, display, sub, metal } from "../components/ui";
import { startScroll, onFrame } from "../lib/scroll";

const intro = {
  heading: "Consult. Build. Grow.",
  body: "We’re a software company that also consults and markets. We plan the right moves, build what you need and help customers find you.",
};

const offerings: { kind: VisualKind; id: string; stage: string; title: string; summary: string; points: string[] }[] = [
  {
    kind: "consulting",
    id: "business-consulting",
    stage: "Consult",
    title: "Business Consulting",
    summary: "Find out what to improve first.",
    points: ["Business review", "Customer journey", "Sales process", "Action plan"],
  },
  {
    kind: "software",
    id: "software-engineering",
    stage: "Build",
    title: "Software Engineering",
    summary: "Tools built around the way you work.",
    points: ["Business websites", "Web applications", "Enquiry forms", "Internal tools"],
  },
  {
    kind: "transformation",
    id: "digital-transformation",
    stage: "Build",
    title: "Digital Transformation",
    summary: "Spend less time on repetitive work.",
    points: ["Workflow review", "Simple automation", "Connected tools", "Reporting"],
  },
  {
    kind: "growth",
    id: "marketing-growth",
    stage: "Grow",
    title: "Marketing & Growth",
    summary: "Reach more customers with social media and campaigns.",
    points: ["Marketing strategy", "Social media", "Campaigns", "Result reports"],
  },
];

const gradientText = "bg-linear-to-b from-white via-[#D8DAE0] to-[#A3A6B0] bg-clip-text text-transparent";

function Intro() {
  return (
    <section aria-label="Services" className="relative bg-black px-5 pt-40 pb-16 sm:px-8 md:pt-48 md:pb-24">
      <Reveal className="mx-auto max-w-6xl">
        <h1 className={`${display} text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[0.01em] ${gradientText}`}>
          {intro.heading}
        </h1>
        <p className={`${sub} mt-6 max-w-xl text-[19px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>{intro.body}</p>
      </Reveal>
    </section>
  );
}

function Offering({ o, i }: { o: (typeof offerings)[number]; i: number }) {
  const rootRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const flip = i % 2 === 1;

  useEffect(() => {
    const root = rootRef.current!;
    const art = artRef.current!;
    const text = textRef.current!;
    const wide = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return onFrame(() => {
      const vh = window.innerHeight;
      [art, text].forEach((el, n) => {
        // desktop: both meet as the section pins. phone: each arrives as it scrolls into view
        const raw = wide.matches
          ? (vh * 0.8 - root.getBoundingClientRect().top) / (vh * 0.8)
          : (vh - el.getBoundingClientRect().top) / (vh * 0.45);
        const t = reduced ? 1 : Math.min(1, Math.max(0, raw));
        const side = (n === 0) !== flip ? -1 : 1;
        el.style.transform = `translate3d(${side * Math.pow(1 - t, 3) * 60}vw, 0, 0)`;
        el.style.opacity = String(t);
      });
    });
  }, [flip]);

  return (
    <article ref={rootRef} id={o.id} className="border-t border-[#15171B] md:h-[180svh]">
      <div className="py-16 md:sticky md:top-0 md:flex md:h-svh md:items-center md:pt-24 md:pb-6">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-20">
          <div ref={artRef} className={flip ? "md:order-2" : ""}>
            <div className="mx-auto w-full max-w-sm rounded-[18px] bg-white/2 p-2.5 shadow-[inset_0_0_0_1px_#23262C] md:max-w-[min(24rem,48svh)]">
              <div className="aspect-3/4 overflow-hidden rounded-xl bg-black shadow-[inset_0_0_0_1px_#23262C]">
                <Visual kind={o.kind} />
              </div>
            </div>
          </div>

          <div ref={textRef}>
            <p className={`${sub} mb-3 text-[16px] uppercase tracking-widest text-[#12A2EA]`}>{o.stage}</p>
            <h2 className={`${display} text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[0.01em] ${gradientText}`}>
              {o.title}
            </h2>
            <p className={`${sub} ${metal} mt-4 text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-snug tracking-[0.03em]`}>{o.summary}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {o.points.map((p) => (
                <li key={p} className={`${sub} flex items-start gap-2.5 text-[16px] tracking-[0.03em] text-[#D8DAE0]`}>
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-[#12A2EA]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

function Offerings() {
  return (
    <section aria-label="Our services" className="relative overflow-x-clip bg-black px-5 sm:px-8">
      {offerings.map((o, i) => (
        <Offering key={o.id} o={o} i={i} />
      ))}
    </section>
  );
}

function Closing() {
  return (
    <section aria-label="Contact" className="bg-black px-5 py-32 text-center sm:px-8">
      <h2 className={`${display} text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.15] ${gradientText}`}>
        Not sure where to start?
      </h2>
      <p className={`${sub} mx-auto mt-5 max-w-md text-[18px] leading-relaxed text-[#9A9DA6]`}>
        Tell us the problem, and we’ll suggest the first step.
      </p>
      <a
        href="/contact"
        className="mt-9 inline-flex rounded-md border border-[#2A2D33] px-5 py-2 font-sub text-[15px] font-medium uppercase tracking-widest text-[#ECEDF1] transition-colors hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none"
      >
        Contact
      </a>
    </section>
  );
}

export default function ServicesPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return startScroll(reduced);
  }, []);

  return (
    <main className="min-h-screen bg-black antialiased">
      <Header />
      <Intro />
      <Offerings />
      <Closing />
      <Footer />
    </main>
  );
}