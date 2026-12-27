"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import Image from "next/image";
import { useCursorHoverProps } from "@/hooks/useCursor";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const cursorHover = useCursorHoverProps();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: track which section is in the viewport
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        {
          rootMargin: "-40% 0px -60% 0px", // trigger when section centre hits viewport centre
          threshold: 0,
        },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 left-3 right-3 z-50"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full! px-4 transition-all duration-500 sm:px-6 ${
            scrolled ? "glass-card py-1.5" : "border border-transparent py-3"
          }`}
        >
          {/* Logo */}
          <motion.a
            {...cursorHover("link")}
            href="#"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.03 }}
          >
            <Image
              src="/golden-ns-logo.png"
              alt="Nazmul Hasan NS monogram"
              width={150}
              height={100}
              priority
              className="h-14 w-21 object-contain sm:h-16 sm:w-24"
            />
          </motion.a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <motion.button
                  key={link.href}
                  {...cursorHover("link")}
                  onClick={() => handleNavClick(link.href)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="relative px-4 py-2 text-sm font-medium transition-colors group"
                >
                  {/* Glossy active pill */}
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="
                        absolute inset-0 rounded-lg
                        bg-linear-to-b
                          from-light-primary/30 to-light-primary/10
                          dark:from-dark-primary/30 dark:to-dark-primary/10
                        ring-1 ring-inset
                          ring-light-primary/40 dark:ring-dark-primary/40
                        shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35)]
                        dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)]
                        backdrop-blur-sm
                      "
                      transition={{ type: "spring", stiffness: 380, damping: 35 }}
                    />
                  )}

                  {/* Label */}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive
                        ? "text-light-primary dark:text-dark-primary font-semibold"
                        : "text-light-text/70 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary"
                    }`}
                  >
                    {link.label}
                  </span>

                  {/* Hover underline (only when not active) */}
                  {!isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-px bg-light-primary dark:bg-dark-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-lg bg-white/70 p-2 text-light-text transition-all hover:bg-light-primary/10 dark:bg-dark-surface dark:text-gray-200 dark:hover:bg-dark-primary/10"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {theme === "dark" ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="w-4 h-4 text-dark-primary" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="w-4 h-4 text-light-primary" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            )}

            <motion.button
              onClick={() => handleNavClick("#contact")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="hidden rounded-lg bg-light-primary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-light-primary/20 transition-all hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-bg dark:shadow-dark-primary/20 dark:hover:bg-dark-primary-hover sm:flex"
            >
              Hire Me
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg bg-white/70 p-2 text-light-text dark:bg-dark-surface dark:text-gray-200 md:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-22 left-4 right-4 z-40 glass-card shadow-2xl shadow-black/10 dark:shadow-black/40 p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative px-4 py-3 text-left text-sm font-medium rounded-xl transition-all overflow-hidden ${
                      isActive
                        ? "text-light-primary dark:text-dark-primary font-semibold"
                        : "text-light-text dark:text-gray-200 hover:text-light-primary dark:hover:text-dark-primary hover:bg-light-primary/5 dark:hover:bg-dark-primary/10"
                    }`}
                  >
                    {/* Mobile glossy pill */}
                    {isActive && (
                      <span
                        className="
                        absolute inset-0 rounded-lg
                        bg-linear-to-b from-light-primary/25 to-light-primary/10
                        dark:from-dark-primary/25 dark:to-dark-primary/10
                        ring-1 ring-inset ring-light-primary/30 dark:ring-dark-primary/30
                        shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]
                      "
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
              <button
                onClick={() => handleNavClick("#contact")}
                className="mt-2 rounded-lg bg-light-primary px-4 py-3 text-sm font-semibold text-white dark:bg-dark-primary dark:text-dark-bg"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
