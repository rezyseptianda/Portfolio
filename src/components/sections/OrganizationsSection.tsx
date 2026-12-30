"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import type { PortfolioData } from "@/types/portfolio";

interface OrganizationsSectionProps {
  organizations: PortfolioData["organizations"];
}

export function OrganizationsSection({
  organizations,
}: OrganizationsSectionProps) {
  return (
    <section
      id="organizations"
      aria-labelledby="organizations-heading"
      className="border-t border-hairline bg-canvas px-5 py-20 sm:px-8 md:px-14 md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end md:pb-16">
          <div className="max-w-[740px]">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
              {organizations.eyebrow}
            </p>
            <h2
              id="organizations-heading"
              className="mt-4 font-sans text-[clamp(2rem,4vw,3.4rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink"
            >
              {organizations.title}
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-6 text-muted md:text-base">
            {organizations.description}
          </p>
        </div>

        {organizations.items.length === 0 ? (
          <div className="border-y border-hairline py-12 text-center font-mono text-xs text-muted uppercase">
            {organizations.emptyMessage}
          </div>
        ) : (
          <ol className="divide-y divide-hairline border-y border-hairline">
            {organizations.items.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-start md:py-11"
              >
                <span className="font-display text-5xl leading-none text-hairline md:col-span-2 md:text-6xl">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className="md:col-span-4">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {item.organization} — {item.role}
                  </p>
                </div>

                <div className="space-y-4 md:col-span-6">
                  <p className="max-w-[60ch] text-base leading-7 text-muted">
                    {item.summary}
                  </p>
                  {item.highlights.length > 0 ? (
                    <ul className="space-y-2 text-sm leading-6 text-ink">
                      {item.highlights.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex gap-3">
                          <span aria-hidden="true" className="font-mono text-muted">
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.tools.length > 0 ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.tools.map((tool) => (
                        <Badge key={tool}>{tool}</Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
