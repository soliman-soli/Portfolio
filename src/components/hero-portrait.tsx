"use client";

import { useState } from "react";
import { User } from "lucide-react";

interface HeroPortraitProps {
  src: string;
  alt: string;
  name: string;
  location: string;
}

/**
 * Framed portrait slot for /public/me.jpg.
 * Automatically renders the real image once /public/me.jpg is added, and falls
 * back gracefully to an intentional dark placeholder without a broken img icon.
 */
export function HeroPortrait({ src, alt, name, location }: HeroPortraitProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="surface-card relative overflow-hidden bg-surface/80 p-2 backdrop-blur-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(var(--radius-card)-6px)] border border-border/80 bg-surface-2/80">
        {!failed ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={src}
            alt={alt}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="schematic-grid flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
              <User className="h-7 w-7" strokeWidth={1.5} aria-hidden />
            </div>
            <div>
              <p className="font-heading text-sm font-semibold text-text">
                {name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-muted">
                {location}
              </p>
            </div>
            <span className="rounded-full border border-border bg-bg/80 px-2.5 py-1 font-mono text-[10px] text-muted">
              [TODO: add /public/me.jpg]
            </span>
          </div>
        )}
      </div>
    </figure>
  );
}
