"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, Eye, X, Globe, Server, Code } from "lucide-react";
import Image from "next/image";
import { useCursorHoverProps } from "@/hooks/useCursor";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import ProjectsBackground from "./interactive/ProjectsBackground";

const categories = ["All", "Full Stack", "Frontend"];

const projects = [
  {
    id: 6,
    title: "PulseDesk — AI Support Chat",
    image: "/projects/pulsedesk.png",
    description:
      "An embeddable customer-support platform that answers common questions from a company’s own knowledge base and routes conversations to a live agent when it needs a human. PulseDesk brings the customer chat widget, team inbox, and company dashboard together in one multi-tenant product.",
    category: "Full Stack",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "Redis",
      "Embeddable Widget",
    ],
    color: "from-indigo-500/20 to-light-surface",
    darkColor: "dark:from-indigo-500/10 dark:to-gray-800",
    accent: "#4F46E5",
    year: "2026",
    liveUrl: "https://pulsedesk-jet.vercel.app/",
    clientUrl: "https://github.com/NazmulHasan18/pulsedesk",
    serverUrl: "https://github.com/NazmulHasan18/pulsedesk-backend",
    widgetUrl: "https://github.com/NazmulHasan18/pulsedesk-widget",
    features: [
      "Embeddable support chat installed on a customer site with a single script tag.",
      "AI answers grounded in each company’s FAQ knowledge base, with conversations handed off to agents when no confident answer is available.",
      "Real-time customer and agent messaging, agent presence, and a shared conversation inbox.",
      "Company dashboard for widget branding, knowledge base management, and support operations.",
      "Multi-tenant data model scopes each company’s widget, agents, FAQs, and conversations.",
      "Separate repositories for the Next.js app, Express API, and lightweight embeddable widget.",
    ],
  },
  {
    id: 5,
    title: "MediBridge - Unified Healthcare Platform",
    image: "/projects/medibridge-patients.png",
    description:
      "MediBridge is a healthcare appointment and care-management web app focused on connecting patients with doctors and simplifying the booking experience. It combines a public-facing medical website with role-based dashboards for patients, doctors, and administrators.",
    category: "Full Stack",
    tags: [
      "Next.js",
      "Role-based Access Control",
      "TanStack Query",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT Authentication",
      "bcryptjs",
      "Zod Validation",
      "Cloudinary",
      "Redis",
      "RabbitMQ",
    ],
    color: "from-blue-500/20 to-light-surface",
    darkColor: "dark:from-blue-500/10 dark:to-gray-800",
    accent: "#1769D2",
    year: "2025",
    liveUrl: "https://medibridge-patient.vercel.app",
    clientUrl: "https://github.com/NazmulHasan18/medibridge-patient",
    serverUrl: "https://github.com/NazmulHasan18/medibridge-api",
    widgetUrl: null,
    features: [
      "Unified role-based system supporting Patient, Doctor, and Admin dashboards with secure access control.",
      "JWT-based authentication with bcryptjs for secure password hashing and session handling.",
      "Structured backend built with Express.js and PostgreSQL using Prisma ORM for database management.",
      "Input validation and schema enforcement using Zod for safer API handling.",
      "Cloudinary integration for image upload and media management.",
      "Redis caching implemented to optimize performance and reduce database load.",
      "RabbitMQ-based architecture prepared for background jobs and scalable asynchronous processing.",
      "Appointment booking, user registration, and role-based navigation system.",
      "AI assistant widget support for appointment-related interactions.",
    ],
  },
  {
    id: 1,
    title: "Translingua Institute",
    image: "https://i.ibb.co/HpFTRjf/Translingua.jpg",
    description:
      "A full-stack language learning platform designed for students who want to enroll in online summer camp classes from anywhere. The platform offers a polished experience with secure authentication, role-based dashboards, and smooth payment flow for course enrollment.",
    category: "Full Stack",
    tags: ["React", "Node.js", "Stripe", "Firebase", "Express.js", "MongoDB"],
    color: "from-light-primary/20 to-light-surface",
    darkColor: "dark:from-dark-primary/10 dark:to-gray-800",
    accent: "#1769D2",
    year: "2024",
    liveUrl: "https://translingua-institute.web.app/",
    clientUrl: "https://github.com/NazmulHasan18/Translingua-client",
    serverUrl: "https://github.com/NazmulHasan18/Translingua-server",
    widgetUrl: null,
    features: [
      "Stripe-based payment system for course enrollment with secure transaction handling.",
      "JWT authentication to protect routes and verify authorized users.",
      "Role-based access for Admin, Instructor, and Student users.",
      "Dedicated dashboards with different interfaces and permissions for each role.",
      "Responsive UI with modern styling and smooth user experience across devices.",
      "Server-side data handling for managing users, classes, and enrollment records.",
    ],
  },
  {
    id: 2,
    title: "Taste Haven",
    image: "https://i.ibb.co/ngjhQHB/Taste-haven.jpg",
    description:
      "A visually rich restaurant website focused on Bangladeshi cuisine, where visitors can explore chef profiles, discover recipes, and enjoy a modern browsing experience. The project combines a attractive UI with practical features like authentication and favorites.",
    category: "Full Stack",
    tags: ["React", "Firebase", "Node.js", "MongoDB"],
    color: "from-emerald-500/20 to-light-surface",
    darkColor: "dark:from-emerald-500/10 dark:to-gray-800",
    accent: "#10B981",
    year: "2024",
    liveUrl: "https://taste-haven-auth.web.app/",
    clientUrl: "https://github.com/NazmulHasan18/taste-haven-client",
    serverUrl: "https://github.com/NazmulHasan18/taste-haven-server",
    widgetUrl: null,
    features: [
      "Beautiful homepage layout with banner, restaurant sections, and engaging visuals.",
      "Chef details page showcasing individual chef profiles and signature recipes.",
      "Favorite recipes feature so users can save dishes they love.",
      "Firebase authentication with email, Google, and GitHub sign-in options.",
      "Responsive design optimized for both mobile and desktop screens.",
      "Blog section with informative content and project-related answers.",
    ],
  },
  {
    id: 3,
    title: "Tiny Driver Toy",
    image: "https://i.ibb.co/tDQhBk8/Tiny-Driver-Toy.jpg",
    description:
      "A playful toy car marketplace where users can browse a wide collection of miniature vehicles, explore categories, and read product reviews. The site offers an interactive shopping experience with a clean design and user-focused features.",
    category: "Full Stack",
    tags: ["React", "Firebase", "Express.js", "JWT", "Node.js", "MongoDB"],
    color: "from-amber-500/20 to-light-surface",
    darkColor: "dark:from-amber-500/10 dark:to-gray-800",
    accent: "#F59E0B",
    year: "2023",
    liveUrl: "https://tiny-driver-toy.web.app/",
    clientUrl: "https://github.com/NazmulHasan18/tiny-driver-toy-client",
    serverUrl: "https://github.com/NazmulHasan18/Tiny-driver-toy-server",
    widgetUrl: null,
    features: [
      "Responsive toy gallery with category-based browsing and product search.",
      "Featured products section to highlight popular toy cars.",
      "User reviews system for sharing feedback and helping other buyers.",
      "Wishlist support for saving favorite toys for later.",
      "Firebase authentication for secure user registration and login.",
      "Modern UI with smooth animations and mobile-friendly layout.",
    ],
  },
  // {
  //   id: 4,
  //   title: "Developers Job",
  //   image: "https://i.ibb.co/2N56CQ7/Developers-Job.jpg",
  //   description:
  //     "A job hunting demo platform where developers can explore listings, apply to featured companies, and track applications.",
  //   category: "Frontend",
  //   tags: ["React", "Local Storage", "Firebase"],
  //   color: "from-purple-500/20 to-light-surface",
  //   darkColor: "dark:from-purple-500/10 dark:to-gray-800",
  //   accent: "#8B5CF6",
  //   year: "2023",
  //   liveUrl: "https://stellar-kelpie-f5bd93.netlify.app/",
  //   clientUrl: "https://github.com/NazmulHasan18/Devolopers-job",
  //   serverUrl: null,
  //   widgetUrl: null,
  //   features: [
  //     "Fully responsive home page with a clean layout and rich company information.",
  //     "Developers can apply to featured companies and view detailed job and application info.",
  //     "Local storage used to persist applied jobs across sessions on the user's device.",
  //   ],
  // },
];

