"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Cursor variants used across the site. Add more here as needed — the
 * <CustomCursor /> component switches its visual treatment based on this.
 *
 *  - default    small dot + trailing ring (global default)
 *  - link       ring enlarges slightly (navbar links, footer links)
 *  - text       shrinks to a plain caret-like dot (form inputs, body text)
 *  - view       "View" badge over project cards
 *  - demo       "Live Demo" badge over live project links
 *  - github     "GitHub" badge over repo links
 */
export type CursorVariant = "default" | "link" | "text" | "view" | "demo" | "client" | "server" | "github";

interface CursorContextValue {
  variant: CursorVariant;
  setVariant: (variant: CursorVariant) => void;
  /** Convenience helpers so callers don't need to remember to reset on leave */
  onEnter: (variant: CursorVariant) => () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");

  const onEnter = useCallback((next: CursorVariant) => {
    setVariant(next);
    return () => setVariant("default");
  }, []);

  const value = useMemo(() => ({ variant, setVariant, onEnter }), [variant, onEnter]);

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursor must be used within a <CursorProvider>");
  }
  return ctx;
}

/**
 * Spread this onto any element to have it set the cursor variant on
 * hover and reset it on leave. Example:
 *
 *   <a {...cursorHover("demo")} href={project.liveUrl}>Live demo</a>
 */
export function useCursorHoverProps() {
  const { setVariant } = useCursor();
  return (variant: CursorVariant) => ({
    onMouseEnter: () => setVariant(variant),
    onMouseLeave: () => setVariant("default"),
  });
}
