"use client";

import { motion } from "framer-motion";

const METRICS = [
  { value: "20 → 300+", label: "ACTIVE FIBER CONNECTIONS" },
  { value: "30+", label: "ADVANCE-PAYMENT COMMITMENTS BEFORE LAUNCH" },
  { value: "5–10", label: "FIELD TECHNICIAN TEAM" },
  { value: "1 town + 2 villages", label: "COVERAGE FOOTPRINT" },
];

export default function FieldWork() {
  return (
    <section
      id="field"
      className="relative py-32 px-6 md:px-16 bg-bg/60 backdrop-blur-sm"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-xs tracking-[0.2em] text-amber mb-6"
        >
          // 02 — FIELD WORK · CHOTI ZAREEN
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="display-text text-4xl md:text-6xl text-ink mb-6"
        >
          Co-founded a fiber ISP.
          <br />
          <span className="italic text-ink-muted">
            Built it from the ground.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-ink-muted text-lg leading-relaxed max-w-3xl mb-16"
        >
          September 2024 — present. Operations Lead at a fiber and wireless
          internet service provider serving Choti Zareen and surrounding
          villages. I run sales, marketing, field installations, and customer
          operations. My brother runs the network infrastructure side.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
              className="border-l border-amber/40 pl-4"
            >
              <div className="display-text text-3xl md:text-4xl text-amber mb-2">
                {m.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] text-ink-dim leading-relaxed">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t border-border pt-10"
        >
          <div className="font-mono text-xs tracking-[0.2em] text-ink-dim mb-4">
            // HANDS-ON SCOPE
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            {[
              "Fiber Splicing",
              "OLT Configuration",
              "MikroTik Routers",
              "Server Room Setup",
              "Pre-launch Sales",
              "Field Operations",
              "Customer Onboarding",
              "Last-mile Troubleshooting",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 border border-border text-ink-muted rounded-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
