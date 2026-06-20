"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { SECTION_LOCATIONS, PAKISTAN_VIEW, type Location } from "@/lib/locations";

type Props = {
  activeSection: string;
  onLocationChange?: (loc: Location) => void;
};

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

export default function SatelliteMap({ activeSection, onLocationChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasToken] = useState(!!MAPBOX_TOKEN);

  // Initialize the map once
  useEffect(() => {
    if (!containerRef.current || !MAPBOX_TOKEN || mapRef.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/satellite-v9",
      // Start zoomed-out — globe view. We'll flyTo Pakistan on load.
      projection: "globe",
      center: [69.3451, 30.3753],
      zoom: 1.2,
      pitch: 0,
      bearing: 0,
      interactive: false,
      attributionControl: false,
    });

    map.on("style.load", () => {
      // Atmospheric glow — makes the globe feel real
      map.setFog({
        color: "rgb(20, 30, 50)",
        "high-color": "rgb(5, 8, 17)",
        "horizon-blend": 0.2,
        "space-color": "rgb(5, 8, 17)",
        "star-intensity": 0.7,
      });
    });

    map.on("load", () => {
      setIsReady(true);

      // Add pins for the three real locations
      const pinSpecs: Array<{ loc: Location; color: string }> = [
        { loc: SECTION_LOCATIONS.field, color: "#FFB547" },
        { loc: SECTION_LOCATIONS.projects, color: "#FFB547" },
      ];

      pinSpecs.forEach(({ loc, color }) => {
        const el = document.createElement("div");
        el.className = "pin-glow";
        el.style.cssText = `
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: ${color};
          border: 2px solid rgba(255, 181, 71, 0.4);
        `;
        new mapboxgl.Marker({ element: el })
          .setLngLat([loc.lng, loc.lat])
          .addTo(map);
      });

      // Initial dramatic flyTo — from globe to Pakistan
      setTimeout(() => {
        map.flyTo({
          center: [PAKISTAN_VIEW.lng, PAKISTAN_VIEW.lat],
          zoom: PAKISTAN_VIEW.zoom,
          pitch: PAKISTAN_VIEW.pitch,
          bearing: PAKISTAN_VIEW.bearing,
          duration: 3500,
          essential: true,
        });
      }, 600);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Fly to the active section's location whenever it changes
  useEffect(() => {
    if (!isReady || !mapRef.current) return;
    const loc = SECTION_LOCATIONS[activeSection];
    if (!loc) return;

    mapRef.current.flyTo({
      center: [loc.lng, loc.lat],
      zoom: loc.zoom,
      pitch: loc.pitch,
      bearing: loc.bearing,
      duration: 2200,
      essential: true,
    });

    onLocationChange?.(loc);
  }, [activeSection, isReady, onLocationChange]);

  // Fallback when no token is configured — show a quiet starfield instead of breaking
  if (!hasToken) {
    return (
      <div className="absolute inset-0 bg-bg">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,181,71,0.15), transparent 50%), radial-gradient(circle at 75% 70%, rgba(0,212,255,0.08), transparent 50%)",
          }}
        />
        <div className="absolute bottom-6 left-6 font-mono text-xs text-amber/70">
          ⚠ Add NEXT_PUBLIC_MAPBOX_TOKEN to .env.local to see the live satellite map
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 map-vignette"
      aria-hidden="true"
    />
  );
}
