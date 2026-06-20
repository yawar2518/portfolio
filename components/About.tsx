"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 md:pr-16 bg-bg/60 backdrop-blur-sm"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-xs tracking-[0.2em] text-amber mb-12"
        >
          // 01 — ABOUT
        </motion.div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="aspect-[3/4] bg-bg-surface border border-border rounded-sm overflow-hidden relative"
          >
            <Image
              src="/headshot_transparent.png"
              alt="Yawar Abbas"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-ink-muted text-lg leading-relaxed"
          >
            <p>
              I'm a final-year{" "}
              <span className="text-ink">Software Engineering</span> student at
              UMT Lahore. My work sits at the intersection of full-stack web
              development, geospatial systems, and workflow automation.
            </p>
            <p>
              Before I wrote a line of Django, I was in the field — splicing
              fiber cables and knocking on doors in Choti Zareen. My brother
              built the infrastructure; I handled everything else: convincing
              customers to pay in advance before a single cable was laid,
              managing client onboarding, setting up the server room, and
              configuring MikroTik routers. We built a local ISP from{" "}
              <span className="text-amber">zero to 300+ customers</span>. That
              taught me more about execution and trust-building than any course
              could.
            </p>
            <p>
              Today, I lead the frontend and ML engineering of{" "}
              <span className="text-ink">asmaan.com</span>, a real estate
              marketplace built on Django, React, and PostGIS. I'm open to
              internships in full-stack development and automation engineering.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
