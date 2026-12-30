"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [hiddenByRegion, setHiddenByRegion] = useState(false);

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
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setHoveringInteractive(false);
        setHiddenByRegion(false);
        return;
      }

      const hideCursorEl = target.closest("[data-hide-cursor='true']");
      setHiddenByRegion(Boolean(hideCursorEl));

      const interactiveEl = target.closest("a, button, [role='button']");
      setHoveringInteractive(Boolean(interactiveEl));
    };

    const onLeaveWindow = () => setVisible(false);
    const onEnterWindow = () => setVisible(true);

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
          scale: hiddenByRegion ? 0.2 : hoveringInteractive ? 2.2 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="h-2.5 w-2.5 rounded-full bg-pure-white"
      />
    </motion.div>
  );
}
