"use client";

import Image from "next/image";
import { useState } from "react";
import type { BlueprintMotif, ProjectEntry } from "@/data/projects";

interface ProjectArtifactFrameProps {
  project: ProjectEntry;
  hasImage: boolean;
  aspectClass?: string;
  showHud?: boolean;
  hudLabel?: string;
  grayscaleOnRest?: boolean;
  sizes?: string;
  stagePaddingClass?: string;
}

function BlueprintArtwork({ motif }: { motif: BlueprintMotif }) {
  switch (motif) {
    case "CV_BOUNDING_BOX_RETICLE":
      // TEMANKAMU — on-device YOLOv11 pill detection bounding-box reticle
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 480"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect
            x="164"
            y="108"
            width="312"
            height="244"
            fill="rgba(229,184,92,0.05)"
            stroke="rgba(229,184,92,0.65)"
            strokeWidth="1.25"
            strokeDasharray="6 4"
          />
          {/* Corner L-brackets */}
          <path d="M164 134 V108 H190 M450 108 H476 V134 M476 326 V352 H450 M190 352 H164 V326" fill="none" stroke="#E5B85C" strokeWidth="2.5" />
          {/* Capsule silhouette inside reticle */}
          <rect
            x="236"
            y="188"
            width="168"
            height="84"
            rx="42"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1.5"
            transform="rotate(-14 320 230)"
          />
          <line x1="306" y1="184" x2="334" y2="276" stroke="rgba(229,184,92,0.7)" strokeWidth="1.25" />
          {/* Confidence tag */}
          <rect x="164" y="84" width="136" height="22" fill="#E5B85C" />
          <text x="174" y="99" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#0A0A0A">
            DRUG_ID 0.90
          </text>
          {/* Crosshair center */}
          <line x1="306" y1="230" x2="334" y2="230" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <line x1="320" y1="216" x2="320" y2="244" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        </svg>
      );

    case "TELEMETRY_DASHBOARD_GRID":
      // MAINTENX — predictive maintenance telemetry dashboard
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 480"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect x="64" y="68" width="512" height="328" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <line x1="64" y1="112" x2="576" y2="112" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          {/* KPI strip */}
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={84 + i * 162}
              y="132"
              width="148"
              height="68"
              fill={i === 1 ? "rgba(229,184,92,0.1)" : "rgba(255,255,255,0.03)"}
              stroke={i === 1 ? "rgba(229,184,92,0.7)" : "rgba(255,255,255,0.2)"}
              strokeWidth="1.1"
            />
          ))}
          {/* Telemetry waveform plot */}
          <rect x="84" y="220" width="472" height="154" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <polyline
            points="98,328 152,306 206,318 260,264 314,284 368,244 422,292 476,256 542,270"
            fill="none"
            stroke="#E5B85C"
            strokeWidth="2"
          />
          <polyline
            points="98,348 152,334 206,340 260,318 314,324 368,304 422,320 476,310 542,308"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <circle cx="368" cy="244" r="5" fill="#E5B85C" />
        </svg>
      );

    case "IOT_SENSOR_TOPOLOGY":
      // ECOFLOW — ESP32 -> MQTT -> Firebase -> Flutter node topology
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 480"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <circle cx="320" cy="228" r="118" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="5 5" />
          <circle cx="320" cy="228" r="58" fill="rgba(229,184,92,0.1)" stroke="rgba(229,184,92,0.75)" strokeWidth="1.4" />
          <text x="320" y="232" textAnchor="middle" fontFamily="monospace" fontSize="12" fontWeight="700" fill="#E5B85C">
            MQTT
          </text>
          {[
            { x: 144, y: 128, label: "ESP32" },
            { x: 496, y: 128, label: "SENSOR" },
            { x: 144, y: 328, label: "CLOUD" },
            { x: 496, y: 328, label: "APP" },
          ].map((node) => (
            <g key={node.label}>
              <line x1="320" y1="228" x2={node.x} y2={node.y} stroke="rgba(255,255,255,0.26)" strokeWidth="1.2" />
              <rect
                x={node.x - 42}
                y={node.y - 20}
                width="84"
                height="40"
                fill="#111111"
                stroke="rgba(255,255,255,0.36)"
                strokeWidth="1.2"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="11"
                fill="#F5F5F5"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case "MOBILE_WIREFRAME_FLOW":
      // FOODSAVER — 3-screen mobile UX flow in Figma
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 480"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {[0, 1, 2].map((i) => {
            const x = 92 + i * 166;
            const highlight = i === 1;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={highlight ? 76 : 98}
                  width="124"
                  height={highlight ? 296 : 254}
                  rx="16"
                  fill={highlight ? "rgba(229,184,92,0.06)" : "rgba(255,255,255,0.025)"}
                  stroke={highlight ? "#E5B85C" : "rgba(255,255,255,0.28)"}
                  strokeWidth={highlight ? "1.5" : "1.15"}
                />
                <rect x={x + 14} y={highlight ? 110 : 128} width="96" height="72" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <rect x={x + 14} y={highlight ? 198 : 216} width="76" height="10" fill="rgba(255,255,255,0.25)" />
                <rect x={x + 14} y={highlight ? 220 : 238} width="96" height="8" fill="rgba(255,255,255,0.14)" />
                <rect x={x + 14} y={highlight ? 314 : 300} width="96" height="28" rx="14" fill={highlight ? "#E5B85C" : "rgba(255,255,255,0.14)"} />
              </g>
            );
          })}
          {/* Flow arrows */}
          <path d="M218 228 H254 M246 221 L255 228 L246 235" fill="none" stroke="#E5B85C" strokeWidth="1.4" />
          <path d="M384 228 H420 M412 221 L421 228 L412 235" fill="none" stroke="#E5B85C" strokeWidth="1.4" />
        </svg>
      );

    case "RESERVATION_MATRIX_UI":
      // UPT DTI BOOKING — room reservation timeline matrix
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 480"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect x="64" y="72" width="512" height="320" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.24)" strokeWidth="1.2" />
          <line x1="64" y1="114" x2="576" y2="114" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <rect x="84" y="85" width="128" height="16" fill="rgba(229,184,92,0.14)" stroke="#E5B85C" strokeWidth="1.2" />
          <line x1="184" y1="114" x2="184" y2="392" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          {[0, 1, 2, 3, 4].map((r) => (
            <g key={r}>
              <line x1="64" y1={168 + r * 48} x2="576" y2={168 + r * 48} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <rect x="84" y={134 + r * 48} width="76" height="14" fill="rgba(255,255,255,0.14)" />
              <rect
                x={208 + (r % 3) * 84}
                y={128 + r * 48}
                width={r === 1 || r === 3 ? 164 : 112}
                height="26"
                fill={r === 1 ? "rgba(229,184,92,0.22)" : "rgba(255,255,255,0.06)"}
                stroke={r === 1 ? "#E5B85C" : "rgba(255,255,255,0.28)"}
                strokeWidth="1.2"
              />
            </g>
          ))}
        </svg>
      );

    case "DESKTOP_INVENTORY_SCHEMA":
    default:
      // SAMSAT INVENTORY — offline desktop GUI ledger schema
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 640 480"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect x="72" y="72" width="496" height="320" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.26)" strokeWidth="1.2" />
          <rect x="72" y="72" width="496" height="36" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <circle cx="94" cy="90" r="4" fill="rgba(255,255,255,0.35)" />
          <circle cx="110" cy="90" r="4" fill="rgba(255,255,255,0.35)" />
          <circle cx="126" cy="90" r="4" fill="#E5B85C" />
          <rect x="96" y="130" width="224" height="32" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <rect x="424" y="130" width="120" height="32" fill="rgba(229,184,92,0.16)" stroke="#E5B85C" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4].map((row) => (
            <line key={row} x1="96" y1={194 + row * 40} x2="544" y2={194 + row * 40} stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          ))}
          <line x1="210" y1="184" x2="210" y2="364" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <line x1="416" y1="184" x2="416" y2="364" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        </svg>
      );
  }
}

