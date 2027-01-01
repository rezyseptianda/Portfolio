"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { useIntro } from "@/components/ui/IntroContext";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

const FILL_DURATION_MS = 2800; // 2.8s calm, weighty fill (0% -> 100%)
const PAUSE_AT_FULL_MS = 300; // 0.3s breathing room at 100% before zooming
const ZOOM_HANDOFF_MS = 520; // Trigger Hero letters midway through zoom-in
const ZOOM_TOTAL_MS = 1200; // 1.2s editorial zoom transition
const ZOOM_EASE = [0.65, 0, 0.25, 1] as const;

/**
 * Bold geometric `< />` code/engineering mark (filled paths for dramatic liquid clipping).
 * Exact vertical bounding box of the mark: y = 18 (top of `/`) to y = 162 (bottom of `/`).
 */
const CODE_MARK_PATHS = [
  // Left chevron `<`
  "M92 34 L106 49 L49 90 L106 131 L92 146 L16 90 Z",
  // Center slash `/`
  "M158 18 L178 24 L122 162 L102 156 Z",
  // Right chevron `>`
  "M188 34 L264 90 L188 146 L174 131 L231 90 L174 49 Z",
];

const MARK_TOP_Y = 18;
const MARK_BOTTOM_Y = 162;
const MARK_HEIGHT = MARK_BOTTOM_Y - MARK_TOP_Y; // 144px exact icon height

/** Gentle symmetric curve so pacing feels deliberate and stays 1:1 synced between fill and counter. */
function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function Preloader() {
  const { showPreloader, isPlaying, triggerHeroReveal, completeIntro } =
    useIntro();
  const { stop, start } = useSmoothScroll();

  // Single source of truth for both counter readout and SVG clip/wave height (0..100 float)
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"fill" | "zoom">("fill");
  const startedRef = useRef(false);

  const rawId = useId();
  const clipId = `code-mark-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const rafRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const handoffTimerRef = useRef<number | null>(null);
  const completeTimerRef = useRef<number | null>(null);

  // Lock root scroll and Lenis while preloader is mounted
  // (lock `documentElement` rather than `body` so `body` never becomes a separate scroll container)
  useEffect(() => {
    if (!showPreloader) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    stop();

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      start();
    };
  }, [showPreloader, stop, start]);

  // Phase 1: Single-source progress (0 -> 100), brief hold at 100%, then Phase 2 zoom-in.
  // Depend on `isPlaying` (true for both "playing" and "reveal") so triggering the Hero
  // reveal mid-zoom does not cancel `completeTimerRef` before unmount/unlock runs.
  useEffect(() => {
    if (!isPlaying || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / FILL_DURATION_MS);
      const nextProgress = easeInOutQuad(linear) * 100;

      setProgress(nextProgress);

      if (linear < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setProgress(100);

        // Short breath at 100% before launching zoom transition
        pauseTimerRef.current = window.setTimeout(() => {
          setPhase("zoom");

          handoffTimerRef.current = window.setTimeout(() => {
            triggerHeroReveal();
          }, ZOOM_HANDOFF_MS);

          completeTimerRef.current = window.setTimeout(() => {
            document.documentElement.style.overflow = "";
            start();
            completeIntro();
          }, ZOOM_TOTAL_MS);
        }, PAUSE_AT_FULL_MS);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      startedRef.current = false;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
      if (handoffTimerRef.current !== null) {
        window.clearTimeout(handoffTimerRef.current);
      }
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, [isPlaying, triggerHeroReveal, completeIntro, start]);

  if (!showPreloader) return null;

  // Exact icon-bounds fill height from the SAME `progress` value as the counter
  const fillSurfaceY = MARK_BOTTOM_Y - (progress / 100) * MARK_HEIGHT;
  // Subtle liquid ripple amplitude fades cleanly to 0 at 0% and 100% so edges match strictly
  const waveScaleY = Math.sin((progress / 100) * Math.PI) * 0.45;
  const displayPercent = Math.round(progress);

  return (
    <motion.div
      id="rezy-preloader"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "zoom" ? 0 : 1 }}
      transition={{
        duration: phase === "zoom" ? 0.65 : 0,
        delay: phase === "zoom" ? 0.55 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#0A0A0A] select-none ${
        phase === "zoom" ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Center Thick `< />` Code Symbol with Synced Liquid Fill + Smooth Zoom Transition */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: phase === "zoom" ? 28 : 1 }}
        transition={{
          duration: phase === "zoom" ? ZOOM_TOTAL_MS / 1000 : 0,
          ease: ZOOM_EASE,
        }}
        className="flex items-center justify-center will-change-transform"
      >
        <svg
          width="280"
          height="180"
          viewBox="0 0 280 180"
          fill="none"
          className="h-auto w-[180px] sm:w-[230px] md:w-[270px]"
        >
          <defs>
            <clipPath id={clipId}>
              {CODE_MARK_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </clipPath>
          </defs>

          {/* Dark Gray Base Silhouette */}
          <g fill="#262626">
            {CODE_MARK_PATHS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          {/* White Liquid Fill Clipped Strictly to `< />` Bounds (0% = y:162, 50% = y:90, 100% = y:18) */}
          <g clipPath={`url(#${clipId})`}>
            <g
              style={{
                transform: `translate3d(0, ${fillSurfaceY}px, 0)`,
              }}
              className="will-change-transform"
            >
              {/* Solid fill body from exact surface line down past icon bottom */}
              <rect x="-20" y="0" width="320" height={MARK_HEIGHT + 40} fill="#F5F5F5" />
              {/* Subtle centered low-amplitude wave crest along surface line */}
              <g
                style={{
                  transform: `scaleY(${waveScaleY})`,
                  transformOrigin: "0px 0px",
                }}
              >
                <motion.path
                  d="M-560 0 Q-490 -10 -420 0 T-280 0 T-140 0 T0 0 T140 0 T280 0 T420 0 T560 0 V14 H-560 Z"
                  fill="#F5F5F5"
                  animate={{ x: [0, 280] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="will-change-transform"
                />
              </g>
            </g>
          </g>
        </svg>
      </motion.div>

      {/* Bottom-Left Editorial Percentage Counter */}
      <motion.div
        animate={{
          opacity: phase === "zoom" ? 0 : 1,
          y: phase === "zoom" ? 14 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed bottom-6 left-5 will-change-transform sm:bottom-9 sm:left-8 md:bottom-10 md:left-12"
      >
        <span className="font-sans text-[clamp(3.75rem,11vw,8.75rem)] leading-[0.9] font-light tracking-[-0.04em] text-[#F5F5F5] tabular-nums">
          {displayPercent}
        </span>
      </motion.div>
    </motion.div>
  );
}
