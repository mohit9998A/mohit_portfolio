import { TextLink } from "@/components/ui/links";
import { additionalWork } from "@/content/projects";

/** Compact strip — deliberately smaller than the featured case studies. */
export function BeyondEnterprise() {
  return (
    <section
      id="websites"
      aria-labelledby="beyond-title"
      className="shell defer-render pb-[var(--section-space)] pt-[calc(var(--section-space)*0.75)]"
    >
      <div className="grid-page gap-y-8 border-t border-fg/80 pt-5">
        <div className="col-span-full lg:col-span-3">
          <p className="label-mono text-fg-2">Live websites &amp; side builds</p>
          <h3 id="beyond-title" className="mt-3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight tracking-[-0.03em]">
            Websites &amp; Beyond Enterprise AI.
          </h3>
          <p className="mt-3 max-w-[32ch] text-small text-fg-2">
            Production corporate platforms, 3D Shopify storefronts and open-source automation pipelines.
          </p>
        </div>
        <ul className="col-span-full grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
          {additionalWork.map((item) => (
            <li key={item.name} className="flex min-w-0 flex-col bg-bg p-5 sm:p-6">
              <p className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em]">{item.name}</p>
              <p className="meta-mono mt-0.5 text-fg-3">{item.context}</p>
              <ul className="mt-3 flex-1 space-y-1.5 text-small text-fg-2">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="mt-4 pt-2">
                <TextLink href={item.link.href} external className="break-all text-small">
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
