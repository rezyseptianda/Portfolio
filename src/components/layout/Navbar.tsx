"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import type { NavItem, SocialLink } from "@/types/portfolio";

interface NavbarProps {
  brandInitials: string;
  brandName: string;
  navigation: NavItem[];
  email: string;
  emailSubject: string;
  emailBody: string;
  cvPath: string;
  cvFileName: string;
  socialLinks: SocialLink[];
}

const OPEN_EASE = [0.22, 1, 0.36, 1] as const;
const CLOSE_EASE = [0.65, 0, 0.35, 1] as const;

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.12,
      staggerChildren: 0.055,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

export function Navbar({
  brandInitials,
  brandName,
  navigation,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollTo, stop, start } = useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const ringProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  const drawerLinks = useMemo<NavItem[]>(
    () => [{ label: "Home", href: "#hero", sectionId: "hero" }, ...navigation],
    [navigation]
  );

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll purely via Lenis (no body overflow/transform layout shift)
  useEffect(() => {
    if (menuOpen) {
      stop();
    } else {
      start();
    }
    return () => {
      start();
    };
  }, [menuOpen, stop, start]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    start();

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }

    const targetId = href.replace(/^#/, "");
    scrollTimerRef.current = window.setTimeout(() => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        window.history.pushState(null, "", href);
        scrollTo(targetEl);
      }
    }, 150);
  };

  return (
    <>
      {/* Fixed Minimal Chrome — RS Brand Mark */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[90] flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
        <a
          href="#hero"
          onClick={(event) => handleNavClick(event, "#hero")}
          aria-label={`${brandName} — Back to top`}
          className="focus-ring pointer-events-auto inline-flex h-10 w-10 items-center justify-center bg-[#F5F5F5] font-display text-lg tracking-tight text-[#0A0A0A] shadow-[0_2px_14px_rgba(0,0,0,0.45)] transition-transform hover:scale-105"
        >
          {brandInitials}
        </a>
      </header>

      {/* Single Persistent Morphing Toggle (stays pinned above white drawer panel) */}
      <div className="fixed top-5 right-5 z-[110] sm:top-6 sm:right-8">
        <MagneticElement
          strength={0.26}
          maxOffset={8}
          stiffness={300}
          damping={22}
          mass={0.3}
        >
          <motion.button
            type="button"
            layout
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="side-navigation-drawer"
            transition={{ layout: { duration: 0.32, ease: OPEN_EASE } }}
            className={`focus-ring group inline-flex h-10 min-w-[96px] cursor-pointer items-center justify-center gap-2 rounded-sm border px-3.5 font-mono text-xs font-semibold tracking-[0.16em] uppercase backdrop-blur-md transition-colors duration-300 ${
              menuOpen
                ? "border-[#0A0A0A]/20 bg-white/85 text-[#0A0A0A] hover:border-[#0A0A0A]/50 hover:bg-[#0A0A0A]/[0.06]"
                : "border-white/15 bg-[#0A0A0A]/55 text-[#F5F5F5] hover:border-white/40 hover:bg-[#0A0A0A]/75"
            }`}
          >
            <span className="relative inline-flex h-[1.1em] overflow-hidden leading-none">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "menu"}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { y: menuOpen ? "100%" : "-100%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { y: menuOpen ? "-100%" : "100%", opacity: 0 }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.3,
                    ease: OPEN_EASE,
                  }}
                  className="inline-block whitespace-nowrap will-change-transform"
                >
                  {menuOpen ? "Close" : "Menu"}
                </motion.span>
              </AnimatePresence>
            </span>

            {/* Single crisp geometric + icon that pivots smoothly into × */}
            <motion.span
              aria-hidden="true"
              animate={{ rotate: menuOpen ? 45 : 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 340, damping: 24, mass: 0.4 }
              }
              className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center will-change-transform"
            >
              <svg
                viewBox="0 0 14 14"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="square"
              >
                <path d="M7 1.5V12.5" />
                <path d="M1.5 7H12.5" />
              </svg>
            </motion.span>
          </motion.button>
        </MagneticElement>
      </div>

      {/* Right-Side Sliding White Drawer (Background stays 100% still & undimmed) */}
      <AnimatePresence>
        {menuOpen ? (
          <div
            key="side-drawer-root"
            id="side-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[100] overflow-hidden"
          >
            {/* Transparent click-outside catcher — zero dim/fade over page */}
            <div
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-transparent"
            />

            {/* Pure transform slide panel */}
            <motion.aside
              key="drawer-panel"
              initial={prefersReduced ? { x: "0%" } : { x: "100%" }}
              animate={{
                x: "0%",
                transition: {
                  duration: prefersReduced ? 0 : 0.55,
                  ease: OPEN_EASE,
                },
              }}
              exit={
                prefersReduced
                  ? { opacity: 0, transition: { duration: 0 } }
                  : {
                      x: "100%",
                      transition: {
                        duration: 0.4,
                        ease: CLOSE_EASE,
                      },
                    }
              }
              data-lenis-prevent
              className="fixed top-0 right-0 z-[101] flex h-dvh w-full flex-col overflow-hidden bg-white pt-20 pr-6 pb-6 pl-5 text-[#0A0A0A] shadow-[-16px_0_48px_rgba(0,0,0,0.12)] will-change-transform sm:w-[460px] sm:pr-8 sm:pl-7 md:w-[500px] md:pr-9 md:pl-8 lg:w-[540px]"
            >
              {/* Navigation Links Only — Open Airy Layout with Magnetic Pull */}
              <nav
                aria-label="Drawer navigation"
                onMouseLeave={() => setHoveredSectionId(null)}
                className="flex flex-1 flex-col justify-center overflow-x-hidden overflow-y-auto py-6"
              >
                <motion.ul
                  variants={listVariants}
                  initial={prefersReduced ? "visible" : "hidden"}
                  animate="visible"
                  exit="exit"
                  className="flex flex-col gap-1 pr-2 pl-1 sm:gap-1.5"
                >
                  {drawerLinks.map((item, idx) => {
                    const isHovered = hoveredSectionId === item.sectionId;
                    const isDimmed =
                      hoveredSectionId !== null && !isHovered;

                    return (
                      <li
                        key={item.sectionId}
                        onMouseEnter={() =>
                          setHoveredSectionId(item.sectionId)
                        }
                        className={`transition-opacity duration-200 ease-out ${
                          isDimmed ? "opacity-45" : "opacity-100"
                        }`}
                      >
                        <MagneticElement
                          strength={0.2}
                          maxOffset={10}
                          stiffness={260}
                          damping={20}
                          mass={0.35}
                        >
                          <a
                            href={item.href}
                            onClick={(event) => handleNavClick(event, item.href)}
                            className="focus-ring flex w-full min-w-0 items-center justify-between gap-3 py-1.5 pr-1"
                          >
                            <span className="flex min-w-0 items-start gap-2">
                              <span className="block overflow-hidden py-0.5">
                                <motion.span
                                  variants={{
                                    hidden: { y: "115%" },
                                    visible: {
                                      y: "0%",
                                      transition: {
                                        duration: prefersReduced ? 0 : 0.55,
                                        ease: OPEN_EASE,
                                      },
                                    },
                                    exit: {
                                      y: "115%",
                                      transition: {
                                        duration: prefersReduced ? 0 : 0.22,
                                        ease: CLOSE_EASE,
                                      },
                                    },
                                  }}
                                  className="block whitespace-nowrap font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.05] font-bold tracking-[-0.035em] text-[#0A0A0A] uppercase will-change-transform"
                                >
                                  {item.label}
                                </motion.span>
                              </span>
                              <motion.span
                                variants={{
                                  hidden: { opacity: 0 },
                                  visible: {
                                    opacity: 1,
                                    transition: {
                                      duration: prefersReduced ? 0 : 0.35,
                                      delay: prefersReduced ? 0 : 0.16,
                                      ease: OPEN_EASE,
                                    },
                                  },
                                  exit: {
                                    opacity: 0,
                                    transition: { duration: 0.15 },
                                  },
                                }}
                                className={`font-mono mt-1 shrink-0 text-xs leading-none font-medium transition-colors sm:mt-1.5 sm:text-sm ${
                                  isHovered
                                    ? "text-[#E5B85C]"
                                    : "text-neutral-400"
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </motion.span>
                            </span>
                            <ArrowUpRight
                              size={20}
                              aria-hidden="true"
                              className="h-5 w-5 shrink-0 text-neutral-400"
                            />
                          </a>
                        </MagneticElement>
                      </li>
                    );
                  })}
                </motion.ul>
              </nav>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Bottom-Right Subtle Scroll-to-Top Control */}
      <div className="fixed right-5 bottom-5 z-[70] flex items-center sm:right-8 sm:bottom-8">
        <button
          type="button"
          onClick={() => scrollTo(0)}
          aria-label="Scroll to top"
          className={`focus-ring relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface/90 text-ink backdrop-blur-xs transition-all hover:border-ink hover:bg-ink hover:text-canvas ${
            showTopBtn
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <motion.circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ pathLength: ringProgress }}
            />
          </svg>
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
