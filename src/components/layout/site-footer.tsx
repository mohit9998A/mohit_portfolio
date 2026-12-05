import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site, socialLinks } from "@/content/site";
import { Monogram } from "./monogram";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="tone-dark defer-render [contain-intrinsic-size:auto_320px]">
      <div className="shell grid-page gap-y-10 py-14 lg:py-16">
        <div className="col-span-full flex flex-col gap-3 lg:col-span-6">
          <Monogram />
          <p className="max-w-[44ch] text-small text-fg-2">
            {site.name} — {site.role}, {site.researchRole} building enterprise AI assistants, multi-agent
            systems, computer vision and automation from {site.location}.
          </p>
        </div>

        <nav aria-label="Profiles" className="col-span-full lg:col-span-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-small font-medium text-fg transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-full lg:col-span-2 lg:justify-self-end">
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-small font-medium text-fg transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp
              aria-hidden
              strokeWidth={1.75}
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="col-span-full flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:justify-between">
          <p className="meta-mono text-fg-3">© {year} {site.name}. All rights reserved.</p>
          <p className="meta-mono text-fg-3">Set in Sora, Inter and IBM Plex Mono. Built with Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
