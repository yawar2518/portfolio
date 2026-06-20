"use client";

import { motion, AnimatePresence } from "framer-motion";
import { type Location } from "@/lib/locations";

type Props = {
  location: Location;
};

function formatCoord(value: number, positive: string, negative: string) {
  const abs = Math.abs(value);
  const deg = Math.floor(abs);
  const min = ((abs - deg) * 60).toFixed(2);
  return `${deg}°${min}' ${value >= 0 ? positive : negative}`;
}

export default function CoordinateDisplay({ location }: Props) {
  return (
    <div className="fixed top-6 right-6 z-50 select-none pointer-events-none">
      <div className="font-mono text-[10px] tracking-[0.18em] text-ink-muted flex flex-col items-end gap-1">
        <div className="text-amber/80 mb-1">// LIVE COORDINATES</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.id}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-end gap-0.5"
          >
            <div>{formatCoord(location.lat, "N", "S")}</div>
            <div>{formatCoord(location.lng, "E", "W")}</div>
            <div className="text-ink-dim mt-1">{location.label}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
