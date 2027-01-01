"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { FloatingReelPreview } from "@/components/sections/projects/FloatingReelPreview";
import { ProjectDetailModal } from "@/components/sections/projects/ProjectDetailModal";
import {
  ProjectFilterBar,
  type ProjectViewMode,
} from "@/components/sections/projects/ProjectFilterBar";
import { ProjectGridCard } from "@/components/sections/projects/ProjectGridCard";
import { ProjectListRow } from "@/components/sections/projects/ProjectListRow";
import {
  PROJECTS_ARCHIVE,
  PROJECTS_HEADER,
  PROJECT_FILTERS,
  filterProjects,
  getProjectCounts,
  type ProjectCategory,
  type ProjectEntry,
} from "@/data/projects";

interface ProjectsSectionProps {
  availableImages: Record<string, boolean>;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection({ availableImages }: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("ALL");
  const [viewMode, setViewMode] = useState<ProjectViewMode>("list");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  // Separate mouse hover from keyboard focus so FloatingReelPreview only spawns over real pointer coords
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointerInsideList, setPointerInsideList] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Zero React re-renders on mousemove — pure MotionValues fed into FloatingReelPreview springs
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  useEffect(() => {
    setIsPointerFine(
      window.matchMedia("(pointer: fine) and (hover: hover)").matches
    );
  }, []);

  const hasNonFeaturedProjects = useMemo(
    () => PROJECTS_ARCHIVE.some((entry) => !entry.featured),
    []
  );

