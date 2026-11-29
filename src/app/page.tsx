import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { AnimatedContent } from "@/components/animated-content";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { CertificationsSection } from "@/components/certifications-section";
import { CopyEmailButton } from "@/components/copy-email-button";
import { HeroPortrait } from "@/components/hero-portrait";
import { HeroPrismBg } from "@/components/hero-prism-bg";
import { HowIBuildSection } from "@/components/how-i-build-section";
import { JourneySection } from "@/components/journey-section";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { ProjectsSideRaysBg } from "@/components/projects-side-rays-bg";
import { SkillsSection } from "@/components/skills-section";
import { TelemetryBand } from "@/components/telemetry-band";
import { WarpText } from "@/components/warp-text";
import { buttonVariants } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { site, hero, about, contact, projects } = portfolioData;
  const hasResume = Boolean(contact.resumeUrl);

  return (
    <>
      {/* 1. HERO — Full-bleed WebGL2 Prism Canvas */}
      <div
        id="home"
        className="relative isolate overflow-hidden border-b border-border/80"
      >
        <HeroPrismBg />

        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <section
            className="pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24"
            aria-labelledby="hero-title"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-12">
              <div className="min-w-0">
                <AnimatedContent
                  trigger="mount"
                  distance={20}
                  duration={0.65}
                  ease="power3.out"
                  delay={0.04}
                >
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
                      <span
                        className="animate-live-pulse h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden
                      />
                      {hero.availability}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                      <MapPin
                        className="h-3.5 w-3.5 text-accent/80"
                        strokeWidth={1.6}
                        aria-hidden
                      />
                      {hero.location}
                    </span>
                  </div>

                  <p className="mb-3 font-heading text-2xl font-bold tracking-[-0.03em] text-text sm:text-3xl">
                    {site.name}
                    <span className="text-accent">.</span>
                  </p>
                </AnimatedContent>

                <h1 id="hero-title" className="sr-only">
                  {hero.headline}
                </h1>
                <WarpText
                  text={hero.warpLines}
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
                  fontSize="clamp(2.15rem, 4.6vw, 3.65rem)"
                  fontWeight={700}
                  letterSpacing="-0.04em"
                  lineHeight={1.06}
                  className="h-[190px] text-text sm:h-[225px] lg:h-[250px]"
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

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="#projects"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "px-6 font-semibold"
                      )}
                    >
                      Explore live systems
                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </Link>
                    <a
                      href={hero.cvHref}
                      download
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "bg-surface/75 px-5 backdrop-blur-sm"
                      )}
                    >
                      <Download
                        className="h-4 w-4"
                        strokeWidth={1.6}
                        aria-hidden
                      />
                      {hero.cvLabel}
                    </a>
                    <Link
                      href="#contact"
                      className={buttonVariants({ variant: "ghost", size: "lg" })}
                    >
                      Contact
                    </Link>
                  </div>
                </AnimatedContent>
              </div>

              {/* Hero portrait slot (/public/me.jpg with clean fallback) */}
              <AnimatedContent
                trigger="mount"
                distance={28}
                duration={0.8}
                ease="power3.out"
                delay={0.14}
                className="mx-auto w-full max-w-[260px] lg:mx-0 lg:max-w-none"
              >
                <HeroPortrait
                  src={hero.photoSrc}
                  alt={hero.photoAlt}
                  name={site.fullName}
                  location={hero.location}
                />
              </AnimatedContent>
            </div>
          </section>
        </div>
      </div>

      {/* 2. STAT CARDS — Unified 3-Column Proof & Principles Band */}
      <TelemetryBand />

      {/* 3. PROJECTS — Full-bleed SideRays backdrop behind the project cards */}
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
        {/* 4. HOW I BUILD */}
        <HowIBuildSection />

        {/* 5. SKILLS */}
        <SkillsSection />

        {/* 6. JOURNEY */}
        <JourneySection />

        {/* 7. CERTIFICATIONS & TRAINING */}
        <CertificationsSection />

        {/* 8. ABOUT (+ Quick Info) */}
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
              About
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

            <AnimatedContent
              distance={40}
              duration={0.75}
              ease="power3.out"
              stagger={0.06}
              threshold={0.1}
              className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
            >
              {about.quickInfo.map((item) => (
                <div
                  key={item.label}
                  className="surface-card bg-surface/85 px-4 py-3.5 backdrop-blur-md"
                >
                  <p className="font-mono text-[11px] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-text">
                    {item.value}
                  </p>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* 9. CONTACT */}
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
                  value="Download CV (PDF)"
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
