"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInteractionsEnabled, useReducedMotion } from "@/hooks/useReducedMotion";

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
};

/**
 * Ambient background for Hero: two soft blurred gradient blobs that drift
 * slowly and nudge toward the cursor, plus a handful of floating particles.
 * Purely decorative (aria-hidden), sits behind Hero content with -z-10.
 *
 *   <section className="relative">
 *     <HeroBackground />
 *     <div className="relative z-10">...hero content...</div>
 *   </section>
 */
export function HeroBackground() {
  const interactionsEnabled = useInteractionsEnabled();
  const reducedMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 40, damping: 20 });
  const springY = useSpring(my, { stiffness: 40, damping: 20 });

  const blob1X = useTransform(springX, [-1, 1], [-24, 24]);
  const blob1Y = useTransform(springY, [-1, 1], [-16, 16]);
  const blob2X = useTransform(springX, [-1, 1], [20, -20]);
  const blob2Y = useTransform(springY, [-1, 1], [14, -14]);

  useEffect(() => {
    if (!interactionsEnabled) return;
    const handleMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [interactionsEnabled, mx, my]);

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.round(Math.random() * 100),
        top: Math.round(Math.random() * 100),
        size: 2 + Math.round(Math.random() * 3),
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 0.1,
      })),
    );
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Soft gradient blobs */}
      <motion.div
        className="absolute -left-24 -top-24 h-105 w-105 rounded-full bg-light-primary/20 blur-[110px] dark:bg-dark-primary/20"
        style={interactionsEnabled ? { x: blob1X, y: blob1Y } : undefined}
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-16 h-95 w-95 rounded-full bg-light-primary/15 blur-[100px] dark:bg-dark-primary/15"
        style={interactionsEnabled ? { x: blob2X, y: blob2Y } : undefined}
        animate={reducedMotion ? undefined : { scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Floating particles */}
      {!reducedMotion &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-light-primary/40 dark:bg-dark-primary/40"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
    </div>
  );
}
