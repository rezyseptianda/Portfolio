"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";
import type { PortfolioData } from "@/types/portfolio";

interface PersonalitiesSectionProps {
  personalities: PortfolioData["personalities"];
}

export function PersonalitiesSection({
  personalities,
}: PersonalitiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle horizontal parallax shift on the traits strip
  const rowShift = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const marqueeItems = [
    ...personalities.traits.map((trait) => trait.title),
    ...personalities.principles.map((p) => p.title),
  ];

  return (
    <section
      ref={sectionRef}
      id="personalities"
      aria-labelledby="personalities-heading"
      className="overflow-x-clip border-t border-hairline bg-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-14">
        <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
          {personalities.eyebrow}
        </p>
        <h2
          id="personalities-heading"
          className="mt-5 max-w-[18ch] font-sans text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-ink"
        >
          {personalities.title}
        </h2>
        <p className="mt-6 max-w-[58ch] text-base leading-7 text-muted md:text-lg">
          {personalities.description}
        </p>
      </div>

      {/* Lightweight Kinetic Monochrome Marquee */}
      {marqueeItems.length > 0 ? (
        <div
          aria-hidden="true"
          className="group/marquee mt-14 overflow-hidden border-y border-hairline bg-surface py-5"
        >
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-flex items-center gap-10 font-display text-[clamp(1.75rem,3.6vw,3rem)] tracking-tight text-ink uppercase"
              >
                <span>{word}</span>
                <span className="h-2 w-2 rounded-full bg-muted" />
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {/* Scroll-Linked Parallax Character Cards */}
      <div className="mx-auto mt-14 max-w-[1440px] px-5 sm:px-8 md:px-14">
        {personalities.traits.length === 0 ? (
          <div className="border-y border-hairline py-12 text-center font-mono text-xs text-muted uppercase">
            {personalities.emptyMessage}
          </div>
        ) : (
          <motion.div
            style={{ x: rowShift }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {personalities.traits.map((trait, idx) => (
              <article
                key={trait.id}
                data-cursor="READ"
                className="group flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 transition-colors hover:border-ink"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted">
                    0{idx + 1}
                  </span>
                  <PortfolioIcon
                    name={trait.icon}
                    size={20}
                    className="text-muted transition-colors group-hover:text-ink"
                  />
                </div>
                <div className="mt-10">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    {trait.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-sans text-xl font-semibold tracking-tight text-ink">
                    {trait.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {trait.description}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        )}

        {/* Working Principles & Outside the Editor */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-hairline pt-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              {personalities.principlesTitle}
            </p>
            <ol className="mt-6 divide-y divide-hairline border-b border-hairline">
              {personalities.principles.map((principle) => (
                <li
                  key={principle.number}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs text-muted sm:col-span-1">
                    {principle.number}
                  </span>
                  <h3 className="font-sans text-lg font-semibold text-ink sm:col-span-5">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-6 text-muted sm:col-span-6">
                    {principle.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              {personalities.beyondWorkTitle}
            </p>
            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              {personalities.beyondWorkItems.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-4 text-sm leading-6 text-ink"
                >
                  <span className="font-mono text-[11px] text-muted mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
