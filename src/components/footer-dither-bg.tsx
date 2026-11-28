"use client";

import { Dither } from "@/components/dither";

/**
 * Obsidian + luminous green Bayer-dithered wave backdrop for the site footer.
 * Uses a dark top-to-bottom scrim so footer text and links stay sharp and legible.
 */
export function FooterDitherBg() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <Dither
        palette={["#060807", "#0C1811", "#1E4C32", "#7EE2A0"]}
        ditherMode="bayer"
        pixelSize={2}
        waveSpeed={0.04}
        waveFrequency={3}
        waveAmplitude={0.3}
        scale={1.15}
        contrast={1.05}
        brightness={-0.06}
        enableMouseInteraction
        mouseEffect="erase"
        mouseRadius={0.35}
        mouseStrength={0.9}
        trail={0.45}
        clickRipple
        intro
        dpr={1.5}
        className="opacity-70"
      />
      {/* Top & readability scrim so footer blends smoothly and stays high-contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,8,7,0.92) 0%, rgba(6,8,7,0.58) 52%, rgba(6,8,7,0.78) 100%)",
        }}
      />
    </div>
  );
}
