import { useEffect, useRef, type ReactNode } from "react";
import { pinProgress, onFrame } from "../lib/scroll";
import { Icon, display, sub } from "./ui";

export type VisualKind = "consulting" | "strategy" | "social" | "advertising" | "digital";

const services = {
  heading: "What we do",
  intro: "We start by understanding your business. Then we plan the right moves and put you in front of people.",
  items: [
    { kind: "consulting", title: "Business Consulting", body: "We look at how your business works today and help you decide what to improve first." },
    { kind: "strategy", title: "Marketing Strategy", body: "A clear plan for who to reach, what to say, and where to say it." },
    { kind: "social", title: "Social Media Marketing", body: "We run your social media so your business stays visible." },
    { kind: "advertising", title: "Marketing Campaigns", body: "Campaigns planned around your goals to help you reach more customers." },
    { kind: "digital", title: "Digital Solutions", body: "The digital tools behind your marketing, so you can run your business more simply." },
  ] as { kind: VisualKind; title: string; body: string }[],
  cta: { label: "View all services", href: "/services" },
};

const BLUE = "#2997FF";
const LINE = "#24272E";
const WHITE = "#F5F5F7";
const GREY = "#8A8D96";

const T = ({ x, y, children, s = 10, c = WHITE, a = "start", w = 400 }: { x: number; y: number; children: ReactNode; s?: number; c?: string; a?: "start" | "middle" | "end"; w?: number }) => (
  <text x={x} y={y} fill={c} fontSize={s} fontWeight={w} textAnchor={a} style={{ fontFamily: "inherit" }}>
    {children}
  </text>
);

const R = ({ x, y, w, h, f = "#16181D", r = 6, s }: { x: number; y: number; w: number; h: number; f?: string; r?: number; s?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} />
);

// every card: one main document and one takeaway in front of it
const Sheet = ({ title, note, label, takeaway, children }: { title: string; note: string; label: string; takeaway: string; children: ReactNode }) => (
  <g>
    <R x={22} y={40} w={256} h={286} r={14} f="#0C0D10" s={LINE} />
    <T x={40} y={70} s={14} w={600}>{title}</T>
    <T x={40} y={86} s={9} c={GREY}>{note}</T>
    <path d="M22 100H278" stroke={LINE} />
    {children}
    <R x={44} y={302} w={234} h={58} r={12} f="#15171C" s="#343842" />
    <R x={58} y={316} w={3} h={30} r={1.5} f={BLUE} />
    <T x={72} y={327} s={9} c={GREY}>{label}</T>
    <T x={72} y={343} s={11} w={600}>{takeaway}</T>
  </g>
);

