"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { useCvViewer } from "@/components/ui/CvViewerModal";
import { buildMailtoHref, isSafeExternalUrl } from "@/lib/portfolio";
import type { PortfolioData } from "@/types/portfolio";

interface ContactSectionProps {
  profile: PortfolioData["profile"];
  contact: PortfolioData["contact"];
}

export function ContactSection({ profile, contact }: ContactSectionProps) {
  const { openCvViewer } = useCvViewer();
  const mailtoHref = buildMailtoHref(
    profile.email,
    profile.emailSubject,
    profile.emailBody
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-canvas px-5 py-24 sm:px-8 md:px-14 md:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
          {contact.eyebrow}
        </p>

        <motion.h2
          id="contact-heading"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-[clamp(2.9rem,9.5vw,8.5rem)] leading-[0.88] font-normal tracking-[-0.02em] text-ink uppercase"
        >
          Let&apos;s work together
        </motion.h2>

        <p className="mt-8 max-w-[58ch] text-base leading-7 text-muted md:text-lg">
          {contact.description}
        </p>

        {/* Oversized Direct Email Link */}
        <div className="mt-12 border-y border-hairline py-8 md:py-10">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            {contact.emailCardLabel} · {contact.responseNote}
          </p>
          <a
            href={mailtoHref}
            data-cursor="EMAIL"
            className="focus-ring group mt-3 inline-flex max-w-full flex-wrap items-center gap-4 break-all font-sans text-[clamp(1.4rem,3.6vw,3rem)] font-semibold tracking-[-0.025em] text-ink"
          >
            <span className="border-b border-transparent transition-colors group-hover:border-ink">
              {profile.email}
            </span>
            <ArrowUpRight
              size={28}
              aria-hidden="true"
              className="shrink-0 text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
            />
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCvViewer}
              data-cursor="DOWNLOAD"
              className="focus-ring inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-7 font-mono text-xs font-semibold tracking-[0.14em] text-canvas uppercase transition-transform hover:scale-[1.03]"
            >
              <Download size={16} aria-hidden="true" />
              <span>{contact.downloadCvLabel}</span>
            </button>

            <CopyEmailButton
              email={profile.email}
              copyLabel={contact.copyEmailLabel}
              copiedLabel="COPIED"
            />

            <a
              href={mailtoHref}
              data-cursor="EMAIL"
              className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border border-hairline px-6 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink hover:bg-surface"
            >
              <span>{contact.directEmailLabel}</span>
            </a>
          </div>
        </div>

        {/* Social Links Row */}
        <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            {profile.socialLinks
              .filter((link) => isSafeExternalUrl(link.href))
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="focus-ring group inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
          </div>

          <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            {profile.location} · {profile.timezone}
          </p>
        </div>
      </div>
    </section>
  );
}
