"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ExperienceCategory } from "@/data/experience";

interface FilterBarProps {
  filters: readonly ExperienceCategory[];
  activeFilter: ExperienceCategory;
  totalCount: number;
  counts: Record<ExperienceCategory, number>;
  onSelect: (filter: ExperienceCategory) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function FilterBar({
  filters,
  activeFilter,
  totalCount,
  counts,
  onSelect,
}: FilterBarProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Filter work experience by category"
      className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        const label =
          filter === "ALL"
            ? `ALL (${String(totalCount).padStart(2, "0")})`
            : filter;
        const countTitle =
          filter === "ALL"
            ? `Show all ${totalCount} experience entries`
            : `Filter ${counts[filter]} ${filter.toLowerCase()} entries`;

        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            title={countTitle}
            onClick={() => onSelect(filter)}
            className={`focus-ring relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors sm:text-xs ${
              isActive
                ? "text-[#0A0A0A]"
                : "border border-white/15 bg-white/[0.02] text-neutral-300 hover:border-white/35 hover:text-[#F5F5F5]"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId="experience-filter-pill"
                aria-hidden="true"
                transition={{
                  duration: prefersReduced ? 0 : 0.32,
                  ease: EASE,
                }}
                className="absolute inset-0 rounded-full bg-[#E5B85C]"
              />
            ) : null}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