export function Visual({ kind, id }: { kind: VisualKind; id: string }) {
  return (
    <svg viewBox="0 0 300 400" className="size-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {kind === "consulting" && (
        <Sheet title="Business review" note="Where to improve first" label="Recommendation" takeaway="Start with customer follow-up">
          {([["Customer follow-up", "High"], ["Sales process", "High"], ["Online presence", "Medium"], ["Pricing", "Low"]] as const).map(([name, level], n) => (
            <g key={name}>
              <T x={40} y={130 + n * 44} s={11}>{name}</T>
              <R x={212} y={117 + n * 44} w={50} h={19} r={9.5} f={level === "High" ? "#10263F" : "#181A20"} />
              <T x={237} y={130 + n * 44} s={9} a="middle" c={level === "High" ? BLUE : GREY}>{level}</T>
              <path d={`M40 ${146 + n * 44}H262`} stroke={LINE} />
            </g>
          ))}
        </Sheet>
      )}

      {kind === "strategy" && (
        <Sheet title="Marketing plan" note="An example roadmap" label="Goal" takeaway="More enquiries from the right people">
          {["Month 1", "Month 2", "Month 3"].map((m, n) => (
            <g key={m}>
              <T x={118 + n * 52} y={120} s={9} c={GREY}>{m}</T>
              <path d={`M${114 + n * 52} 128V284`} stroke={LINE} />
            </g>
          ))}
          {([["Research", 114, 44], ["Message", 140, 56], ["Campaigns", 170, 92], ["Review", 222, 40]] as const).map(([name, x, w], n) => (
            <g key={name}>
              <T x={40} y={151 + n * 38} s={10}>{name}</T>
              <R x={x} y={139 + n * 38} w={w} h={17} r={5} f={n === 2 ? BLUE : "#2A2E37"} />
            </g>
          ))}
        </Sheet>
      )}

      {kind === "digital" && (
        <Sheet title="Your website" note="Where customers reach you" label="Result" takeaway="Enquiries in one place">
          <R x={40} y={116} w={220} h={168} r={8} f="#111318" s={LINE} />
          <path d="M40 136H260" stroke={LINE} />
          <circle cx="52" cy="126" r="2.5" fill={GREY} />
          <circle cx="61" cy="126" r="2.5" fill={GREY} />
          <T x={54} y={160} s={12} w={600}>Your business</T>
          <R x={54} y={172} w={120} h={6} r={3} f="#2A2E37" />
          <R x={54} y={188} w={62} h={20} r={5} f={BLUE} />
          <T x={85} y={201} s={9} a="middle">Contact</T>
          {[54, 122, 190].map((x) => (
            <R key={x} x={x} y={224} w={56} h={46} f="#1B1E24" />
          ))}
        </Sheet>
      )}

      {kind === "social" && (
        <Sheet title="Content calendar" note="This week" label="Aim" takeaway="Stay visible to customers">
          {([["Mon", "Customer story", "Posted"], ["Wed", "Product tip", "Scheduled"], ["Fri", "Weekend offer", "Draft"]] as const).map(([day, post, state], n) => (
            <g key={day}>
              <R x={36} y={112 + n * 58} w={228} h={50} r={9} />
              <R x={44} y={120 + n * 58} w={34} h={34} f={n === 0 ? "#10263F" : "#22252C"} />
              <T x={61} y={141 + n * 58} s={10} a="middle" c={n === 0 ? BLUE : WHITE}>{day}</T>
              <T x={88} y={134 + n * 58} s={11} w={600}>{post}</T>
              <T x={88} y={150 + n * 58} s={9} c={n === 0 ? BLUE : GREY}>{state}</T>
            </g>
          ))}
        </Sheet>
      )}

      {kind === "advertising" && (
        <Sheet title="Campaign report" note="Enquiries over four weeks" label="Next move" takeaway="Put budget behind the best advert">
          <defs>
            <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor={BLUE} stopOpacity="0.3" />
              <stop offset="1" stopColor={BLUE} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M40 128H260M40 160H260M40 192H260" stroke={LINE} />
          <path d="M40 186C70 180 86 164 110 168S150 154 176 146S224 138 260 116V192H40Z" fill={`url(#fill-${id})`} />
          <path d="M40 186C70 180 86 164 110 168S150 154 176 146S224 138 260 116" fill="none" stroke={BLUE} strokeWidth="2" />
          <circle cx="260" cy="116" r="3.5" fill={WHITE} />
          {([["Advert A", 130], ["Advert B", 92], ["Advert C", 56]] as const).map(([name, w], n) => (
            <g key={name}>
              <T x={40} y={222 + n * 27} s={10} c={GREY}>{name}</T>
              <R x={100} y={214 + n * 27} w={160} h={8} r={4} f="#1B1E24" />
              <R x={100} y={214 + n * 27} w={w} h={8} r={4} f={n === 0 ? BLUE : "#4A4F5A"} />
            </g>
          ))}
        </Sheet>
      )}
    </svg>
  );
}

