"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { about } from "@/lib/content";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-40 px-6 md:px-10 border-t border-border"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader index="02" title="How I work." id="about" />

        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-8 md:col-start-3 space-y-6">
            {about.map((p, i) => (
              <motion.p
                key={i}
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`text-pretty ${
                  i === about.length - 1
                    ? "text-xl md:text-2xl font-medium text-fg pt-4 border-t border-border tracking-tight"
                    : "text-base md:text-lg text-fg-muted leading-relaxed"
                }`}
              >
                {i === about.length - 1 ? (
                  <>
                    <span className="text-accent font-mono text-sm mr-2">
                      //
                    </span>
                    {p}
                  </>
                ) : (
                  p
                )}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
