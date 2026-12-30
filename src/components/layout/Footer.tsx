import type { PortfolioData } from "@/types/portfolio";

interface FooterProps {
  footer: PortfolioData["footer"];
  domain: string;
}

export function Footer({ footer, domain }: FooterProps) {
  const year = new Date().getFullYear();
  const displayDomain = domain.replace(/^https?:\/\//, "").replace(/\/+$/, "");

  return (
    <footer className="border-t border-hairline bg-canvas px-5 py-8 sm:px-8 md:px-14">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
          © {year} {footer.copyrightHolder} — {displayDomain}
        </p>
        <p className="font-mono text-[11px] tracking-[0.08em] text-muted">
          {footer.note}
        </p>
      </div>
    </footer>
  );
}
