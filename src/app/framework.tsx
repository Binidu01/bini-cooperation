import { useEffect, type ReactNode } from "react";
import { Header, Footer } from "../components/navbar";
import { Reveal, display, sub } from "../components/ui";
import { startScroll } from "../lib/scroll";

const DOCS = "https://bini.js.org/";
const GITHUB = "https://github.com/Binidu01/bini-cli";

const highlights = [
  { title: "Fast by default", body: "The dev server starts instantly and rebuilds as you type." },
  { title: "File-based routing", body: "Create a file and it becomes a route. The route manifest is generated for you." },
  { title: "Web and desktop", body: "Ship to the browser or to the desktop with Tauri from one React codebase." },
];

const features = [
  { title: "Prerendering and SSR", body: "Render at build time or on the server, so pages load fast and can be indexed." },
  { title: "Layouts and boundaries", body: "Nested layouts with loading, error and 404 boundaries." },
  { title: "API routes", body: "Build your backend with Hono, inside the same project." },
  { title: "Modern styling", body: "Tailwind CSS v4 works out of the box, with a few starter styles." },
  { title: "One-CLI deploys", body: "Zero-config deployment for web, desktop and mobile." },
  { title: "Open source", body: "Read the code, report issues and help decide what comes next." },
];

const primary = `${sub} inline-flex items-center justify-center rounded-full bg-[#EDEDED] px-6 py-3 text-[16px] font-medium text-black transition-colors hover:bg-[#D8DAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12A2EA]`;
const secondary = `${sub} inline-flex items-center justify-center rounded-full border border-[#2A2D33] bg-[#0A0A0A] px-6 py-3 text-[16px] font-medium text-[#ECEDF1] transition-colors hover:border-[#12A2EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12A2EA]`;
const title = `${display} text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.15] text-balance text-[#F5F5F7]`;

function External({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

const B_PATH = "M8.04688 29.9219V24.8047C9.1276 25.4948 10.2734 25.8398 11.4844 25.8398C12.5651 25.8398 13.4245 25.5013 14.0625 24.8242C14.7135 24.1341 15.0391 23.1901 15.0391 21.9922C15.0391 20.4818 14.4596 19.2904 13.3008 18.418C12.1419 17.5326 10.5078 17.0573 8.39844 16.9922V12.6758C9.84375 12.5716 10.9635 12.1289 11.7578 11.3477C12.5651 10.5664 12.9688 9.53125 12.9688 8.24219C12.9688 7.14844 12.6758 6.28906 12.0898 5.66406C11.5169 5.03906 10.7422 4.72656 9.76562 4.72656C7.36979 4.72656 6.17188 6.32161 6.17188 9.51172V30.0781H0V9.58984C0 6.6862 0.891927 4.36198 2.67578 2.61719C4.45964 0.872396 6.9401 0 10.1172 0C12.9427 0 15.1758 0.716146 16.8164 2.14844C18.457 3.56771 19.2773 5.39714 19.2773 7.63672C19.2773 9.22526 18.8086 10.6185 17.8711 11.8164C16.9466 13.0143 15.7487 13.8346 14.2773 14.2773V14.3555C19.0039 15.2539 21.3672 17.8516 21.3672 22.1484C21.3672 24.4922 20.5404 26.4844 18.8867 28.125C17.2461 29.7526 15.0195 30.5664 12.207 30.5664C10.8398 30.5664 9.45312 30.3516 8.04688 29.9219Z";

// outlined B that fades toward the lower right
function BiniMark({ className }: { className: string }) {
  return (
    <svg viewBox="-8 -10 37.4 50.6" role="img" aria-label="Bini.js" className={className}>
      <defs>
        <linearGradient id="bini-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="20" y2="33">
          <stop offset="0" stopColor="#E2E7F8" />
          <stop offset="0.6" stopColor="#E2E7F8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#E2E7F8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={B_PATH} fill="none" stroke="url(#bini-fade)" strokeWidth="1.8" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Hero() {
  return (
    <section aria-label="Bini.js" className="relative overflow-hidden px-5 pt-28 pb-16 sm:px-8 md:flex md:min-h-svh md:items-center md:pt-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 md:grid-cols-2">
        <Reveal className="order-2 flex flex-col items-start md:order-1">
          <h1 className={`${display} text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.04em] text-[#EDEDED]`}>
            The Bini.js
            <br />
            React framework
          </h1>
          <p className={`${sub} mt-7 max-w-md text-[18px] leading-relaxed text-[#A1A1A1]`}>
            The framework we build and use ourselves, designed to take you from an idea to a working app.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <External href={DOCS} className={primary}>Get started</External>
            <External href={GITHUB} className={secondary}>View on GitHub</External>
          </div>
        </Reveal>

        <BiniMark className="order-1 mx-auto h-96 w-full md:order-2 md:h-[min(90svh,760px)]" />
      </div>
    </section>
  );
}

const grid = "mt-20 grid gap-x-12 gap-y-20 sm:grid-cols-2 lg:grid-cols-3";
const bigTitle = `${display} text-[clamp(2.5rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.045em] text-[#EDEDED]`;

function Features() {
  return (
    <section aria-label="Features" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-6 lg:grid-cols-3 lg:gap-12">
          <h2 className={bigTitle}>Everything you need to ship</h2>
          <p className={`${sub} max-w-md text-[18px] leading-7 text-[#A1A1A1]`}>
            The framework we build and use ourselves, designed to take you from an idea to a working app.
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <External href={GITHUB} className={secondary}>View on GitHub</External>
            <External href={DOCS} className={primary}>Get started</External>
          </div>
        </div>
        <ul className={grid}>
          {[...highlights, ...features].map((f) => (
            <li key={f.title}>
              <h3 className={`${sub} text-[14px] font-medium text-[#A1A1A1]`}>{f.title}</h3>
              <p className={`${sub} mt-3 max-w-sm text-[18px] leading-7 text-[#EDEDED]`}>{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const story = [
  "Developers who choose React often find themselves building more than the product itself. They gather routing, APIs, tooling, and ways to reach other platforms. Piece by piece, the work of creating becomes the work of assembling.",
  "We believed there had to be another path.",
  "So we created Bini.js - a React framework that brings routing, backend APIs, modern tooling, and native support for desktop and mobile together in one place. Not as separate pieces to collect, but as a single, steady foundation.",
  "There is no long setup waiting at the door. No need to gather an entire ecosystem before the first line of code. Just the familiar feeling of React, with more of what you need already waiting inside.",
];

function Story() {
  return (
    <section aria-label="Our story" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className={`${bigTitle} text-balance lg:sticky lg:top-28`}>
            Every great application begins with an idea. <span className="text-[#A1A1A1]">But turning that idea into something real has never been simple.</span>
          </h2>
        </div>
        <Reveal className={`${sub} max-w-xl space-y-6 text-[20px] leading-8 text-[#EDEDED]`}>
          {story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section aria-label="Get started" className="px-5 py-28 text-center sm:px-8 md:py-40">
      <Reveal className="flex flex-col items-center">
        <h2 className={title}>Ready to build?</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <External href={DOCS} className={primary}>Read the docs</External>
          <External href={GITHUB} className={secondary}>GitHub</External>
        </div>
      </Reveal>
    </section>
  );
}

export default function FrameworkPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return startScroll(reduced);
  }, []);

  return (
    <main className="min-h-screen bg-black antialiased">
      <Header />
      <Hero />
      <Story />
      <Features />
      <Closing />
      <Footer />
    </main>
  );
}