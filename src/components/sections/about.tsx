import Image from "next/image";

import portrait from "@/assets/mohit-dutta-portrait.jpg";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/content/site";

const FACTS = [
  { label: "Based in", value: site.location },
  { label: "Currently", value: `${site.role} (PPO), ${site.currentOrg} — Intern Jan–May 2026 (NOC) → Full-Time June 2026` },
  { label: "Research & Study", value: "MCA AIML Student (2024–2026) & AI Researcher — Chandigarh University · BCA (2021–2024, PCTE)" },
  { label: "Patent", value: "Indian Patent Published 52/2025 (App. 202511110608) — Edge AI & ANPR" },
  { label: "Focus", value: "Agentic AI, multi-agent Voice AI, enterprise LLMs, computer vision, edge IoT" },
];

export function About() {
  return (
    <section id="about" data-nav="about" aria-labelledby="about-title" className="section-space defer-render">
      <div className="shell">
        <SectionHeading id="about-title" label="About" title="Engineering is more than writing code." />

        <div className="grid-page mt-14 gap-y-12 lg:mt-20">
          <figure className="col-span-full max-w-[22rem] md:col-span-3 md:max-w-none lg:col-span-4">
            <div className="border border-line bg-raised p-3">
              <Image
                src={portrait}
                alt="Portrait of Mohit Dutta in a navy suit"
                placeholder="blur"
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 40vw, 90vw"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
            <figcaption className="meta-mono mt-3 text-fg-3">
              {site.name}, {site.location}
            </figcaption>
          </figure>

          <div className="col-span-full md:col-span-5 lg:col-span-7 lg:col-start-6">
            <div className="max-w-[62ch] space-y-5 text-lede text-fg-2">
              <p className="text-fg">
                I&apos;m an AI/ML Engineer, MCA AIML Student, AI Researcher and published Indian Patent
                inventor working at the intersection of Artificial Intelligence, hardware edge sensing and
                real business operations.
              </p>
              <p>
                My work focuses on taking AI beyond experimentation — designing systems that connect language
                models, computer vision, data sources, APIs, enterprise applications and automation workflows.
              </p>
              <p>
                From self-hosted multi-agent assistants and intelligent business dashboards to a patented
                ESP32 BLE + YOLOv8s ANPR smart tolling system, I build systems that make complex physical
                and enterprise operations simpler, faster and more reliable.
              </p>
            </div>

            <dl className="mt-12 border-t border-line">
              {FACTS.map((fact) => (
                <div key={fact.label} className="grid grid-cols-1 gap-1 border-b border-line py-3.5 xs:grid-cols-[8rem_1fr] xs:gap-4">
                  <dt className="label-mono pt-0.5 text-fg-3">{fact.label}</dt>
                  <dd className="text-small text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
