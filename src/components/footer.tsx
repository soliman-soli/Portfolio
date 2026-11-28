import { ArrowUp, ArrowUpRight, Send } from "lucide-react";
import { FooterDitherBg } from "@/components/footer-dither-bg";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="no-print relative isolate overflow-hidden border-t border-border/80">
      <FooterDitherBg />
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-5 px-4 py-14 text-sm text-muted sm:flex-row sm:items-center sm:px-6 sm:py-16">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-heading font-semibold tracking-[-0.02em] text-text">
            {siteConfig.name}
            <span className="text-accent">.</span>
          </span>
          <span className="text-border" aria-hidden>
            /
          </span>
          <span className="font-mono text-xs text-muted">
            Next.js · TypeScript · n8n
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          <a
            href={siteConfig.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-accent"
          >
            <span>GitHub</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden
            />
          </a>
          <a
            href={siteConfig.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-accent"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden
            />
          </a>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-btn)] border border-accent/35 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-bg"
          >
            <Send className="h-3 w-3" strokeWidth={1.75} aria-hidden />
            <span>Email me</span>
          </a>
          <a
            href="#main"
            className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
