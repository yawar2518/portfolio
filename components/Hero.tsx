"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-bg/60 backdrop-blur-sm min-h-screen flex flex-col justify-end px-6 md:pr-16 md:pl-40 pb-24 md:pb-32"
    >
      <div className="max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="font-mono text-xs tracking-[0.2em] text-amber mb-6"
        >
          // LAHORE, PAKISTAN — SOFTWARE ENGINEER
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
          className="display-text text-5xl md:text-7xl lg:text-8xl text-ink mb-8"
        >
          Yawar Abbas
          <br />
          <span className="italic text-ink-muted">
            builds things that work
            <br />
            on the ground.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="text-ink-muted text-lg md:text-xl max-w-2xl leading-relaxed"
        >
          Software engineer, automation builder, and co-founder of a fiber ISP
          serving 300+ customers in Punjab. Currently leading the frontend and ML
          architecture of{" "}
          <span className="text-ink">asmaan.com</span> — Pakistan's first
          satellite-first real estate marketplace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.2 }}
          className="mt-12 flex items-center gap-3 text-ink-dim"
        >
          <ArrowDown size={16} className="animate-bounce" />
          <span className="font-mono text-xs tracking-[0.2em]">
            SCROLL TO EXPLORE
          </span>
        </motion.div>
      </div>
    </section>
  );
}
