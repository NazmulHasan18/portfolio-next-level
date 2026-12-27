"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Site-wide effects, mounted once in layout.tsx:
 *  - aurora backdrop (the colour that the glass surfaces blur)
 *  - cursor spotlight on every `.glass-card`
 *  - 3D tilt on every `[data-tilt]` element
 * One delegated listener, so filtered/new cards work without re-binding.
 */
export default function PremiumEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilted: HTMLElement | null = null;

    const reset = (el: HTMLElement) =>
      gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "elastic.out(1, 0.6)" });

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element;

      const card = target.closest<HTMLElement>(".glass-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      if (reduced) return;
      const el = target.closest<HTMLElement>("[data-tilt]");
      if (tilted && tilted !== el) reset(tilted);
      tilted = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const max = Number(el.dataset.tilt) || 6;
      gsap.to(el, {
        rotationY: ((e.clientX - r.left) / r.width - 0.5) * max * 2,
        rotationX: -((e.clientY - r.top) / r.height - 0.5) * max * 2,
        transformPerspective: 900,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      if (tilted) reset(tilted);
      tilted = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden className="aurora">
      <span />
      <span />
      <span />
    </div>
  );
}
