import { useEffect, useRef } from "react";
import { Header, Footer } from "../components/navbar";
import { Hero } from "../components/hero";
import { Services } from "../components/services";
import { Reveal, display, sub, metal } from "../components/ui";
import { startScroll, onFrame } from "../lib/scroll";

const vision = {
  heading: "Grow with us.",
  body: "We’re a business consulting company. We plan your marketing, run your campaigns and build the digital tools to help you grow.",
};

function Vision() {
  const rootRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLHeadingElement>(null);
  const rightRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const left = leftRef.current!;
    const right = rightRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return onFrame(() => {
      const { top } = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the section enters, finishes while it is pinned, then holds
      const t = reduced ? 1 : Math.min(1, Math.max(0, (vh * 0.7 - top) / (vh * 1.2)));
      const gap = Math.pow(1 - t, 3) * 60;

      left.style.transform = `translate3d(${-gap}vw, 0, 0)`;
      right.style.transform = `translate3d(${gap}vw, 0, 0)`;
      left.style.opacity = right.style.opacity = String(t);
    });
  }, []);

  return (
    <section id="vision" ref={rootRef} aria-label="Vision" className="relative h-[200svh] bg-black">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden px-5 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-end md:gap-16">
          <h2
            ref={leftRef}
            className={`${display} text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-[0.01em] text-balance bg-linear-to-b from-white via-[#D8DAE0] to-[#A3A6B0] bg-clip-text text-transparent`}
          >
            {vision.heading}
          </h2>
          <p ref={rightRef} className={`${sub} max-w-md text-[19px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>
            {vision.body}
          </p>
        </div>
      </div>
    </section>
  );
}

const finale = {
  heading: "Ready to grow your business?",
  sub: "Tell us what you sell, who you want to reach, and where you want to go next.",
  button: "Contact",
  href: "/contact",
};

function Closing() {
  return (
    <section aria-label="Contact" className="relative bg-black px-5 pb-32 pt-8 text-center sm:px-8 md:pb-44">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center">
        <h2
          className={`${display} max-w-3xl text-[clamp(1.375rem,3.6vw,2.75rem)] font-semibold leading-[1.2] tracking-[0.02em] text-balance bg-linear-to-b from-white via-[#D8DAE0] to-[#A3A6B0] bg-clip-text text-transparent`}
        >
          {finale.heading}
        </h2>
        <p className={`${sub} ${metal} mt-5 max-w-md text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-snug tracking-[0.04em]`}>
          {finale.sub}
        </p>
        <a
          href={finale.href}
          className="group relative mt-9 inline-flex items-center justify-center overflow-hidden rounded-md border border-[#2A2D33] bg-black/30 px-5 py-2 font-sub text-[15px] font-medium uppercase tracking-widest text-[#ECEDF1] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none"
        >
          <span aria-hidden="true" className="absolute inset-0 h-full w-full -translate-x-full bg-linear-to-r from-[#12A2EA]/0 via-[#12A2EA]/10 to-[#12A2EA]/0 transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
          <span className="relative z-10">{finale.button}</span>
        </a>
      </Reveal>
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
      <Services />
      <Vision />
      <Closing />
      <Footer />
    </main>
  );
}