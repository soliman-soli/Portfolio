"use client";

import type { ReactNode } from "react";
import { AnimatedContent } from "@/components/animated-content";

/**
 * Smooth GSAP AnimatedContent transition between App Router pages,
 * including into and out of project case-study routes.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <AnimatedContent
      trigger="mount"
      distance={24}
      duration={0.65}
      ease="power3.out"
    >
      {children}
    </AnimatedContent>
  );
}
