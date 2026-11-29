import { ArrowUpRight, Award } from "lucide-react";
import { AnimatedContent } from "@/components/animated-content";
import { portfolioData } from "@/data/portfolio";

export function CertificationsSection() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      className="border-t border-border py-20 md:py-28"
      aria-labelledby="certifications-title"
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
          id="certifications-title"
          className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl lg:text-[2.15rem]"
        >
          {certifications.title}
        </h2>
        <p className="max-w-[46ch] text-sm text-muted">
          {certifications.subtitle}
        </p>
      </AnimatedContent>

      <AnimatedContent
        distance={40}
        duration={0.8}
        ease="power3.out"
        stagger={0.07}
        threshold={0.08}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {certifications.items.map((cert) => (
          <article
            key={cert.id}
            className="surface-card flex flex-col justify-between bg-surface/85 p-5 backdrop-blur-md transition-colors duration-200 hover:border-accent/35"
          >
            <div>
              {cert.credentialImage ? (
                <div className="mb-4 overflow-hidden rounded-lg border border-border/80 bg-surface-2/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.credentialImage}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              ) : null}

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2/80 text-accent">
                  <Award className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold tracking-[-0.02em] text-text">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ""}
                  </p>
                </div>
              </div>
            </div>

            {cert.credentialUrl ? (
              <div className="mt-4 border-t border-border/70 pt-3">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-bright"
                >
                  <span>View credential</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden
                  />
                </a>
              </div>
            ) : null}
          </article>
        ))}
      </AnimatedContent>
    </section>
  );
}
