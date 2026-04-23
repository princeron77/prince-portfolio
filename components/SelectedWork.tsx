"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { work, type CaseStudy } from "@/lib/content";

function Card({ item, i }: { item: CaseStudy; i: number }) {
  return (
    <motion.article
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
      className="group relative border-t border-border py-10 md:py-14 hover:border-fg-muted transition-colors"
    >
      {/* Hover left-accent bar */}
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: i * 0.05 + 0.2 }}
        className="absolute left-0 top-0 h-px w-0 group-hover:w-16 bg-accent transition-all duration-500"
        aria-hidden
      />

      <div className="grid md:grid-cols-12 gap-6 md:gap-10">
        {/* Index + highlight */}
        <div className="md:col-span-3">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-fg-dim tabular">
              {item.index}
            </span>
            <span className="font-mono text-[11px] text-accent tabular px-2 py-0.5 border border-accent/30 bg-accent/5">
              {item.highlight}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-9">
          <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-balance mb-6 md:mb-8 group-hover:text-fg transition-colors">
            {item.title}
          </h3>

          <div className="grid sm:grid-cols-3 gap-6 md:gap-8 mb-6">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim mb-2">
                Problem
              </div>
              <p className="text-sm text-fg-muted leading-relaxed text-pretty">
                {item.problem}
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim mb-2">
                Built
              </div>
              <p className="text-sm text-fg-muted leading-relaxed text-pretty">
                {item.built}
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-accent mb-2">
                Outcome
              </div>
              <p className="text-sm text-fg leading-relaxed text-pretty">
                {item.outcome}
              </p>
            </div>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-2 pt-2">
            {item.stack.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] text-fg-muted px-2 py-1 border border-border"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="relative py-24 md:py-40 px-6 md:px-10 border-t border-border"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          title="Selected work."
          description="Five systems I've designed, shipped, and owned in production. Real problems, measurable outcomes."
          id="work"
        />

        <div>
          {work.map((item, i) => (
            <Card key={item.index} item={item} i={i} />
          ))}
          <div className="border-t border-border" aria-hidden />
        </div>
      </div>
    </section>
  );
}
