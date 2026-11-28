import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function NextProjectNav({ currentSlug }: { currentSlug: string }) {
  const projects = siteConfig.projects;
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  if (idx === -1 || projects.length < 2) return null;
  const next = projects[(idx + 1) % projects.length];

  return (
    <nav
      aria-label="Next project"
      className="mt-16 border-t border-border pt-10"
    >
      <Link
        href={`/projects/${next.slug}`}
        className="surface-card group flex flex-col justify-between gap-4 p-6 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent/45 sm:flex-row sm:items-center"
      >
        <div>
          <p className="font-mono text-xs text-muted">Next project</p>
          <p className="mt-1.5 text-xl font-semibold tracking-tight text-text transition-colors duration-200 group-hover:text-accent">
            {next.title}
          </p>
          <p className="mt-1 max-w-[58ch] text-sm text-muted">
            {next.description}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent">
          Open case study
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
            strokeWidth={1.5}
            aria-hidden
          />
        </span>
      </Link>
    </nav>
  );
}
