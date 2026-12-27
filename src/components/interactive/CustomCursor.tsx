"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useCursor } from "@/hooks/useCursor";
import { useInteractionsEnabled } from "@/hooks/useReducedMotion";

/**
 * Drop-in replacement for the old <CursorGlow />. Mount this once in
 * layout.tsx, inside a <CursorProvider>:
 *
 *   <CursorProvider>
 *     <CustomCursor />
 *     {children}
 *   </CursorProvider>
 *
 * Sections opt into variants via useCursor()/useCursorHoverProps() — see
 * useCursor.tsx for the API. This component only handles rendering.
 */

const BADGE_LABEL: Record<string, string> = {
  view: "View",
  demo: "Live Demo",
  github: "GitHub",
  client: "Client Code",
  server: "Server Code",
};

let rippleId = 0;

export function CustomCursor() {
  const { variant } = useCursor();
  const enabled = useInteractionsEnabled();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const isDown = useRef(false);

  // Raw pointer position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Dot follows tightly, ring trails with a softer spring for a "drag" feel
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 60, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 60, mass: 0.2 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const down = (e: MouseEvent) => {
      isDown.current = true;
      const id = rippleId++;
      setRipples((r) => [...r, { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((r) => r.filter((ripple) => ripple.id !== id));
      }, 600);
    };
    const up = () => {
      isDown.current = false;
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isBadge =
    variant === "view" ||
    variant === "demo" ||
    variant === "client" ||
    variant === "server" ||
    variant === "github";
  const ringScale = isBadge ? 0 : variant === "link" ? 1.6 : variant === "text" ? 0.4 : 1;
  const dotScale = isBadge ? 0 : variant === "text" ? 0 : 1;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-9999 rounded-full border border-current mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 36,
          height: 36,
          color: "#ffffff",
        }}
        animate={{ scale: ringScale, opacity: ringScale === 0 ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />

      {/* Center dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-9999 rounded-full bg-current mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: 8,
          height: 8,
          color: "#ffffff",
        }}
        animate={{ scale: dotScale }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />

      {/* Variant badge ("View" / "Live Demo" / "GitHub") */}
      <AnimatePresence>
        {isBadge && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-9999 flex items-center justify-center whitespace-nowrap rounded-full bg-(--cursor-badge-bg,#1769D2) px-4 py-2 text-xs font-medium text-white shadow-lg dark:bg-(--cursor-badge-bg-dark,#168BFF)"
            style={{
              x: ringX,
              y: ringY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
          >
            {BADGE_LABEL[variant]}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click ripples */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-9998 rounded-full border border-(--cursor-badge-bg,#1769D2) dark:border-(--cursor-badge-bg-dark,#168BFF)"
            style={{
              left: r.x,
              top: r.y,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ width: 8, height: 8, opacity: 0.6 }}
            animate={{ width: 60, height: 60, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}

/**
 * Optional: hides the native cursor site-wide. Add `cursor-none` to <body>
 * in layout.tsx conditionally (only on non-touch, since we return null
 * above on touch — don't hide the native cursor unconditionally in CSS,
 * or touch users lose tap feedback on some browsers).
 */
