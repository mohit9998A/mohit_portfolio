import { Flag, Medal, Trophy } from "lucide-react";

import { CopyButton } from "@/components/ui/copy-button";
import { TextLink } from "@/components/ui/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications, education, patent, recognitions } from "@/content/profile";

const ICONS = { trophy: Trophy, medal: Medal, flag: Flag } as const;

export function Research() {
  return (
    <section id="research" data-nav="about" aria-labelledby="research-title" className="tone-dark section-space defer-render">
      <div className="shell">
        <SectionHeading
          id="research-title"
          label="Research & achievements"
          title="Research and recognition."
          intro="A published Indian patent in Edge AI and ANPR, competitive hackathons, and the education behind them."
        />

        <div className="grid-page mt-14 gap-y-14 lg:mt-20">
          {/* Patent */}
          <article aria-labelledby="patent-title" className="col-span-full lg:col-span-6 lg:pr-12">
            <div className="flex flex-wrap items-center gap-3">
              <p className="label-mono text-accent">{patent.status}</p>
              <span className="tabular label-mono border border-accent/60 bg-accent-wash px-2 py-0.5 text-accent">
                Pub. {patent.publicationNumber} ({patent.publicationType})
              </span>
            </div>
            <h3 id="patent-title" className="mt-4 text-title">
              {patent.title}
            </h3>
            <dl className="mt-8 border-t border-line">
              <div className="grid grid-cols-1 gap-1 border-b border-line py-3 xs:grid-cols-[8.5rem_1fr] xs:gap-4">
                <dt className="label-mono pt-0.5 text-fg-3">Office</dt>
                <dd className="text-small text-fg">{patent.office}</dd>
              </div>
              <div className="grid grid-cols-1 gap-2 border-b border-line py-4 xs:grid-cols-[8.5rem_1fr] xs:gap-4">
                <dt className="label-mono pt-1 text-fg-3">Application no.</dt>
                <dd className="flex flex-wrap items-center gap-3">
                  <span className="tabular font-mono text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] font-medium tracking-[0.02em] text-fg">
                    {patent.applicationNumber}
                  </span>
                  <CopyButton value={patent.applicationNumber} label="Copy number" />
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-line py-3 xs:grid-cols-[8.5rem_1fr] xs:gap-4">
                <dt className="label-mono pt-0.5 text-fg-3">Dates</dt>
                <dd className="text-small text-fg">
                  Filed {patent.filingDate} · Published {patent.publicationDate}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-line py-3 xs:grid-cols-[8.5rem_1fr] xs:gap-4">
                <dt className="label-mono pt-0.5 text-fg-3">Field / IPC</dt>
                <dd className="meta-mono text-fg-2">
                  {patent.field} — {patent.ipc}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-line py-3 xs:grid-cols-[8.5rem_1fr] xs:gap-4">
                <dt className="label-mono pt-0.5 text-fg-3">Inventors</dt>
                <dd className="text-small text-fg">
                  {patent.inventors} · Applicant: {patent.applicant}
                </dd>
              </div>
            </dl>
            <p className="mt-5 max-w-[52ch] text-small text-fg-2">
              Verify the official record on IP India&apos;s inPASS public search, or inspect the complete
              system architecture and YOLOv8s benchmarks in Case Study 06.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <TextLink href={patent.searchUrl} external>
                Open IP India public search
              </TextLink>
              <TextLink href={`#${patent.caseStudyId}`}>
                Inspect Case Study 06
              </TextLink>
            </div>
          </article>

          {/* Hackathons */}
          <div className="col-span-full lg:col-span-6">
            <h3 className="label-mono font-mono text-fg-2">Hackathons and recognition</h3>
            <ul className="mt-5 border-t border-line">
              {recognitions.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <li key={item.event} className="grid grid-cols-[1.75rem_1fr] gap-x-3 border-b border-line py-4 sm:grid-cols-[1.75rem_7.5rem_1fr]">
                    <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-[1.125rem] text-fg-3" />
                    <p className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-fg">{item.result}</p>
                    <div className="col-start-2 sm:col-start-3">
                      <p className="text-small text-fg">{item.event}</p>
                      {item.detail ? <p className="meta-mono mt-0.5 text-fg-3">{item.detail}</p> : null}
                      {item.href ? (
                        <div className="mt-1.5">
                          <TextLink href={item.href} external className="text-small">
                            {item.linkLabel ?? "View highlight"}
                          </TextLink>
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Education & certifications */}
        <div className="grid-page mt-20 gap-y-12 border-t border-fg/80 pt-5 lg:mt-24">
          <div className="col-span-full lg:col-span-6 lg:pr-12">
            <h3 className="label-mono font-mono text-fg-2">Education</h3>
            <ul className="mt-6 grid gap-8">
              {education.map((entry) => (
                <li key={entry.school} className="grid gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">{entry.school}</p>
                    <p className="meta-mono text-fg-3">{entry.period}</p>
                  </div>
                  <p className="text-fg-2">{entry.degree}</p>
                  <p className="meta-mono text-fg">{entry.score}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-full lg:col-span-6">
            <h3 className="label-mono font-mono text-fg-2">Certifications</h3>
            <ul className="mt-6 border-t border-line">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                  <span className="text-fg">{cert.name}</span>
                  {cert.issuer ? <span className="meta-mono shrink-0 text-fg-3">{cert.issuer}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
