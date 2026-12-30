"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { BoundingBoxFrame } from "@/components/sections/experience/BoundingBoxFrame";
import { DossierContent } from "@/components/sections/experience/DossierPanel";
import type { DossierEntry } from "@/data/experience";

interface MobileDossierAccordionProps {
  entries: DossierEntry[];
  openId: string | null;
  availableImages: Record<string, boolean>;
  onToggle: (id: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileDossierAccordion({
  entries,
  openId,
  availableImages,
  onToggle,
}: MobileDossierAccordionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <ol className="divide-y divide-white/10 border-y border-white/10">
      {entries.map((entry) => {
        const isOpen = openId === entry.id;
        const panelId = `experience-mobile-panel-${entry.id}`;

        return (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onToggle(entry.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="focus-ring flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.12em]">
                  <span
                    className={`uppercase ${
                      isOpen ? "font-semibold text-[#E5B85C]" : "text-neutral-400"
                    }`}
                  >
                    {entry.id}
                  </span>
                  <span className="normal-case tracking-[0.02em] text-neutral-400 sm:text-xs">
                    {entry.period}
                  </span>
                </div>
                <h3
                  className={`mt-1.5 font-sans text-lg leading-snug font-semibold tracking-tight ${
                    isOpen ? "text-[#F5F5F5]" : "text-neutral-300"
                  }`}
                >
                  {entry.role}
                </h3>
                <p className="mt-0.5 text-sm text-[#A3A3A3]">
                  {entry.organization}
                </p>
              </div>

              <span
                aria-hidden="true"
                className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#E5B85C] bg-[#E5B85C]/10 text-[#E5B85C]"
                    : "border-white/15 text-neutral-300"
                }`}
              >
                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  key={`${entry.id}-mobile-panel`}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.32,
                    ease: EASE,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 pb-7">
                    <BoundingBoxFrame badge={entry.code} activeKey={entry.id}>
                      <DossierContent
                        entry={entry}
                        hasImage={Boolean(availableImages[entry.id])}
                      />
                    </BoundingBoxFrame>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
