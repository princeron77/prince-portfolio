"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { experience, type Role } from "@/lib/content";

function Entry({ role, i }: { role: Role; i: number }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.06 }}
      className="border-t border-border py-10 md:py-14"
    >
      <div className="grid md:grid-cols-12 gap-6 md:gap-10">
        <div className="md:col-span-3">
          <div className="font-mono text-xs text-fg-dim tabular">
            {role.period}
          </div>
        </div>

        <div className="md:col-span-9">
          <div className="mb-6">
            <h3 className="text-xl md:text-2xl font-medium tracking-tight mb-1">
              {role.title}
              <span className="text-fg-muted"> — {role.company}</span>
            </h3>
            <div className="font-mono text-[11px] text-fg-dim">{role.meta}</div>
          </div>

          <ul className="space-y-3">
            {role.bullets.map((b, j) => (
              <li
                key={j}
                className="text-sm md:text-[15px] text-fg-muted leading-relaxed flex gap-3 text-pretty"
              >
                <span
                  className="text-accent/70 font-mono text-xs mt-1.5 flex-shrink-0"
                  aria-hidden
                >
                  ▸
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-40 px-6 md:px-10 border-t border-border"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader index="03" title="Experience." id="experience" />
        <div>
          {experience.map((role, i) => (
            <Entry key={i} role={role} i={i} />
          ))}
          <div className="border-t border-border" aria-hidden />
        </div>
      </div>
    </section>
  );
}
