"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CountUpProps {
  /** Target number, e.g. 40 for "40+ projects". */
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number; // seconds, approximate (spring-driven)
  className?: string;
  delay?: number;
  /** Decimal places to show, default 0. */
  decimals?: number;
}

/**
 * Use for Hero stats ("40+ Projects", "3+ Years Experience", etc).
 *
 *   <CountUp value={40} suffix="+" />
 */
export function CountUp({
  value,
  suffix = "",
  prefix = "",
  duration = 1.6,
  className,
  decimals = 0,
  delay = 0,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();

  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, {
    duration: duration * 1000,

    bounce: 0,
    delay: 100,
  } as never); // useSpring's duration option is supported via the "duration"-based spring config in Framer Motion 11+
  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      motionVal.set(value);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [isInView, motionVal, value, delay]);
  useEffect(() => {
    if (isInView) {
      motionVal.set(reducedMotion ? value : value);
    }
  }, [isInView, motionVal, value, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return; // skip animated ticking, land on final value instantly
    return spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
      }
    });
  }, [spring, prefix, suffix, decimals, reducedMotion]);

  return (
    <motion.span ref={ref} className={className}>
      {reducedMotion ? `${prefix}${value.toFixed(decimals)}${suffix}` : `${prefix}0${suffix}`}
    </motion.span>
  );
}
