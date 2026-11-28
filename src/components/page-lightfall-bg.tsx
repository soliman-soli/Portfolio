"use client";

import { Lightfall } from "@/components/lightfall";

const SITE_LIGHTFALL_COLORS = ["#B8F5C8", "#7EE2A0", "#3B9E64"];

/**
 * Full-viewport ambient WebGL2 Lightfall background tuned to the site's
 * dark obsidian + luminous light-green theme. Stays quiet behind cards and text.
 */
export function PageLightfallBg() {
  return (
    <div
      className="no-print pointer-events-none fixed inset-0 -z-20 overflow-hidden"
      aria-hidden="true"
    >
      <Lightfall
        colors={SITE_LIGHTFALL_COLORS}
        backgroundColor="#24593A"
        speed={0.22}
        streakCount={2}
        streakWidth={0.75}
        twinkle={0.28}
        backgroundGlow={0.08}
        headGlow={0.55}
        bloom={0.32}
        opacity={0.46}
        mouseInteraction
        mouseStrength={0.32}
        lens={0.35}
        holdToWarp={false}
        intro
        dpr={1.5}
      />
    </div>
  );
}
