"use client";

import { Code2, Server, Globe, Database, Zap, Network } from "lucide-react";
import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";

const services = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Building scalable end-to-end web applications using Next.js, React, Node.js, and MongoDB.",
  },
  {
    icon: Globe,
    title: "Frontend Engineering",
    description:
      "Crafting responsive, high-performance, and visually engaging user interfaces with modern UI practices.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Designing robust server-side logic, authentication systems, and scalable architecture using Node.js and Express.",
  },
  {
    icon: Network,
    title: "REST API Development",
    description:
      "Creating secure, well-structured, and scalable RESTful APIs with proper validation, authentication, and documentation.",
  },
  {
    icon: Database,
    title: "Database Design",
    description:
      "Designing efficient and scalable database schemas with MongoDB and optimized query performance.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Enhancing application speed, SEO, and performance through best practices like caching and lazy loading.",
  },
];

function ServiceCell({ service, index }: { service: (typeof services)[0]; index: number }) {
  return (
    <article
      data-service
      className={`group border-b border-light-primary/15 py-6 dark:border-white/10 sm:py-8 ${
        index % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8"
      } ${index >= services.length - 2 ? "md:border-b-0" : ""} ${
        index === services.length - 1 ? "border-b-0" : ""
      }`}
    >
      <div className="grid grid-cols-[3.25rem_1fr] gap-4 sm:grid-cols-[4.5rem_1fr] sm:gap-5">
        <span
          aria-hidden="true"
          className="pt-0.5 font-display text-3xl italic leading-none text-light-primary/55 dark:text-dark-primary/45 sm:text-4xl"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <div className="mb-3 flex items-center gap-3">
            <service.icon
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-light-primary dark:text-brand-cyan"
              strokeWidth={1.6}
            />
            <h3 className="font-display text-xl leading-tight text-light-text dark:text-dark-text sm:text-2xl">
              {service.title}
            </h3>
          </div>
          <p className="max-w-xl font-body text-sm leading-relaxed text-light-text/65 dark:text-dark-muted sm:text-[15px]">
            {service.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Bring the service entries into view as the section enters the viewport.
      gsap.from("[data-service]", {
        y: 32,
        autoAlpha: 0,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 55%", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="services-title" className="relative py-20 sm:py-24">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-3 sm:mb-10">
          <span className="h-px w-10 bg-light-primary dark:bg-dark-primary" />
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-light-primary/70 dark:text-dark-muted">
            Services / 06
          </p>
        </div>
        <h2
          id="services-title"
          className="mb-8 font-display text-4xl text-light-text dark:text-dark-text sm:mb-12 sm:text-5xl"
        >
          What I build
        </h2>

        <div className="grid md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCell key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
