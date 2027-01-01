"use client";

import { ArrowUpRight } from "lucide-react";
import { ProjectArtifactFrame } from "@/components/sections/projects/ProjectArtifactFrame";
import { formatProjectCaption, type ProjectEntry } from "@/data/projects";

interface ProjectGridCardProps {
  project: ProjectEntry;
  displayIndex: number;
  totalCount: number;
  hasImage: boolean;
  onSelect: (triggerEl: HTMLButtonElement) => void;
}

export function ProjectGridCard({
  project,
  displayIndex,
  totalCount,
  hasImage,
  onSelect,
}: ProjectGridCardProps) {
  const indexLabel = String(displayIndex + 1).padStart(2, "0");
  const hudLabel = formatProjectCaption(project, displayIndex, totalCount);

  return (
    <button
      type="button"
      onClick={(event) => onSelect(event.currentTarget)}
      className="focus-ring group/card flex h-full w-full cursor-pointer flex-col overflow-hidden border border-white/10 bg-[#111111] text-left transition-colors hover:border-[#E5B85C]/50"
    >
      {/* Visual Preview Frame */}
      <div className="relative w-full border-b border-white/10">
        <ProjectArtifactFrame
          project={project}
          hasImage={hasImage}
          aspectClass="aspect-[16/10]"
          showHud={true}
          hudLabel={hudLabel}
          grayscaleOnRest={true}
          stagePaddingClass="p-4 pb-11 sm:p-5 sm:pb-12"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full bg-[#0A0A0A]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#F5F5F5] uppercase backdrop-blur-xs transition-colors group-hover/card:bg-[#E5B85C] group-hover/card:text-[#0A0A0A]"
        >
          VIEW
          <ArrowUpRight size={11} />
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] uppercase">
          <span className="text-neutral-400">
            {indexLabel} · {project.category}
          </span>
          <span className="text-neutral-400 tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[0.94] font-normal tracking-[-0.015em] text-[#F5F5F5] uppercase transition-colors group-hover/card:text-[#E5B85C]">
          {project.title}
        </h3>

        <p className="mt-2 font-mono text-xs text-[#E5B85C]">
          {project.impactHook}
        </p>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#A3A3A3]">
          {project.subtitle} — {project.summary}
        </p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/20 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-neutral-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </button>
  );
}
