"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

const navLinks = portfolioData.nav;

export function Header() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>("home");

  // Deterministic scroll-spy across all homepage sections
  useEffect(() => {
    if (pathname !== "/") return undefined;
    const ids = navLinks.map((l) => l.sectionId);
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const doc = document.documentElement;
      if (window.scrollY < 80) {
        setActiveSection("home");
        return;
      }
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        setActiveSection("contact");
        return;
      }
      const triggerY = Math.min(window.innerHeight * 0.35, 280);
      let current: string = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior, block: "start" });
    }
  };

  return (
    <>
      <header className="no-print sticky top-0 z-50 border-b border-border/80 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand logo mark (S/) */}
          <Link
            href="/"
            aria-label={`${portfolioData.site.fullName} — Home`}
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollToSection("home");
              }
            }}
            className="group inline-flex shrink-0 items-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-8 w-8 rounded-[8px] border border-border/90 bg-[#0B0E0C] transition-colors duration-200 group-hover:border-accent/50"
              fill="none"
              aria-hidden="true"
            >
              <text
                x="11"
                y="45"
                fill="#F4F7F4"
                fontFamily="var(--font-heading), system-ui, sans-serif"
                fontSize="36"
                fontWeight="900"
                letterSpacing="-2"
              >
                S
              </text>
              <path d="M44.5 16L33.5 48H41.5L52.5 16H44.5Z" fill="#C8F542" />
            </svg>
          </Link>

          {/* Desktop nav links with sliding active/hover indicator */}
          <nav
            className="hidden items-center gap-0.5 md:flex lg:gap-1"
            aria-label="Main"
            onMouseLeave={() => setHovered(null)}
          >
            {navLinks.map((l) => {
              const isRouteActive =
                l.matchPrefix !== null && pathname.startsWith(l.matchPrefix);
              const isSectionActive =
                pathname === "/" && activeSection === l.sectionId;
              const isActive = isRouteActive || isSectionActive;
              const showIndicator =
                hovered === l.href || (hovered === null && isActive);

              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  onMouseEnter={() => setHovered(l.href)}
                  onClick={(e) => {
                    setHovered(null);
                    if (pathname === "/") {
                      e.preventDefault();
                      window.history.replaceState(
                        null,
                        "",
                        l.sectionId === "home" ? "/" : `#${l.sectionId}`
                      );
                      scrollToSection(l.sectionId);
                    }
                  }}
                  className="relative whitespace-nowrap px-2.5 py-1.5 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-text lg:px-3 lg:text-sm"
                >
                  {showIndicator ? (
                    <m.span
                      layoutId="header-nav-indicator"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 -z-10 rounded-[var(--radius-btn)] border border-accent/25 bg-accent/10"
                    />
                  ) : null}
                  <span className={isActive ? "text-text" : undefined}>
                    {l.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu pill trigger */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 text-xs font-medium text-text transition-colors duration-200 hover:border-accent/40 md:hidden cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-overlay"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span
              className="relative flex h-3 w-3.5 flex-col items-center justify-center"
              aria-hidden
            >
              <span
                className={`block h-[1.5px] w-3.5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "translate-y-[0.75px] rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`block h-[1.5px] w-3.5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "-translate-y-[0.75px] -rotate-45" : "translate-y-1"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen dark mobile menu overlay with staggered item entrance */}
      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-nav-overlay"
            data-lenis-prevent
            initial={
              reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            animate={
              reduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }
            }
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            transition={{ duration: reduced ? 0.2 : 0.45, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 bottom-0 top-14 z-[65] flex flex-col justify-between overflow-y-auto bg-bg/98 px-6 py-8 backdrop-blur-xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav aria-label="Mobile">
              <ul className="divide-y divide-border/80 border-y border-border/80">
                {navLinks.map((l, idx) => (
                  <m.li
                    key={l.href}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: reduced ? 0 : 0.05 + idx * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={l.href}
                      onClick={(e) => {
                        setOpen(false);
                        if (pathname === "/") {
                          e.preventDefault();
                          window.history.replaceState(
                            null,
                            "",
                            l.sectionId === "home" ? "/" : `#${l.sectionId}`
                          );
                          scrollToSection(l.sectionId);
                        }
                      }}
                      className="flex items-center justify-between py-4 text-xl font-medium tracking-tight text-text transition-colors duration-200 hover:text-accent"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight
                        className="h-5 w-5 text-muted"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </Link>
                  </m.li>
                ))}
              </ul>
            </nav>

            <div className="pt-6">
              <p className="font-mono text-xs text-muted">
                {portfolioData.contact.email}
              </p>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
