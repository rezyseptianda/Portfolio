"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";

interface MagneticElementProps {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
  className?: string;
}

function clamp(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

export function MagneticElement({
  children,
  strength = 0.2,
  maxOffset = 10,
  stiffness = 260,
  damping = 20,
  mass = 0.35,
  className = "",
}: MagneticElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness, damping, mass });
  const springY = useSpring(rawY, { stiffness, damping, mass });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = clamp((event.clientX - centerX) * strength, maxOffset);
    const offsetY = clamp((event.clientY - centerY) * strength, maxOffset);

    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
