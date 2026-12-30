"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import type { ProjectCategory } from "@/data/projects";

export type ProjectViewMode = "list" | "grid";

interface ProjectFilterBarProps {
  filters: readonly ProjectCategory[];
  activeFilter: ProjectCategory;
  counts: Record<ProjectCategory, number>;
  viewMode: ProjectViewMode;
  onSelectFilter: (filter: ProjectCategory) => void;
  onChangeView: (mode: ProjectViewMode) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectFilterBar({
  filters,
  activeFilter,
  counts,
  viewMode,
  onSelectFilter,
  onChangeView,
}: ProjectFilterBarProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
      {/* Category Filter Pills with Live Dynamic Counts */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          const count = counts[filter];

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectFilter(filter)}
              className={`focus-ring relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors sm:text-xs ${
                isActive
                  ? "text-[#0A0A0A]"
                  : "border border-white/15 bg-white/[0.02] text-neutral-300 hover:border-white/35 hover:text-[#F5F5F5]"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="projects-filter-pill"
                  aria-hidden="true"
                  transition={{
                    duration: prefersReduced ? 0 : 0.3,
                    ease: EASE,
                  }}
                  className="absolute inset-0 rounded-full bg-[#E5B85C]"
                />
              ) : null}
              <span className="relative z-10">{filter}</span>
              <span
                className={`relative z-10 tabular-nums ${
                  isActive ? "text-[#0A0A0A]/75" : "text-neutral-500"
                }`}
              >
                ({String(count).padStart(2, "0")})
              </span>
            </button>
          );
        })}
      </div>

      {/* LIST / GRID View Toggle (Desktop only — mobile always renders cards) */}
      <div
        role="group"
        aria-label="Project layout view mode"
        className="hidden items-center rounded-full border border-white/15 bg-white/[0.02] p-0.5 lg:inline-flex"
      >
        {(["list", "grid"] as const).map((mode) => {
          const isActive = viewMode === mode;
          return (
            <button
              key={mode}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChangeView(mode)}
              className={`focus-ring relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                isActive
                  ? "text-[#0A0A0A]"
                  : "text-neutral-400 hover:text-[#F5F5F5]"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="projects-view-pill"
                  aria-hidden="true"
                  transition={{
                    duration: prefersReduced ? 0 : 0.28,
                    ease: EASE,
                  }}
                  className="absolute inset-0 rounded-full bg-[#F5F5F5]"
                />
              ) : null}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {mode === "list" ? (
                  <List size={13} aria-hidden="true" />
                ) : (
                  <LayoutGrid size={13} aria-hidden="true" />
                )}
                {mode}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
