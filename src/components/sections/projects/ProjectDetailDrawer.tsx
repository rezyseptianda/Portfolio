"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Figma,
  Github,
  Globe,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { ProjectArtifactFrame } from "@/components/sections/projects/ProjectArtifactFrame";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import type { ProjectEntry } from "@/data/projects";
import { isSafeExternalUrl } from "@/lib/portfolio";

interface ProjectDetailDrawerProps {
  projects: ProjectEntry[];
  activeProject: ProjectEntry | null;
  availableImages: Record<string, boolean>;
  onClose: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

const OPEN_EASE = [0.22, 1, 0.36, 1] as const;
const CLOSE_EASE = [0.65, 0, 0.35, 1] as const;

export function ProjectDetailDrawer({
  projects,
  activeProject,
  availableImages,
  onClose,
  onSelectProject,
}: ProjectDetailDrawerProps) {
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { stop, start } = useSmoothScroll();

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

  // Lock background scroll via Lenis while open
  useEffect(() => {
    if (!activeProject) return;
    stop();
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    return () => {
      window.cancelAnimationFrame(raf);
      start();
    };
  }, [activeProject, stop, start]);

  // Keyboard shortcuts: Escape closes; ArrowLeft / ArrowRight navigate visible projects
  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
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

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject, hasMultiple, currentIndex, projects, onClose, onSelectProject]);

  const validGithub = isSafeExternalUrl(activeProject?.links?.github)
    ? activeProject?.links?.github
    : null;
  const validLive = isSafeExternalUrl(activeProject?.links?.live)
    ? activeProject?.links?.live
    : null;
  const validArticle = isSafeExternalUrl(activeProject?.links?.article)
    ? activeProject?.links?.article
    : null;
  const validPrototype = isSafeExternalUrl(activeProject?.links?.prototype)
    ? activeProject?.links?.prototype
    : null;
  const hasAnyLink = Boolean(
    validGithub || validLive || validArticle || validPrototype
  );

  return (
    <AnimatePresence>
      {activeProject ? (
        <div
          key="project-drawer-root"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          className="fixed inset-0 z-[112] flex justify-end overflow-hidden"
        >
          {/* Frosted Glass Backdrop */}
          <motion.div
            key="project-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.28,
              ease: OPEN_EASE,
            }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/55 backdrop-blur-sm"
          />

          {/* Right-Side Slide-Over Case Study Panel */}
          <motion.aside
            key="project-drawer-panel"
            initial={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    x: "100%",
                    transition: { duration: 0.34, ease: CLOSE_EASE },
                  }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.44,
              ease: OPEN_EASE,
            }}
            data-lenis-prevent
            className="relative z-10 flex h-dvh w-full flex-col overflow-hidden border-l border-white/15 bg-[#101010] text-[#F5F5F5] shadow-[-24px_0_80px_rgba(0,0,0,0.72)] sm:w-[560px] md:w-[680px]"
          >
            {/* Top Header Bar */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#141414] px-5 py-3.5 sm:px-7">
              <div className="flex min-w-0 items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                <span className="truncate text-[#E5B85C]">
                  {activeProject.code}
                </span>
                <span className="hidden rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[10px] text-neutral-300 sm:inline-flex">
                  {activeProject.status}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="focus-ring inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeProject.id}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.26,
                    ease: OPEN_EASE,
                  }}
                >
                  {/* Full Preview Frame */}
                  <div className="border-b border-white/10">
                    <ProjectArtifactFrame
                      project={activeProject}
                      hasImage={Boolean(availableImages[activeProject.id])}
                      aspectClass="aspect-[16/10]"
                      showHud={true}
                      sizes="(max-width: 768px) 100vw, 680px"
                    />
                  </div>

                  {/* Editorial Content */}
                  <div className="space-y-6 p-6 sm:p-8">
                    {/* Title, Role, Hero Metric */}
                    <div className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-[0.14em] text-neutral-400 uppercase">
                          {activeProject.category} · {activeProject.year}
                        </p>
                        <h3
                          id="project-drawer-title"
                          className="mt-2 font-display text-[clamp(2.4rem,5vw,3.5rem)] leading-[0.9] font-normal tracking-[-0.015em] text-[#F5F5F5] uppercase"
                        >
                          {activeProject.title}
                        </h3>
                        <p className="mt-2 text-base font-medium text-neutral-200">
                          {activeProject.subtitle}
                        </p>
                        <p className="mt-1 font-mono text-xs text-neutral-400">
                          {activeProject.role}
                        </p>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <p className="font-sans text-[clamp(1.85rem,3vw,2.5rem)] leading-none font-semibold tracking-tight text-[#F5F5F5] tabular-nums">
                          {activeProject.heroMetric}
                        </p>
                        <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-[#E5B85C] uppercase">
                          {activeProject.metricLabel}
                        </p>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="text-base leading-relaxed text-[#F5F5F5]/90">
                      {activeProject.summary}
                    </p>

                    {/* Engineering Highlights */}
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#E5B85C] uppercase">
                        Key Engineering Highlights
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm leading-6 text-neutral-300">
                        {activeProject.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 font-mono text-xs text-[#E5B85C]"
                            >
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <ul
                      aria-label="Project tech stack"
                      className="flex flex-wrap gap-2"
                    >
                      {activeProject.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/25 bg-white/[0.05] px-3 py-1 font-mono text-xs text-neutral-200"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {/* Conditional External Action Buttons (hidden while empty) */}
                    {hasAnyLink ? (
                      <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
                        {validLive ? (
                          <a
                            href={validLive}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-opacity hover:opacity-90"
                          >
                            <Globe size={15} aria-hidden="true" />
                            <span>Live Demo</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : null}
                        {validGithub ? (
                          <a
                            href={validGithub}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-opacity hover:opacity-90"
                          >
                            <Github size={15} aria-hidden="true" />
                            <span>GitHub Repo</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : null}
                        {validArticle ? (
                          <a
                            href={validArticle}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#E5B85C]/50 bg-[#E5B85C]/10 px-5 py-2.5 text-sm font-medium text-[#E5B85C] transition-colors hover:border-[#E5B85C] hover:bg-[#E5B85C] hover:text-[#0A0A0A]"
                          >
                            <FileText size={15} aria-hidden="true" />
                            <span>Publication / Article</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : null}
                        {validPrototype ? (
                          <a
                            href={validPrototype}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#E5B85C]/50 bg-[#E5B85C]/10 px-5 py-2.5 text-sm font-medium text-[#E5B85C] transition-colors hover:border-[#E5B85C] hover:bg-[#E5B85C] hover:text-[#0A0A0A]"
                          >
                            <Figma size={15} aria-hidden="true" />
                            <span>View Prototype</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Prev / Next Navigation Footer */}
            {hasMultiple ? (
              <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-[#141414] px-5 py-3.5 sm:px-7">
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
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
