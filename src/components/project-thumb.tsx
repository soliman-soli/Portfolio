import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/site.config";

export type ProjectMotif =
  | "hr"
  | "pharmacy"
  | "cafe"
  | "study"
  | "dashboard"
  | "island"
  | "video";

interface ScreenshotConfig {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/**
 * Drop real screenshots into /public/previews/ (e.g. /previews/hr.png) and add
 * an entry here to swap any mock UI preview for an optimized next/image capture.
 */
const PROJECT_SCREENSHOTS: Partial<Record<ProjectMotif, ScreenshotConfig>> = {};

const PREVIEW_ALT: Record<ProjectMotif, string> = {
  hr: "HR Demo recruiter dashboard preview showing screened candidates and match scores in a browser frame",
  pharmacy:
    "Pharmacy Order Automation WhatsApp chat preview showing a bilingual prescription request and AI safety reply in a phone frame",
  cafe: "Café Ordering Bot DM ordering preview showing a customer drink order and instant price confirmation in a phone frame",
  study:
    "AI Study Coach quiz preview showing a multiple-choice question and Leitner spaced-repetition interval in a browser frame",
  dashboard: "Workflow analytics dashboard preview in a browser frame",
  island: "Interactive system topology preview in a browser frame",
  video: "Workflow pipeline execution preview in a browser frame",
};

const FRAME_HOVER_CLASS =
  "transition-transform duration-[250ms] ease-out will-change-transform group-hover:-translate-y-1 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100";

function BrowserFrame({
  url,
  badge,
  children,
}: {
  url: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex h-full w-full max-w-[340px] flex-col overflow-hidden rounded-[10px] border border-border/90 bg-[#090d0a] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.75)] ${FRAME_HOVER_CLASS}`}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/80 bg-[#0e1410] px-2.5 py-1.5">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded bg-surface-2/90 px-2 py-0.5 text-center font-mono text-[9px] text-muted">
          {url}
        </div>
        {badge ? (
          <span className="shrink-0 rounded border border-accent/25 bg-accent/10 px-1.5 py-0.5 font-mono text-[8px] font-medium text-accent">
            {badge}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function PhoneFrame({
  title,
  subtitle,
  accentDotColor = "#9AEBB2",
  children,
}: {
  title: string;
  subtitle: string;
  accentDotColor?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex h-full w-full max-w-[238px] flex-col overflow-hidden rounded-[16px] border border-border/90 bg-[#090d0a] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.8)] ${FRAME_HOVER_CLASS}`}
    >
      {/* Top notch / speaker pill */}
      <div className="flex shrink-0 justify-center bg-[#0c110d] pt-1.5 pb-1">
        <span className="h-1 w-8 rounded-full bg-border" aria-hidden="true" />
      </div>
      {/* Chat header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-y border-border/80 bg-[#0f1611] px-2.5 py-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: accentDotColor }}
            aria-hidden="true"
          />
          <span className="truncate text-[10px] font-semibold text-text">
            {title}
          </span>
        </div>
        <span className="shrink-0 font-mono text-[8px] text-accent">
          {subtitle}
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-2 py-2">{children}</div>
    </div>
  );
}

function ScreenshotImage({ shot }: { shot: ScreenshotConfig }) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      sizes="(max-width: 768px) 92vw, 340px"
      className="h-full w-full object-cover object-top"
    />
  );
}

function HrPreview({ shot }: { shot?: ScreenshotConfig }) {
  const candidates = [
    {
      name: "Nour Hassan",
      role: "Backend Eng",
      score: "92",
      status: "Shortlisted",
      highlight: true,
    },
    {
      name: "Omar Khaled",
      role: "AI Engineer",
      score: "74",
      status: "HR Review",
      highlight: false,
    },
    {
      name: "Salma Adel",
      role: "Data Analyst",
      score: "41",
      status: "Auto-rejected",
      highlight: false,
    },
  ] as const;

  return (
    <BrowserFrame url="hr.soliman-ahmed.tech/dashboard">
      {shot ? (
        <ScreenshotImage shot={shot} />
      ) : (
        <div className="flex h-full flex-col justify-between p-2.5">
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-mono text-muted">Screened applicants</span>
            <span className="font-mono text-accent">n8n · Sheet synced</span>
          </div>
          <div className="mt-1.5 space-y-1.5">
            {candidates.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between gap-2 rounded-md border border-border/80 bg-surface-2/70 px-2 py-1"
              >
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-medium text-text">
                    {c.name}
                  </p>
                  <p className="truncate font-mono text-[8px] text-muted">
                    {c.role}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="font-mono text-[9px] font-semibold text-text">
                    {c.score}
                  </span>
                  <span
                    className={
                      c.highlight
                        ? "rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[8px] text-accent"
                        : "rounded bg-surface px-1.5 py-0.5 font-mono text-[8px] text-muted"
                    }
                  >
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </BrowserFrame>
  );
}

function PharmacyPreview({ shot }: { shot?: ScreenshotConfig }) {
  if (shot) {
    return (
      <PhoneFrame
        title="Pharmacy Order Automation"
        subtitle="WhatsApp"
        accentDotColor="#25D366"
      >
        <ScreenshotImage shot={shot} />
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame
      title="Pharmacy Order Automation"
      subtitle="WhatsApp"
      accentDotColor="#25D366"
    >
      <div className="flex h-full flex-col justify-center gap-1.5 text-[9px] leading-snug">
        {/* Incoming customer message */}
        <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-xs border border-border/90 bg-surface-2 px-2 py-1.5 text-text">
          <p dir="auto">ممكن Panadol Extra و Augmentin 1g؟</p>
          <p className="mt-0.5 font-mono text-[8px] text-muted">
            📎 prescription.jpg · 14:02
          </p>
        </div>

        {/* AI + Rule validation reply */}
        <div className="mr-auto max-w-[92%] rounded-lg rounded-tl-xs border border-accent/30 bg-accent/10 px-2 py-1.5 text-text">
          <p className="font-medium text-accent-bright">
            Panadol Extra reserved ✓
          </p>
          <p className="mt-0.5 text-muted">
            Augmentin needs Rx check — routed to pharmacist on Telegram.
          </p>
        </div>
      </div>
    </PhoneFrame>
  );
}

function CafePreview({ shot }: { shot?: ScreenshotConfig }) {
  if (shot) {
    return (
      <PhoneFrame
        title="Café Ordering Bot"
        subtitle="DM Bot"
        accentDotColor="#00B2FF"
      >
        <ScreenshotImage shot={shot} />
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame
      title="Café Ordering Bot"
      subtitle="DM Bot"
      accentDotColor="#00B2FF"
    >
      <div className="flex h-full flex-col justify-center gap-1.5 text-[9px] leading-snug">
        {/* Incoming DM order */}
        <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-xs border border-border/90 bg-surface-2 px-2 py-1.5 text-text">
          <p>2 iced spanish latte + 1 butter croissant, pickup 5pm</p>
          <p className="mt-0.5 font-mono text-[8px] text-muted">
            Messenger DM · 16:40
          </p>
        </div>

        {/* Confirmation reply */}
        <div className="mr-auto max-w-[92%] rounded-lg rounded-tl-xs border border-accent/30 bg-accent/10 px-2 py-1.5 text-text">
          <p className="font-medium text-accent-bright">
            Order #108 confirmed ✓
          </p>
          <p className="mt-0.5 font-mono text-[8px] text-muted">
            215 EGP · Sent to kitchen · Ready 17:00
          </p>
        </div>
      </div>
    </PhoneFrame>
  );
}

function StudyPreview({ shot }: { shot?: ScreenshotConfig }) {
  const options = [
    { key: "A", label: "Hash index", active: false },
    { key: "B", label: "B-Tree index ✓", active: true },
    { key: "C", label: "Full table scan", active: false },
  ] as const;

  return (
    <BrowserFrame url="mozakra.soliman-ahmed.tech/quiz" badge="Box 2 · 4/10">
      {shot ? (
        <ScreenshotImage shot={shot} />
      ) : (
        <div className="flex h-full flex-col justify-between p-2.5">
          <div>
            <p className="text-[10px] font-medium leading-snug text-text">
              Which index speeds up range queries in SQL?
            </p>
            <div className="mt-1.5 space-y-1">
              {options.map((opt) => (
                <div
                  key={opt.key}
                  className={
                    opt.active
                      ? "flex items-center justify-between rounded border border-accent/45 bg-accent/15 px-2 py-0.5 font-mono text-[9px] font-medium text-accent-bright"
                      : "flex items-center justify-between rounded border border-border/75 bg-surface-2/65 px-2 py-0.5 font-mono text-[9px] text-muted"
                  }
                >
                  <span>
                    {opt.key}. {opt.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 font-mono text-[8px] text-muted">
            <span>Leitner box promoted</span>
            <span className="text-accent">Next review: +3 days</span>
          </div>
        </div>
      )}
    </BrowserFrame>
  );
}

/**
 * Product preview thumbnails inside browser/phone frames over a dotted dark grid
 * and soft accent-green glow. Supports dropping real captures into PROJECT_SCREENSHOTS.
 */
export function ProjectThumb({
  motif,
}: {
  motif: Project["motif"] | ProjectMotif;
}) {
  const shot = PROJECT_SCREENSHOTS[motif];
  const alt = shot?.alt ?? PREVIEW_ALT[motif];

  return (
    <div
      role="img"
      aria-label={alt}
      className="schematic-grid relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2/60 p-3 sm:p-4"
    >
      {/* Soft accent-green radial glow behind device frame */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 50% 58%, rgba(154, 235, 178, 0.16), transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div
        className="relative z-10 flex h-full w-full items-center justify-center"
        aria-hidden="true"
      >
        {motif === "hr" && <HrPreview shot={shot} />}
        {motif === "pharmacy" && <PharmacyPreview shot={shot} />}
        {motif === "cafe" && <CafePreview shot={shot} />}
        {motif === "study" && <StudyPreview shot={shot} />}
        {motif !== "hr" &&
          motif !== "pharmacy" &&
          motif !== "cafe" &&
          motif !== "study" && (
            <BrowserFrame url="soliman-ahmed.tech">
              {shot ? <ScreenshotImage shot={shot} /> : null}
            </BrowserFrame>
          )}
      </div>
    </div>
  );
}
