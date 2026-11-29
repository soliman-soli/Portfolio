import { Cloud, Code2, Cpu, Database, Server, Shield } from "lucide-react";
import { AnimatedContent } from "@/components/animated-content";
import { SkillsLogoLoop } from "@/components/skills-logo-loop";
import { portfolioData, type SkillGroup } from "@/data/portfolio";

const GROUP_ICONS: Record<SkillGroup["icon"], typeof Cpu> = {
  ai: Cpu,
  backend: Server,
  data: Database,
  security: Shield,
  languages: Code2,
  cloud: Cloud,
};

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="border-t border-border py-20 md:py-28"
      aria-labelledby="skills-title"
    >
      <AnimatedContent
        distance={36}
        duration={0.8}
        ease="power3.out"
        stagger={0.08}
        threshold={0.1}
        className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
      >
        <h2
          id="skills-title"
          className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl lg:text-[2.15rem]"
        >
          {skills.title}
        </h2>
        <p className="max-w-[46ch] text-sm text-muted">{skills.subtitle}</p>
      </AnimatedContent>

      <AnimatedContent
        distance={40}
        duration={0.8}
        ease="power3.out"
        stagger={0.07}
        threshold={0.08}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.groups.map((group) => {
          const Icon = GROUP_ICONS[group.icon];
          return (
            <article
              key={group.group}
              className="surface-card flex h-full flex-col bg-surface/85 p-5 backdrop-blur-md transition-colors duration-200 hover:border-accent/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2/80 text-accent">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                </span>
                <h3 className="text-base font-semibold tracking-[-0.02em] text-text">
                  {group.group}
                </h3>
              </div>

              <ul className="mt-4 flex flex-wrap content-start gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border/90 bg-surface-2/75 px-2.5 py-1 font-mono text-xs text-text/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </AnimatedContent>

      <div className="mt-8">
        <SkillsLogoLoop />
      </div>
    </section>
  );
}