type Project = (typeof projects)[0];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const cursorHover = useCursorHoverProps();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.25 }}
      className="fixed inset-0 z-999 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-light-text/60 dark:bg-black/70 backdrop-blur-md" />

      {/* Modal */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 32, scale: 0.96, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 16, scale: 0.97, filter: "blur(4px)" }}
        transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-${project.id}-title`}
      >
        {/* Glass card */}
        <div className="relative flex max-h-[90vh] flex-col overflow-hidden rounded-lg border border-white/20 bg-white/85 shadow-2xl shadow-black/40 backdrop-blur-2xl dark:border-white/10 dark:bg-dark-surface/90">
          {/* Top accent gradient bar */}
          <div
            className="h-1 w-full"
            style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
          />

          {/* Inner top highlight */}
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-white/30 to-transparent dark:from-white/5 pointer-events-none" />

          {/* Screenshot */}
          <div className="relative h-52 overflow-hidden">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-cover object-top"
              loading="lazy"
            />
            {/* Gradient fade into card body */}
            <div className="absolute inset-0 bg-linear-to-t from-white/90 via-transparent to-transparent dark:from-dark-surface/90" />

            {/* Floating year badge on image */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-sm">
              <span className="font-mono text-xs font-medium text-white">{project.year}</span>
            </div>

            {/* Live site quick-link on image */}
            <a
              href={project.liveUrl}
              {...cursorHover("demo")}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-white backdrop-blur-sm transition-all hover:opacity-80"
              style={{ background: `${project.accent}cc` }}
              aria-label={`Open ${project.title} live site`}
            >
              <Globe className="w-3 h-3" />
              Live
            </a>
          </div>

          {/* Header */}
          <div className="relative px-6 pt-4 pb-3 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full" style={{ background: project.accent }} />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: project.accent }}
                >
                  {project.category}
                </span>
              </div>
              <h2
                id={`project-${project.id}-title`}
                className="text-2xl font-display font-semibold text-light-text dark:text-gray-200 leading-tight"
              >
                {project.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="shrink-0 mt-1 p-2 rounded-xl bg-light-surface/60 dark:bg-gray-700/60 hover:bg-light-surface dark:hover:bg-gray-700 text-light-text/60 dark:text-gray-400 hover:text-light-text dark:hover:text-white transition-all"
              aria-label="Close project details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Divider */}
          <div className="mx-6 h-px bg-linear-to-r from-transparent via-light-surface dark:via-gray-700 to-transparent" />

          {/* Body */}
          <div className="px-6 py-5 space-y-5 flex-1 overflow-y-auto">
            <p className="text-sm text-light-text/70 dark:text-gray-400 leading-relaxed">
              {project.description}
            </p>

            {/* Features */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-light-text/40 dark:text-gray-400/50 mb-3">
                Key Features
              </p>
              <ul className="space-y-2.5">
                {project.features.map((f, i) => (
                  <motion.li
                    key={i}
                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { delay: 0.15 + i * 0.07, duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="flex gap-3 text-sm text-light-text/80 dark:text-gray-200/80 leading-relaxed"
                  >
                    <span
                      className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full"
                      style={{ background: project.accent }}
                    />
                    {f}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-light-surface/60 dark:bg-gray-700/50 text-xs font-medium text-light-text/70 dark:text-gray-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="mx-6 h-px bg-linear-to-r from-transparent via-light-surface dark:via-gray-700 to-transparent" />

          {/* Footer actions */}
          <div className="px-6 py-4 flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg"
              style={{ background: project.accent, boxShadow: `0 4px 20px ${project.accent}40` }}
            >
              <Globe className="w-3.5 h-3.5" />
              Live Site
            </a>
            <a
              href={project.clientUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-light-surface dark:bg-gray-700 text-light-text dark:text-gray-200 hover:bg-light-surface/80 dark:hover:bg-gray-700/80 transition-all"
            >
              <GitBranch className="w-3.5 h-3.5" />
              Client Repo
            </a>
            {project.serverUrl && (
              <a
                href={project.serverUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-light-surface dark:bg-gray-700 text-light-text dark:text-gray-200 hover:bg-light-surface/80 dark:hover:bg-gray-700/80 transition-all"
              >
                <Server className="w-3.5 h-3.5" />
                Server Repo
              </a>
            )}
            {project.widgetUrl && (
              <a
                href={project.widgetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-light-surface dark:bg-gray-700 text-light-text dark:text-gray-200 hover:bg-light-surface/80 dark:hover:bg-gray-700/80 transition-all"
              >
                <Code className="w-3.5 h-3.5" />
                Widget Repo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  onView,
  featured,
}: {
  project: Project;
  onView: () => void;
  featured: boolean;
}) {
  const cursorHover = useCursorHoverProps();
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    const card = ref.current;
    if (!card || !inView || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(card, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.62, ease: "power2.out" });
    }, card);
    return () => {
      context.revert();
    };
  }, [inView, reducedMotion]);

  const visibleTags = project.tags.slice(0, featured ? 5 : 4);

  return (
    <motion.div
      ref={ref}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`project-card group relative flex h-full flex-col overflow-hidden ${featured ? "lg:flex-row" : ""}`}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`project-card-image relative overflow-hidden ${featured ? "h-56 sm:h-72 lg:min-h-112 lg:h-auto lg:w-[54%] lg:flex-none" : "h-52 sm:h-60"}`}
      >
        <motion.div
          animate={hovered && !reducedMotion ? { scale: 1.025 } : { scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes={featured ? "(max-width: 1024px) 100vw, 700px" : "(max-width: 640px) 100vw, 560px"}
            className="object-cover object-top"
          />
        </motion.div>

        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono text-[10px] tracking-[0.16em] text-white/90">{project.year}</span>
        </div>

        <div className="absolute right-4 top-4 flex gap-2">
          <button
            onClick={onView}
            className="project-card-action"
            aria-label={`View ${project.title} details`}
          >
            <Eye className="h-4 w-4" />
          </button>
          <a
            {...cursorHover("demo")}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card-action"
            aria-label={`Open ${project.title} live site`}
          >
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            {...cursorHover("client")}
            href={project.clientUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card-action"
            aria-label={`Open ${project.title} client repository`}
          >
            <GitBranch className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div
        className={`project-card-copy flex min-w-0 flex-1 flex-col ${featured ? "p-6 sm:p-8 lg:w-[46%] lg:justify-center" : "p-5 sm:p-6"}`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-light-primary/70 dark:text-dark-primary/70">
            {project.category}
          </span>
          <span className="h-px flex-1 bg-light-primary/10 dark:bg-white/10" />
        </div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3
            className={`font-display leading-tight text-light-text dark:text-dark-text group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}
          >
            {project.title}
          </h3>
        </div>
        <p
          className={`font-body text-sm leading-relaxed text-light-text/65 dark:text-dark-muted ${featured ? "mb-6" : "mb-5 line-clamp-3"}`}
        >
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-light-primary/10 bg-light-primary/[0.035] px-2.5 py-1 text-[10px] font-medium tracking-wide text-light-text/65 dark:border-white/10 dark:bg-white/[0.035] dark:text-dark-muted"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > visibleTags.length && (
            <span className="rounded-full border border-light-primary/10 px-2.5 py-1 font-mono text-[10px] text-light-text/45 dark:border-white/10 dark:text-dark-muted/65">
              +{project.tags.length - visibleTags.length}
            </span>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-light-primary/10 pt-4 dark:border-white/10">
          {project.serverUrl && (
            <a
              {...cursorHover("server")}
              href={project.serverUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-text-link"
            >
              <Server className="h-3.5 w-3.5" /> Server
            </a>
          )}
          {project.widgetUrl && (
            <a
              {...cursorHover("client")}
              href={project.widgetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-text-link"
            >
              <Code className="h-3.5 w-3.5" /> Widget
            </a>
          )}
          <button onClick={onView} className="project-card-text-link ml-auto">
            Details <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    const root = ref.current;
    if (!root || !inView || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-project-intro]",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.68, stagger: 0.1, ease: "power3.out" },
      );
    }, root);
    return () => context.revert();
  }, [inView, reducedMotion]);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  const counts: Record<string, number> = { All: projects.length };
  categories.slice(1).forEach((cat) => {
    counts[cat] = projects.filter((p) => p.category === cat).length;
  });

  return (
    <section id="projects" className="projects-section relative isolate py-24">
      <ProjectsBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6" ref={ref}>
        <div data-project-intro className="mb-4 flex items-center gap-3">
          <div className="h-px w-10 bg-light-primary dark:bg-dark-primary" />
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-light-primary dark:text-dark-primary">
            Portfolio
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <h2
            data-project-intro
            className="font-display text-4xl sm:text-5xl text-light-text dark:text-dark-text"
          >
            My Creative
            <br />
            <span className="italic text-light-primary dark:text-dark-primary">Works.</span>
          </h2>

          {/* Filter tabs */}
          <div
            data-project-intro
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Project filters"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActive(cat)}
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                aria-pressed={active === cat}
                className={`relative flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  active === cat
                    ? "bg-light-primary dark:bg-dark-primary text-white dark:text-dark-bg shadow-md shadow-light-primary/20"
                    : "bg-white/60 text-light-text/70 hover:text-light-primary dark:bg-dark-surface dark:text-gray-400 dark:hover:text-dark-primary"
                }`}
              >
                {cat}
                <span
                  className={`min-w-5 text-center text-[10px] px-1.5 py-0.5 rounded-md font-mono font-semibold transition-all ${
                    active === cat
                      ? "bg-white/20 text-white dark:bg-dark-bg/10 dark:text-dark-bg"
                      : "bg-black/10 text-light-text/80 dark:bg-white/15 dark:text-gray-200"
                  }`}
                >
                  {counts[cat]}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout={!reducedMotion} className="grid sm:grid-cols-2 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout={!reducedMotion}
                className={`h-full ${i === 0 ? "sm:col-span-2" : ""}`}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: reducedMotion ? 0 : 0.35 }}
              >
                <div data-tilt={i === 0 ? "2" : "4"} className="h-full">
                  <ProjectCard
                    project={project}
                    featured={i === 0}
                    onView={() => setSelectedProject(project)}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
