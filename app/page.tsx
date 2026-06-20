"use client";

import { useEffect, useRef, useState } from "react";
import SatelliteMap from "@/components/SatelliteMap";
import CoordinateDisplay from "@/components/CoordinateDisplay";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FieldWork from "@/components/FieldWork";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import { PAKISTAN_VIEW, SECTION_LOCATIONS, type Location } from "@/lib/locations";

const SECTION_IDS = ["hero", "about", "field", "projects", "stack", "contact"];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [currentLocation, setCurrentLocation] = useState<Location>(PAKISTAN_VIEW);
  const sectionsRef = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    // Find all sections by id
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionsRef.current.set(id, el);
    });

    // Intersection observer — fires when each section enters the middle of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry with the largest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const id = visible.target.id;
          setActiveSection(id);
        }
      },
      {
        // Trigger when the section is in the middle of the viewport
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionsRef.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Update displayed coordinates whenever active section changes
  useEffect(() => {
    const loc = SECTION_LOCATIONS[activeSection];
    if (loc) setCurrentLocation(loc);
  }, [activeSection]);

  return (
    <main className="relative">
      {/* Fixed satellite map background */}
      <div className="fixed inset-0 z-0">
        <SatelliteMap activeSection={activeSection} />
      </div>

      {/* Coordinate HUD — the signature element */}
      <CoordinateDisplay location={currentLocation} />

      {/* Section names down the left edge — quiet wayfinding */}
      <nav className="fixed top-1/2 -translate-y-1/2 left-6 z-40 hidden md:flex flex-col gap-3 font-mono text-[10px] tracking-[0.2em]">
        {SECTION_IDS.map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={`transition-colors ${
              activeSection === id ? "text-amber" : "text-ink-dim hover:text-ink-muted"
            }`}
          >
            {String(i).padStart(2, "0")} · {id.toUpperCase()}
          </a>
        ))}
      </nav>

      {/* Scrollable content layered above the map */}
      <div className="relative z-10">
        <Hero />
        <About />
        <FieldWork />
        <Projects />
        <Stack />
        <Contact />
      </div>
    </main>
  );
}
