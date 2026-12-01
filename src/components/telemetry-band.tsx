"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { SiGmail, SiMessenger, SiTelegram, SiWhatsapp } from "react-icons/si";

type BrandIconKey = "whatsapp" | "telegram" | "gmail" | "messenger";

interface TelemetryChip {
  readonly label: string;
  readonly href?: string;
  readonly brandIcon?: BrandIconKey;
}

interface TelemetryStat {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly title: string;
  readonly description: string;
  readonly chips: readonly TelemetryChip[];
}

const BRAND_ICONS = {
  whatsapp: { Icon: SiWhatsapp, color: "#25D366" },
  telegram: { Icon: SiTelegram, color: "#26A5E4" },
  gmail: { Icon: SiGmail, color: "#EA4335" },
  messenger: { Icon: SiMessenger, color: "#00B2FF" },
} as const;

const TELEMETRY_STATS: readonly TelemetryStat[] = [
  {
    id: "demos",
    label: "live systems on n8n + Gemini",
    value: 4,
    title: "Production-style demos",
    description:
      "HR, Pharmacy, Café, and AI Study Coach all run on live workflows you can try. Channel UIs are simulated where noted.",
    chips: [
      { label: "HR", href: "/projects/hr-system" },
      { label: "Pharmacy", href: "/projects/pharmacy-system" },
      { label: "Café", href: "/projects/fenjan-cafe" },
      { label: "AI Study Coach", href: "/projects/mozakra" },
    ],
  },
  {
    id: "security",
    label: "API keys exposed to the browser",
    value: 0,
    title: "Secure by design",
    description:
      "Every AI call goes through a server-side proxy, and inputs are validated with Zod before anything executes.",
    chips: [
      { label: "Server-side proxy" },
      { label: "Zod" },
      { label: "Auth" },
    ],
  },
  {
    id: "channels",
    label: "channels supported",
    value: 4,
    title: "Meet customers where they are",
    description:
      "WhatsApp, Telegram, Gmail, and Messenger feed one workflow, with a human handoff when a decision needs a person.",
    chips: [
      { label: "WhatsApp", brandIcon: "whatsapp" },
      { label: "Telegram", brandIcon: "telegram" },
      { label: "Gmail", brandIcon: "gmail" },
      { label: "Messenger", brandIcon: "messenger" },
    ],
  },
];

const TELEMETRY_FOOTER_LINE = "Try any demo live, no signup.";

function CountUpNumber({
  value,
  active,
  delayMs,
  reduced,
}: {
  value: number;
  active: boolean;
  delayMs: number;
  reduced: boolean | null;
}) {
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || reduced || value === 0 || startedRef.current) {
      return undefined;
    }
    startedRef.current = true;

    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const durationMs = 900;
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(eased * value));
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, delayMs, reduced, value]);

  const shown = reduced || value === 0 ? value : display;

  return (
    <span className="tabular-nums" aria-label={String(value)}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

export function TelemetryBand() {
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
      aria-label="Engineering architecture highlights"
      className="border-b border-border bg-bg/75 py-12 backdrop-blur-sm sm:py-14"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {TELEMETRY_STATS.map((stat, colIdx) => {
            const colDelay = reduced ? 0 : colIdx * 0.12;
            const chipBaseDelay = reduced ? 0 : colDelay + 0.28;

            return (
              <m.div
                key={stat.id}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={
                  isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: reduced ? 0 : 0.6,
                  delay: colDelay,
                  ease: "easeOut",
                }}
                className="group flex flex-col"
              >
                <p className="font-mono text-xs text-muted">{stat.label}</p>
                <p className="mt-2 font-heading text-4xl font-semibold tracking-tight text-text">
                  <CountUpNumber
                    value={stat.value}
                    active={isVisible}
                    delayMs={Math.round(colDelay * 1000)}
                    reduced={reduced}
                  />
                </p>
                <h2 className="mt-4 text-base font-semibold tracking-tight text-text transition-colors duration-200 group-hover:text-accent/90">
                  {stat.title}
                </h2>
                <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[#a8b6ac]">
                  {stat.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {stat.chips.map((chip, chipIdx) => {
                    const brand = chip.brandIcon
                      ? BRAND_ICONS[chip.brandIcon]
                      : null;

                    return (
                      <m.span
                        key={chip.label}
                        initial={reduced ? false : { opacity: 0, y: 6 }}
                        animate={
                          isVisible
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 6 }
                        }
                        transition={{
                          duration: reduced ? 0 : 0.35,
                          delay: reduced ? 0 : chipBaseDelay + chipIdx * 0.05,
                          ease: "easeOut",
                        }}
                        className="inline-flex"
                      >
                        {chip.href ? (
                          <a
                            href={chip.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/chip inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-text/90 transition-colors duration-200 hover:border-accent/60 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent group-hover:border-accent/25"
                          >
                            <span>{chip.label}</span>
                            <ArrowUpRight
                              className="h-3 w-3 -translate-x-0.5 text-accent opacity-0 transition-[opacity,transform] duration-200 group-hover/chip:translate-x-0 group-hover/chip:opacity-100 group-focus-visible/chip:translate-x-0 group-focus-visible/chip:opacity-100"
                              strokeWidth={1.75}
                              aria-hidden
                            />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-[#a8b6ac] transition-colors duration-200 group-hover:border-accent/25 group-hover:text-text/95">
                            {brand ? (
                              <brand.Icon
                                className="h-3.5 w-3.5 shrink-0"
                                style={{ color: brand.color }}
                                aria-hidden
                              />
                            ) : null}
                            <span>{chip.label}</span>
                          </span>
                        )}
                      </m.span>
                    );
                  })}
                </div>
              </m.div>
            );
          })}
        </div>

        <m.p
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{
            duration: reduced ? 0 : 0.45,
            delay: reduced ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="mt-9 text-center text-xs text-muted"
        >
          {TELEMETRY_FOOTER_LINE}
        </m.p>
      </div>
    </section>
  );
}
