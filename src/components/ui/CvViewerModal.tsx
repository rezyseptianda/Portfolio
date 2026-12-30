"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

interface CvViewerContextValue {
  isOpen: boolean;
  openCvViewer: () => void;
  closeCvViewer: () => void;
}

const CvViewerContext = createContext<CvViewerContextValue>({
  isOpen: false,
  openCvViewer: () => {},
  closeCvViewer: () => {},
});

export function useCvViewer() {
  return useContext(CvViewerContext);
}

interface CvViewerProviderProps {
  cvPath: string;
  cvFileName: string;
  ownerName: string;
  children: ReactNode;
}

const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

export function CvViewerProvider({
  cvPath,
  cvFileName,
  ownerName,
  children,
}: CvViewerProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const { stop, start } = useSmoothScroll();

  const openCvViewer = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setIsOpen(true);
  }, []);

  const closeCvViewer = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Lock background scroll via Lenis while open, restore focus on close
  useEffect(() => {
    if (isOpen) {
      stop();
      return;
    }

    start();
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [isOpen, stop, start]);

  useEffect(() => {
    return () => {
      start();
    };
  }, [start]);

  const value = useMemo<CvViewerContextValue>(
    () => ({ isOpen, openCvViewer, closeCvViewer }),
    [isOpen, openCvViewer, closeCvViewer]
  );

  return (
    <CvViewerContext.Provider value={value}>
      {children}
      <CvViewerModal
        isOpen={isOpen}
        onClose={closeCvViewer}
        cvPath={cvPath}
        cvFileName={cvFileName}
        ownerName={ownerName}
      />
    </CvViewerContext.Provider>
  );
}

interface CvViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvPath: string;
  cvFileName: string;
  ownerName: string;
}

export function CvViewerModal({
  isOpen,
  onClose,
  cvPath,
  cvFileName,
  ownerName,
}: CvViewerModalProps) {
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const displayFileLabel = cvFileName.replace(/[-\s]+/g, "_").toUpperCase();

  useEffect(() => {
    if (!isOpen) return;

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          key="cv-viewer-root"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-viewer-title"
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 md:p-8"
        >
          {/* Frosted Glass Backdrop with Subtle Dot-Grid & Radial Glow */}
          <motion.div
            key="cv-viewer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.28,
              ease: MODAL_EASE,
            }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/35 backdrop-blur-md backdrop-saturate-150"
          >
            {/* Subtle dot-grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            {/* Soft radial glow behind modal frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.08), transparent 65%)",
              }}
            />
          </motion.div>

          {/* Window-Style PDF Frame */}
          <motion.div
            key="cv-viewer-frame"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 12 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.32,
              ease: MODAL_EASE,
            }}
            data-lenis-prevent
            className="relative z-10 flex h-[86vh] max-h-[860px] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#111111] shadow-[0_24px_80px_rgba(0,0,0,0.65)] will-change-transform"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#161616] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
                </div>
                <p
                  id="cv-viewer-title"
                  className="truncate font-mono text-[11px] tracking-wider text-neutral-300 uppercase sm:text-xs"
                >
                  {`CV_VIEWER // ${displayFileLabel}`}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <span className="hidden rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-widest text-neutral-300 sm:inline-flex">
                  RESUME
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV viewer"
                  className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* PDF Preview Area */}
            <div className="relative flex-1 overflow-hidden bg-[#1C1C1C]">
              <iframe
                src={`${cvPath}#view=FitH`}
                title={`${ownerName} CV Preview`}
                className="h-full w-full border-0"
              />
              <noscript>
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-neutral-300">
                  <p>PDF preview requires JavaScript or a supported PDF viewer.</p>
                  <a
                    href={cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#F5F5F5] px-4 py-2 font-medium text-[#0A0A0A]"
                  >
                    Open CV in New Tab
                  </a>
                </div>
              </noscript>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#161616] px-4 py-3 sm:px-5">
              <p className="hidden font-mono text-[11px] tracking-widest text-neutral-400 uppercase sm:block">
                {"CURRICULUM VITAE // PROFESSIONAL RESUME"}
              </p>

              <div className="flex w-full items-center justify-end gap-2.5 sm:w-auto">
                <a
                  href={cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-2 text-xs font-medium text-neutral-100 transition-colors hover:border-white hover:bg-white/10 sm:text-sm"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>
                <a
                  href={cvPath}
                  download={cvFileName}
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F5F5F5] px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-white sm:text-sm"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
