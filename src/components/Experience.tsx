"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, Zap, ShieldCheck, Database } from "lucide-react";

const experiences = [
  {
    id: 1,
    type: "work",
    role: "Backend Developer",
    company: "SkyGoal Innova Technologies Pvt Ltd - Delhi, India",
    period: "May 2024 - April 2026",
    description:
      "Promoted from Backend Developer after internship. Building full-stack features, integrating APIs, and improving reliability and performance across the product.",
    tags: ["Next.js", "React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    type: "work",
    role: "Backend Developer (3M Intern)",
    company: "SkyGoal Innova Technologies Pvt Ltd - Delhi, India",
    period: "Feb 2024 - Apr 2024",
    description:
      "Developed and maintained server-side logic, database management, and API integrations to ensure secure and robust backend functionality.",
    tags: ["REST APIs", "Database", "Authentication"],
  },
  {
    id: 3,
    type: "work",
    role: "Full Stack Developer Intern",
    company: "Sponskart India - Delhi, India",
    period: "Aug 2023 - Nov 2023",
    description:
      "Developed and maintained the web platform, collaborated on new features, and resolved issues through testing and performance optimization.",
    tags: ["Feature Development", "Testing", "Performance"],
  },
  {
    id: 4,
    type: "education",
    role: "Bachelor of Science (Mathematics)",
    company: "National University",
    period: "Jul 2020 - Jun 2024 (Ongoing)",
    description:
      "Focused on mathematical foundations, problem-solving, and analytical reasoning with a strong emphasis on applied computing and statistics.",
    tags: ["Mathematics", "Statistics", "Problem Solving"],
  },
];

const highlights = [
  {
    icon: Zap,
    title: "Event-driven Architecture",
    year: "2025",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment Integration",
    year: "2025",
  },
  {
    icon: Database,
    title: "Optimized Database Design",
    year: "2024",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function TimelineItem({ item, index }: { item: (typeof experiences)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const Icon = item.type === "education" ? GraduationCap : Briefcase;

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="relative pl-12"
      id="experience"
    >
      {/* Line */}
      {index < experiences.length - 1 && (
        <div className="absolute left-3.75 top-8 bottom-0 w-0.5 bg-linear-to-b from-[#3F72AF]/40 dark:from-[#3F8EFC]/30 to-transparent" />
      )}

      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.15 }}
        className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#3F72AF] dark:bg-[#3F8EFC] flex items-center justify-center shadow-md shadow-[#3F72AF]/30 dark:shadow-[#3F8EFC]/20 z-10"
      >
        <Icon className="w-3.5 h-3.5 text-white" />
      </motion.div>

      {/* Card */}
      <motion.div
        whileHover={{ x: 4 }}
        className="mb-8 rounded-lg border border-[#DBE2EF] bg-white/60 p-5 shadow-sm transition-all hover:border-[#3F72AF]/30 hover:shadow-md hover:shadow-[#3F72AF]/5 dark:border-[#374151]/50 dark:bg-[#121A27]/70 dark:hover:border-[#3F8EFC]/30 dark:hover:shadow-[#3F8EFC]/5"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
          <div>
            <h3 className="font-display text-lg text-[#112D4E] dark:text-[#E5E7EB]">{item.role}</h3>
            <p className="font-body text-sm text-[#3F72AF] dark:text-[#3F8EFC] font-medium">{item.company}</p>
          </div>
          <span className="font-mono text-xs text-[#112D4E]/50 dark:text-[#9CA3AF] bg-[#DBE2EF]/60 dark:bg-[#374151]/50 px-2.5 py-1 rounded-lg whitespace-nowrap">
            {item.period}
          </span>
        </div>
        <p className="font-body text-sm text-[#112D4E]/70 dark:text-[#9CA3AF] leading-relaxed mb-4">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-[#3F72AF]/8 dark:bg-[#3F8EFC]/10 text-xs font-medium text-[#3F72AF] dark:text-[#3F8EFC]"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#3F72AF]/25 to-transparent dark:via-[#3F8EFC]/25" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-10 bg-[#3F72AF] dark:bg-[#3F8EFC]" />
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-[#3F72AF] dark:text-[#3F8EFC]">
            Journey
          </span>
        </motion.div>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="font-display text-4xl sm:text-5xl text-[#112D4E] dark:text-[#E5E7EB] mb-16"
        >
          Experience &
          <br />
          <span className="italic text-[#3F72AF] dark:text-[#3F8EFC]">Education</span>
        </motion.h2>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            {experiences.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* Experience highlights */}
          <div>
            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              className="sticky top-24"
            >
              <div className="flex items-center gap-2 mb-5">
                <Zap className="w-4 h-4 text-[#3F72AF] dark:text-[#3F8EFC]" />
                <p className="font-body text-xs font-semibold uppercase tracking-widest text-[#112D4E]/40 dark:text-[#9CA3AF]/60">
                  Experience Highlights
                </p>
              </div>
              <div className="space-y-3">
                {highlights.map((highlight, i) => (
                  <motion.div
                    key={highlight.title}
                    custom={3 + i}
                    variants={fadeUp}
                    initial="hidden"
                    animate={inView ? "show" : "hidden"}
                    whileHover={{ x: 4, scale: 1.02 }}
                    className="flex items-center gap-3 rounded-lg border border-white/60 bg-white/55 p-4 transition-all hover:border-[#3F72AF]/30 dark:border-[#374151]/50 dark:bg-[#121A27]/80 dark:hover:border-[#3F8EFC]/30"
                  >
                    <span className="rounded-lg border border-white/60 bg-white/70 p-2 dark:border-[#374151] dark:bg-[#080D14]">
                      <highlight.icon className="w-5 h-5 text-[#3F72AF] dark:text-[#3F8EFC]" />
                    </span>
                    <div>
                      <p className="font-body text-sm font-semibold text-[#112D4E] dark:text-[#E5E7EB]">
                        {highlight.title}
                      </p>
                      <p className="font-mono text-xs text-[#112D4E]/50 dark:text-[#9CA3AF]">
                        {highlight.year}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                custom={8}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                className="mt-6 rounded-lg bg-linear-to-br from-[#3F72AF] to-[#2C5A91] p-5 text-white dark:from-[#3F8EFC] dark:to-[#2D7AE4]"
              >
                <p className="font-display text-xl mb-2">Ready to work together?</p>
                <p className="font-body text-sm text-white/70 mb-4">Let's create something extraordinary.</p>
                <button
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="w-full rounded-lg bg-white/20 py-2.5 text-sm font-semibold transition-all hover:bg-white/30"
                >
                  Get in touch &gt;
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
