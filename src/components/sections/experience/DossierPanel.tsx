"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";
import { ArtifactFrame } from "@/components/sections/experience/ArtifactFrame";
import { BoundingBoxFrame } from "@/components/sections/experience/BoundingBoxFrame";
import type { DossierEntry } from "@/data/experience";
import { isSafeExternalUrl } from "@/lib/portfolio";

interface DossierPanelProps {
  entry: DossierEntry;
  hasImage: boolean;
  statusLabel?: "PINNED" | "PREVIEWING";
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function DossierContent({
  entry,
  hasImage,
}: Omit<DossierPanelProps, "statusLabel">) {
  const showExternalLink = isSafeExternalUrl(entry.externalLink?.url);

  return (
    <div className="flex flex-col">
      {/* Compact Visual Artifact Frame (aspect 16:8 with blueprint fallback) */}
      <ArtifactFrame entry={entry} hasImage={hasImage} />

      <div className="space-y-3 p-5 sm:px-6 sm:py-5">
        {/* Header Meta + Hero Metric Stamp */}
        <div className="flex flex-col gap-3 border-b border-white/10 pb-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <div className="min-w-0">
            <h3 className="font-sans text-[clamp(1.2rem,1.85vw,1.5rem)] leading-tight font-semibold tracking-tight text-[#F5F5F5]">
              {entry.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-neutral-200">
              {entry.organization}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[11px] text-neutral-400 sm:text-xs">
              <span>{entry.period}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin
                  size={12}
                  aria-hidden="true"
                  className="text-[#E5B85C]"
                />
                {entry.location}
              </span>
            </div>
          </div>

          {/* High-Contrast Editorial Metric Stamp */}
          <div className="shrink-0 sm:text-right">
            <p className="font-sans text-[clamp(1.85rem,2.6vw,2.35rem)] leading-none font-semibold tracking-tight text-[#F5F5F5] tabular-nums">
              {entry.metric.includes(" / ")
                ? entry.metric.split(" / ").map((part, idx, arr) => (
                    <span key={idx}>
                      {part}
                      {idx < arr.length - 1 ? (
                        <span className="mx-1 font-normal text-neutral-400">
                          /
                        </span>
                      ) : null}
                    </span>
                  ))
                : entry.metric}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.1em] text-[#E5B85C] uppercase">
              {entry.metricLabel}
            </p>
          </div>
        </div>

        {/* Lead Narrative */}
        <p className="max-w-[66ch] text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-[15px]">
          {entry.lead}
        </p>

        {/* Impact Bullets */}
        <ul className="space-y-1.5 text-sm leading-snug text-neutral-300">
          {entry.bullets.map((bullet, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 shrink-0 font-mono text-xs text-[#E5B85C]"
              >
                —
              </span>
              <span className="max-w-[64ch]">{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Footer: Tech/Domain Pills + Dedicated External Documentation Row */}
        <div className="border-t border-white/10 pt-3.5">
          <ul
            aria-label="Technologies and domains"
            className="flex flex-wrap gap-1.5"
          >
            {entry.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/25 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-neutral-200"
              >
                {tag}
              </li>
            ))}
          </ul>

          {showExternalLink && entry.externalLink ? (
            <div className="mt-5 border-t border-white/10 pt-4">
              <a
                href={entry.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/doc focus-ring relative inline-flex cursor-pointer items-center overflow-hidden rounded-[2px] border border-[#E5B85C]/30 bg-[#E5B85C]/[0.045] font-mono text-[11px] font-medium tracking-[0.12em] text-[#E5B85C] uppercase transition-colors duration-300 hover:border-[#E5B85C]/70 hover:bg-[#E5B85C]/[0.11] sm:text-xs"
              >
                <span className="px-3.5 py-2">{entry.externalLink.label}</span>
                <span
                  aria-hidden="true"
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden border-l border-[#E5B85C]/25 transition-colors duration-300 group-hover/doc:border-[#E5B85C]/55"
                >
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/doc:translate-x-[140%] group-hover/doc:-translate-y-[140%]"
                  />
                  <ArrowUpRight
                    size={14}
                    className="absolute -translate-x-[140%] translate-y-[140%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/doc:translate-x-0 group-hover/doc:translate-y-0"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E5B85C] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/doc:scale-x-100"
                />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function DossierPanel({
  entry,
  hasImage,
  statusLabel,
}: DossierPanelProps) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="lg:sticky lg:top-20"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <BoundingBoxFrame
        badge={entry.code}
        statusLabel={statusLabel}
        activeKey={entry.id}
        isHovered={hovered}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={entry.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReduced ? 0 : 0.24,
              ease: EASE,
            }}
            className="will-change-transform"
          >
            <DossierContent entry={entry} hasImage={hasImage} />
          </motion.article>
        </AnimatePresence>
      </BoundingBoxFrame>
    </div>
  );
}
