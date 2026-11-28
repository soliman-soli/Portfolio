"use client";

import { SideRays } from "@/components/side-rays";

/**
 * Ambient green-themed WebGL2 SideRays positioned behind the Projects section.
 * Softly fades at top and bottom edges so it blends seamlessly with the page Lightfall canvas.
 */
export function ProjectsSideRaysBg() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
      }}
      aria-hidden="true"
    >
      <SideRays
        rayColor1="#B8F5C8"
        rayColor2="#3B9E64"
        blend={0.55}
        origin="top-right"
        speed={1.8}
        intensity={1.55}
        spread={2.2}
        density={5}
        sharpness={0.45}
        falloff={1.45}
        glow={0.85}
        dust={0.18}
        followMouse
        mouseInfluence={0.4}
        intro
        opacity={0.72}
        maxDevicePixelRatio={1.5}
      />
    </div>
  );
}
