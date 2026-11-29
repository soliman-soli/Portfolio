"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Inbox,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { portfolioData, type BuildStep } from "@/data/portfolio";

const STEP_ICONS: Record<BuildStep["icon"], typeof Inbox> = {
  intake: Inbox,
  extraction: BrainCircuit,
  validation: ShieldCheck,
  handoff: UserCheck,
};

export function HowIBuildSection() {
  const { howIBuild } = portfolioData;
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || revealed || reduced) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed, reduced]);

  const isVisible = Boolean(reduced) || revealed;

  return (
    <section
      ref={sectionRef}
      id="how-i-build"
      className="border-t border-border py-20 md:py-28"
      aria-labelledby="how-i-build-title"
    >
      {/* Header */}
      <m.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: reduced ? 0 : 0.55, ease: "easeOut" }}
        className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
      >
        <h2
          id="how-i-build-title"
          className="text-2xl font-semibold tracking-[-0.028em] sm:text-3xl lg:text-[2.15rem]"
        >
          {howIBuild.title}
        </h2>
        <p className="max-w-[54ch] text-sm leading-relaxed text-muted">
          {howIBuild.subtitle}
        </p>
      </m.div>

      {/* Cards grid + subtle pipeline flow line on desktop */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-x-10 top-1/2 hidden -translate-y-1/2 overflow-hidden lg:block"
          aria-hidden="true"
        >
          <m.div
            initial={reduced ? false : { scaleX: 0, opacity: 0 }}
            animate={
              isVisible
                ? { scaleX: 1, opacity: 0.35 }
                : { scaleX: 0, opacity: 0 }
            }
            transition={{
              duration: reduced ? 0 : 0.9,
              delay: reduced ? 0 : 0.2,
              ease: "easeOut",
            }}
            style={{ transformOrigin: "left" }}
            className="h-px w-full bg-gradient-to-r from-accent/15 via-accent/60 to-accent/15"
          />
          {!reduced ? (
            <m.div
              initial={{ x: "-10%", opacity: 0 }}
              animate={
                isVisible
                  ? { x: "110%", opacity: [0, 0.9, 0] }
                  : { x: "-10%", opacity: 0 }
              }
              transition={{
                duration: 1.05,
                delay: 0.25,
                ease: "easeInOut",
              }}
              className="absolute -top-[1px] left-0 h-[3px] w-28 rounded-full bg-gradient-to-r from-transparent via-accent-bright to-transparent"
            />
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {howIBuild.steps.map((item, idx) => {
            const Icon = STEP_ICONS[item.icon];
            const isLast = idx === howIBuild.steps.length - 1;
            const cardDelay = reduced ? 0 : 0.12 + idx * 0.12;
            const badgeDelay = reduced ? 0 : 0.22 + idx * 0.12;
            const connectorDelay = reduced ? 0 : 0.24 + idx * 0.12;

            return (
              <div key={item.step} className="relative flex flex-col">
                <m.div
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={
                    isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: reduced ? 0 : 0.6,
                    delay: cardDelay,
                    ease: "easeOut",
                  }}
                  className="h-full"
                >
                  <article
                    className={[
                      "surface-card group flex h-full flex-col bg-surface/85 p-5 backdrop-blur-md",
                      "transition-[transform,border-color,box-shadow] duration-200 ease-out",
                      "hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_32px_-12px_rgba(154,235,178,0.16),inset_0_1px_0_rgba(184,245,200,0.12)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <m.span
                        initial={reduced ? false : { opacity: 0, y: 6 }}
                        animate={
                          isVisible
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 6 }
                        }
                        transition={{
                          duration: reduced ? 0 : 0.4,
                          delay: badgeDelay,
                          ease: "easeOut",
                        }}
                        className="font-mono text-xs font-medium text-accent"
                      >
                        {item.step}
                      </m.span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/80 text-accent transition-transform duration-200 ease-out group-hover:-rotate-3 group-hover:scale-105">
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
                          className="rounded border border-border/80 bg-surface-2/70 px-1.5 py-0.5 font-mono text-[10px] text-muted transition-colors duration-200 group-hover:border-accent/25 group-hover:text-text/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </m.div>

                {!isLast ? (
                  <>
                    {/* Mobile vertical connector (hidden on tablet 2x2 and desktop 4-col) */}
                    <div
                      className="flex justify-center py-1 text-accent/50 md:hidden"
                      aria-hidden="true"
                    >
                      <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    {/* Desktop horizontal connector */}
                    <m.div
                      initial={reduced ? false : { opacity: 0, scale: 0.7 }}
                      animate={
                        isVisible
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.7 }
                      }
                      transition={{
                        duration: reduced ? 0 : 0.35,
                        delay: connectorDelay,
                        ease: "easeOut",
                      }}
                      className="pointer-events-none absolute -right-3.5 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg p-1 text-accent/70 lg:flex"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
                    </m.div>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Centered outcome line */}
      <m.p
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{
          duration: reduced ? 0 : 0.5,
          delay: reduced ? 0 : 0.62,
          ease: "easeOut",
        }}
        className="mt-8 text-center text-sm text-muted"
      >
        {howIBuild.outcome}
      </m.p>
    </section>
  );
}
