"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useIntro } from "@/components/ui/IntroContext";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import type { PortfolioData } from "@/types/portfolio";

interface HeroSectionProps {
  profile: PortfolioData["profile"];
  hero: PortfolioData["hero"];
}

const LETTER_EASE = [0.22, 1, 0.36, 1] as const;
const LETTER_STAGGER = 0.068;
const LETTER_DURATION = 0.72;

export function HeroSection({ profile, hero }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const { introPhase, isIntroDone } = useIntro();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const nameY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  const nameParts = profile.fullName.trim().split(/\s+/);
  const firstName = (nameParts[0] ?? "REZY").toUpperCase();
  const lastName = (nameParts.slice(1).join(" ") || "SEPTIANDA").toUpperCase();
  const firstLetters = firstName.split("");
  const lastLetters = lastName.split("");

  // Park letters below mask ONLY while preloader is actively playing (first visit),
  // so SSR crawlers & returning session visits always stay crisp and flicker-free.
  const isWaitingForReveal =
    isMounted && !prefersReduced && introPhase === "playing";
  const shouldAnimateReveal =
    isMounted && !prefersReduced && introPhase === "reveal";
  // Optional: toggle warm-gold accent dot after last name
  const showAccentDot = true;
  const totalLetters =
    firstLetters.length + lastLetters.length + (showAccentDot ? 1 : 0);
  const scrollCueDelay = shouldAnimateReveal
    ? Math.max(0.25, (totalLetters - 1) * LETTER_STAGGER + LETTER_DURATION - 0.12)
    : 0;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip bg-canvas px-3 py-24 sm:px-5 md:px-6"
    >
      {/* Ultra-subtle obsidian vignette & micro-grain surface depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 48%, rgba(255,255,255,0.035) 0%, rgba(10,10,10,0) 58%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.032]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "180px 180px",
        }}
      />

      {/* Primary Focal Point: Rebalanced Condensed Ultra-Bold Anton Name Mark */}
      <div className="relative z-10 my-auto w-full overflow-x-clip text-center">
        <motion.h1
          id="hero-heading"
          aria-label={profile.fullName}
          style={isMounted ? { y: nameY, scale: nameScale } : undefined}
          className="flex w-full flex-col items-center justify-center text-center select-none will-change-transform"
        >
          {/* First Name Row (`REZY`) — balanced ~1:1.9 ratio against `SEPTIANDA` */}
          <span
            aria-hidden="true"
            className="inline-flex overflow-hidden pb-[0.04em] font-display text-[clamp(2.25rem,8.5vw,9.25rem)] leading-[0.88] font-normal tracking-[0.035em] text-[#F5F5F5] uppercase"
          >
            {firstLetters.map((char, idx) => (
              <motion.span
                key={`first-${idx}-${char}`}
                initial={false}
                animate={
                  isWaitingForReveal
                    ? { y: "110%", rotate: 4, opacity: 0 }
                    : { y: "0%", rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: shouldAnimateReveal ? LETTER_DURATION : 0,
                  delay: shouldAnimateReveal ? idx * LETTER_STAGGER : 0,
                  ease: LETTER_EASE,
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))}
          </span>

          {/* Last Name Row (`SEPTIANDA.`) — optically tightened tracking + single gold period */}
          <span
            aria-hidden="true"
            className="mt-1 inline-flex w-full max-w-full justify-center overflow-hidden pr-[0.02em] pb-[0.04em] whitespace-nowrap font-display text-[clamp(3.6rem,18.2vw,19.2rem)] leading-[0.86] font-normal tracking-[-0.032em] text-[#F5F5F5] uppercase sm:mt-1.5"
          >
            {lastLetters.map((char, idx) => (
              <motion.span
                key={`last-${idx}-${char}`}
                initial={false}
                animate={
                  isWaitingForReveal
                    ? { y: "110%", rotate: 4, opacity: 0 }
                    : { y: "0%", rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: shouldAnimateReveal ? LETTER_DURATION : 0,
                  delay: shouldAnimateReveal
                    ? (firstLetters.length + idx) * LETTER_STAGGER
                    : 0,
                  ease: LETTER_EASE,
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))}
            {showAccentDot ? (
              <motion.span
                // Optional: toggle warm-gold accent dot
                initial={false}
                animate={
                  isWaitingForReveal
                    ? { y: "110%", opacity: 0 }
                    : { y: "0%", opacity: 1 }
                }
                transition={{
                  duration: shouldAnimateReveal ? LETTER_DURATION : 0,
                  delay: shouldAnimateReveal
                    ? (firstLetters.length + lastLetters.length) * LETTER_STAGGER
                    : 0,
                  ease: LETTER_EASE,
                }}
                className="ml-[0.015em] inline-block text-[#E5B85C] will-change-transform"
              >
                .
              </motion.span>
            ) : null}
          </span>
        </motion.h1>
      </div>

      {/* Scroll to Explore CTA (crisp contrast & gentle breathing arrow) */}
      <motion.div
        style={{ opacity: isMounted ? cueOpacity : 1 }}
        className="absolute inset-x-0 bottom-7 z-10 flex justify-center sm:bottom-8"
      >
        <motion.a
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            scrollTo("#about");
          }}
          initial={false}
          animate={
            isWaitingForReveal
              ? { opacity: 0, y: 12 }
              : { opacity: 1, y: 0 }
          }
          transition={{
            duration: shouldAnimateReveal ? 0.45 : 0,
            delay: shouldAnimateReveal ? scrollCueDelay : 0,
            ease: LETTER_EASE,
          }}
          className="focus-ring group inline-flex flex-col items-center gap-2.5 px-3 py-1 font-mono text-xs font-medium tracking-[0.22em] text-[#E5B85C] uppercase transition-colors duration-200 hover:text-[#F2CE7E] will-change-transform"
        >
          <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
            {hero.scrollLabel}
          </span>
          <motion.span
            animate={
              isMounted && !prefersReduced && isIntroDone
                ? {
                    y: [0, 6, 0],
                    opacity: [0.7, 1, 0.7],
                  }
                : undefined
            }
            transition={{
              duration: 2.1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex flex-col items-center will-change-transform"
          >
            <span
              aria-hidden="true"
              className="mb-0.5 block h-5 w-[1.25px] bg-current"
            />
            <ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
