"use client";

import { motion } from "framer-motion";

const STACK = [
  {
    label: "BACKEND",
    items: ["Python", "Django", "DRF", "GeoDjango", "Express.js", "PHP"],
  },
  {
    label: "FRONTEND",
    items: ["React 18", "Next.js", "Vite", "Tailwind", "Bootstrap 5", "Mapbox GL JS"],
  },
  {
    label: "DATA",
    items: ["PostgreSQL", "PostGIS", "SQLite", "MySQL"],
  },
  {
    label: "ML / AI",
    items: ["scikit-learn", "XGBoost", "pandas", "TF-IDF", "Cosine Similarity"],
  },
  {
    label: "AUTOMATION",
    items: [
      "HubSpot",
      "GoHighLevel",
      "Shopify",
      "Airtable",
      "WhatsApp API",
      "UChat",
      "OCR",
    ],
  },
  {
    label: "INFRASTRUCTURE",
    items: ["MikroTik", "OLT Configuration", "Fiber Splicing"],
  },
];

export default function Stack() {
  return (
    <section
      id="stack"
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
          // 04 — STACK
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="display-text text-4xl md:text-6xl text-ink mb-20"
        >
          Tools I reach for.
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {STACK.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <div className="font-mono text-xs tracking-[0.2em] text-amber mb-4">
                {group.label}
              </div>
              <ul className="space-y-2 text-ink-muted">
                {group.items.map((item) => (
                  <li key={item} className="text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
