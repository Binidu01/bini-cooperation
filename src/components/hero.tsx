import { useEffect, useRef } from "react";
import { range, storyProgress, onFrame } from "../lib/scroll";
import { display } from "./ui";

const SCENES = [
  "Software, strategy and marketing.",
  "First, we understand your business.",
  "Then we build the tools you need.",
  "We put your business in front of people.",
  "Let’s grow yours.",
] as const;

const LAST = SCENES.length - 1;
const LINE = "M0 260H180C300 260 360 215 500 200S690 170 760 120S900 25 1000 15";

// same style as the Contact button in the header
const ctaClass = "font-sub font-medium text-[15px] tracking-[0.1em] uppercase group relative inline-flex items-center justify-center overflow-hidden rounded-md border border-[#2A2D33] bg-black/30 text-[#ECEDF1] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const svg = svgRef.current!;
    const path = pathRef.current!;
    const dot = dotRef.current!;
    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
    const total = path.getTotalLength();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = -1;

    return onFrame(() => {
      const { p, rect, vh } = storyProgress(root);
      if (rect.bottom < 0 || rect.top > vh || Math.abs(p - last) < 0.0002) return;
      last = p;

      const progress = Math.min(1, Math.max(0, p));
      const position = progress * SCENES.length;

      scenes.forEach((scene, i) => {
        const inn = i === 0 ? 1 : range(position, i, i + 0.2);
        const out = i === LAST ? 0 : range(position, i + 0.85, i + 1);
        const show = inn * (1 - out);
        scene.style.opacity = String(show);
        scene.style.visibility = show > 0 ? "visible" : "hidden";
        scene.style.translate = `0 ${(1 - inn) * 24 - out * 24}px`;

        // words turn from grey to white, one after another
        const words = scene.querySelectorAll<HTMLElement>("[data-word]");
        words.forEach((word, w) => {
          const at = 0.05 + (w / words.length) * 0.5;
          word.style.opacity = String(i === 0 || reduced ? 1 : 0.18 + 0.82 * range(position - i, at, at + 0.15));
        });
      });

      // the line: starts at the left edge and follows the scroll directly
      const x = 1000 * progress;
      let low = 0;
      let high = total;
      for (let n = 0; n < 18; n++) {
        const mid = (low + high) / 2;
        if (path.getPointAtLength(mid).x < x) low = mid;
        else high = mid;
      }
      const tip = path.getPointAtLength(low);
      svg.style.clipPath = `inset(-20px ${100 - tip.x / 10}% -20px 0)`;
      dot.style.left = `${tip.x / 10}%`;
      dot.style.top = `${tip.y / 3}%`;
    });
  }, []);

  return (
    <section id="top" ref={rootRef} aria-label="How we grow your business" className="relative h-[600svh] bg-black">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-x-0 top-[18%] bottom-[46%]">
          {SCENES.map((title, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div key={title} data-scene className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ opacity: i ? 0 : 1, visibility: i ? "hidden" : "visible" }}>
                <Heading className={`${display} max-w-4xl text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance text-[#F5F5F7]`}>
                  {title.split(" ").map((word, w) => (
                    <span key={w} data-word>{word} </span>
                  ))}
                </Heading>
                {i === LAST && (
                  <a href="/contact" className={`${ctaClass} mt-8 px-5 py-2`}>
                    <span aria-hidden="true" className="absolute inset-0 h-full w-full -translate-x-full bg-linear-to-r from-[#12A2EA]/0 via-[#12A2EA]/10 to-[#12A2EA]/0 transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
                    <span className="relative z-10">Contact us</span>
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div aria-hidden className="absolute inset-x-0 bottom-[10%] h-[32%]">
          <svg ref={svgRef} viewBox="0 0 1000 300" preserveAspectRatio="none" className="h-full w-full overflow-visible" style={{ clipPath: "inset(-20px 100% -20px 0)" }}>
            <defs>
              <linearGradient id="growth" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1D1D1F" />
                <stop offset="0.4" stopColor="#86868B" />
                <stop offset="1" stopColor="#2997FF" />
              </linearGradient>
            </defs>
            <path ref={pathRef} d={LINE} fill="none" stroke="url(#growth)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <span ref={dotRef} className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" style={{ left: "0%", top: "86.7%" }} />
        </div>
      </div>
    </section>
  );
}