"use client";

import { useState, type ReactNode, type ElementType, type ComponentPropsWithoutRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

interface RippleSpot {
  id: number;
  x: number;
  y: number;
  size: number;
}

let idCounter = 0;

interface MagneticButtonProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Magnetic pull distance in px. Set 0 to disable magnetism (e.g. small icon links). */
  strength?: number;
  href?: string;
  onClick?: () => void;
  [key: string]: unknown;
}

/**
 * Use for primary CTAs (Hero buttons, "Hire Me", back-to-top, footer socials).
 * Wraps any element (button/a via `as`) with:
 *   - magnetic pull toward the cursor
 *   - press-down scale
 *   - ripple emanating from the click point
 *
 * Example:
 *   <MagneticButton as="a" href="#contact" className="btn-primary">
 *     Let's talk
 *   </MagneticButton>
 */
export function MagneticButton({
  children,
  as = "button",
  className,
  strength = 14,
  ...props
}: MagneticButtonProps) {
  const magnetic = useMagnetic<HTMLElement>({ strength });
  const [ripples, setRipples] = useState<RippleSpot[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.8;
    const id = idCounter++;
    setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);

    (props.onClick as (() => void) | undefined)?.();
  };

  const MotionTag = motion(as as ElementType);

  return (
    <MotionTag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={magnetic.ref as any}
      className={cn("relative isolate overflow-hidden select-none will-change-transform", className)}
      style={{ x: magnetic.x, y: magnetic.y }}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      onClick={handleClick}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/30 dark:bg-white/20"
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </MotionTag>
  );
}
