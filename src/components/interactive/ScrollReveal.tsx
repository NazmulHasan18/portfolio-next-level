"use client";

import { type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Direction = "up" | "down" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds, useful for hand-staggering a few items without a full StaggerContainer. */
  delay?: number;
  duration?: number;
  /** How much of the element must be visible before it triggers. 0–1. */
  amount?: number;
  /** Replay the animation every time it re-enters the viewport (default: once). */
  repeat?: boolean;
}

const DISTANCE = 32;

function offsetFor(direction: Direction) {
  switch (direction) {
    case "up":
      return { y: DISTANCE };
    case "down":
      return { y: -DISTANCE };
    case "left":
      return { x: DISTANCE };
    case "right":
      return { x: -DISTANCE };
  }
}

/** Fade up (default) / down / left / right — the workhorse reveal for section content. */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.6,
  amount = 0.25,
  repeat = false,
  direction = "up",
}: RevealProps & { direction?: Direction }) {
  const reducedMotion = useReducedMotion();
  const offset = offsetFor(direction);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: !repeat, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Plain fade, no positional movement — for calm sections like About. */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  amount = 0.25,
  repeat = false,
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: !repeat, amount }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Scale + fade — good for image reveals or the occasional emphasis element. */
export function ScaleIn({
  children,
  className,
  delay = 0,
  duration = 0.6,
  amount = 0.25,
  repeat = false,
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: !repeat, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger container: wrap a list (Services grid, Project grid, timeline
 * items, skill bars) and use <StaggerItem> for each child. Children reveal
 * in sequence as the container enters the viewport.
 *
 *   <StaggerContainer className="grid grid-cols-3 gap-6">
 *     {items.map((item) => (
 *       <StaggerItem key={item.id}><Card {...item} /></StaggerItem>
 *     ))}
 *   </StaggerContainer>
 */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

export function StaggerContainer({
  children,
  className,
  amount = 0.15,
  repeat = false,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  repeat?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !repeat, amount }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
