"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface BoundingBoxFrameProps {
  badge: string;
  activeKey: string;
  statusLabel?: "PINNED" | "PREVIEWING";
  isHovered?: boolean;
  children: ReactNode;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial YOLO / Figma-inspired bounding-box frame with delicate warm-gold
 * L-shaped corner brackets and a crisp top-left monospace dossier badge.
 */
export function BoundingBoxFrame({
  badge,
  activeKey,
  statusLabel,
  isHovered = false,
  children,
  className = "",
}: BoundingBoxFrameProps) {
  const prefersReduced = useReducedMotion();
  const offset = isHovered ? 2 : 0;

  return (
    <div
      className={`relative border border-white/15 bg-[#111111] ${className}`}
    >
      {/* Top-Left Dossier Code Tag + Optional Status Indicator */}
      <motion.div
        key={`badge-${activeKey}-${statusLabel ?? "default"}`}
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0.45, y: -3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.25, ease: EASE }}
        className="pointer-events-none absolute -top-2.5 right-6 left-4 z-20 flex items-center justify-between gap-2"
      >
        <span className="inline-flex max-w-full items-center truncate bg-[#0A0A0A] px-2 font-mono text-[10px] font-medium tracking-[0.12em] text-[#E5B85C] uppercase sm:text-[11px]">
          {badge}
        </span>
        {statusLabel ? (
          <span
            className={`hidden shrink-0 items-center gap-1.5 bg-[#0A0A0A] px-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase sm:inline-flex ${
              statusLabel === "PREVIEWING"
                ? "text-neutral-200"
                : "text-neutral-400"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                statusLabel === "PREVIEWING"
                  ? "bg-neutral-300"
                  : "bg-[#E5B85C]"
              }`}
            />
            {statusLabel}
          </span>
        ) : null}
      </motion.div>

      {/* Delicate Warm-Gold Corner Brackets (L-hairlines, GPU transform/opacity) */}
      <motion.span
        key={`tl-${activeKey}`}
        aria-hidden="true"
        initial={
          prefersReduced
            ? { opacity: 0.9, x: -offset, y: -offset }
            : { opacity: 0.35, x: -6, y: -6 }
        }
        animate={{ opacity: isHovered ? 1 : 0.9, x: -offset, y: -offset }}
        transition={{ duration: prefersReduced ? 0 : 0.3, ease: EASE }}
        className="pointer-events-none absolute -top-px -left-px z-10 h-3.5 w-3.5 border-t border-l border-[#E5B85C] will-change-transform"
      />
      <motion.span
        key={`tr-${activeKey}`}
        aria-hidden="true"
        initial={
          prefersReduced
            ? { opacity: 0.9, x: offset, y: -offset }
            : { opacity: 0.35, x: 6, y: -6 }
        }
        animate={{ opacity: isHovered ? 1 : 0.9, x: offset, y: -offset }}
        transition={{ duration: prefersReduced ? 0 : 0.3, ease: EASE }}
        className="pointer-events-none absolute -top-px -right-px z-10 h-3.5 w-3.5 border-t border-r border-[#E5B85C] will-change-transform"
      />
      <motion.span
        key={`bl-${activeKey}`}
        aria-hidden="true"
        initial={
          prefersReduced
            ? { opacity: 0.9, x: -offset, y: offset }
            : { opacity: 0.35, x: -6, y: 6 }
        }
        animate={{ opacity: isHovered ? 1 : 0.9, x: -offset, y: offset }}
        transition={{ duration: prefersReduced ? 0 : 0.3, ease: EASE }}
        className="pointer-events-none absolute -bottom-px -left-px z-10 h-3.5 w-3.5 border-b border-l border-[#E5B85C] will-change-transform"
      />
      <motion.span
        key={`br-${activeKey}`}
        aria-hidden="true"
        initial={
          prefersReduced
            ? { opacity: 0.9, x: offset, y: offset }
            : { opacity: 0.35, x: 6, y: 6 }
        }
        animate={{ opacity: isHovered ? 1 : 0.9, x: offset, y: offset }}
        transition={{ duration: prefersReduced ? 0 : 0.3, ease: EASE }}
        className="pointer-events-none absolute -right-px -bottom-px z-10 h-3.5 w-3.5 border-r border-b border-[#E5B85C] will-change-transform"
      />

      {children}
    </div>
  );
}
