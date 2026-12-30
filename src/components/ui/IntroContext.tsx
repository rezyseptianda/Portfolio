"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const INTRO_STORAGE_KEY = "rezy_intro_played";

export type IntroPhase = "checking" | "playing" | "reveal" | "done";

interface IntroContextValue {
  /** Current lifecycle phase of the intro preloader */
  introPhase: IntroPhase;
  /** True while the preloader should cover the viewport */
  showPreloader: boolean;
  /** True when the Hero letter reveal should animate into view (or stay visible) */
  isIntroDone: boolean;
  /** True while the preloader is actively running its fill/zoom sequence */
  isPlaying: boolean;
  /** Trigger Hero letter reveal near the end of Phase 2 zoom-in */
  triggerHeroReveal: () => void;
  /** Mark preloader finished, persist in sessionStorage, and unmount overlay */
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introPhase: "done",
  showPreloader: false,
  isIntroDone: true,
  isPlaying: false,
  triggerHeroReveal: () => {},
  completeIntro: () => {},
});

export function useIntro() {
  return useContext(IntroContext);
}

interface IntroProviderProps {
  children: ReactNode;
}

export function IntroProvider({ children }: IntroProviderProps) {
  // SSR-safe default: overlay starts visible to avoid first-visit Hero flash,
  // while Hero DOM text stays rendered at opacity:1 for crawlers/SEO.
  const [introPhase, setIntroPhase] = useState<IntroPhase>("checking");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (prefersReduced || alreadyPlayed) {
      setIntroPhase("done");
      return;
    }

    setIntroPhase("playing");
  }, []);

  const triggerHeroReveal = useCallback(() => {
    setIntroPhase("reveal");
  }, []);

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
    setIntroPhase("done");
  }, []);

  const value = useMemo<IntroContextValue>(
    () => ({
      introPhase,
      showPreloader: introPhase !== "done",
      isIntroDone: introPhase === "reveal" || introPhase === "done",
      isPlaying: introPhase === "playing" || introPhase === "reveal",
      triggerHeroReveal,
      completeIntro,
    }),
    [introPhase, triggerHeroReveal, completeIntro]
  );

  return (
    <IntroContext.Provider value={value}>{children}</IntroContext.Provider>
  );
}
