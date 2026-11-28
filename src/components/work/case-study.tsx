import type { ReactNode } from "react";

import { ButtonLink } from "@/components/ui/links";
import type { CaseStudy as CaseStudyData } from "@/content/projects";
import { cn } from "@/lib/cn";

type Props = {
  study: CaseStudyData;
  tone?: "paper" | "white" | "dark";
  /** stacked: figure spans the sheet. split: text beside the figure. */
  layout?: "stacked" | "split" | "split-reverse";
  figure: ReactNode;
  /** Replaces the default "What I engineered" list when a project needs its own body. */
  engineered?: ReactNode;
  children?: ReactNode;
};

function TitleBlock({ study }: { study: CaseStudyData }) {
  return (
    <div className="border-t border-fg/80">
      <dl className="divide-y divide-line">
        {study.meta.map((row) => (
          <div key={row.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-2.5">
            <dt className="label-mono pt-0.5 text-fg-3">{row.label}</dt>
            <dd className="text-small text-fg">{row.value}</dd>
          </div>
        ))}
      </dl>
      {study.links.length > 0 ? (
        <div className="flex flex-col gap-2.5 border-t border-line pt-4 xs:flex-row xs:flex-wrap">
          {study.links.map((link, index) => (
            <ButtonLink
              key={link.href + link.label}
              href={link.href}
              external
              size="sm"
              variant={index === 0 && link.kind === "demo" ? "primary" : "secondary"}
              className="w-full xs:w-auto"
            >
              {link.label}
            </ButtonLink>
          ))}
        </div>
      ) : null}
      {study.note ? <p className="meta-mono mt-4 text-fg-3">{study.note}</p> : null}
    </div>
  );
}

function Heading({ study }: { study: CaseStudyData }) {
  return (
    <>
      <div className="flex items-end gap-5">
        <span
          aria-hidden
          className="font-display text-[clamp(3.25rem,2.4rem+3.4vw,5.75rem)] font-semibold leading-[0.78] tracking-[-0.06em] text-stone"
        >
          {study.number}
        </span>
        <p className="label-mono pb-1 text-accent">{study.category.join(" / ")}</p>
      </div>
      <h3 id={`${study.id}-title`} className="mt-6 text-title">
        <span className="sr-only">Project {study.number}: </span>
        {study.title}
        {study.subtitle ? <span className="block text-fg-2">{study.subtitle}</span> : null}
      </h3>
      <p className="mt-5 max-w-[58ch] text-lede text-fg-2">{study.intro}</p>
    </>
  );
}

function Block({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("col-span-full", className)}>
      <h4 className="label-mono font-mono text-fg-3">{label}</h4>
      <div className="mt-3 text-fg-2">{children}</div>
    </div>
  );
}

export function EngineeredList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={columns === 2 ? "gap-x-8 sm:columns-2" : "grid gap-y-2.5"}>
      {items.map((item) => (
        <li
          key={item}
          className={cn("grid grid-cols-[0.875rem_1fr] gap-2 text-small", columns === 2 && "mb-2.5 break-inside-avoid")}
        >
          <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-fg-3" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ study, tone = "paper", layout = "stacked", figure, engineered, children }: Props) {
  const isSplit = layout !== "stacked";

  return (
    <article
      id={study.id}
      aria-labelledby={`${study.id}-title`}
      className={cn(
        "section-space defer-render",
        tone === "dark" && "tone-dark",
        tone === "white" && "bg-raised",
      )}
    >
      <div className="shell">
        {isSplit ? (
          <div className="grid-page gap-y-12">
            <div
              className={cn(
                "col-span-full flex flex-col gap-10 lg:col-span-5",
                layout === "split-reverse" && "lg:order-2 lg:col-start-8",
              )}
            >
              <div>
                <Heading study={study} />
              </div>
              <TitleBlock study={study} />
            </div>
            <div
              className={cn(
                "col-span-full lg:col-span-7",
                layout === "split" ? "lg:col-start-6 lg:pl-6" : "lg:order-1 lg:col-start-1 lg:pr-6",
              )}
            >
              <div data-reveal="wipe">{figure}</div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid-page gap-y-10">
              <div className="col-span-full lg:col-span-7">
                <Heading study={study} />
              </div>
              <div className="col-span-full md:col-span-6 lg:col-span-4 lg:col-start-9 lg:self-end">
                <TitleBlock study={study} />
              </div>
            </div>
            <div data-reveal="wipe" className="mt-12 lg:mt-16">
              {figure}
            </div>
          </>
        )}

        <div className="grid-page mt-12 gap-y-10 border-t border-line pt-10 lg:mt-16">
          <Block label="Problem" className="lg:col-span-4">
            <p className="max-w-[46ch]">{study.problem}</p>
          </Block>
          <Block label={study.engineeredTitle ?? "What I engineered"} className="lg:col-span-5">
            {engineered ?? <EngineeredList items={study.engineered} />}
          </Block>
          <Block label="Business use case" className="lg:col-span-3">
            <p>{study.useCase}</p>
          </Block>
        </div>

        {children}

        {study.stack ? (
          <div className="mt-10 grid gap-3 border-t border-line pt-6 md:grid-cols-[7.5rem_1fr] md:gap-6">
            <p className="label-mono pt-0.5 text-fg-3">Technologies</p>
            <p className="meta-mono text-fg-2">{study.stack.join(", ")}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