  const counts = useMemo(
    () => getProjectCounts(PROJECTS_ARCHIVE, featuredOnly),
    [featuredOnly]
  );

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS_ARCHIVE, activeFilter, featuredOnly),
    [activeFilter, featuredOnly]
  );

  const hoveredIndex = useMemo(() => {
    if (!hoveredId) return -1;
    return filteredProjects.findIndex((entry) => entry.id === hoveredId);
  }, [filteredProjects, hoveredId]);

  const showFloatingReel =
    isPointerFine &&
    pointerInsideList &&
    viewMode === "list" &&
    hoveredIndex !== -1 &&
    !activeProject;

  const handleListMouseMove = (event: React.MouseEvent<HTMLUListElement>) => {
    if (!isPointerFine) return;
    mouseX.set(event.clientX);
    mouseY.set(event.clientY);
  };

  const handleOpenProject = (
    project: ProjectEntry,
    triggerEl: HTMLButtonElement
  ) => {
    lastTriggerRef.current = triggerEl;
    setHoveredId(null);
    setPointerInsideList(false);
    setActiveProject(project);
  };

  const handleCloseModal = () => {
    setActiveProject(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const handleFilterSelect = (filter: ProjectCategory) => {
    setActiveFilter(filter);
    setHoveredId(null);
  };

  const totalCount = PROJECTS_ARCHIVE.length;
  const showingCount = filteredProjects.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="overflow-x-clip border-t border-white/10 bg-canvas px-5 py-20 sm:px-8 md:px-14 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col gap-4 pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#E5B85C] uppercase sm:text-[13px]">
              {PROJECTS_HEADER.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-sans text-[clamp(1.9rem,3.4vw,2.95rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F5F5F5]"
            >
              {PROJECTS_HEADER.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-neutral-300 lg:max-w-sm lg:text-right">
            {PROJECTS_HEADER.subcopy}
          </p>
        </div>

        {/* Control Bar: Category Filter Pills + LIST/GRID Toggle */}
        <ProjectFilterBar
          filters={PROJECT_FILTERS}
          activeFilter={activeFilter}
          counts={counts}
          viewMode={viewMode}
          onSelectFilter={handleFilterSelect}
          onChangeView={(mode) => {
            setHoveredId(null);
            setViewMode(mode);
          }}
        />

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="border-b border-white/10 py-16 text-center">
            <p className="font-mono text-xs tracking-[0.14em] text-neutral-400 uppercase">
              No projects match the active filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("ALL");
                setFeaturedOnly(false);
              }}
              className="focus-ring mt-5 inline-flex h-10 cursor-pointer items-center rounded-full border border-white/25 px-5 font-mono text-xs tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors hover:border-[#E5B85C] hover:text-[#E5B85C]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Mode Switch: LIST (Magnetic Filmstrip Index) vs GRID */}
            <div className="hidden lg:block">
              <AnimatePresence mode="wait" initial={false}>
                {viewMode === "list" ? (
                  <motion.div
                    key="desktop-list-view"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReduced ? 0 : 0.24, ease: EASE }}
                  >
                    <ul
                      data-hide-cursor="true"
                      onMouseEnter={(event) => {
                        mouseX.set(event.clientX);
                        mouseY.set(event.clientY);
                        setPointerInsideList(true);
                      }}
                      onMouseMove={handleListMouseMove}
                      onMouseLeave={() => {
                        setPointerInsideList(false);
                        setHoveredId(null);
                      }}
                      onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                          setHoveredId(null);
                        }
                      }}
                    >
                      {filteredProjects.map((project, idx) => (
                        <ProjectListRow
                          key={project.id}
                          project={project}
                          displayIndex={idx}
                          isHovered={hoveredId === project.id}
                          hasAnyHovered={hoveredId !== null}
                          onHoverStart={() => setHoveredId(project.id)}
                          onSelect={(el) => handleOpenProject(project, el)}
                        />
                      ))}
                    </ul>
                  </motion.div>
                ) : (
                  <motion.div
                    key="desktop-grid-view"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReduced ? 0 : 0.24, ease: EASE }}
                    className="grid grid-cols-2 gap-6 pt-8"
                  >
                    {filteredProjects.map((project, idx) => (
                      <ProjectGridCard
                        key={project.id}
                        project={project}
                        displayIndex={idx}
                        totalCount={filteredProjects.length}
                        hasImage={Boolean(availableImages[project.id])}
                        onSelect={(el) => handleOpenProject(project, el)}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile & Tablet Stacked Editorial Cards (< lg, no floating cursor modal) */}
            <div className="grid grid-cols-1 gap-5 pt-7 md:grid-cols-2 lg:hidden">
              {filteredProjects.map((project, idx) => (
                <ProjectGridCard
                  key={project.id}
                  project={project}
                  displayIndex={idx}
                  totalCount={filteredProjects.length}
                  hasImage={Boolean(availableImages[project.id])}
                  onSelect={(el) => handleOpenProject(project, el)}
                />
              ))}
            </div>
          </>
        )}

        {/* Bottom Archive Footer Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[11px] tracking-[0.14em] uppercase">
          <p className="text-neutral-400 tabular-nums">
            {`SHOWING ${String(showingCount).padStart(2, "0")} OF ${String(
              totalCount
            ).padStart(2, "0")} PROJECTS`}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {hasNonFeaturedProjects ? (
              <button
                type="button"
                onClick={() => setFeaturedOnly((prev) => !prev)}
                className="focus-ring cursor-pointer text-neutral-300 underline-offset-4 transition-colors hover:text-[#E5B85C] hover:underline"
              >
                {featuredOnly ? "View All Archive" : "Featured Only"}
              </button>
            ) : null}

            <a
              href={PROJECTS_HEADER.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-[#E5B85C]"
            >
              <span>Explore more builds on GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Portaled Double-Layer Magnetic Vertical-Reel Preview (Desktop LIST mode) */}
      <FloatingReelPreview
        projects={filteredProjects}
        activeIndex={hoveredIndex === -1 ? 0 : hoveredIndex}
        visible={showFloatingReel}
        availableImages={availableImages}
        mouseX={mouseX}
        mouseY={mouseY}
      />

      {/* Centered Project Detail Pop-Up Modal */}
      <ProjectDetailModal
        projects={filteredProjects}
        activeProject={activeProject}
        availableImages={availableImages}
        onClose={handleCloseModal}
        onSelectProject={(project) => setActiveProject(project)}
      />
    </section>
  );
}
