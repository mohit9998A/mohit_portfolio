import { SectionHeading } from "@/components/ui/section-heading";
import { capabilities } from "@/content/profile";
import { cn } from "@/lib/cn";
import { CapabilityDiagram } from "./capability-diagrams";

export function Capabilities() {
  return (
    <section
      id="capabilities"
      data-nav="capabilities"
      aria-labelledby="capabilities-title"
      className="section-space defer-render border-t border-line bg-raised"
    >
      <div className="shell">
        <SectionHeading
          id="capabilities-title"
          label="Capabilities"
          title="What I Actually Engineer."
          intro="Six areas I work across — from foundation models and computer vision to edge hardware and cloud deployment."
        />

        <ol className="mt-14 grid border-b border-line lg:mt-20 lg:grid-cols-2">
          {capabilities.map((capability, index) => (
            <li
              key={capability.number}
              className={cn(
                "group relative border-t border-line py-10 lg:px-10 lg:py-12",
                index % 2 === 0 ? "lg:pl-0" : "lg:border-l lg:pr-0",
              )}
            >
              {/* Hover: a cobalt rule drafts across the top edge */}
              <span
                aria-hidden
                className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-drafting)] group-hover:scale-x-100"
              />
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.8125rem] font-medium text-accent">{capability.number}</span>
                <h3 className="text-[clamp(1.375rem,1.15rem+0.8vw,1.75rem)] leading-tight tracking-[-0.025em]">
                  {capability.title}
                </h3>
              </div>
              <p className="mt-3 max-w-[44ch] text-fg-2">{capability.summary}</p>

              <div data-reveal="fade" className="mt-8 max-w-[26rem]">
                <CapabilityDiagram kind={capability.diagram} />
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2 xs:grid-cols-2">
                {capability.items.map((item) => (
                  <li key={item} className="grid grid-cols-[0.875rem_1fr] gap-2 text-small text-fg">
                    <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-fg-3" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
