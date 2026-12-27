"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowUp, Code2, Heart } from "lucide-react";
import Image from "next/image";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const socials = [
  { icon: FaGithub, href: "https://github.com/NazmulHasan18", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/nazmul-hasan-shanto-a67041182/", label: "LinkedIn" },
  { icon: FaFacebook, href: "https://www.facebook.com/smnazmul.hasan.1829", label: "Facebook" },
  { icon: Mail, href: "mailto:nazmulhasanshanto13@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+8801904723512", label: "Phone" },
];

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/10 bg-light-text/92 dark:bg-dark-deep/70 backdrop-blur-xl text-white overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-light-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-light-primary/5 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/golden-ns-logo.png"
                alt="Nazmul Hasan NS monogram"
                width={90}
                height={60}
                className="h-12 w-18 object-contain"
              />

              <span className="font-display text-lg">
                Nazmul Hasan<span className="text-light-primary">.</span>
              </span>
            </div>
            <p className="font-body text-sm text-white/50 max-w-xs leading-relaxed mb-6">
              Full Stack Engineer building SaaS products across AI workflows, integrations, APIs, and database
              performance.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-light-primary/30 flex items-center justify-center text-white/50 hover:text-white transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              Navigation
            </p>
            <div className="space-y-2">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                  className="block font-body text-sm text-white/50 hover:text-white hover:translate-x-1 transition-all"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact quick */}
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              Contact
            </p>
            <div className="space-y-2">
              <a
                href="mailto:nazmulhasanshanto13@gmail.com"
                className="block font-body text-sm text-white/50 hover:text-white transition-all"
              >
                nazmulhasanshanto13@gmail.com
              </a>
              <p className="font-body text-sm text-white/50">Pabna, Rajshahi, Bangladesh</p>
              <a
                href="tel:+8801904723512"
                className="block font-body text-sm text-white/50 hover:text-white transition-all"
              >
                +880 1904-723512
              </a>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider + bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30 flex items-center gap-1">
            © {new Date().getFullYear()} Nazmul Hasan. Made with{" "}
            <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in Bangladesh
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-light-primary/30 text-white/50 hover:text-white text-xs font-medium transition-all"
          >
            Back to top
            <ArrowUp className="w-3 h-3" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
