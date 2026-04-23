"use client";

import { motion } from "framer-motion";

type Props = {
  index: string;
  title: string;
  description?: string;
  id?: string;
};

export default function SectionHeader({ index, title, description, id }: Props) {
  return (
    <header className="mb-12 md:mb-20">
      <div className="flex items-baseline gap-4 mb-4">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-fg-dim tabular"
        >
          {index}
        </motion.span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px w-16 bg-border block"
        />
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-mono text-xs text-fg-muted uppercase tracking-wider"
        >
          {id ?? title}
        </motion.span>
      </div>
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className="text-3xl md:text-5xl font-medium tracking-tighter text-balance max-w-3xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-base md:text-lg text-fg-muted max-w-2xl text-pretty"
        >
          {description}
        </motion.p>
      )}
    </header>
  );
}
