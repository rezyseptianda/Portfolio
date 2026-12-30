import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-hairline px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-muted uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}