export function Services() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const track = trackRef.current!;
    const mq = window.matchMedia("(min-width: 768px)");
    let dist = 0;

    const layout = () => {
      if (!mq.matches) {
        root.style.height = "";
        track.style.transform = "";
        dist = 0;
        return;
      }
      const visible = window.innerWidth - track.offsetLeft;
      dist = Math.max(0, track.offsetWidth - visible);
      root.style.height = `${window.innerHeight + dist * 1.15}px`;
    };
    layout();
    window.addEventListener("resize", layout);
    document.fonts?.ready.then(layout);

    const off = onFrame(() => {
      if (!mq.matches) return;
      const { p, rect, vh } = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      track.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
    });

    return () => {
      off();
      window.removeEventListener("resize", layout);
    };
  }, []);

  return (
    <section id="services" ref={rootRef} aria-label="Services" className="svc relative bg-black">
      <div className="svc-stage">
        <div className="svc-intro">
          <h2 className={`${display} text-[clamp(2.25rem,4.4vw,4.25rem)] font-semibold leading-[1.08] tracking-[0.01em] bg-linear-to-b from-white via-[#D8DAE0] to-[#A3A6B0] bg-clip-text text-transparent`}>
            {services.heading}
          </h2>
          <p className={`${sub} mt-6 max-w-sm text-[18px] leading-relaxed tracking-[0.03em] text-[#9A9DA6]`}>{services.intro}</p>
          <a
            href={services.cta.href}
            className="font-sub font-medium text-[15px] tracking-widest uppercase group relative mt-8 inline-flex w-fit items-center justify-center overflow-hidden rounded-md border border-[#2A2D33] bg-black/30 px-5 py-2 text-[#ECEDF1] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#12A2EA] hover:text-white focus-visible:border-[#12A2EA] focus-visible:outline-none"
          >
            <span aria-hidden="true" className="absolute inset-0 h-full w-full -translate-x-full bg-linear-to-r from-[#12A2EA]/0 via-[#12A2EA]/10 to-[#12A2EA]/0 transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
            <span className="relative z-10 inline-flex items-center gap-2">
              {services.cta.label}
              <Icon name="arrow" className="size-4" />
            </span>
          </a>
        </div>

        <div ref={trackRef} className="svc-track">
          {services.items.map((it, i) => (
            <article key={it.title} className="svc-card">
              <div className="svc-media">
                <Visual kind={it.kind} id={String(i)} />
              </div>
              <div className="svc-copy">
                <h3 className={`${display} text-[14px] font-medium uppercase tracking-widest text-[#ECEDF1]`}>{it.title}</h3>
                <p className={`${sub} mt-2 text-[17px] leading-snug tracking-[0.02em] text-[#9A9DA6]`}>{it.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .svc-stage { padding: 6rem 1.25rem 5rem; }
            .svc-intro { display: flex; flex-direction: column; margin-bottom: 3rem; }
            .svc-track { display: grid; gap: 2.5rem; grid-template-columns: 1fr; }
            .svc-card { min-width: 0; padding: 10px; border-radius: 18px; background: linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.012)); box-shadow: inset 0 0 0 1px #23262C; transition: box-shadow .35s ease, transform .35s ease; }
            .svc-card:hover { box-shadow: inset 0 0 0 1px rgba(18,162,234,0.55); transform: translateY(-3px); }
            .svc-media { position: relative; overflow: hidden; border-radius: 12px; background: #000; aspect-ratio: 3 / 4; box-shadow: inset 0 0 0 1px #23262C; }
            .svc-media svg { transition: transform .8s cubic-bezier(.2,.7,.1,1); }
            .svc-card:hover .svc-media svg { transform: scale(1.04); }
            .svc-copy { padding: 1.1rem 0.6rem 0.8rem; }
            @media (min-width: 640px) { .svc-track { grid-template-columns: 1fr 1fr; } }
            @media (min-width: 768px) {
              .svc-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; display: flex; align-items: center; padding: 5rem 0 2rem; }
              .svc-intro { position: absolute; z-index: 10; top: 0; bottom: 0; left: 0; width: min(36vw, 540px); margin: 0; justify-content: center; padding: 5rem 3rem 2rem max(2rem, 4vw); background: linear-gradient(90deg, #000 80%, rgba(0,0,0,0)); }
              .svc-track { display: flex; gap: 2rem; width: max-content; margin-left: min(36vw, 540px); padding-right: 6vw; will-change: transform; }
              .svc-card { flex: none; --ih: min(52svh, 440px); width: calc(var(--ih) * 0.75 + 20px); }
              .svc-media { height: var(--ih); aspect-ratio: auto; }
            }
          `,
        }}
      />
    </section>
  );
}