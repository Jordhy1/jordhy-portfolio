"use client";

import { useEffect, useRef } from "react";

// Garis rute yang tergambar mengikuti scroll — seek-safe, tanpa animasi untuk reduced-motion
export default function RouteLine() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      line.style.transform = "scaleY(1)";
      return;
    }

    const section = line.closest("section");
    if (!section) return;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // progres: seberapa jauh viewport sudah menyusuri section
      const total = rect.height - vh * 0.4;
      const done = Math.min(Math.max(vh * 0.6 - rect.top, 0), total);
      line.style.transform = `scaleY(${total > 0 ? done / total : 1})`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      ref={lineRef}
      className="absolute bottom-0 left-[0.6875rem] top-0 w-0.5 origin-top bg-accent lg:left-1/2 lg:-translate-x-1/2"
      style={{ transform: "scaleY(0)" }}
    />
  );
}
