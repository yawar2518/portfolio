"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, FileDown, ArrowUpRight } from "lucide-react";

const LINKS = [
  {
    label: "Email",
    value: "1yawarabbas1@gmail.com",
    href: "mailto:1yawarabbas1@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "yawar-abbas-5b2773275",
    href: "https://www.linkedin.com/in/yawar-abbas-5b2773275/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "yawar2518",
    href: "https://github.com/yawar2518",
    icon: Github,
  },
  {
    label: "Download CV",
    value: "PDF · 1 page",
    href: "/Yawar_Abbas_CV.pdf",
    icon: FileDown,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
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
          // 05 — CONTACT
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="display-text text-4xl md:text-7xl text-ink mb-6"
        >
          Open to internships.
          <br />
          <span className="italic text-ink-muted">Let's talk.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-ink-muted text-lg max-w-2xl mb-16"
        >
          I'm actively looking for a Software Engineer internship in Lahore.
          Full-stack web development or automation engineering. Reach out — I
          respond within 24 hours.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
          {LINKS.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                className="group flex items-center justify-between px-6 py-5 border border-border hover:border-amber/60 rounded-sm transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Icon size={18} className="text-amber" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-ink-dim mb-0.5">
                      {link.label.toUpperCase()}
                    </div>
                    <div className="text-ink group-hover:text-amber transition-colors">
                      {link.value}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-ink-dim group-hover:text-amber group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </motion.a>
            );
          })}
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-32 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 font-mono text-xs tracking-[0.18em] text-ink-dim"
        >
          <div>YAWAR ABBAS · LAHORE, PK · {new Date().getFullYear()}</div>
          <div>BUILT WITH NEXT.JS + MAPBOX</div>
        </motion.footer>
      </div>
    </section>
  );
}
