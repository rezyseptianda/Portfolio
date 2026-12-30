"use client";

import Image from "next/image";
import { useState } from "react";
import type { DossierEntry } from "@/data/experience";

interface ArtifactFrameProps {
  entry: DossierEntry;
  hasImage: boolean;
}

/**
 * Bespoke editorial schematic SVG blueprint rendered when an entry's local
 * photo has not yet been placed in `/public/experience/*.jpg` (or fails to load).
 * Stroke opacities are tuned for crisp legibility on dark obsidian surfaces.
 */
function BlueprintSchematic({ id }: { id: string }) {
  switch (id) {
    case "01":
      // Campus room reservation platform schematic
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect
            x="64"
            y="44"
            width="512"
            height="220"
            fill="none"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1"
          />
          <line
            x1="64"
            y1="82"
            x2="576"
            y2="82"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1"
          />
          <rect
            x="84"
            y="57"
            width="112"
            height="12"
            fill="rgba(229,184,92,0.12)"
            stroke="rgba(229,184,92,0.72)"
            strokeWidth="1.2"
          />
          <rect
            x="84"
            y="102"
            width="110"
            height="144"
            fill="rgba(255,255,255,0.025)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <line
                x1="214"
                y1={118 + row * 34}
                x2="554"
                y2={118 + row * 34}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />
              <rect
                x={226 + row * 56}
                y={107 + row * 34}
                width={108}
                height="20"
                fill={
                  row === 1
                    ? "rgba(229,184,92,0.2)"
                    : "rgba(255,255,255,0.05)"
                }
                stroke={
                  row === 1
                    ? "rgba(229,184,92,0.8)"
                    : "rgba(255,255,255,0.26)"
                }
                strokeWidth={row === 1 ? "1.25" : "1"}
              />
            </g>
          ))}
        </svg>
      );

    case "02":
      // Executive TIK blueprint / institutional strategy matrix
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="320"
            cy="154"
            r="84"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle
            cx="320"
            cy="154"
            r="40"
            fill="rgba(229,184,92,0.14)"
            stroke="rgba(229,184,92,0.78)"
            strokeWidth="1.35"
          />
          {[0, 72, 144, 216, 288].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const nx = 320 + Math.cos(rad) * 116;
            const ny = 154 + Math.sin(rad) * 90;
            return (
              <g key={deg}>
                <line
                  x1="320"
                  y1="154"
                  x2={nx}
                  y2={ny}
                  stroke="rgba(255,255,255,0.24)"
                  strokeWidth="1"
                />
                <rect
                  x={nx - 24}
                  y={ny - 11}
                  width="48"
                  height="22"
                  fill="#121212"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="1"
                />
              </g>
            );
          })}
        </svg>
      );

    case "03":
      // 3D photogrammetry wireframe & drone capture reticle
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <polygon
            points="320,48 468,112 468,204 320,264 172,204 172,112"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.15"
          />
          <polyline
            points="172,112 320,174 468,112"
            fill="none"
            stroke="rgba(229,184,92,0.78)"
            strokeWidth="1.35"
          />
          <line
            x1="320"
            y1="174"
            x2="320"
            y2="264"
            stroke="rgba(229,184,92,0.78)"
            strokeWidth="1.35"
          />
          <line
            x1="172"
            y1="204"
            x2="320"
            y2="144"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="468"
            y1="204"
            x2="320"
            y2="144"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="320"
            y1="48"
            x2="320"
            y2="144"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="320" cy="174" r="5" fill="#E5B85C" />
        </svg>
      );

    case "04":
      // Offline desktop GUI inventory ledger schematic
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect
            x="88"
            y="44"
            width="464"
            height="220"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.26)"
            strokeWidth="1"
          />
          <rect
            x="88"
            y="44"
            width="464"
            height="28"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <rect
            x="108"
            y="88"
            width="160"
            height="24"
            fill="rgba(229,184,92,0.08)"
            stroke="rgba(229,184,92,0.72)"
            strokeWidth="1.2"
          />
          <rect
            x="444"
            y="88"
            width="88"
            height="24"
            fill="rgba(229,184,92,0.2)"
            stroke="rgba(229,184,92,0.8)"
            strokeWidth="1.2"
          />
          {[0, 1, 2, 3].map((row) => (
            <line
              key={row}
              x1="108"
              y1={138 + row * 31}
              x2="532"
              y2={138 + row * 31}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
          ))}
          <line
            x1="208"
            y1="128"
            x2="208"
            y2="246"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <line
            x1="418"
            y1="128"
            x2="418"
            y2="246"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
        </svg>
      );

    default:
      // HCI / Figma mobile wireframe & cohort progression
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect
            x="128"
            y="50"
            width="118"
            height="208"
            rx="12"
            fill="rgba(255,255,255,0.025)"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.15"
          />
          <rect
            x="144"
            y="78"
            width="86"
            height="50"
            fill="rgba(229,184,92,0.16)"
            stroke="rgba(229,184,92,0.78)"
            strokeWidth="1.25"
          />
          <rect
            x="144"
            y="144"
            width="86"
            height="12"
            fill="rgba(255,255,255,0.18)"
          />
          <rect
            x="144"
            y="168"
            width="64"
            height="12"
            fill="rgba(255,255,255,0.14)"
          />
          <rect
            x="292"
            y="78"
            width="218"
            height="156"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1"
          />
          <polyline
            points="318,202 372,184 424,148 484,110"
            fill="none"
            stroke="rgba(229,184,92,0.85)"
            strokeWidth="1.75"
          />
          <circle cx="318" cy="202" r="3.5" fill="#F5F5F5" />
          <circle cx="484" cy="110" r="4.5" fill="#E5B85C" />
        </svg>
      );
  }
}

