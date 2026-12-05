import { AlertTriangle, Briefcase, Check, Cpu, Layers } from "lucide-react";
import type { ReactNode } from "react";

import anprPredictionsImg from "@/assets/anpr-yolov8-predictions.jpg";
import { ButtonLink } from "@/components/ui/links";
import type { MediaPreviewPayload } from "@/components/ui/media-preview-modal";
import type { CaseStudy as CaseStudyData } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ProjectVisual } from "./project-visuals";
import { MediaPreviewButton, VideoPreviewButton } from "./video-preview-button";

function mediaPreviewEmbedUrl(href: string): string | null {
  const driveMatch = href.match(/https:\/\/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  const linkedInMatch = href.match(/ugcPost-(\d+)/);
  if (linkedInMatch) return `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${linkedInMatch[1]}?compact=1`;
  return null;
}

type Props = {
  study: CaseStudyData;
  tone?: "paper" | "white" | "dark";
  /** stacked: figure spans the sheet. split: text beside the figure. */
  layout?: "stacked" | "split" | "split-reverse";
  figure: ReactNode;
  /** Optional on-site <dialog> image/media preview button in the metadata block. */
  previewMedia?: { label: string; payload: MediaPreviewPayload };
  /** Replaces the default "What I engineered" list when a project needs its own body. */
  engineered?: ReactNode;
  children?: ReactNode;
};

function TitleBlock({
  study,
  previewMedia,
}: {
  study: CaseStudyData;
  previewMedia?: { label: string; payload: MediaPreviewPayload };
}) {
  return (
    <div className="border-t border-fg/80">
      <dl className="divide-y divide-line">
        {study.meta.map((row) => (
          <div key={row.label} className="grid grid-cols-1 gap-1 py-2.5 xs:grid-cols-[7.5rem_1fr] xs:gap-4">
            <dt className="label-mono pt-0.5 text-fg-3">{row.label}</dt>
            <dd className="min-w-0 break-words text-small text-fg">{row.value}</dd>
          </div>
        ))}
      </dl>
      {study.links.length > 0 || previewMedia ? (
        <div className="flex flex-col gap-2.5 border-t border-line pt-4 xs:flex-row xs:flex-wrap">
          {previewMedia ? (
            <MediaPreviewButton buttonLabel={previewMedia.label} kind="image" payload={previewMedia.payload} />
          ) : null}
          {study.links.map((link, index) => {
            const embedUrl = link.kind === "demo" ? mediaPreviewEmbedUrl(link.href) : null;
            const isTollLinkedInVideo = link.href.includes("7362124866050797570");
            return (
              <div key={link.href + link.label} className="contents">
                {embedUrl ? (
                  <VideoPreviewButton
                    title={study.title}
                    eyebrow={`Case Study ${study.number} · Demo Video`}
                    embedUrl={embedUrl}
                    videoSrc={isTollLinkedInVideo ? "/videos/smart-toll-demo.mp4" : undefined}
                    posterUrl={isTollLinkedInVideo ? anprPredictionsImg.src : undefined}
                    externalUrl={link.href}
                    externalLabel={link.label}
                  />
                ) : null}
                <ButtonLink
                  href={link.href}
                  external
                  size="sm"
                  variant={index === 0 && link.kind === "demo" && !embedUrl ? "primary" : "secondary"}
                  className="w-full xs:w-auto"
                >
                  {link.label}
                </ButtonLink>
              </div>
            );
          })}
        </div>
      ) : null}
      {study.note ? <p className="meta-mono mt-4 text-fg-3">{study.note}</p> : null}
    </div>
  );
}

function Heading({ study }: { study: CaseStudyData }) {
  return (
    <>
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
        <span
          aria-hidden
          className="font-display text-[clamp(3.25rem,2.4rem+3.4vw,5.75rem)] font-semibold leading-[0.78] tracking-[-0.06em] text-stone"
        >
          {study.number}
        </span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pb-1">
          <p className="label-mono text-accent">{study.category.join(" / ")}</p>
          {study.badge ? (
            <span className="label-mono border border-accent/60 bg-accent-wash px-2 py-0.5 text-accent">
              {study.badge}
            </span>
          ) : null}
        </div>
      </div>
      <h3 id={`${study.id}-title`} className="mt-6 text-title">
        <span className="sr-only">Project {study.number}: </span>
        {study.title}
        {study.subtitle ? <span className="block text-fg-2">{study.subtitle}</span> : null}
      </h3>
      <p className="mt-5 max-w-[58ch] text-lede text-fg-2">{study.intro}</p>
      <ProjectVisual studyId={study.id} studyNumber={study.number} />
    </>
  );
}

function Block({
  label,
  icon,
  children,
  className,
}: {
  label: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("col-span-full border border-line bg-sunken/45 p-5 sm:p-6", className)}>
      <div className="flex items-center gap-2.5 border-b border-line pb-3">
        {icon ? (
          <span
            aria-hidden
            className="grid size-6 shrink-0 place-items-center border border-accent/45 bg-accent-wash text-accent"
          >
            {icon}
          </span>
        ) : null}
        <h4 className="label-mono font-mono text-fg-2">{label}</h4>
      </div>
      <div className="mt-4 text-fg-2">{children}</div>
    </div>
  );
}

export function EngineeredList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={columns === 2 ? "gap-x-8 sm:columns-2" : "grid gap-y-2.5"}>
      {items.map((item) => (
        <li
          key={item}
          className={cn("grid grid-cols-[1.125rem_1fr] gap-2.5 text-small", columns === 2 && "mb-2.5 break-inside-avoid")}
        >
          <span
            aria-hidden
            className="mt-[0.25rem] grid size-4 shrink-0 place-items-center border border-accent/45 bg-accent-wash text-accent"
          >
            <Check strokeWidth={2.25} className="size-2.5" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({
  study,
  tone = "paper",
  layout = "stacked",
  figure,
  previewMedia,
  engineered,
  children,
}: Props) {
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
              <TitleBlock study={study} previewMedia={previewMedia} />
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
                <TitleBlock study={study} previewMedia={previewMedia} />
              </div>
            </div>
            <div data-reveal="wipe" className="mt-12 lg:mt-16">
              {figure}
            </div>
          </>
        )}

        <div className="grid-page mt-12 gap-5 lg:mt-16">
          <Block label="Problem" icon={<AlertTriangle strokeWidth={1.75} className="size-3.5" />} className="lg:col-span-4">
            <p className="max-w-[46ch] text-small leading-relaxed">{study.problem}</p>
          </Block>
          <Block
            label={study.engineeredTitle ?? "What I engineered"}
            icon={<Cpu strokeWidth={1.75} className="size-3.5" />}
            className="lg:col-span-5"
          >
            {engineered ?? <EngineeredList items={study.engineered} />}
          </Block>
          <Block
            label="Business use case"
            icon={<Briefcase strokeWidth={1.75} className="size-3.5" />}
            className="lg:col-span-3"
          >
            <p className="text-small leading-relaxed">{study.useCase}</p>
          </Block>
        </div>

        {children}

        {study.stack ? (
          <div className="mt-8 grid gap-3 border-t border-line pt-6 md:grid-cols-[9rem_1fr] md:items-start md:gap-6">
            <p className="label-mono flex items-center gap-2 pt-1.5 text-fg-3">
              <Layers aria-hidden strokeWidth={1.75} className="size-3.5 text-accent" />
              Technologies
            </p>
            <ul className="flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <li
                  key={tech}
                  className="meta-mono border border-line-strong bg-sunken/70 px-2.5 py-1 text-fg-2"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
