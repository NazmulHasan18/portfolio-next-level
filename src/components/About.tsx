"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { formatExperiencePeriod, getExperienceYears, workExperience } from "@/data/experience";

const AboutScene = dynamic(() => import("./three/AboutScene"), { ssr: false });

const skillGroups = [
  {
    number: "01",
    title: "Product engineering",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "REST APIs", "MongoDB", "PostgreSQL"],
  },
  {
    number: "02",
    title: "DevOps and cloud",
    skills: ["AWS", "Docker", "CI/CD", "GitHub", "Vercel", "EasyPanel"],
  },
  {
    number: "03",
    title: "AI engineering",
    skills: ["RAG", "LLM integration", "LangChain", "AI workflows"],
  },
  {
    number: "04",
    title: "Agentic engineering",
    skills: ["LangGraph", "Tool calling", "Workflow orchestration", "RabbitMQ", "Redis"],
  },
];

const yearsExperience = getExperienceYears();
const currentRole = workExperience[0];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.fromTo(
          "[data-about-intro]",
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 76%", once: true },
          },
        );

        gsap.fromTo(
          "[data-about-skill]",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: "[data-about-skills]", start: "top 82%", once: true },
          },
        );
      }, section);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-light-primary/20 to-transparent dark:via-dark-primary/25" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mb-10 sm:mb-14">
          <div data-about-intro className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-light-primary dark:bg-dark-primary" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-light-primary dark:text-dark-primary">
              About / Profile
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
            <h2
              data-about-intro
              id="about-title"
              className="max-w-3xl font-display text-4xl leading-[1.04] text-light-text dark:text-gray-100 sm:text-6xl lg:text-7xl"
            >
              Software, built <span className="italic text-light-primary/55 dark:text-dark-primary/60">end to end.</span>
            </h2>
            <p data-about-intro className="max-w-lg pb-1 text-sm leading-7 text-light-text/65 dark:text-dark-muted sm:text-base">
              I&apos;m a full stack engineer with {yearsExperience}+ years of experience. I build SaaS features across
              product interfaces, backend services, cloud deployment, and AI workflows.
            </p>
          </div>
        </header>

        <div className="grid overflow-hidden rounded-2xl border border-light-primary/15 bg-white/45 dark:border-white/10 dark:bg-white/[0.025] lg:grid-cols-[1fr_0.82fr]">
          <div className="relative flex min-h-[19rem] flex-col justify-between overflow-hidden p-6 sm:min-h-[23rem] sm:p-9 lg:p-10">
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-light-primary/[0.045] via-transparent to-transparent dark:from-dark-primary/[0.07]" />
            <div data-about-intro className="relative z-10 max-w-lg">
              <p className="text-base leading-8 text-light-text/75 dark:text-gray-300 sm:text-lg">
                I work across the product lifecycle. I build interfaces, APIs, data flows, and internal tools, then
                help ship and maintain them.
              </p>
              <p className="mt-4 text-sm leading-7 text-light-text/60 dark:text-dark-muted">
                My current work includes AI-assisted candidate sourcing, outreach automation, interview scheduling,
                and ATS integrations.
              </p>
            </div>

            <div data-about-intro className="relative z-10 mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-light-primary/15 pt-5 dark:border-white/10">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness className="size-4 text-light-primary dark:text-dark-primary" strokeWidth={1.7} />
                <div>
                  <p className="font-display text-lg text-light-text dark:text-gray-100">{currentRole.role}</p>
                  <p className="mt-0.5 text-xs text-light-text/55 dark:text-dark-muted">
                    {currentRole.company} · {formatExperiencePeriod(currentRole)}
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-2 border-l border-light-primary/20 pl-4 dark:border-white/10">
                <span className="font-display text-3xl text-light-text dark:text-gray-100">{yearsExperience}+</span>
                <span className="max-w-16 text-[10px] uppercase leading-4 tracking-wider text-light-text/50 dark:text-dark-muted">
                  years in software
                </span>
              </div>
            </div>
          </div>

          <div className="relative min-h-[19rem] border-t border-light-primary/15 bg-[#171512] dark:border-white/10 sm:min-h-[23rem] lg:border-l lg:border-t-0">
            <AboutScene />
            <div className="pointer-events-none absolute inset-0 bg-radial-[at_50%_50%] from-transparent via-transparent to-[#171512]/50" />
            <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#e8dfd2]/65 sm:left-7 sm:top-7">
              <span className="size-1.5 rounded-full bg-[#d8c7a8] shadow-[0_0_12px_#d8c7a8]" />
              Systems in motion
            </div>
            <div className="pointer-events-none absolute bottom-5 left-5 z-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#e8dfd2]/50 sm:bottom-7 sm:left-7">
              Product <span className="text-[#d8c7a8]/70">/</span> Platform <span className="text-[#d8c7a8]/70">/</span> AI
            </div>
          </div>
        </div>

        <div data-about-skills className="mt-12 sm:mt-16">
          <div className="mb-5 flex items-end justify-between border-b border-light-primary/15 pb-3 dark:border-white/10">
            <div>
              <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-light-text/45 dark:text-dark-muted">
                Skills and tools
              </p>
              <h3 className="font-display text-2xl text-light-text dark:text-gray-100 sm:text-3xl">What I use to ship</h3>
            </div>
            <ArrowUpRight aria-hidden="true" className="mb-1 size-4 text-light-primary/50 dark:text-dark-primary/60" />
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group) => (
              <article
                data-about-skill
                key={group.number}
                className="border-b border-light-primary/15 py-5 first:md:pr-7 md:border-r md:px-7 md:even:border-r-0 xl:border-b-0 xl:px-5 xl:first:pl-0 xl:even:border-r xl:last:border-r-0 xl:last:pr-0 dark:border-white/10"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-display text-xl italic text-light-primary/45 dark:text-dark-primary/45">{group.number}</span>
                  <h4 className="font-display text-lg text-light-text dark:text-gray-100">{group.title}</h4>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-light-primary/15 px-2.5 py-1 font-mono text-[10px] text-light-text/65 dark:border-white/10 dark:text-gray-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
