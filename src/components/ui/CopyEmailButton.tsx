"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  className?: string;
}

export function CopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
  className = "",
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!ok) throw new Error("Copy failed");
      }
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2400);
  }, [email]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-cursor="COPY"
      aria-live="polite"
      className={`focus-ring inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-hairline px-6 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
        status === "copied"
          ? "border-ink bg-ink text-canvas"
          : "bg-transparent text-ink hover:border-ink hover:bg-surface"
      } ${className}`}
    >
      {status === "copied" ? (
        <>
          <Check size={16} aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : status === "error" ? (
        <span>Copy failed</span>
      ) : (
        <>
          <Copy size={16} aria-hidden="true" />
          <span>{copyLabel}</span>
        </>
      )}
    </button>
  );
}
