import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail, Send } from "lucide-react";
import { AnimatedContent } from "@/components/animated-content";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { HeroPrismBg } from "@/components/hero-prism-bg";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { ProjectsSideRaysBg } from "@/components/projects-side-rays-bg";
import { SkillsLogoLoop } from "@/components/skills-logo-loop";
import { TelemetryBand } from "@/components/telemetry-band";
import { WarpText } from "@/components/warp-text";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  const { hero, about, contact, projects } = siteConfig;
  const hasResume = Boolean(contact.resumeUrl);

  return (
    <>
      {/* Full-bleed WebGL2 Prism Canvas — Hero only (flat dark surface below) */}
      <div className="relative isolate overflow-hidden border-b border-border/80">
        <HeroPrismBg />

        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          {/* Hero — Orchestrated mount sequence with WarpText + AnimatedContent */}
          <section
            className="pb-16 pt-16 sm:pt-24 lg:pb-24 lg:pt-28"
            aria-labelledby="hero-title"
          >
            <div className="max-w-3xl">
              <AnimatedContent
                trigger="mount"
                distance={20}
                duration={0.65}
                ease="power3.out"
                delay={0.04}
              >
                <p className="mb-3 font-heading text-2xl font-bold tracking-[-0.03em] text-text sm:text-3xl">
                  Soliman<span className="text-accent">.</span>
                </p>
              </AnimatedContent>
              <h1 id="hero-title" className="sr-only">
                {hero.headline}
              </h1>
              <WarpText
                text={
                  "I design and ship\nAI workflows and systems\nthat run real operations."
                }
                align="left"
                warpStrength={0.07}
                warpScale={1.7}
                speed={0.5}
                lens="bulge"
                pointerInfluence={0.42}
                pointerStrength={0.36}
                refraction={0.018}
                chromatic={0.32}
                idleDrift={0.18}
                ripple
                clickRipple
                intro
                color={null}
                fontSize="clamp(2.25rem, 5vw, 3.85rem)"
                fontWeight={700}
                letterSpacing="-0.04em"
                lineHeight={1.06}
                className="h-[200px] text-text sm:h-[235px] lg:h-[265px]"
              />

              <AnimatedContent
                trigger="mount"
                distance={36}
                duration={0.8}
                ease="power3.out"
                delay={0.18}
                stagger={0.09}
              >
                <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-[17px]">
                  {hero.sub}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link
                    href="#projects"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "px-6 font-semibold"
                    )}
                  >
                    Explore live systems
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </Link>
                  <Link
                    href="#contact"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "bg-surface/75 px-6 backdrop-blur-sm"
                    )}
                  >
                    Contact
                  </Link>
                  {hasResume ? (
                    <a
                      href={contact.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "ghost", size: "lg" })}
                    >
                      <FileText className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      Resume
                    </a>
                  ) : null}
                </div>
              </AnimatedContent>
            </div>
          </section>
        </div>
      </div>

      {/* Unified 3-Column Proof & Principles Band on flat dark surface */}
      <TelemetryBand />

      {/* Projects — Full-bleed SideRays backdrop behind the project cards */}
      <div className="relative isolate overflow-hidden">
        <ProjectsSideRaysBg />

        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <section
            id="projects"
            className="py-20 md:py-28"
            aria-labelledby="projects-title"
          >
            <AnimatedContent
              distance={40}
              duration={0.8}
              ease="power3.out"
              stagger={0.08}
              threshold={0.1}
              className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
            >
              <h2
                id="projects-title"
                className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl lg:text-[2.15rem]"
              >
                Live systems &amp; case studies
              </h2>
              <p className="max-w-[42ch] text-sm text-muted">
                Every project below connects to a real n8n workflow.
              </p>
            </AnimatedContent>

            <ProjectsShowcase projects={projects} />
          </section>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        {/* About & Capabilities Matrix */}
        <section
          id="about"
          className="grid grid-cols-1 gap-y-8 border-t border-border py-20 md:grid-cols-12 md:gap-8 md:py-28"
          aria-labelledby="about-title"
        >
          <AnimatedContent
            distance={40}
            duration={0.8}
            ease="power3.out"
            stagger={0.08}
            threshold={0.1}
            className="md:col-span-4"
          >
            <h2
              id="about-title"
              className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl"
            >
              About &amp; capabilities
            </h2>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted">
              Focused on reliable AI workflows where LLMs handle reasoning and
              deterministic code enforces business rules.
            </p>
          </AnimatedContent>

          <div className="md:col-span-8">
            <AnimatedContent
              distance={36}
              duration={0.75}
              ease="power3.out"
              threshold={0.1}
            >
              <p className="max-w-[68ch] text-base leading-relaxed text-muted">
                {about.intro}
              </p>
            </AnimatedContent>
            <SkillsLogoLoop />
            <AnimatedContent
              distance={44}
              duration={0.75}
              ease="power3.out"
              stagger={0.07}
              threshold={0.1}
              className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2"
            >
              {about.skills.map((s) => (
                <div key={s.group} className="border-t border-border pt-4">
                  <p className="font-mono text-xs font-medium text-text">
                    {s.group}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.items.join(" · ")}
                  </p>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* Contact Rail */}
        <section
          id="contact"
          className="grid grid-cols-1 gap-y-8 border-t border-border py-20 md:grid-cols-12 md:gap-8 md:py-28"
          aria-labelledby="contact-title"
        >
          <AnimatedContent
            distance={40}
            duration={0.8}
            ease="power3.out"
            threshold={0.1}
            className="md:col-span-4"
          >
            <h2
              id="contact-title"
              className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl"
            >
              Let&apos;s build something real
            </h2>
          </AnimatedContent>

          <div className="md:col-span-8">
            <AnimatedContent
              distance={36}
              duration={0.75}
              ease="power3.out"
              threshold={0.1}
            >
              <p className="max-w-[60ch] text-base leading-relaxed text-muted">
                {contact.blurb}
              </p>
            </AnimatedContent>
            <AnimatedContent
              distance={40}
              duration={0.75}
              ease="power3.out"
              stagger={0.07}
              threshold={0.1}
              className="mt-8 divide-y divide-border border-y border-border"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-4 transition-colors duration-200 hover:text-accent"
                >
                  <span
                    className="text-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span className="w-20 shrink-0 text-sm text-muted">Email</span>
                  <span className="truncate font-mono text-sm font-medium text-text transition-colors duration-200 group-hover:text-accent">
                    {contact.email}
                  </span>
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-btn)] border border-accent/35 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-bg"
                    aria-label={`Send an email to ${contact.email}`}
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                    <span>Send email</span>
                  </a>
                  <CopyEmailButton email={contact.email} />
                </div>
              </div>
              <ContactRow
                icon={<GithubIcon />}
                label="GitHub"
                value={contact.github.replace(/^https?:\/\/(www\.)?/, "")}
                href={contact.github}
                external
              />
              <ContactRow
                icon={<LinkedinIcon />}
                label="LinkedIn"
                value={contact.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                href={contact.linkedin}
                external
              />
              {hasResume ? (
                <ContactRow
                  icon={<FileText className="h-4 w-4" strokeWidth={1.5} />}
                  label="Resume"
                  value="View PDF resume"
                  href={contact.resumeUrl}
                  external
                />
              ) : null}
            </AnimatedContent>
          </div>
        </section>
      </div>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 py-4 transition-colors duration-200 hover:text-accent"
      >
        <span
          className="text-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:text-accent"
          aria-hidden
        >
          {icon}
        </span>
        <span className="w-20 shrink-0 text-sm text-muted">{label}</span>
        <span className="flex-1 truncate font-mono text-sm font-medium text-text transition-colors duration-200 group-hover:text-accent">
          {value}
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          strokeWidth={1.5}
          aria-hidden
        />
      </a>
    </div>
  );
}