export function ArtifactFrame({ entry, hasImage }: ArtifactFrameProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = hasImage && !imageError;

  return (
    <div className="group/artifact relative aspect-[16/8] max-h-[240px] w-full overflow-hidden border-b border-white/10 bg-[#0F0F0F] lg:max-h-[260px]">
      {showImage ? (
        <>
          <Image
            src={entry.imagePath}
            alt={`${entry.role} at ${entry.organization}`}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            onError={() => setImageError(true)}
            className={`object-cover ${entry.objectPosition ?? "object-center"} grayscale brightness-[0.82] contrast-[1.05] transition-all duration-500 ease-out group-hover/artifact:grayscale-0 group-hover/artifact:brightness-100`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/65 transition-opacity duration-500 group-hover/artifact:opacity-80"
          />
          {/* Top-left dark translucent identifier pushed safely below the bounding-box badge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-3.5 border border-white/15 bg-[#0A0A0A]/75 px-2 py-0.5 font-mono text-[11px] tracking-[0.12em] text-neutral-200 uppercase backdrop-blur-sm"
          >
            {`ARTIFACT_${entry.id}`}
          </span>
          {/* Dynamic media type badge shown once real image loads */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] uppercase sm:text-xs">
            <span className="truncate text-[#E5B85C]">{entry.fallbackLabel}</span>
            <span className="shrink-0 pl-3 text-neutral-200">{entry.mediaType}</span>
          </div>
        </>
      ) : (
        <div
          className="relative h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        >
          <BlueprintSchematic id={entry.id} />

          {/* Corner Identifier pushed safely below the top bounding-box badge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-3.5 border border-white/15 bg-[#0A0A0A]/75 px-2 py-0.5 font-mono text-[11px] tracking-[0.12em] text-neutral-200 uppercase backdrop-blur-sm"
          >
            {`ARTIFACT_${entry.id}`}
          </span>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-[#0A0A0A]/85 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase sm:text-xs">
            <span className="truncate text-[#E5B85C]">{entry.fallbackLabel}</span>
            <span className="shrink-0 pl-3 text-neutral-300">BLUEPRINT</span>
          </div>
        </div>
      )}
    </div>
  );
}
