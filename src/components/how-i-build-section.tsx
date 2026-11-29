import { ArrowDown, ArrowRight, BrainCircuit, Inbox, ShieldCheck, UserCheck } from "lucide-react";
import { AnimatedContent } from "@/components/animated-content";
import { portfolioData } from "@/data/portfolio";

const STEP_ICONS = [Inbox, BrainCircuit, ShieldCheck, UserCheck] as const;

export function HowIBuildSection() {
  const { howIBuild } = portfolioData;

  return (
    <section
      id="how-i-build"
      className="border-t border-border py-20 md:py-28"
      aria-labelledby="how-i-build-title"
    >
      <AnimatedContent
        distance={36}
        duration={0.8}
        ease="power3.out"
        stagger={0.08}
        threshold={0.1}
        className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
      >
        <div>
          <h2
            id="how-i-build-title"
            className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl lg:text-[2.15rem]"
          >
            {howIBuild.title}
          </h2>
          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-muted">
            {howIBuild.subtitle}
          </p>
        </div>

        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {howIBuild.principle}
        </p>
      </AnimatedContent>

      <AnimatedContent
        distance={44}
        duration={0.8}
        ease="power3.out"
        stagger={0.08}
        threshold={0.1}
        className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-5"
      >
        {howIBuild.steps.map((item, idx) => {
          const Icon = STEP_ICONS[idx] ?? ShieldCheck;
          const isLast = idx === howIBuild.steps.length - 1;

          return (
            <div key={item.step} className="relative flex flex-col">
              <article className="surface-card flex h-full flex-col bg-surface/85 p-5 backdrop-blur-md transition-colors duration-200 hover:border-accent/35">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-accent">
                    {item.step}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/80 text-accent">
                    <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-text">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {item.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border/80 bg-surface-2/70 px-1.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              {!isLast ? (
                <>
                  {/* Mobile vertical connector */}
                  <div
                    className="flex justify-center py-1 text-accent/50 lg:hidden"
                    aria-hidden="true"
                  >
                    <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  {/* Desktop horizontal connector */}
                  <div
                    className="pointer-events-none absolute -right-3.5 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg p-1 text-accent/70 lg:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
                  </div>
                </>
              ) : null}
            </div>
          );
        })}
      </AnimatedContent>
    </section>
  );
}
