"use client";

import { motion } from "framer-motion";
import { hero, profile } from "@/lib/content";

const lineVariants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.9,
      delay: 0.15 + i * 0.08,
      ease: [0.2, 0.8, 0.2, 1],
    },
  }),
};

const fadeUp = {
  hidden: { y: 20, opacity: 0 },
  visible: (d = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: d, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center pt-32 pb-16 px-6 md:px-10"
    >
      {/* Corner brackets — subtle terminal/technical cue */}
      <div className="pointer-events-none absolute top-20 left-6 md:left-10 text-fg-dim font-mono text-xs">
        [00]
      </div>
      <div className="pointer-events-none absolute top-20 right-6 md:right-10 text-fg-dim font-mono text-xs">
        ~/portfolio
      </div>

      <div className="mx-auto max-w-7xl w-full">
        {/* Eyebrow */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-3 text-xs font-mono text-fg-muted mb-10 md:mb-14"
        >
          <span className="h-px w-8 bg-fg-dim" />
          <span>{hero.eyebrow}</span>
        </motion.div>

        {/* Headline — orchestrated line-by-line reveal with overflow mask */}
        <h1 className="text-[clamp(2.25rem,7.5vw,6.25rem)] font-sans font-medium leading-[0.96] tracking-tightest text-balance max-w-[18ch]">
          {hero.headline.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-1">
              <motion.span
                custom={i}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
                className="block"
              >
                {i === hero.headline.length - 1 ? (
                  <>
                    {line.replace(/\.$/, "")}
                    <span className="text-accent">.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtext + CTAs */}
        <div className="mt-10 md:mt-14 grid md:grid-cols-12 gap-8 md:gap-12 items-end">
          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.7}
            variants={fadeUp}
            className="md:col-span-7 text-base md:text-lg text-fg-muted leading-relaxed max-w-2xl text-pretty"
          >
            {hero.subtext}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.85}
            variants={fadeUp}
            className="md:col-span-5 flex items-center gap-5 md:justify-end"
          >
            <a
              href="#work"
              className="group relative inline-flex items-center gap-3 px-5 py-3 text-sm font-mono bg-fg text-bg hover:bg-accent transition-colors"
            >
              <span>view work</span>
              <span
                className="inline-block transition-transform group-hover:translate-x-1"
                aria-hidden
              >
                →
              </span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-5 py-3 text-sm font-mono text-fg-muted hover:text-fg transition-colors border border-border hover:border-fg-muted"
            >
              <span>contact</span>
            </a>
          </motion.div>
        </div>

        {/* Status line */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={1.0}
          variants={fadeUp}
          className="mt-16 md:mt-24 flex items-center gap-3 text-xs md:text-[13px] font-mono"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-fg-muted">
            <span className="text-accent">now</span>
            <span className="mx-2 text-fg-dim">—</span>
            {profile.status.label}
          </span>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-10 md:mt-12 pt-6 border-t border-border"
        >
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-sm font-mono">
            {hero.stats.map((s, i) => (
              <div key={i} className="flex items-baseline gap-2">
                <span className="text-fg tabular font-medium">{s.value}</span>
                <span className="text-fg-dim text-xs">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-fg-dim text-xs font-mono flex flex-col items-center gap-2"
        aria-hidden
      >
        <span>scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-6 w-px bg-fg-dim"
        />
      </motion.div>
    </section>
  );
}
