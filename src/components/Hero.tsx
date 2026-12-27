"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { gsap } from "@/lib/gsap";
import { MagneticButton } from "./interactive/MagneticButton";
import { CountUp } from "./interactive/CountUp";
import { getExperienceYears } from "@/data/experience";

const ServiceMesh = dynamic(() => import("./three/ServiceMesh"), { ssr: false });
const yearsExperience = getExperienceYears();

const stats = [
  { value: yearsExperience, suffix: "+", label: "Years Experience" },
  { value: 20, suffix: "+", label: "Projects Built" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
  { value: 10, suffix: "+", label: "Technologies Mastered" },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/NazmulHasan18", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/nazmul-hasan-shanto-a67041182/", label: "LinkedIn" },
  { icon: FaFacebook, href: "https://www.facebook.com/smnazmul.hasan.1829", label: "Facebook" },
];

const roles = [
  "Full Stack Developer",
  2000,
  "Next.js Developer",
  2000,
  "React Developer",
  2000,
  "Product Engineer",
  2000,
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from("[data-char]", { yPercent: 115, rotate: 6, duration: 1.1, stagger: 0.04 }, 0.15)
        .from("[data-rise]", { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.5)
        .from(
          "[data-portrait]",
          { autoAlpha: 0, y: 60, rotationY: -28, transformPerspective: 1000, duration: 1.4 },
          0.35,
        )
        .from("[data-chip]", { autoAlpha: 0, scale: 0.7, duration: 0.8, ease: "back.out(1.8)" }, 1.1)
        .from("[data-stats]", { autoAlpha: 0, y: 40, duration: 0.9 }, 0.9);

      // content drifts at different speeds as the hero leaves the screen
      const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to("[data-drift='copy']", { yPercent: -14, autoAlpha: 0.25, ease: "none", scrollTrigger });
      gsap.to("[data-drift='visual']", { yPercent: 10, ease: "none", scrollTrigger });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="hero" className="relative isolate min-h-screen flex items-center overflow-hidden">
      <ServiceMesh anchor={portrait} />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-12 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-20 lg:gap-12 items-center">
          <div data-drift="copy">
            <p
              data-rise
              className="glass-card inline-flex items-center gap-2.5 rounded-full! px-4 py-2 text-sm font-medium text-light-text dark:text-gray-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available for new projects
            </p>

            <p data-rise className="mt-8 mb-2 text-base text-light-text/70 dark:text-gray-400">
              Hey, I&apos;m
            </p>

            <h1
              aria-label="Nazmul Hasan"
              className="font-display text-6xl sm:text-7xl xl:text-8xl leading-[1.02] mb-5"
            >
              {["Nazmul", "Hasan"].map((word) => (
                <span key={word} aria-hidden className="block overflow-hidden pb-2">
                  {word.split("").map((char, i) => (
                    <span
                      key={i}
                      data-char
                      className="inline-block bg-linear-to-b from-light-primary to-light-text bg-clip-text text-transparent dark:from-white dark:to-dark-highlight"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <div
              data-rise
              className="text-xl sm:text-2xl font-semibold text-light-primary dark:text-brand-cyan mb-5 min-h-8"
            >
              <TypeAnimation sequence={roles} speed={50} repeat={Infinity} cursor={true} />
            </div>

            <p
              data-rise
              className="text-base text-light-text/70 dark:text-dark-muted max-w-md mb-9 leading-relaxed"
            >
              I build full-stack SaaS products across frontend workflows, integrations, backend APIs, database
              performance, and security.
            </p>

            <div data-rise className="flex flex-wrap gap-3 mb-9">
              <MagneticButton
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full bg-linear-to-r from-light-primary to-light-primary-hover px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-light-primary/30 dark:from-dark-primary dark:to-brand-violet dark:text-dark-bg dark:shadow-dark-primary/25"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="https://drive.google.com/file/d/1GtOFp7Jg7yP4Aee57Nu5ESmY8jxhEY7_/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-full! px-7 py-3.5 text-sm font-semibold text-light-text dark:text-gray-200"
              >
                <Download className="w-4 h-4" />
                Download CV
              </MagneticButton>
            </div>

            <div data-rise className="flex gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass-card flex h-11 w-11 items-center justify-center rounded-full! text-light-text/70 transition-transform hover:-translate-y-1 hover:text-light-primary dark:text-dark-muted dark:hover:text-white"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div data-drift="visual" className="flex justify-center">
            <div ref={portrait} className="relative w-[min(78vw,410px)]">
              <div data-portrait>
                <div data-tilt="9" className="glass-card rounded-4xl! p-3">
                  <div className="relative aspect-[1.05/1] overflow-hidden rounded-[1.4rem]">
                    <Image
                      src="/hero-developers.png"
                      alt="Nazmul Hasan"
                      fill
                      priority
                      sizes="(max-width: 640px) 78vw, 410px"
                      className="object-cover object-center"
                    />
                    <div className="portrait-sheen" />
                  </div>
                </div>
              </div>
              <div
                data-chip
                className="glass-card absolute! -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-3 text-center"
              >
                <p className="text-sm font-semibold text-light-text dark:text-white">Full Stack Engineer</p>
                <p className="text-xs text-light-text/70 dark:text-dark-muted">
                  {yearsExperience}+ years of experience
                </p>
              </div>
            </div>
          </div>
        </div>

        <dl data-stats className="glass-card mt-20 grid grid-cols-2 gap-y-6 px-4 py-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center text-center">
              <dt className="mt-1 text-sm text-light-text/70 dark:text-dark-muted">{stat.label}</dt>
              <dd className="font-display text-4xl text-light-text dark:text-white">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
