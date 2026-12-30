"use client";

import { useMemo, useState } from "react";
import { DossierPanel } from "@/components/sections/experience/DossierPanel";
import { ExperienceIndexList } from "@/components/sections/experience/ExperienceIndexList";
import { FilterBar } from "@/components/sections/experience/FilterBar";
import { MobileDossierAccordion } from "@/components/sections/experience/MobileDossierAccordion";
import {
  EXPERIENCE_DOSSIERS,
  EXPERIENCE_FILTERS,
  EXPERIENCE_HEADER,
  filterExperienceDossiers,
  type ExperienceCategory,
} from "@/data/experience";

interface ExperienceSectionProps {
  availableImages: Record<string, boolean>;
}

export function ExperienceSection({ availableImages }: ExperienceSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>("ALL");
  const [pinnedId, setPinnedId] = useState<string>(
    EXPERIENCE_DOSSIERS[0]?.id ?? "01"
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(
    EXPERIENCE_DOSSIERS[0]?.id ?? "01"
  );

  const filterCounts = useMemo<Record<ExperienceCategory, number>>(() => {
    return {
      ALL: EXPERIENCE_DOSSIERS.length,
      ENGINEERING: EXPERIENCE_DOSSIERS.filter((e) =>
        e.filters.includes("ENGINEERING")
      ).length,
      "GLOBAL & STRATEGY": EXPERIENCE_DOSSIERS.filter((e) =>
        e.filters.includes("GLOBAL & STRATEGY")
      ).length,
      TEACHING: EXPERIENCE_DOSSIERS.filter((e) =>
        e.filters.includes("TEACHING")
      ).length,
    };
  }, []);

  const visibleEntries = useMemo(
    () => filterExperienceDossiers(EXPERIENCE_DOSSIERS, activeFilter),
    [activeFilter]
  );

  const handleFilterSelect = (filter: ExperienceCategory) => {
    setActiveFilter(filter);
    setHoveredId(null);

    const nextVisible = filterExperienceDossiers(EXPERIENCE_DOSSIERS, filter);
    if (nextVisible.length > 0) {
      const stillVisible = nextVisible.some((entry) => entry.id === pinnedId);
      if (!stillVisible) {
        setPinnedId(nextVisible[0].id);
      }
      const mobileStillVisible = nextVisible.some(
        (entry) => entry.id === mobileOpenId
      );
      if (!mobileStillVisible) {
        setMobileOpenId(nextVisible[0].id);
      }
    } else {
      setMobileOpenId(null);
    }
  };

  // Resolve displayed entry (hover previews temporarily; falls back to pinned or first visible)
  const resolvedDesktopEntry = useMemo(() => {
    if (visibleEntries.length === 0) return null;
    if (hoveredId) {
      const hovered = visibleEntries.find((entry) => entry.id === hoveredId);
      if (hovered) return hovered;
    }
    const pinned = visibleEntries.find((entry) => entry.id === pinnedId);
    return pinned ?? visibleEntries[0];
  }, [visibleEntries, hoveredId, pinnedId]);

  const isPreviewing = Boolean(
    resolvedDesktopEntry &&
      hoveredId &&
      resolvedDesktopEntry.id === hoveredId &&
      resolvedDesktopEntry.id !== pinnedId
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="overflow-x-clip border-t border-white/10 bg-canvas px-5 py-16 sm:px-8 md:px-14 md:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Balanced Two-Column Editorial Section Header */}
        <div className="flex flex-col gap-4 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#E5B85C] uppercase sm:text-[13px]">
              {EXPERIENCE_HEADER.eyebrow}
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-sans text-[clamp(1.9rem,3.4vw,2.95rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F5F5F5]"
            >
              {EXPERIENCE_HEADER.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-neutral-300 lg:max-w-[430px] lg:text-right">
            {EXPERIENCE_HEADER.subcopy}
          </p>
        </div>

        {/* Category Filter Bar */}
        <FilterBar
          filters={EXPERIENCE_FILTERS}
          activeFilter={activeFilter}
          totalCount={EXPERIENCE_DOSSIERS.length}
          counts={filterCounts}
          onSelect={handleFilterSelect}
        />

        {visibleEntries.length === 0 ? (
          <div className="border-b border-white/10 py-14 text-center font-mono text-xs tracking-wider text-neutral-400 uppercase">
            No experience entries match this filter.
          </div>
        ) : (
          <>
            {/* Desktop Dual-Pane Asymmetric Layout (~42% index / ~58% sticky dossier) */}
            <div className="mt-7 hidden items-start gap-8 lg:grid lg:grid-cols-12 xl:gap-10">
              <div className="lg:col-span-5">
                <ExperienceIndexList
                  entries={visibleEntries}
                  activeId={resolvedDesktopEntry?.id ?? visibleEntries[0].id}
                  pinnedId={pinnedId}
                  isPreviewing={isPreviewing}
                  onPreview={(id) => setHoveredId(id)}
                  onPreviewEnd={() => setHoveredId(null)}
                  onPin={(id) => {
                    setPinnedId(id);
                    setHoveredId(id);
                  }}
                />

                <p className="mt-3.5 font-mono text-xs tracking-[0.04em] text-neutral-400">
                  {"Hover to preview · Click or use ↑↓ + Enter to pin"}
                </p>
              </div>

              <div className="lg:col-span-7">
                {resolvedDesktopEntry ? (
                  <DossierPanel
                    entry={resolvedDesktopEntry}
                    statusLabel={isPreviewing ? "PREVIEWING" : undefined}
                    hasImage={Boolean(availableImages[resolvedDesktopEntry.id])}
                  />
                ) : null}
              </div>
            </div>

            {/* Mobile & Tablet Vertical Editorial Stack (< lg) */}
            <div className="mt-6 lg:hidden">
              <MobileDossierAccordion
                entries={visibleEntries}
                openId={mobileOpenId}
                availableImages={availableImages}
                onToggle={(id) =>
                  setMobileOpenId((prev) => (prev === id ? null : id))
                }
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
