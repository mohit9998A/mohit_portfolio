import Image from "next/image";
import { type CSSProperties, Fragment } from "react";

import heroPortrait from "@/assets/mohit-dutta-hero.jpg";
import { ButtonLink } from "@/components/ui/links";
import { heroMetrics } from "@/content/profile";
import { site } from "@/content/site";
import { HeroSchematic } from "./hero-schematic";

type HeadlinePart = string | { mark: string[] };

const HEADLINE_TEXT = "I engineer AI systems that move beyond the prompt.";
const HEADLINE: HeadlinePart[] = [
  "I",
  "engineer",
  { mark: ["AI", "systems"] },
  "that",
  "move",
  "beyond",
  "the",
  "prompt.",
];

/**
 * Byline plate: the headline is written in the first person, so the portrait and
 * name sit directly above it — "I" has a face. The 4:5 plate is framed with the
 * same drafting corner marks as Fig. 1 and develops in with a mask wipe on load.
 */
function Byline() {
  return (
    <div className="flex items-center gap-4 border-b border-line pb-6 xs:gap-5 sm:gap-6 lg:pb-7 short:pb-5">
      <div className="corner-marks shrink-0 p-[5px] [--cm-len:10px]">
        <div className="portrait-reveal relative aspect-[4/5] w-[84px] overflow-hidden bg-sunken xs:w-[92px] sm:w-[104px] lg:w-[112px] xl:w-[120px] short:w-[96px]">
          <Image
            src={heroPortrait}
            alt="Portrait of Mohit Dutta"
            fill
            loading="eager"
            sizes="(min-width: 1280px) 120px, (min-width: 1024px) 112px, (min-width: 640px) 104px, 92px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="fade-in-up min-w-0" style={{ "--d": "140ms" } as CSSProperties}>
        <p className="font-display text-[clamp(1.375rem,1.12rem+1vw,1.875rem)] font-semibold leading-none tracking-[-0.03em]">
          {site.name}
        </p>
        <p className="label-mono mt-3 text-fg">AI / ML Engineer</p>
        <p className="label-mono mt-1 text-fg-3">Generative AI · Agentic Systems · Automation</p>
        <p className="label-mono mt-1 text-fg-3">{site.location}</p>
        <p className="mt-3 flex items-center gap-2 text-[0.8125rem] leading-none text-fg-2">
          <span aria-hidden className="size-1.5 shrink-0 bg-accent" />
          Open to opportunities
        </p>
      </div>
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
    <h1 id="hero-title" className="text-hero font-semibold short:text-[clamp(2.75rem,1.6rem+3.5vw,4.25rem)]">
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

function CredibilityStrip() {
  return (
    <div className="grid-page gap-y-6 border-t border-fg/80 pt-5">
      <p className="label-mono col-span-full text-fg-2 lg:col-span-3">Bonn AI project metrics</p>
      <dl className="col-span-full grid grid-cols-2 gap-y-8 lg:col-span-9 lg:grid-cols-4">
        {heroMetrics.map((metric) => (
          <div key={metric.label} className="flex flex-col border-l border-line pl-4 sm:pl-5">
            <dt className="label-mono order-2 mt-2.5 max-w-[16ch] text-fg-2">{metric.label}</dt>
            <dd className="tabular order-1 font-display text-[clamp(2rem,1.45rem+1.6vw,2.75rem)] font-semibold leading-none tracking-[-0.045em]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate pt-[calc(var(--header-h)+clamp(1.5rem,3.2vw,3rem))] short:pt-[calc(var(--header-h)+1.25rem)]"
    >
      <ColumnGuides />

      <div className="shell grid-page items-start gap-y-14 lg:items-center">
        <div className="col-span-full lg:col-span-6 xl:col-span-7">
          <Byline />

          <div className="mt-7 lg:mt-9 short:mt-6">
            <Headline />
          </div>

          {/* Never fade the lede: as the largest text block on phones it is the LCP element */}
          <p className="mt-6 max-w-[36rem] text-lede text-fg-2 short:mt-5">
            I design and build enterprise AI assistants, multi-agent architectures, intelligent data
            systems and automated business workflows — connecting LLMs, APIs, enterprise platforms and
            real-world operations.
          </p>

          <div
            className="fade-in-up mt-8 flex flex-col gap-3 xs:flex-row short:mt-6"
            style={{ "--d": "860ms" } as CSSProperties}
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
            className="fade-in-up mt-6 flex items-start gap-2.5 text-small text-fg-2"
            style={{ "--d": "960ms" } as CSSProperties}
          >
            <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 bg-accent" />
            Currently building enterprise AI systems at {site.currentOrg}.
          </p>
        </div>

        <div className="col-span-full md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-auto xl:col-span-5">
          <HeroSchematic />
        </div>
      </div>

      <div className="shell mt-16 pb-16 lg:mt-20 lg:pb-24">
        <CredibilityStrip />
      </div>
    </section>
  );
}
