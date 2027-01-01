"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Figma,
  Github,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ProjectArtifactFrame } from "@/components/sections/projects/ProjectArtifactFrame";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import { formatProjectCaption, type ProjectEntry } from "@/data/projects";
import { isSafeExternalUrl } from "@/lib/portfolio";

interface ProjectDetailModalProps {
  projects: ProjectEntry[];
  activeProject: ProjectEntry | null;
  availableImages: Record<string, boolean>;
  onClose: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

const OPEN_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectDetailModal({
  projects,
  activeProject,
  availableImages,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentIndex = activeProject
    ? projects.findIndex((p) => p.id === activeProject.id)
    : -1;
  const hasMultiple = projects.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!hasMultiple) return;
    const prevIdx = (currentIndex - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIdx]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % projects.length;
    onSelectProject(projects[nextIdx]);
  };

  // Reset internal scroll position when switching projects inside the modal
  useEffect(() => {
    if (!activeProject || !scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTop = 0;
  }, [activeProject]);

  // Lock root scroll and pause Lenis while modal is open
  // (lock `documentElement` rather than `body` so `body` never becomes a separate
  // scroll container colliding with `.lenis.lenis-stopped` and breaking `About` sticky positioning)
  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    stop();

    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      document.documentElement.style.overflow = prevOverflow;
      start();
    };
  }, [activeProject, stop, start]);

  // Keyboard shortcuts: capture-phase Escape closes only this modal (never toggles Navbar)
  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      } else if (event.key === "ArrowLeft" && hasMultiple) {
        event.preventDefault();
        const prevIdx = (currentIndex - 1 + projects.length) % projects.length;
        onSelectProject(projects[prevIdx]);
      } else if (event.key === "ArrowRight" && hasMultiple) {
        event.preventDefault();
        const nextIdx = (currentIndex + 1) % projects.length;
        onSelectProject(projects[nextIdx]);
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [
    activeProject,
    hasMultiple,
    currentIndex,
    projects,
    onClose,
    onSelectProject,
  ]);

  if (!mounted) return null;

  const validLive = isSafeExternalUrl(activeProject?.links?.live)
    ? activeProject?.links?.live
    : null;
  const validGithub = isSafeExternalUrl(activeProject?.links?.github)
    ? activeProject?.links?.github
    : null;
  const validArticle = isSafeExternalUrl(activeProject?.links?.article)
    ? activeProject?.links?.article
    : null;
  const validPrototype = isSafeExternalUrl(activeProject?.links?.prototype)
    ? activeProject?.links?.prototype
    : null;
  const hasAnyLink = Boolean(
    validLive || validGithub || validArticle || validPrototype
  );

  const eyebrowLabel =
    activeProject && currentIndex !== -1
      ? formatProjectCaption(activeProject, currentIndex, projects.length)
      : "";

  return createPortal(
    <AnimatePresence>
      {activeProject ? (
        <div
          key="project-modal-root"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-8"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.24,
              ease: OPEN_EASE,
            }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Centered Scrollable Dark Modal Card */}
          <motion.div
            key="project-modal-card"
            ref={scrollContainerRef}
            data-lenis-prevent
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 20 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 20 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.3,
              ease: OPEN_EASE,
            }}
            className="relative z-10 max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111111] text-[#F5F5F5] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Persistent Top-Right Close Button */}
            <div className="pointer-events-none sticky top-0 z-30 flex h-0 justify-end overflow-visible">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="focus-ring pointer-events-auto mt-4 mr-4 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0A0A]/75 text-[#F5F5F5] backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white hover:text-[#0A0A0A]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.2,
                  ease: OPEN_EASE,
                }}
              >
                {/* Hero Banner With Seamless Bottom Gradient Fade */}
                <div className="relative h-64 w-full overflow-hidden bg-[#0E0E0E] sm:h-80 md:h-[360px]">
                  <ProjectArtifactFrame
                    project={activeProject}
                    hasImage={Boolean(availableImages[activeProject.id])}
                    aspectClass="h-full w-full"
                    showHud={false}
                    stagePaddingClass="px-6 pt-8 pb-16 sm:px-10 sm:pt-10 sm:pb-20"
                    sizes="(max-width: 1024px) 100vw, 896px"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#111111] via-[#111111]/70 to-transparent"
                  />
                </div>

                {/* Modal Body Overlapping Hero Fade */}
                <div className="relative z-20 -mt-16 px-6 pb-8 sm:-mt-20 sm:px-8 sm:pb-10 md:px-10">
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#E5B85C] uppercase sm:text-xs">
                    {eyebrowLabel}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-[clamp(2.4rem,5.5vw,4rem)] leading-[0.92] font-normal tracking-[-0.015em] text-[#F5F5F5] uppercase"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-2.5 text-base font-medium text-neutral-200 sm:text-lg">
                    {activeProject.subtitle}
                  </p>

                  {/* 2-Column Starter Content Layout */}
                  <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/10 pt-7 md:grid-cols-12">
                    {/* Left Column: Summary, Pills, Action Buttons */}
                    <div className="space-y-5 md:col-span-7">
                      <p className="text-sm leading-7 text-neutral-300 sm:text-base">
                        {activeProject.summary}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-neutral-200 uppercase">
                          {activeProject.category}
                        </span>
                        <span className="rounded-full border border-[#E5B85C]/30 bg-[#E5B85C]/[0.08] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[#E5B85C] uppercase">
                          {activeProject.status}
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-neutral-300 uppercase">
                          {activeProject.impactHook}
                        </span>
                      </div>

                      {hasAnyLink ? (
                        <div className="flex flex-wrap gap-2.5 pt-2">
                          {validLive ? (
                            <a
                              href={validLive}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#F5F5F5]/80 bg-[#F5F5F5] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-90"
                            >
                              <span>Visit project</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          ) : null}
                          {validGithub ? (
                            <a
                              href={validGithub}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.1em] text-[#F5F5F5] uppercase transition-colors hover:border-[#E5B85C] hover:text-[#E5B85C]"
                            >
                              <Github size={14} aria-hidden="true" />
                              <span>GitHub</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          ) : null}
                          {validArticle ? (
                            <a
                              href={validArticle}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.1em] text-[#F5F5F5] uppercase transition-colors hover:border-[#E5B85C] hover:text-[#E5B85C]"
                            >
                              <FileText size={14} aria-hidden="true" />
                              <span>Documentation</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          ) : null}
                          {validPrototype ? (
                            <a
                              href={validPrototype}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.1em] text-[#F5F5F5] uppercase transition-colors hover:border-[#E5B85C] hover:text-[#E5B85C]"
                            >
                              <Figma size={14} aria-hidden="true" />
                              <span>Prototype</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>

                    {/* Right Column: Compact Stacked Metadata */}
                    <dl className="divide-y divide-white/10 border-y border-white/10 md:col-span-5 md:self-start">
                      <div className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase">
                          Year
                        </dt>
                        <dd className="font-mono text-xs text-neutral-200 tabular-nums">
                          {activeProject.year}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase">
                          Category
                        </dt>
                        <dd className="text-right text-xs font-medium text-neutral-200">
                          {activeProject.category}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase">
                          Role
                        </dt>
                        <dd className="text-right text-xs font-medium text-neutral-200">
                          {activeProject.role}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="font-mono text-[10px] tracking-[0.14em] text-neutral-500 uppercase">
                          Highlight
                        </dt>
                        <dd className="text-right text-xs font-medium text-[#E5B85C]">
                          {activeProject.heroMetric}
                          <span className="mt-0.5 block font-normal text-neutral-400">
                            {activeProject.metricLabel}
                          </span>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Built With Strip */}
                  {activeProject.tags.length > 0 ? (
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-neutral-500 uppercase">
                        Built With
                      </p>
                      <ul
                        aria-label="Project tech stack"
                        className="mt-3 flex flex-wrap gap-2"
                      >
                        {activeProject.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-neutral-300"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {/* Future case study content: Process, Architecture, Gallery */}

                  {/* Subtle Prev / Next Navigation Footer */}
                  {hasMultiple ? (
                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={goPrev}
                        className="focus-ring inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.12em] text-neutral-300 uppercase transition-colors hover:text-[#E5B85C]"
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>Prev</span>
                      </button>
                      <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                        {String(currentIndex + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={goNext}
                        className="focus-ring inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.12em] text-neutral-300 uppercase transition-colors hover:text-[#E5B85C]"
                      >
                        <span>Next</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
