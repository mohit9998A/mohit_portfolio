import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies } from "@/content/projects";
import { stack } from "@/content/profile";

const projectByNumber = Object.fromEntries(caseStudies.map((study) => [study.number, study]));

export function TechStack() {
  return (
    <section id="stack" data-nav="capabilities" aria-labelledby="stack-title" className="section-space defer-render">
      <div className="shell">
        <SectionHeading
          id="stack-title"
          label="Technology stack"
          title="The tools behind the work."
          intro="Grouped by layer. The small numbers link a tool to the case study where it was used."
        />

        <dl className="mt-14 border-b border-line lg:mt-20">
          {stack.map((group) => (
            <div key={group.group} className="grid-page gap-y-4 border-t border-line py-7 lg:py-8">
              <dt className="label-mono col-span-full pt-1 text-fg-2 lg:col-span-3">{group.group}</dt>
              <dd className="col-span-full lg:col-span-9">
                <ul className="flex flex-wrap gap-x-7 gap-y-3.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-1.5">
                      <span className="text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-fg">{item.name}</span>
                      {item.refs ? (
                        <span className="-my-1 -mr-1 flex">
                          {item.refs.map((ref) => {
                            const study = projectByNumber[ref];
                            return (
                              <a
                                key={ref}
                                href={`#${study.id}`}
                                aria-label={`${item.name} — used in case study ${ref}, ${study.title}`}
                                className="grid size-6 place-items-start pt-1 font-mono text-[10px] font-medium leading-none text-accent underline decoration-transparent underline-offset-2 transition-colors hover:decoration-current"
                              >
                                {ref}
                              </a>
                            );
                          })}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
