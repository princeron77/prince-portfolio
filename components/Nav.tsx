"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const bgColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0)", "rgba(10, 10, 10, 0.72)"]
  );
  const borderColor = useTransform(
    borderOpacity,
    (o) => `rgba(31, 31, 31, ${o})`
  );

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        style={{
          backgroundColor: bgColor,
          borderBottomColor: borderColor,
        }}
        className="backdrop-blur-xl border-b"
      >
        <nav className="mx-auto max-w-7xl px-6 md:px-10 h-14 flex items-center justify-between">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-mono tracking-tight"
            aria-label="Home"
          >
            <span className="relative h-6 w-6 rounded-sm border border-border group-hover:border-accent/60 transition-colors flex items-center justify-center text-[10px] font-medium text-fg-muted group-hover:text-accent">
              {profile.initials}
            </span>
            <span className="hidden sm:inline text-fg-muted group-hover:text-fg transition-colors">
              prince.gola
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-[13px] font-mono">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-fg-muted hover:text-fg transition-colors link-underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center gap-2 text-[13px] font-mono text-fg-muted hover:text-accent transition-colors"
          >
            <span className="relative h-1.5 w-1.5 rounded-full bg-accent animate-pulse-subtle" />
            <span className="hidden sm:inline">get in touch</span>
            <span className="sm:hidden">contact</span>
          </a>
        </nav>
      </motion.div>
    </motion.header>
  );
}
