"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { skills, education, recognition } from "@/lib/content";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-40 px-6 md:px-10 border-t border-border"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader index="04" title="Stack & signal." id="toolkit" />

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {skills.map((group, i) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-bg p-8 hover:bg-bg-subtle transition-colors"
            >
              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-mono text-[10px] text-fg-dim tabular">
                  0{i + 1}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {group.group}
                </span>
              </div>
              <ul className="space-y-2">
                {group.items.map((s) => (
                  <li
                    key={s}
                    className="text-[15px] text-fg hover:text-accent transition-colors"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Education + Recognition */}
        <div className="mt-20 md:mt-28 grid md:grid-cols-2 gap-12 md:gap-16 pt-16 border-t border-border">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim mb-4">
              Education
            </div>
            <h3 className="text-lg font-medium mb-1">{education.degree}</h3>
            <div className="text-fg-muted">{education.school}</div>
            <div className="font-mono text-xs text-fg-dim mt-2 tabular">
              {education.period}
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim mb-4">
              Recognition
            </div>
            <ul className="space-y-4">
              {recognition.map((r, i) => (
                <li key={i}>
                  <div className="text-[15px] font-medium">
                    {r.title}
                    <span className="text-fg-muted font-normal"> — {r.org}</span>
                  </div>
                  <div className="text-sm text-fg-muted mt-1">{r.note}</div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
