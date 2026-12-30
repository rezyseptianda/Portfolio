"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";

interface ProjectListRowProps {
  project: ProjectEntry;
  displayIndex: number;
  isHovered: boolean;
  hasAnyHovered: boolean;
  onHoverStart: () => void;
  onSelect: (triggerEl: HTMLButtonElement) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectListRow({
  project,
  displayIndex,
  isHovered,
  hasAnyHovered,
  onHoverStart,
  onSelect,
}: ProjectListRowProps) {
  const prefersReduced = useReducedMotion();
  const isDimmed = hasAnyHovered && !isHovered;
  const indexLabel = String(displayIndex + 1).padStart(2, "0");

  return (
    <li
      className="relative border-b border-white/10"
      style={{
        opacity: isDimmed ? 0.28 : 1,
        transition: "opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <button
        type="button"
        onMouseEnter={onHoverStart}
        onFocus={onHoverStart}
        onClick={(event) => onSelect(event.currentTarget)}
        className="focus-ring group flex w-full cursor-pointer items-center justify-between gap-6 py-8 text-left lg:py-9"
      >
        {/* Left: Index + Massive Condensed Title */}
        <div className="flex min-w-0 items-baseline gap-5 xl:gap-8">
          <span
            className={`w-7 shrink-0 font-mono text-xs tracking-[0.14em] tabular-nums transition-colors duration-200 ${
              isHovered ? "text-[#E5B85C]" : "text-neutral-400"
            }`}
          >
            {indexLabel}
          </span>

          <motion.h3
            animate={{
              x: isHovered && !prefersReduced ? 12 : 0,
            }}
            transition={{ duration: 0.3, ease: EASE }}
            className={`truncate font-display text-[clamp(2.5rem,4.7vw,4.35rem)] leading-[0.9] font-normal tracking-[-0.015em] uppercase will-change-transform ${
              isHovered ? "text-[#F5F5F5]" : "text-[#F5F5F5]/95"
            }`}
          >
            {project.title}
          </motion.h3>
        </div>

        {/* Right: Category + Impact Hook + Year + Arrow */}
        <motion.div
          animate={{
            x: isHovered && !prefersReduced ? -8 : 0,
          }}
          transition={{ duration: 0.3, ease: EASE }}
          className="flex shrink-0 items-center gap-6 will-change-transform xl:gap-10"
        >
          <div className="text-right">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-neutral-300 uppercase">
              {project.category}
            </p>
            <p
              className={`mt-1 text-sm transition-colors duration-200 ${
                isHovered ? "text-[#E5B85C]" : "text-neutral-400"
              }`}
            >
              {project.impactHook}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-neutral-400 tabular-nums">
              {project.year}
            </span>
            <ArrowUpRight
              size={22}
              aria-hidden="true"
              className={`transition-colors duration-200 ${
                isHovered ? "text-[#E5B85C]" : "text-neutral-400"
              }`}
            />
          </div>
        </motion.div>
      </button>

      {/* Subtle Warm-Gold Sweeping Bottom Hairline */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          scaleX: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: prefersReduced ? 0 : 0.35, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-[#E5B85C] will-change-transform"
      />
    </li>
  );
}
