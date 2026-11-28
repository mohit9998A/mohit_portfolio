import { ArrowDown } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import {
  bonnAi,
  caseStudies,
  commerceIntelligence,
  ecommerceAutomation,
  leadAutomation,
  reconciliation,
} from "@/content/projects";
import { BeyondEnterprise } from "./beyond-enterprise";
import { BonnAiArchitecture } from "./bonn-ai-architecture";
import { CaseStudy, EngineeredList } from "./case-study";
import { CommerceDashboard } from "./commerce-dashboard";
import { EcommerceClients, EcommerceFlow } from "./ecommerce-flow";
import { LeadFlow } from "./lead-flow";
import { ReconciliationLedger } from "./reconciliation-ledger";

/** Contents list — the five case studies are long, so give readers a way in. */
function ProjectIndex() {
  return (
    <nav aria-label="Case studies" className="mt-14 lg:mt-20">
      <ol className="border-b border-line">
        {caseStudies.map((study) => (
          <li key={study.id} className="border-t border-line">
            <a
              href={`#${study.id}`}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-4 transition-colors duration-200 sm:py-5 lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,20rem)_2rem]"
            >
              <span className="font-mono text-[0.8125rem] text-fg-3 transition-colors group-hover:text-accent">
                {study.number}
              </span>
              <span className="font-display text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] font-semibold leading-snug tracking-[-0.02em] transition-colors group-hover:text-accent">
                {study.title}
                {study.subtitle ? <span className="font-normal text-fg-2"> — {study.subtitle}</span> : null}
              </span>
              <span className="label-mono hidden text-fg-3 lg:block">{study.category[0]}</span>
              <ArrowDown
                aria-hidden
                strokeWidth={1.5}
                className="size-4 justify-self-end text-fg-3 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SelectedWork() {
  return (
    <section id="work" data-nav="work" aria-labelledby="work-title">
      <div className="shell pb-[calc(var(--section-space)*0.5)] pt-[var(--section-space)]">
        <SectionHeading
          id="work-title"
          label="Selected work"
          title="Systems I've Built."
          intro="Production-oriented AI engineering, intelligent automation and software systems."
          aside="Five case studies, 2025–2026"
        />
        <ProjectIndex />
      </div>

      <CaseStudy study={bonnAi} tone="dark" figure={<BonnAiArchitecture />} />

      <CaseStudy
        study={commerceIntelligence}
        figure={<CommerceDashboard />}
        engineered={<EngineeredList items={commerceIntelligence.engineered} columns={2} />}
      />

      <CaseStudy study={ecommerceAutomation} tone="white" figure={<EcommerceFlow />} engineered={<EcommerceClients />} />

      <CaseStudy study={leadAutomation} tone="dark" layout="split" figure={<LeadFlow />} />

      <CaseStudy study={reconciliation} layout="split-reverse" figure={<ReconciliationLedger />} />

      <BeyondEnterprise />
    </section>
  );
}
