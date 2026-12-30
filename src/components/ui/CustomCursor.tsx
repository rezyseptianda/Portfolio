"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, [data-cursor='interactive']";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [hiddenByRegion, setHiddenByRegion] = useState(false);

  const visibleRef = useRef(false);
  const hoverRef = useRef(false);
  const hiddenRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target as HTMLElement | null;
      const nextHidden = Boolean(
        target?.closest("[data-hide-cursor='true']")
      );
      if (nextHidden !== hiddenRef.current) {
        hiddenRef.current = nextHidden;
        setHiddenByRegion(nextHidden);
      }

      const nextHover = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (nextHover !== hoverRef.current) {
        hoverRef.current = nextHover;
        setHoveringInteractive(nextHover);
      }
    };

    const onLeaveWindow = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onEnterWindow = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("mouseenter", onEnterWindow);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("mouseenter", onEnterWindow);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[150] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
    >
      <motion.div
        animate={{
          opacity: visible && !hiddenByRegion ? 1 : 0,
          width: hiddenByRegion ? 4 : hoveringInteractive ? 34 : 10,
          height: hiddenByRegion ? 4 : hoveringInteractive ? 34 : 10,
          backgroundColor: hoveringInteractive
            ? "rgba(255,255,255,0)"
            : "rgba(255,255,255,1)",
          borderColor: hoveringInteractive
            ? "rgba(255,255,255,0.85)"
            : "rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-full border border-solid"
      />
    </motion.div>
  );
}
