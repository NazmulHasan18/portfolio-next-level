"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, ArrowUpRight, Sparkles } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  experienceHistory,
  type ExperienceItem,
  formatExperiencePeriod,
  getExperienceYears,
  workExperience,
} from "@/data/experience";

const ExperienceScene = dynamic(() => import("@/components/three/ExperienceScene"), { ssr: false });

const currentExperience = workExperience[0];
const yearsExperience = getExperienceYears();

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [focusedItem, setFocusedItem] = useState<ExperienceItem>(currentExperience);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = gsap.utils.toArray<HTMLElement>("[data-experience-card]", section);
    const triggers = cards.map((card, index) =>
      ScrollTrigger.create({
        trigger: card,
        start: "center 56%",
        end: "center 44%",
        onEnter: () => setFocusedItem(experienceHistory[index]),
        onEnterBack: () => setFocusedItem(experienceHistory[index]),
      }),
    );

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.fromTo(
          "[data-experience-heading]",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-experience-heading]", start: "top 84%", once: true },
          },
        );

        const timeline = section.querySelector<HTMLElement>("[data-timeline-line]");
        if (timeline) {
          const draw = gsap.fromTo(timeline, { scaleY: 0 }, { scaleY: 1, ease: "none", paused: true });
          ScrollTrigger.create({
            trigger: "[data-timeline]",
            animation: draw,
            start: "top 68%",
            end: "bottom 78%",
            scrub: 0.8,
          });
        }

        const cards = gsap.utils.toArray<HTMLElement>("[data-experience-card]");
        gsap.set(cards, { autoAlpha: 0, y: 36, rotateX: 3, transformPerspective: 900 });
        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 86%",
            once: true,
            onEnter: () =>
              gsap.to(card, {
                autoAlpha: 1,
                y: 0,
                rotateX: 0,
                duration: 0.72,
                delay: index * 0.055,
                ease: "power3.out",
                clearProps: "transform",
              }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-focus-card]").forEach((card, index) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, x: 18 },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.65,
              delay: index * 0.09,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            },
          );
        });
      }, section);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="experience-section relative isolate scroll-mt-24 overflow-clip pb-24 pt-32 sm:pb-32 sm:pt-36"
    >
      <ExperienceScene />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-light-primary/20 to-transparent dark:via-dark-primary/25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-brand-violet/15 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <header
          data-experience-heading
          className="mb-12 flex flex-col gap-7 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-light-primary dark:bg-dark-primary" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-light-primary dark:text-dark-primary">
                Career history
              </span>
            </div>
            <h2 className="font-display text-4xl leading-tight text-light-text dark:text-gray-100 sm:text-5xl lg:text-6xl">
              Work &amp; education
            </h2>
          </div>

          <div className="flex items-center gap-3 border-l border-light-primary/25 pl-4 dark:border-dark-primary/30 sm:mb-1 sm:pl-5">
            <span className="font-display text-4xl leading-none text-light-primary dark:text-dark-primary">
              {yearsExperience}+
            </span>
            <span className="max-w-24 text-xs leading-relaxed text-light-text/55 dark:text-gray-400">
              years building software
            </span>
          </div>
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(17rem,0.8fr)] lg:items-start lg:gap-16">
          <div data-timeline className="relative order-1 lg:pb-[20vh]">
            <div
              data-timeline-line
              className="pointer-events-none absolute bottom-5 left-3.75 top-5 origin-top bg-linear-to-b from-light-primary/50 via-light-primary/20 to-transparent dark:from-dark-primary/60 dark:via-brand-violet/20 sm:left-4.75 lg:bottom-[20vh]"
              style={{ width: 1 }}
            />

            <div className="space-y-5">
              {experienceHistory.map((item, index) => {
                const isCurrent = item.type === "work" && item.id === currentExperience.id;
                const isActive = item.id === focusedItem.id;
                const Icon = item.type === "education" ? GraduationCap : BriefcaseBusiness;

                return (
                  <article key={item.id} className="group relative pl-10 sm:pl-12">
                    <span
                      className={`absolute left-0 top-6 z-10 flex size-8 items-center justify-center rounded-full border shadow-lg transition-all duration-500 group-hover:scale-110 sm:size-10 ${
                        isActive
                          ? "border-light-primary/45 bg-light-primary text-white shadow-light-primary/25 dark:border-dark-primary/50 dark:bg-dark-primary dark:text-dark-bg dark:shadow-dark-primary/25"
                          : "border-light-primary/20 bg-white text-light-primary shadow-light-primary/10 dark:border-white/10 dark:bg-dark-surface dark:text-dark-primary"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={1.8} />
                    </span>

                    <div
                      data-experience-card
                      className={`glass-card relative overflow-hidden rounded-2xl border p-5 transition-[border-color,box-shadow,transform,opacity] duration-500 sm:p-6 ${
                        isActive
                          ? "border-light-primary/30 bg-white/90! shadow-xl shadow-light-primary/10 hover:border-light-primary/50 dark:border-dark-primary/25 dark:bg-dark-surface/90! dark:shadow-dark-primary/5 dark:hover:border-dark-primary/50"
                          : "border-light-surface bg-white/80! hover:border-light-primary/40 dark:border-gray-700/60 dark:bg-dark-surface/80! dark:hover:border-dark-primary/30"
                      }`}
                    >
                      {isCurrent && (
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-cyan/80 to-brand-violet/50" />
                      )}

                      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-xl text-light-text dark:text-gray-100 sm:text-2xl">
                              {item.role}
                            </h3>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-light-primary/20 bg-light-primary/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-light-primary dark:border-dark-primary/20 dark:bg-dark-primary/10 dark:text-dark-primary">
                                <span className="size-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_currentColor]" />
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-light-primary dark:text-dark-primary">
                            {item.company}
                          </p>
                        </div>

                        <span className="w-fit shrink-0 rounded-lg border border-light-primary/10 bg-light-primary/5 px-3 py-1.5 font-mono text-[11px] text-light-text/60 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
                          {formatExperiencePeriod(item)}
                        </span>
                      </div>

                      <p className="max-w-3xl text-sm leading-7 text-light-text/70 dark:text-gray-300/75">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag, tagIndex) => (
                          <span
                            key={tag}
                            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-wide transition-colors ${
                              isCurrent && tagIndex > 3
                                ? "border-light-primary/20 bg-light-primary/8 text-light-primary dark:border-dark-primary/20 dark:bg-dark-primary/10 dark:text-dark-primary"
                                : "border-light-surface bg-light-surface/30 text-light-text/70 dark:border-white/9 dark:bg-white/4.5 dark:text-gray-300"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="sr-only">Experience entry {index + 1}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="relative order-2 lg:sticky lg:top-28 lg:self-start">
            <motion.div
              data-focus-card
              layout
              transition={{ layout: { duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] } }}
              className="glass-card relative w-full overflow-hidden rounded-3xl border border-light-primary/20 bg-white/90! p-6 shadow-xl shadow-light-primary/10 dark:border-white/10 dark:bg-dark-surface/85! dark:shadow-black/20 sm:p-7"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-brand-violet/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 size-56 rounded-full bg-dark-primary/10 blur-3xl" />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={focusedItem.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-light-text/45 dark:text-gray-400">
                      {focusedItem.type === "work" ? "Work history" : "Education"} · In view
                    </span>
                    <Sparkles className="size-4 text-brand-violet" strokeWidth={1.7} />
                  </div>

                  <p className="font-display text-2xl text-light-text transition-colors duration-300 dark:text-gray-100">
                    {focusedItem.role}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-light-text/75 dark:text-gray-300">
                    {focusedItem.company}
                  </p>
                  <div className="mt-5 flex items-center gap-2 font-mono text-[11px] text-light-primary dark:text-dark-primary">
                    <span className="size-1.5 rounded-full bg-brand-cyan shadow-[0_0_10px_currentColor]" />
                    {formatExperiencePeriod(focusedItem)}
                  </div>

                  <div className="my-6 h-px bg-linear-to-r from-light-primary/20 via-light-text/10 to-transparent dark:from-dark-primary/30 dark:via-white/10" />

                  <p className="mb-3 text-xs font-medium text-light-text/70 dark:text-gray-300">Overview</p>
                  <p className="text-sm leading-6 text-light-text/70 dark:text-gray-300/75">
                    {focusedItem.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {focusedItem.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-light-primary/20 bg-light-primary/8 px-3 py-1.5 text-xs font-medium text-light-text dark:border-dark-primary/20 dark:bg-dark-primary/10 dark:text-gray-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-light-primary transition-colors hover:text-brand-violet dark:text-dark-primary dark:hover:text-brand-cyan"
                  >
                    Get in touch
                    <ArrowUpRight className="size-4" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}
