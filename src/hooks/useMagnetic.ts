"use client";

import { useRef } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { useInteractionsEnabled } from "./useReducedMotion";

interface UseMagneticOptions {
  /** How far the element can travel toward the cursor, in px. Default 16. */
  strength?: number;
  /** Spring stiffness/damping for the return-to-rest feel. */
  stiffness?: number;
  damping?: number;
}

interface UseMagneticResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onMouseMove: (e: React.MouseEvent<T>) => void;
  onMouseLeave: () => void;
}

/**
 * Magnetic hover: the element eases toward the cursor while the pointer is
 * within its bounds, and springs back to rest on leave.
 *
 * Usage:
 *   const magnetic = useMagnetic<HTMLButtonElement>({ strength: 20 });
 *   <motion.button
 *     ref={magnetic.ref}
 *     style={{ x: magnetic.x, y: magnetic.y }}
 *     onMouseMove={magnetic.onMouseMove}
 *     onMouseLeave={magnetic.onMouseLeave}
 *   >
 *     Hire me
 *   </motion.button>
 */
export function useMagnetic<T extends HTMLElement>(options: UseMagneticOptions = {}): UseMagneticResult<T> {
  const { strength = 16, stiffness = 150, damping = 15 } = options;
  const ref = useRef<T>(null);
  const enabled = useInteractionsEnabled();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness, damping, mass: 0.4 });
  const y = useSpring(rawY, { stiffness, damping, mass: 0.4 });

  const onMouseMove = (e: React.MouseEvent<T>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    rawX.set((relX / (rect.width / 2)) * strength);
    rawY.set((relY / (rect.height / 2)) * strength);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { ref, x, y, onMouseMove, onMouseLeave };
}
