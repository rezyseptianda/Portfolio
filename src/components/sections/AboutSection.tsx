"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { useCvViewer } from "@/components/ui/CvViewerModal";
import { TechBrandIcon } from "@/components/ui/TechBrandIcon";
import { isSafeExternalUrl } from "@/lib/portfolio";
import type { PortfolioData } from "@/types/portfolio";

const MotionImage = motion.create(Image);

interface AboutSectionProps {
  profile: PortfolioData["profile"];
  about: PortfolioData["about"];
  hasProfilePhoto: boolean;
}

/**
 * Highlight exact target phrases (e.g. `IEEE COSITE 2025`, `PIMNAS 37`) in warm gold `#E5B85C`.
 */
function renderHighlightedText(text: string, highlights: string[]): ReactNode {
  if (highlights.length === 0) return text;
  const escaped = highlights.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(pattern);

  return parts.map((part, idx) =>
    highlights.includes(part) ? (
      <span key={`${part}-${idx}`} className="font-medium text-[#E5B85C]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function AboutSection({
  profile,
  about,
  hasProfilePhoto,
}: AboutSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [contentInteractive, setContentInteractive] = useState(false);
  const { openCvViewer } = useCvViewer();

  const photoSrc =
    hasProfilePhoto && !imageError ? "/images/profile.jpg" : profile.avatarPath;

  const githubLink = profile.socialLinks.find(
    (link) => link.platform === "github" && isSafeExternalUrl(link.href)
  );
  const linkedinLink = profile.socialLinks.find(
    (link) => link.platform === "linkedin" && isSafeExternalUrl(link.href)
  );
  const instagramLink = profile.socialLinks.find(
    (link) => link.platform === "instagram" && isSafeExternalUrl(link.href)
  );

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Weighted spring smoothing so fast or slow scrolling always feels fluid
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.5,
  });

  // Brisk scroll-linked morph geometry:
  // 0.00 - 0.10 : hold full-bleed (100vw x 100vh)
  // 0.10 - 0.62 : morph smoothly into left vertical rounded-xl portrait (24vw x 62vh)
  // 0.62 - 1.00 : hold final position cleanly
  const frameWidth = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    ["100vw", "100vw", "24vw", "24vw"]
  );
  const frameHeight = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    ["100vh", "100vh", "62vh", "62vh"]
  );
  const frameTop = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    ["0vh", "0vh", "17vh", "17vh"]
  );
  const frameLeft = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    ["0vw", "0vw", "5vw", "5vw"]
  );
  const frameRadius = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    [0, 0, 12, 12]
  );

  // Soft starting scale (1.015 -> 1.0) so face headroom stays comfortable on wide 16:9 monitors
  const imgScale = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    [1.015, 1.015, 1, 1]
  );

  // Smooth vertical framing: lower crop during full-bleed (50% 54%) -> centered in portrait card (50% 50%)
  // Adjust 54% by +/- 2-5% if you want more headroom (lower %) or more neck/shoulder (higher %)
  const imgObjectPosition = useTransform(
    smoothProgress,
    [0, 0.1, 0.62, 1],
    ["50% 54%", "50% 54%", "50% 50%", "50% 50%"]
  );

  // Edge vignette calms header corners during full-bleed phase, softens once settled
  const vignetteOpacity = useTransform(
    smoothProgress,
    [0, 0.12, 0.62, 1],
    [1, 1, 0.25, 0.25]
  );

  // Caption beneath photo appears once morph settles and stays locked at opacity: 1
  const captionOpacity = useTransform(
    smoothProgress,
    [0, 0.68, 0.88, 1],
    [0, 0, 1, 1]
  );
  const captionY = useTransform(smoothProgress, [0, 0.68, 0.9, 1], [10, 10, 0, 0]);

  // Text column stays completely hidden until photo finishes ~72% of travel (zero mid-morph slice)
  const statementOpacity = useTransform(
    smoothProgress,
    [0, 0.72, 0.94, 1],
    [0, 0, 1, 1]
  );
  const statementY = useTransform(
    smoothProgress,
    [0, 0.72, 0.96, 1],
    [16, 16, 0, 0]
  );

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const next = latest >= 0.72;
    setContentInteractive((prev) => (prev === next ? prev : next));
  });

  const highlightedSupporting = renderHighlightedText(
    about.supportingText,
    about.highlights
  );

  const renderAboutContent = (headingId?: string) => (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <p className="font-mono text-xs font-medium tracking-[0.18em] text-[#E5B85C] uppercase sm:text-[13px]">
          {about.eyebrow}
        </p>

        <h2
          id={headingId}
          className="mt-4 font-sans text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-semibold tracking-tight text-[#F5F5F5]"
        >
          {about.lead}
        </h2>

        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#A3A3A3] sm:mt-5 sm:text-lg">
          {highlightedSupporting}
        </p>

        {/* Quick Stats Row (3 Concrete Proof Points, Full Width) */}
        <dl className="mt-8 flex w-full flex-wrap items-start justify-between gap-x-6 gap-y-4 border-y border-white/10 py-5 sm:flex-nowrap">
          {about.aboutStats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <dd className="font-sans text-xl leading-none font-semibold tracking-tight text-[#F5F5F5] tabular-nums sm:text-2xl">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-[11px] leading-snug text-[#A3A3A3] sm:text-xs">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* Tech Stack Pills with Inline Brand Icons */}
        <ul
          aria-label="Core technologies and focus areas"
          className="mt-6 flex flex-wrap gap-2"
        >
          {about.techStack.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-3 py-1 font-mono text-xs text-neutral-200"
            >
              <TechBrandIcon name={item} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Primary CTA & High-Contrast Social Icon Links */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={openCvViewer}
          className="focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-opacity hover:opacity-90"
        >
          <span>Download CV</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2.5">
          {githubLink ? (
            <a
              href={githubLink.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub (${githubLink.handle})`}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.03] text-neutral-100 transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          ) : null}

          {linkedinLink ? (
            <a
              href={linkedinLink.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn (${linkedinLink.handle})`}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.03] text-neutral-100 transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          ) : null}

          {instagramLink ? (
            <a
              href={instagramLink.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram (${instagramLink.handle})`}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.03] text-neutral-100 transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
            >
              <Instagram size={18} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );

  const renderCaption = () => (
    <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px] text-neutral-400 sm:text-xs">
      <span>{about.photoCaption.location}</span>
      <span className="inline-flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-emerald-400/90"
        />
        <span>{about.photoCaption.status}</span>
      </span>
    </div>
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-canvas"
    >
      {/* Desktop Sticky Scroll-Linked Morph Showcase (340vh brisk pacing, zero dead zone) */}
      {!prefersReduced ? (
        <div ref={wrapperRef} className="relative hidden h-[340vh] md:block">
          <div className="sticky top-0 h-screen w-full overflow-hidden bg-canvas">
            {/* Morphing Portrait Frame (balanced headroom framing + soft vignette) */}
            <motion.div
              style={{
                width: frameWidth,
                height: frameHeight,
                top: frameTop,
                left: frameLeft,
                borderRadius: frameRadius,
              }}
              className="absolute z-10 overflow-hidden bg-surface will-change-transform"
            >
              <motion.div
                style={{ scale: imgScale }}
                className="relative h-full w-full will-change-transform"
              >
                <MotionImage
                  src={photoSrc}
                  alt={`Grayscale portrait of ${profile.fullName}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 100vw"
                  priority
                  onError={() => setImageError(true)}
                  style={{ objectPosition: imgObjectPosition }}
                  className="object-cover grayscale contrast-110"
                />
              </motion.div>
              <motion.div
                aria-hidden="true"
                style={{ opacity: vignetteOpacity }}
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35"
              />
            </motion.div>

            {/* Monospace Caption Directly Beneath Final Left Portrait */}
            <motion.div
              style={{
                opacity: captionOpacity,
                y: captionY,
                top: "calc(17vh + 62vh)",
                left: "5vw",
                width: "24vw",
              }}
              className="absolute z-10 will-change-transform"
            >
              {renderCaption()}
            </motion.div>

            {/* Right Column: Aligned top-to-bottom with photo + caption */}
            <div
              className={`absolute inset-0 flex items-start pt-[17vh] pr-[5vw] pl-[34vw] ${
                contentInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <motion.div
                style={{ opacity: statementOpacity, y: statementY }}
                className="flex min-h-[calc(62vh+32px)] w-full max-w-[780px] will-change-transform"
              >
                {renderAboutContent("about-heading")}
              </motion.div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile & Reduced-Motion Clean Static Fallback */}
      <div
        className={`px-5 py-20 sm:px-8 ${
          prefersReduced ? "block" : "block md:hidden"
        }`}
      >
        <div className="w-full max-w-[420px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
            <Image
              src={photoSrc}
              alt={`Grayscale portrait of ${profile.fullName}`}
              fill
              sizes="420px"
              onError={() => setImageError(true)}
              className="object-cover object-center grayscale contrast-110"
            />
          </div>
          {renderCaption()}
        </div>

        <div className="mt-10">{renderAboutContent(prefersReduced ? "about-heading" : undefined)}</div>
      </div>
    </section>
  );
}
