"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
  });

  const fillHeight = useTransform(progress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.03, 1], [0, 1, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-60 h-0.75 origin-left"
        style={{
          scaleX: progress,
          background: "linear-gradient(to right, var(--color-light-primary), var(--color-light-primary-hover))",
        }}
      />

      <motion.button
        onClick={scrollToTop}
        style={{ opacity }}
        className="fixed bottom-6 right-6 z-60 h-12 w-12 overflow-hidden rounded-full border border-white/10 bg-light-text/15 shadow-lg backdrop-blur-md dark:bg-white/10"
        aria-label="Back to top"
      >
        <motion.div
          style={{ height: fillHeight }}
          className="absolute bottom-0 left-0 right-0 bg-light-primary dark:bg-dark-primary"
        >
          <motion.div
            className="absolute left-0 top-0 h-6 w-[200%] opacity-70"
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4) 20%, transparent 21%)",
            }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "linear",
            }}
          />
        </motion.div>

        <div className="relative flex h-full w-full items-center justify-center">
          <ArrowUp className="h-5 w-5 text-white mix-blend-difference" />
        </div>
      </motion.button>
    </>
  );
}
