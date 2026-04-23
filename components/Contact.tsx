"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/content";

const channels = [
  { label: "email", value: "agola65@gmail.com", href: `mailto:${profile.email}` },
  { label: "linkedin", value: "princegola77", href: profile.linkedin },
  { label: "github", value: "princeron77", href: profile.github },
  { label: "phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-40 px-6 md:px-10 border-t border-border"
    >
      <div className="mx-auto max-w-7xl">
        {/* Index marker */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex items-baseline gap-4 mb-10"
        >
          <span className="font-mono text-xs text-fg-dim tabular">05</span>
          <span className="h-px w-16 bg-border" />
          <span className="font-mono text-xs text-fg-muted uppercase tracking-wider">
            contact
          </span>
        </motion.div>

        {/* Statement */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-4xl md:text-7xl font-medium tracking-tightest leading-[0.98] text-balance max-w-4xl mb-16 md:mb-24"
        >
          Let's build something
          <br />
          that <span className="text-accent">scales</span>.
        </motion.h2>

        {/* Primary email CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-16"
        >
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-baseline gap-4 text-xl md:text-3xl font-mono text-fg hover:text-accent transition-colors"
          >
            <span className="text-fg-dim text-sm md:text-base">$</span>
            <span className="link-underline">{profile.email}</span>
            <span
              className="text-fg-dim group-hover:text-accent transition-colors"
              aria-hidden
            >
              →
            </span>
          </a>
          <p className="mt-4 text-fg-muted max-w-xl text-pretty">
            Open to senior backend and distributed systems roles. Fastest reply
            over email.
          </p>
        </motion.div>

        {/* Channels grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-2 md:grid-cols-4 gap-px bg-border border-y border-border"
        >
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group bg-bg p-6 md:p-8 hover:bg-bg-subtle transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim mb-3">
                {c.label}
              </div>
              <div className="text-sm md:text-base text-fg group-hover:text-accent transition-colors flex items-center gap-2">
                <span className="truncate">{c.value}</span>
                <span
                  className="text-fg-dim opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  aria-hidden
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </motion.div>

        {/* Footer row */}
        <div className="mt-20 md:mt-32 pt-8 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="font-mono text-xs text-fg-dim">
            © 2026 {profile.name} · {profile.role}
          </div>
          <div className="font-mono text-xs text-fg-dim flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-subtle" />
            <span>built with next.js · deployed on vercel</span>
          </div>
        </div>
      </div>
    </section>
  );
}
