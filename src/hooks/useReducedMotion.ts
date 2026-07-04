"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the user's `prefers-reduced-motion` OS setting live (updates if they
 * change it mid-session, e.g. via System Settings while the tab is open).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  return reduced;
}

/**
 * True on devices whose primary input is touch (phones/tablets). Used to
 * disable cursor-following / hover-only effects that don't make sense there.
 */
export function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    setIsTouch(query.matches);

    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  return isTouch;
}

/**
 * Combined guard: true when cursor-follow / pointer-driven interactions
 * should be skipped entirely (reduced motion OR touch OR SSR-not-yet-mounted).
 */
export function useInteractionsEnabled(): boolean {
  const reduced = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return mounted && !reduced && !isTouch;
}