export function ProjectArtifactFrame({
  project,
  hasImage,
  aspectClass = "aspect-[4/3]",
  showHud = true,
  hudLabel,
  grayscaleOnRest = false,
  sizes = "(max-width: 1024px) 100vw, 460px",
  stagePaddingClass = "p-4 sm:p-5",
}: ProjectArtifactFrameProps) {
  const [imageError, setImageError] = useState(false);
  const [backdropError, setBackdropError] = useState(false);
  const showImage = hasImage && !imageError;

  const previewMode = project.previewMode ?? "stage";
  const previewFrame = project.previewFrame ?? "none";
  const customBackdrop = project.previewBackdrop;
  const usingCustomBackdrop = Boolean(customBackdrop && !backdropError);
  const backdropSrc = usingCustomBackdrop ? customBackdrop! : project.imagePath;
  const displayHudLabel = hudLabel ?? project.code;

  const renderStagedSubject = () => {
    const imgBaseClass = `block w-auto h-auto object-contain transition-all duration-500 ease-out ${
      grayscaleOnRest
        ? "grayscale brightness-95 group-hover/card:grayscale-0 group-hover/card:brightness-100"
        : ""
    }`;

    const buildImg = (sizeLimitClass: string) => (
      <Image
        src={project.imagePath}
        alt={`${project.title} — ${project.subtitle}`}
        width={1600}
        height={1000}
        sizes={sizes}
        onError={() => setImageError(true)}
        className={`${imgBaseClass} ${sizeLimitClass}`}
      />
    );

    switch (previewFrame) {
      case "browser":
        return (
          <div className="inline-flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#161616] shadow-2xl">
            <div
              aria-hidden="true"
              className="flex h-5 shrink-0 items-center gap-1.5 border-b border-white/10 bg-[#181818] px-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/12" />
            </div>
            <div className="overflow-hidden bg-[#0E0E0E]">
              {buildImg("max-h-[calc(100cqh-20px)] max-w-[100cqw]")}
            </div>
          </div>
        );

      case "desktop":
        return (
          <div className="inline-flex flex-col overflow-hidden rounded-md border border-white/18 bg-[#181818] shadow-2xl">
            <div
              aria-hidden="true"
              className="flex h-5 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#1C1C1C] px-2.5 font-mono text-[9px] tracking-[0.08em] text-neutral-400"
            >
              <span className="truncate uppercase">{project.title}</span>
              <span className="flex shrink-0 items-center gap-2 text-[10px] leading-none text-neutral-500">
                <span>−</span>
                <span>□</span>
                <span>×</span>
              </span>
            </div>
            <div className="overflow-hidden bg-[#111111]">
              {buildImg("max-h-[calc(100cqh-20px)] max-w-[100cqw]")}
            </div>
          </div>
        );

      case "phone":
        return (
          <div className="inline-flex overflow-hidden rounded-[18px] border border-white/20 bg-[#0A0A0A] p-1 shadow-2xl">
            <div className="overflow-hidden rounded-[14px]">
              {buildImg("max-h-[calc(100cqh-10px)] max-w-[calc(100cqw-10px)]")}
            </div>
          </div>
        );

      case "none":
      default:
        return (
          <div className="inline-flex overflow-hidden rounded-lg shadow-2xl">
            {buildImg("max-h-[100cqh] max-w-[100cqw]")}
          </div>
        );
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0E0E0E] ${aspectClass}`}
    >
      {showImage ? (
        previewMode === "composed" ? (
          <>
            <Image
              src={project.imagePath}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              sizes={sizes}
              onError={() => setImageError(true)}
              className={`object-cover object-center transition-all duration-500 ease-out ${
                grayscaleOnRest
                  ? "grayscale brightness-90 group-hover/card:grayscale-0 group-hover/card:brightness-100"
                  : ""
              }`}
            />
            {showHud ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-transparent"
              />
            ) : null}
          </>
        ) : (
          <>
            {/* Atmospheric Background Layer ("The Damai" stage feel) */}
            <Image
              src={backdropSrc}
              alt=""
              aria-hidden="true"
              fill
              sizes={sizes}
              onError={() => {
                if (usingCustomBackdrop) setBackdropError(true);
              }}
              className={`object-cover object-center transition-all duration-500 ease-out ${
                usingCustomBackdrop
                  ? "scale-105 brightness-[0.5] saturate-[0.9]"
                  : "scale-110 blur-xl brightness-[0.38] saturate-[0.85]"
              } ${grayscaleOnRest ? "grayscale group-hover/card:grayscale-0" : ""}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(10,10,10,0.06) 0%, rgba(10,10,10,0.62) 100%)",
              }}
            />

            {/* Foreground Uncropped Subject */}
            <div className={`absolute inset-0 z-10 ${stagePaddingClass}`}>
              <div className="flex h-full w-full items-center justify-center [container-type:size]">
                {renderStagedSubject()}
              </div>
            </div>
          </>
        )
      ) : (
        <div
          className="relative h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        >
          <BlueprintArtwork motif={project.blueprintMotif} />
        </div>
      )}

      {showHud ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-t from-[#0A0A0A]/92 via-[#0A0A0A]/70 to-transparent px-3.5 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase sm:text-[11px]">
          <span className="truncate text-[#E5B85C]">{displayHudLabel}</span>
          <span className="shrink-0 text-neutral-300">
            {showImage ? project.status : "BLUEPRINT"}
          </span>
        </div>
      ) : null}
    </div>
  );
}
