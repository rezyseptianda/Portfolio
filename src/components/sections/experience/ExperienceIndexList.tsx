"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import type { DossierEntry } from "@/data/experience";

interface ExperienceIndexListProps {
  entries: DossierEntry[];
  activeId: string;
  pinnedId: string;
  isPreviewing: boolean;
  onPreview: (id: string) => void;
  onPreviewEnd: () => void;
  onPin: (id: string) => void;
}

const HOVER_DEBOUNCE_MS = 80;

export function ExperienceIndexList({
  entries,
  activeId,
  pinnedId,
  isPreviewing,
  onPreview,
  onPreviewEnd,
  onPin,
}: ExperienceIndexListProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hoverTimerRef = useRef<number | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (id: string) => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      onPreview(id);
    }, HOVER_DEBOUNCE_MS);
  };

  const handleListLeave = () => {
    clearHoverTimer();
    onPreviewEnd();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = entries.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      clearHoverTimer();
      const targetEntry = entries[nextIndex];
      buttonRefs.current[nextIndex]?.focus();
      onPin(targetEntry.id);
    }
  };

  return (
    <div
      role="listbox"
      aria-label="Work experience dossier index"
      onMouseLeave={handleListLeave}
      className="divide-y divide-white/10 border-y border-white/10"
    >
      {entries.map((entry, idx) => {
        const isActive = entry.id === activeId;
        const isPinned = entry.id === pinnedId;
        const isHoveredPreview = isPreviewing && isActive && !isPinned;

        return (
          <button
            key={entry.id}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            role="option"
            aria-selected={isActive}
            onMouseEnter={() => handleMouseEnter(entry.id)}
            onFocus={() => {
              clearHoverTimer();
              onPreview(entry.id);
            }}
            onClick={() => {
              clearHoverTimer();
              onPin(entry.id);
            }}
            onKeyDown={(event) => handleKeyDown(event, idx)}
            className={`focus-ring group relative flex w-full cursor-pointer flex-col gap-1.5 py-5 pr-4 pl-5 text-left transition-colors ${
              isActive
                ? "bg-white/[0.03]"
                : "bg-transparent hover:bg-white/[0.015]"
            }`}
          >
            {/* Subtle Warm-Gold Left Active Indicator Bar */}
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-200 ${
                isPinned
                  ? "bg-[#E5B85C] opacity-100"
                  : isHoveredPreview
                    ? "bg-neutral-300 opacity-90"
                    : "bg-[#E5B85C] opacity-0 group-hover:opacity-40"
              }`}
            />

            <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.12em]">
              <span
                className={`uppercase ${
                  isPinned
                    ? "font-semibold text-[#E5B85C]"
                    : isHoveredPreview
                      ? "font-semibold text-neutral-200"
                      : "text-neutral-400 group-hover:text-neutral-200"
                }`}
              >
                {entry.id}
                {isPinned
                  ? " · PINNED"
                  : isHoveredPreview
                    ? " · PREVIEWING"
                    : ""}
              </span>
              <span
                className={`shrink-0 normal-case tracking-[0.02em] sm:text-xs ${
                  isActive ? "text-neutral-300" : "text-neutral-400"
                }`}
              >
                {entry.period}
              </span>
            </div>

            <h3
              className={`font-sans text-[17px] leading-snug font-semibold tracking-tight transition-all sm:text-[19px] ${
                isActive
                  ? "text-[#F5F5F5] opacity-100"
                  : "text-neutral-400 opacity-70 group-hover:text-neutral-200 group-hover:opacity-100"
              }`}
            >
              {entry.role}
            </h3>

            <p
              className={`text-sm transition-colors ${
                isActive
                  ? "text-neutral-300"
                  : "text-neutral-400 group-hover:text-neutral-300"
              }`}
            >
              {entry.organization}
            </p>
          </button>
        );
      })}
    </div>
  );
}
