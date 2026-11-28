import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/content/profile";
import { TimelineRail } from "./timeline-rail";

export function Experience() {
  return (
    <section id="experience" data-nav="experience" aria-labelledby="experience-title" className="section-space defer-render bg-raised">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          label="Experience"
          title="Where the systems were built."
          intro="From client automation at Phoenix Works to enterprise AI at Bonn Nutrients."
        />

        <div className="mt-14 lg:mt-20">
          <TimelineRail>
            {experience.map((role, index) => (
              <li
                key={role.org}
                className="relative grid gap-x-12 gap-y-3 pb-14 pl-10 last:pb-0 lg:grid-cols-[25%_minmax(0,1fr)] lg:pl-0"
              >
                <span
                  aria-hidden
                  className={
                    index === 0
                      ? "absolute left-[calc(var(--rail)-0.4375rem)] top-1 size-3.5 border border-accent bg-accent"
                      : "absolute left-[calc(var(--rail)-0.4375rem)] top-1 size-3.5 border border-fg bg-raised"
                  }
                />
                <div className="lg:pr-10">
                  <p className="meta-mono text-fg">
                    <time dateTime={role.dateTime}>{role.period}</time>
                  </p>
                  <p className="meta-mono mt-1 text-fg-3">{role.location}</p>
                </div>
                <div className="lg:pl-12">
                  <h3 className="text-[clamp(1.375rem,1.15rem+0.8vw,1.75rem)] leading-tight tracking-[-0.025em]">
                    {role.org}
                  </h3>
                  <p className="mt-1.5 text-lede text-fg-2">{role.role}</p>
                  <ul className="mt-6 grid max-w-[68ch] gap-2.5">
                    {role.points.map((point) => (
                      <li key={point} className="grid grid-cols-[0.875rem_1fr] gap-2 text-fg-2">
                        <span aria-hidden className="mt-[0.8em] h-px w-2.5 bg-fg-3" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </TimelineRail>
        </div>
      </div>
    </section>
  );
}
