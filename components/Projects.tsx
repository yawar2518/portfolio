"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

type Project = {
  id: string;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string; primary?: boolean }[];
};

const PROJECTS: Project[] = [
  {
    id: "asmaan",
    title: "asmaan.com",
    role: "TEAM LEAD · FRONTEND + ML",
    description:
      "Pakistan's first satellite-first, AI-powered real estate marketplace. Verified listings, satellite-imagery property browsing, and an XGBoost neighbourhood scoring model in development.",
    highlights: [
      "Lead 3-person team; manage a 170+ task Jira backlog across 4 planned sprints.",
      "Delivered Sprint 1 end-to-end vertical slice — 35 tasks, from PostGIS data layer to live price-label pins on Mapbox.",
      "Architected the React 18 + Vite + Tailwind frontend with axios service layer and a useProperties custom hook.",
      "Stored GPS as PostGIS PointField (not lat/lng floats) to unlock native spatial queries like ST_DWithin.",
    ],
    stack: ["Django 5", "React 18", "PostGIS", "GeoDjango", "Mapbox GL JS", "XGBoost", "Tailwind"],
    links: [
      { label: "View on GitHub", href: "https://github.com/yawar2518/asmaan.com", primary: true },
    ],
  },
  {
    id: "campus-lost-and-found",
    title: "Campus Lost & Found",
    role: "SOLO · DJANGO + ML",
    description:
      "An AI-powered item recovery platform for university campuses. Uses TF-IDF vectorization and cosine similarity to surface likely matches between lost and found item reports.",
    highlights: [
      "Replaces WhatsApp-group chaos with structured, searchable, intelligent recovery.",
      "Cached the TF-IDF vectorizer at application level — matching queries return in under 200ms inside the Django request cycle.",
      "Full authentication, image uploads, category-based search, and responsive Bootstrap 5 UI.",
    ],
    stack: ["Django", "scikit-learn", "TF-IDF", "Cosine Similarity", "Bootstrap 5", "SQLite"],
    links: [
      { label: "View on GitHub", href: "https://github.com/yawar2518/campus-lost-and-found", primary: true },
    ],
  },
  {
    id: "automation",
    title: "Automation Engineering Portfolio",
    role: "SELF-INITIATED · 8 BUILDS",
    description:
      "End-to-end workflow automations built against real client briefs sourced from public job postings. Spanning CRM integrations, e-commerce fulfillment, OCR pipelines, and chatbots.",
    highlights: [
      "HubSpot ↔ WhatsApp ↔ Slack lead routing pipeline.",
      "Shopify order fulfillment automation.",
      "WhatsApp OCR bill processor — image input to structured data extraction.",
      "GoHighLevel lead booking with automated SMS confirmation.",
      "Airtable + HubSpot wedding event management workflow.",
      "UChat and WhatsApp customer support chatbots.",
    ],
    stack: ["HubSpot", "GoHighLevel", "Shopify", "Airtable", "WhatsApp API", "UChat", "OCR"],
    links: [
      { label: "GitHub", href: "https://github.com/yawar2518", primary: true },
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
          // 03 — PROJECTS · LAHORE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="display-text text-4xl md:text-6xl text-ink mb-20"
        >
          What I've shipped.
        </motion.h2>

        <div className="space-y-24">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="border-t border-border pt-10"
            >
              <div className="grid md:grid-cols-[auto_1fr] gap-8 mb-8">
                <div className="font-mono text-xs tracking-[0.2em] text-ink-dim min-w-[120px]">
                  / {String(idx + 1).padStart(2, "0")}
                  <br />
                  <span className="text-amber">{project.role}</span>
                </div>
                <div>
                  <h3 className="display-text text-3xl md:text-5xl text-ink mb-4">
                    {project.title}
                  </h3>
                  <p className="text-ink-muted text-lg leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <ul className="space-y-2 mb-8 text-ink-muted">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span className="text-amber mt-1.5 text-xs">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] tracking-[0.1em] px-2.5 py-1 border border-border text-ink-dim rounded-sm"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          link.primary
                            ? "inline-flex items-center gap-2 text-amber border-b border-amber/40 pb-0.5 hover:border-amber transition-colors"
                            : "inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
                        }
                      >
                        <Github size={14} />
                        {link.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
