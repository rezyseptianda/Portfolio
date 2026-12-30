"use client";

import {
  motion,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ProjectArtifactFrame } from "@/components/sections/projects/ProjectArtifactFrame";
import type { ProjectEntry } from "@/data/projects";

interface FloatingReelPreviewProps {
  projects: ProjectEntry[];
  activeIndex: number;
  visible: boolean;
  availableImages: Record<string, boolean>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

const REEL_EASE = [0.76, 0, 0.24, 1] as const;
const ENTER_EASE = [0.22, 1, 0.36, 1] as const;

export function FloatingReelPreview({
  projects,
  activeIndex,
  visible,
  availableImages,
  mouseX,
  mouseY,
}: FloatingReelPreviewProps) {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();

  // Double-layer magnetic cursor physics (zero React re-renders on mousemove)
  // Layer 1: Preview container trails smoothly
  const modalX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const modalY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });

  // Layer 2: Centered circular `VIEW` badge responds slightly tighter for subtle depth
  const badgeX = useSpring(mouseX, { stiffness: 290, damping: 25, mass: 0.35 });
  const badgeY = useSpring(mouseY, { stiffness: 290, damping: 25, mass: 0.35 });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || projects.length === 0) return null;

  const safeIndex = Math.max(0, Math.min(activeIndex, projects.length - 1));
  const currentProject = projects[safeIndex];
  const hudCode = currentProject.code
    .replace(/^\[\d+\s*·\s*/, "")
    .replace(/\]$/, "");
  const hudLabel = `[${String(safeIndex + 1).padStart(2, "0")}/${String(
    projects.length
  ).padStart(2, "0")} · ${hudCode}]`;

  return createPortal(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] hidden lg:block">
      {/* Layer 1: Trailing Vertical-Reel Preview Modal */}
      <motion.div
        style={{
          x: prefersReduced ? mouseX : modalX,
          y: prefersReduced ? mouseY : modalY,
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <motion.div
          initial={false}
          animate={{
            opacity: visible ? 1 : 0,
            scale: visible ? 1 : 0.85,
          }}
          transition={{
            duration: prefersReduced ? 0.12 : 0.28,
            ease: ENTER_EASE,
          }}
          className="relative aspect-[4/3] w-[380px] border border-white/15 bg-[#0F0F0F] shadow-[0_28px_80px_rgba(0,0,0,0.72)] lg:w-[420px] xl:w-[460px]"
        >
          {/* Warm-Gold YOLO / Figma Corner Brackets */}
          <span className="pointer-events-none absolute -top-px -left-px z-20 h-4 w-4 border-t-[1.5px] border-l-[1.5px] border-[#E5B85C]" />
          <span className="pointer-events-none absolute -top-px -right-px z-20 h-4 w-4 border-t-[1.5px] border-r-[1.5px] border-[#E5B85C]" />
          <span className="pointer-events-none absolute -bottom-px -left-px z-20 h-4 w-4 border-b-[1.5px] border-l-[1.5px] border-[#E5B85C]" />
          <span className="pointer-events-none absolute -right-px -bottom-px z-20 h-4 w-4 border-r-[1.5px] border-b-[1.5px] border-[#E5B85C]" />

          {/* Clipped Vertical Filmstrip Track */}
          <div className="relative h-full w-full overflow-hidden">
            <motion.div
              animate={{ y: `-${safeIndex * 100}%` }}
              transition={{
                duration: prefersReduced ? 0 : 0.55,
                ease: REEL_EASE,
              }}
              className="flex h-full w-full flex-col will-change-transform"
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="relative h-full w-full shrink-0"
                >
                  <ProjectArtifactFrame
                    project={project}
                    hasImage={Boolean(availableImages[project.id])}
                    aspectClass="h-full w-full"
                    showHud={false}
                    sizes="460px"
                  />
                </div>
              ))}
            </motion.div>

            {/* Minimal Bottom Translucent HUD Strip */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/10 bg-[#0A0A0A]/80 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] uppercase backdrop-blur-xs">
              <span className="truncate text-[#E5B85C]">{hudLabel}</span>
              <span className="shrink-0 pl-2 text-neutral-300">
                {currentProject.year}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 2: Centered Circular `VIEW` Badge (tighter magnetic spring for parallax depth) */}
      <motion.div
        style={{
          x: prefersReduced ? mouseX : badgeX,
          y: prefersReduced ? mouseY : badgeY,
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <motion.div
          initial={false}
          animate={{
            opacity: visible ? 1 : 0,
            scale: visible ? 1 : 0.4,
          }}
          transition={{
            duration: prefersReduced ? 0.1 : 0.24,
            ease: ENTER_EASE,
          }}
          className="flex h-[78px] w-[78px] items-center justify-center rounded-full bg-[#E5B85C] text-[#0A0A0A] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
            VIEW
          </span>
        </motion.div>
      </motion.div>
    </div>,
    document.body
  );
}
