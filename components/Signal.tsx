"use client";

import { useEffect, useRef } from "react";

const bars = Array.from({ length: 96 }, (_, n) => {
  const amplitude = Math.abs(Math.sin(n * 0.067) * Math.cos(n * 0.23));
  const h = 4 + 39 * amplitude + 4 * Math.sin(n * 2);
  return `M${n * 5 + 2} ${(48 - h).toFixed(3)} v${(2 * h).toFixed(3)}`;
}).join(" ");

const steps = "M0 36" + " h40 V16 h40 V4 h40 V16 h40 V36 h40 V56 h40 V68 h40 V56 h40 V36".repeat(3);

export default function Signal({ kind }: { kind: "wave" | "steps" }) {
  const track = useRef<SVGGElement>(null);
  const period = kind === "wave" ? 480 : 320;

  useEffect(() => {
    const group = track.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    // Travel one complete pattern at 40 SVG units per second.
    const motion = group.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(-${period}px)` }],
      { duration: (period / 40) * 1000, iterations: Infinity },
    );
    function sync() {
      if (reduced.matches) motion.cancel();
      else if (visible && !document.hidden) motion.play();
      else motion.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    sync();
    observer.observe(group.ownerSVGElement!);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      motion.cancel();
    };
  }, [period]);

  return (
    <svg
      className="feat__signal"
      viewBox="0 0 480 96"
      preserveAspectRatio="none"
      overflow="hidden"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <g ref={track}>
        {kind === "wave" ? (
          <g strokeWidth="3">
            <path d={bars} />
            <path d={bars} transform="translate(480 0)" />
          </g>
        ) : (
          Array.from({ length: 5 }, (_, n) => (
            <path key={n} transform={`translate(0 ${n * 6})`} d={steps} strokeWidth="2" />
          ))
        )}
      </g>
    </svg>
  );
}
