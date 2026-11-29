import { Briefcase, Cpu, GraduationCap } from "lucide-react";
import { AnimatedContent } from "@/components/animated-content";
import { portfolioData, type JourneyEntryType } from "@/data/portfolio";

const TYPE_META: Record<
  JourneyEntryType,
  { label: string; Icon: typeof Briefcase }
> = {
  study: { label: "Education", Icon: GraduationCap },
  work: { label: "Experience", Icon: Briefcase },
  project: { label: "Project", Icon: Cpu },
};

export function JourneySection() {
  const { journey } = portfolioData;

  return (
    <section
      id="journey"
      className="grid grid-cols-1 gap-y-8 border-t border-border py-20 md:grid-cols-12 md:gap-8 md:py-28"
      aria-labelledby="journey-title"
    >
      <AnimatedContent
        distance={36}
        duration={0.8}
        ease="power3.out"
        stagger={0.08}
        threshold={0.1}
        className="md:col-span-4"
      >
        <h2
          id="journey-title"
          className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl"
        >
          {journey.title}
        </h2>
        <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted">
          {journey.subtitle}
        </p>
      </AnimatedContent>

      <div className="md:col-span-8">
        <div className="relative pl-8 sm:pl-10">
          {/* Vertical timeline rail */}
          <div
            className="pointer-events-none absolute bottom-3 left-[15px] top-3 w-px bg-border sm:left-[17px]"
            aria-hidden="true"
          />

          <AnimatedContent
            distance={36}
            duration={0.75}
            ease="power3.out"
            stagger={0.07}
            threshold={0.08}
            className="space-y-5"
          >
            {journey.entries.map((entry) => {
              const { Icon, label } = TYPE_META[entry.type];
              return (
                <article
                  key={entry.id}
                  className="surface-card relative bg-surface/85 p-5 backdrop-blur-md transition-colors duration-200 hover:border-accent/35"
                >
                  {/* Timeline node icon */}
                  <span
                    className="absolute -left-8 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-accent/35 bg-bg text-accent sm:-left-10 sm:h-9 sm:w-9"
                    title={label}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                      {entry.date}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {label}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-text sm:text-[17px]">
                    {entry.title}
                    <span className="font-normal text-muted">
                      {" "}
                      · {entry.organization}
                    </span>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {entry.description}
                  </p>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-border/80 bg-surface-2/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
