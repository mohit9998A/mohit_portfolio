import { Award, MapPin, PhoneCall, ScanLine, Users } from "lucide-react";
import { type CSSProperties, Fragment } from "react";

import { ButtonLink } from "@/components/ui/links";
import { heroMetrics } from "@/content/profile";
import { site } from "@/content/site";
import { HeroSchematic } from "./hero-schematic";

type HeadlinePart = string | { mark: string[] };

const HEADLINE_TEXT = "I engineer production AI systems.";
const HEADLINE: HeadlinePart[] = [
  "I",
  "engineer",
  { mark: ["production", "AI"] },
  "systems.",
];

/** Borderless editorial identity header — keeps focus cleanly above the headline without a heavy box. */
function IdentityHeader() {
  return (
    <div
      className="fade-in-up flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line/80 pb-3.5"
      style={{ "--d": "80ms" } as CSSProperties}
    >
      <span className="font-display text-[1.125rem] font-semibold tracking-[-0.025em] text-fg sm:text-[1.25rem]">
        {site.name}
      </span>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-accent">
        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        AI/ML Engineer · AI Researcher
      </span>

      <span className="inline-flex items-center rounded-full bg-[#eae7df] px-2.5 py-1 font-mono text-[10.5px] font-medium text-fg-2">
        MCA AIML
      </span>

      <span className="inline-flex items-center gap-1 text-[0.75rem] font-medium text-fg-3">
        <MapPin aria-hidden strokeWidth={1.75} className="size-3.5 text-fg-3" />
        {site.location}
      </span>
    </div>
  );
}

/** Word-by-word mask reveal, CSS only — the LCP text never waits on JavaScript. */
function Headline() {
  let index = 0;
  const word = (text: string) => {
    const i = index++;
    return (
      <span className="word-mask" key={`${text}-${i}`}>
        <span style={{ "--i": i } as CSSProperties}>{text}</span>
      </span>
    );
  };

  return (
    <h1
      id="hero-title"
      className="text-[clamp(2.25rem,1.35rem+2.9vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
    >
      <span className="sr-only">{HEADLINE_TEXT}</span>
      <span aria-hidden>
        {HEADLINE.map((part, p) => (
          <Fragment key={p}>
            {typeof part === "string" ? (
              word(part)
            ) : (
              <span className="drafted-mark">
                {part.mark.map((w, j) => (
                  <Fragment key={w}>
                    {word(w)}
                    {j < part.mark.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            )}
            {p < HEADLINE.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </h1>
  );
}

/** The 12-column grid the page is built on, drawn faintly behind the hero. */
function ColumnGuides() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 hidden [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_92%)] lg:block"
    >
      <div className="shell grid-page h-full">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={i === 11 ? "h-full border-x border-line/60" : "h-full border-l border-line/60"} />
        ))}
      </div>
    </div>
  );
}

const METRIC_META = [
  { tag: "Bonn AI", icon: Users },
  { tag: "Voice Router", icon: PhoneCall },
  { tag: "inPASS", icon: Award },
  { tag: "YOLOv8s", icon: ScanLine },
] as const;

function CredibilityStrip() {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {heroMetrics.map((metric, idx) => {
        const meta = METRIC_META[idx] ?? METRIC_META[0];
        const Icon = meta.icon;
        return (
          <div
            key={metric.label}
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-black/[0.08] bg-white px-4 py-3 shadow-[0_2px_10px_-4px_rgba(21,23,25,0.06),0_1px_2px_rgba(21,23,25,0.04)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_12px_24px_-12px_rgba(40,87,217,0.18)]"
          >
            <dt className="flex items-center justify-between gap-2">
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent-wash text-accent">
                <Icon aria-hidden strokeWidth={1.85} className="size-3.5" />
              </span>
              <span className="rounded-full bg-[#f4f2ed] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.05em] text-fg-2">
                {meta.tag}
              </span>
            </dt>
            <dd className="mt-2.5">
              <span className="tabular block font-display text-[clamp(1.375rem,1.1rem+1vw,1.95rem)] font-semibold leading-none tracking-[-0.04em] text-fg">
                {metric.value}
              </span>
              <span className="mt-1 block text-[0.75rem] leading-snug font-medium text-fg-2">
                {metric.label}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex flex-col justify-between pt-[calc(var(--header-h)+0.75rem)] lg:min-h-[min(100dvh,45rem)] lg:pt-[calc(var(--header-h)+1rem)]"
    >
      <ColumnGuides />

      <div className="shell grid-page items-start gap-y-8 lg:items-center">
        <div className="col-span-full lg:col-span-6">
          <IdentityHeader />

          <div className="mt-4 lg:mt-5">
            <Headline />
          </div>

          {/* Never fade the lede: as the largest text block on phones it is the LCP element */}
          <p className="mt-4 max-w-[34rem] text-lede text-fg-2">
            Enterprise multi-agent AI for 400+ users, 24/7 Voice AI, and patented edge computer vision.
          </p>

          <div
            className="fade-in-up mt-6 flex flex-col gap-3 xs:flex-row"
            style={{ "--d": "520ms" } as CSSProperties}
          >
            <ButtonLink href="#work" arrow="down" className="w-full xs:w-auto">
              Explore My Work
            </ButtonLink>
            <ButtonLink
              href={site.resumeUrl}
              external
              download={site.resumeFileName}
              variant="secondary"
              className="w-full xs:w-auto"
            >
              Download Resume
            </ButtonLink>
          </div>

          <p
            className="fade-in-up mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-small text-fg-2"
            style={{ "--d": "620ms" } as CSSProperties}
          >
            <span aria-hidden className="size-1.5 shrink-0 bg-accent" />
            <span>AI/ML Engineer (PPO) at {site.currentOrg}</span>
            <span aria-hidden className="text-fg-3">·</span>
            <a
              href="#smart-toll-anpr"
              className="font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Published Indian Patent 52/2025
            </a>
            <span aria-hidden className="text-fg-3">·</span>
            <span className="text-accent font-medium">Open to opportunities</span>
          </p>
        </div>

        <div className="col-span-full md:col-span-8 md:col-start-1 lg:col-span-6 lg:col-start-7">
          <HeroSchematic />
        </div>
      </div>

      <div className="shell mt-4 pb-4 lg:mt-5 lg:pb-5">
        <CredibilityStrip />
      </div>
    </section>
  );
}
