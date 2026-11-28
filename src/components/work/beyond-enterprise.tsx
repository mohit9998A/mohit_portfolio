import { TextLink } from "@/components/ui/links";
import { additionalWork } from "@/content/projects";

/** Compact strip — deliberately smaller than the featured case studies. */
export function BeyondEnterprise() {
  return (
    <section aria-labelledby="beyond-title" className="shell defer-render pb-[var(--section-space)] pt-[calc(var(--section-space)*0.75)]">
      <div className="grid-page gap-y-6 border-t border-fg/80 pt-5">
        <div className="col-span-full lg:col-span-3">
          <p className="label-mono text-fg-2">Client and side projects</p>
          <h3 id="beyond-title" className="mt-3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight tracking-[-0.03em]">
            Beyond Enterprise AI.
          </h3>
        </div>
        <ul className="col-span-full grid gap-px bg-line sm:grid-cols-3 lg:col-span-9">
          {additionalWork.map((item) => (
            <li key={item.name} className="flex flex-col bg-bg py-5 sm:px-5 sm:py-0 sm:first:pl-0">
              <p className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em]">{item.name}</p>
              <p className="meta-mono mt-0.5 text-fg-3">{item.context}</p>
              <ul className="mt-3 flex-1 space-y-1 text-small text-fg-2">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="mt-4">
                <TextLink href={item.link.href} external className="text-small">
                  {item.link.label}
                </TextLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
