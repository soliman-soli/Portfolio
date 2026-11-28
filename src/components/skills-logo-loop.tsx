"use client";

import {
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGooglegemini,
  SiGooglesheets,
  SiLangchain,
  SiLinux,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTelegram,
  SiTypescript,
  SiWhatsapp,
} from "react-icons/si";
import { LogoLoop, type LogoItem } from "@/components/logo-loop";

const CORE_STACK_LOGOS: LogoItem[] = [
  { node: <SiN8N />, title: "n8n", hoverColor: "#EA4B71" },
  { node: <SiGooglegemini />, title: "Gemini", hoverColor: "#8AB4F8" },
  { node: <SiGooglesheets />, title: "Google Sheets", hoverColor: "#34A853" },
  { node: <SiLangchain />, title: "LangChain", hoverColor: "#7EE2A0" },
  { node: <SiPython />, title: "Python", hoverColor: "#3776AB" },
  { node: <SiFastapi />, title: "FastAPI", hoverColor: "#009688" },
  { node: <SiTypescript />, title: "TypeScript", hoverColor: "#3178C6" },
  { node: <SiNodedotjs />, title: "Node.js", hoverColor: "#5FA04E" },
  { node: <SiNextdotjs />, title: "Next.js", hoverColor: "#EEF3EF" },
  { node: <SiReact />, title: "React", hoverColor: "#61DAFB" },
];

const INFRA_AND_DATA_LOGOS: LogoItem[] = [
  { node: <SiDocker />, title: "Docker", hoverColor: "#2496ED" },
  { node: <SiMysql />, title: "MySQL", hoverColor: "#4479A1" },
  { node: <SiWhatsapp />, title: "WhatsApp", hoverColor: "#25D366" },
  { node: <SiTelegram />, title: "Telegram", hoverColor: "#26A5E4" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", hoverColor: "#38BDF8" },
  { node: <SiPandas />, title: "Pandas", hoverColor: "#A78BFA" },
  { node: <SiNumpy />, title: "NumPy", hoverColor: "#4DABCF" },
  { node: <SiGit />, title: "Git", hoverColor: "#F05032" },
  { node: <SiLinux />, title: "Linux", hoverColor: "#FCC624" },
  { node: <SiCplusplus />, title: "C++", hoverColor: "#00599C" },
];

export function SkillsLogoLoop() {
  return (
    <div className="mt-10 space-y-5 overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-surface/60 py-6">
      <LogoLoop
        logos={CORE_STACK_LOGOS}
        speed={64}
        direction="left"
        logoHeight={26}
        gap={44}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutWidth={0.14}
        muted={0.45}
        labels="inline"
        draggable
        ariaLabel="AI, automation, and backend technologies"
        className="text-text"
      />
      <div className="mx-6 border-t border-border/60" aria-hidden="true" />
      <LogoLoop
        logos={INFRA_AND_DATA_LOGOS}
        speed={54}
        direction="right"
        logoHeight={26}
        gap={44}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutWidth={0.14}
        muted={0.45}
        labels="inline"
        draggable
        ariaLabel="Data, messaging, and DevOps technologies"
        className="text-text"
      />
    </div>
  );
}
