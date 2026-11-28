"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { SiGmail, SiMessenger, SiTelegram, SiWhatsapp } from "react-icons/si";
import { AnimatedContent } from "@/components/animated-content";

const LIVE_SYSTEMS = [
  { label: "HR", href: "/projects/hr-system" },
  { label: "Pharmacy", href: "/projects/pharmacy-system" },
  { label: "Café", href: "/projects/fenjan-cafe" },
  { label: "Mozakra", href: "/projects/mozakra" },
] as const;

const RULE_STACK = ["Gemini", "TypeScript", "Zod"] as const;

const CHANNELS = [
  { label: "WhatsApp", icon: SiWhatsapp, color: "#25D366" },
  { label: "Telegram", icon: SiTelegram, color: "#26A5E4" },
  { label: "Gmail", icon: SiGmail, color: "#EA4335" },
  { label: "Messenger", icon: SiMessenger, color: "#00B2FF" },
] as const;

function CountUpNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value === 0 ? 0 : value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || reduced || value === 0 || hasAnimated.current) return undefined;
    hasAnimated.current = true;
    const durationMs = 550;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function TelemetryBand() {
  return (
    <section
      aria-label="Engineering architecture highlights"
      className="border-b border-border bg-bg/75 py-12 backdrop-blur-sm sm:py-14"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <AnimatedContent
          distance={36}
          duration={0.75}
          ease="power3.out"
          stagger={0.08}
          threshold={0.08}
          className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8"
        >
          {/* Column 1: 4 live systems -> Live-first architecture */}
          <div className="flex flex-col">
            <p className="font-mono text-xs text-muted">
              live systems on n8n + Gemini
            </p>
            <p className="mt-2 font-heading text-4xl font-semibold tracking-tight text-text">
              <CountUpNumber value={4} />
            </p>
            <h2 className="mt-4 text-base font-semibold tracking-tight text-text">
              Live-first architecture
            </h2>
            <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[#a8b6ac]">
              Every demo runs on live n8n workflows. Channel UIs are simulated
              where noted.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {LIVE_SYSTEMS.map((sys) => (
                <Link
                  key={sys.href}
                  href={sys.href}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-text/90 transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                >
                  {sys.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: 0 secrets exposed -> Hybrid AI + rules */}
          <div className="flex flex-col">
            <p className="font-mono text-xs text-muted">
              secrets exposed to the browser
            </p>
            <p className="mt-2 font-heading text-4xl font-semibold tracking-tight text-text">
              <CountUpNumber value={0} />
            </p>
            <h2 className="mt-4 text-base font-semibold tracking-tight text-text">
              Hybrid AI + rules
            </h2>
            <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[#a8b6ac]">
              LLMs extract and draft; server-side proxies, Zod schemas, and
              Google Sheets enforce pricing and safety.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {RULE_STACK.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border/90 bg-surface-2/70 px-2.5 py-1 font-mono text-xs text-[#a8b6ac]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Column 3: 4 channels with human handoff -> Human-in-the-loop */}
          <div className="flex flex-col">
            <p className="font-mono text-xs text-muted">
              channels with human handoff
            </p>
            <p className="mt-2 font-heading text-4xl font-semibold tracking-tight text-text">
              <CountUpNumber value={4} />
            </p>
            <h2 className="mt-4 text-base font-semibold tracking-tight text-text">
              Human-in-the-loop
            </h2>
            <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[#a8b6ac]">
              A pharmacist, café kitchen, or recruiter gets full context
              whenever a decision needs a person.
            </p>
            <ul
              className="mt-5 flex flex-wrap items-center gap-2"
              aria-label="Supported handoff channels"
            >
              {CHANNELS.map(({ label, icon: Icon, color }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-[#a8b6ac]"
                  title={label}
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color }}
                    aria-hidden
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
