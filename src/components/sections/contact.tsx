import { ArrowUpRight } from "lucide-react";

import { CopyButton } from "@/components/ui/copy-button";
import { ButtonLink } from "@/components/ui/links";
import { mailto, site, socialLinks } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="defer-render relative isolate overflow-hidden border-t border-line bg-raised">
      <div className="shell section-space">
        <div className="grid-page gap-y-12">
          <div className="col-span-full lg:col-span-10">
            <div aria-hidden data-reveal="rule" className="h-px bg-fg/80" />
            <p className="label-mono mt-5 text-fg-2">Contact</p>
            <h2
              id="contact-title"
              className="mt-8 font-display text-[clamp(2.5rem,1.4rem+4.6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              Have a complex workflow? Let&apos;s make it intelligent.
            </h2>
            <p className="mt-8 max-w-[44ch] text-lede text-fg-2">
              Open to opportunities in AI Engineering, Applied AI Research, Generative &amp; Agentic AI,
              Computer Vision and Enterprise Automation.
            </p>
            <div className="mt-10 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href={mailto} arrow="up-right" className="w-full xs:w-auto">
                Start a Conversation
              </ButtonLink>
              <ButtonLink
                href={site.resumeUrl}
                external
                download={site.resumeFileName}
                variant="secondary"
                className="w-full xs:w-auto"
              >
                Download Resume
              </ButtonLink>
            </div>
          </div>

          <dl className="col-span-full grid border-t border-line md:grid-cols-3 md:border-t-0 lg:mt-6">
            <div className="border-b border-line py-5 md:border-b-0 md:border-t md:pr-6">
              <dt className="label-mono text-fg-3">Email</dt>
              <dd className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <a href={mailto} className="break-all text-[1.0625rem] font-medium text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
                  {site.email}
                </a>
                <CopyButton value={site.email} label="Copy email" />
              </dd>
            </div>
            <div className="border-b border-line py-5 md:border-b-0 md:border-l md:border-t md:px-6">
              <dt className="label-mono text-fg-3">Phone</dt>
              <dd className="mt-2">
                <a href={site.phone.href} className="tabular text-[1.0625rem] font-medium text-fg underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div className="border-line py-5 md:border-l md:border-t md:pl-6">
              <dt className="label-mono text-fg-3">Location</dt>
              <dd className="mt-2 text-[1.0625rem] font-medium text-fg">{site.location}</dd>
            </div>
          </dl>

          <nav aria-label="Profiles" className="col-span-full">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-fg transition-colors hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
