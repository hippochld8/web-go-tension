"use client";

import { useEffect, useRef } from "react";

/**
 * Animated, subtle board-game-inspired geometric background across all pages.
 * Features slowly flowing dashed board tracks, gentle floating geometric markers,
 * and warm red/orange/yellow ambient washes that stay unobtrusive behind content.
 */
export function PageBackground() {
  const scrollLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (scrollLayerRef.current) {
          scrollLayerRef.current.style.transform = `translate3d(0, ${(-window.scrollY * 0.08).toFixed(
            1
          )}px, 0)`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting warm corner ambient washes */}
      <div
        className="bg-drift-slow absolute -top-28 -right-28 h-[560px] w-[560px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(250,204,21,0.16) 0%, rgba(249,115,22,0.07) 45%, transparent 72%)",
        }}
      />
      <div
        className="bg-drift-reverse absolute top-[38%] -left-36 h-[540px] w-[540px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(220,38,38,0.09) 0%, rgba(249,115,22,0.05) 48%, transparent 74%)",
        }}
      />
      <div
        className="bg-drift-slow absolute -bottom-32 right-[12%] h-[500px] w-[500px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(250,204,21,0.14) 0%, rgba(220,38,38,0.05) 50%, transparent 74%)",
        }}
      />

      {/* Scroll-linked + continuously flowing geometric tracks & markers */}
      <div ref={scrollLayerRef} className="absolute inset-0 will-change-transform">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 1000"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Top-right rotating dashed board track */}
          <circle
            cx="1310"
            cy="140"
            r="260"
            stroke="#F97316"
            strokeOpacity="0.16"
            strokeWidth="1.75"
            strokeDasharray="12 16"
            className="bg-dash-flow"
          />
          <circle
            cx="1310"
            cy="140"
            r="185"
            stroke="#DC2626"
            strokeOpacity="0.11"
            strokeWidth="1.25"
            strokeDasharray="6 14"
            className="bg-dash-flow-reverse"
          />

          {/* Left margin flowing ribbon curve */}
          <path
            d="M -60 410 C 130 360, 185 575, 45 755 C -40 865, 115 960, 230 995"
            stroke="#FACC15"
            strokeOpacity="0.32"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeDasharray="14 14"
            className="bg-dash-flow"
          />
          <path
            d="M -90 460 C 100 410, 155 620, 15 800"
            stroke="#F97316"
            strokeOpacity="0.14"
            strokeWidth="1.5"
            strokeDasharray="8 16"
            className="bg-dash-flow-reverse"
          />

          {/* Right lower flowing arc */}
          <circle
            cx="1400"
            cy="830"
            r="220"
            stroke="#DC2626"
            strokeOpacity="0.12"
            strokeWidth="1.5"
            strokeDasharray="10 18"
            className="bg-dash-flow"
          />

          {/* Animated floating geometric board-game markers */}
          <g className="bg-float-a">
            <rect
              x="76"
              y="185"
              width="18"
              height="18"
              rx="5"
              transform="rotate(18 76 185)"
              stroke="#DC2626"
              strokeOpacity="0.26"
              strokeWidth="2"
            />
          </g>

          <g className="bg-float-b">
            <circle
              cx="118"
              cy="550"
              r="7"
              fill="#FACC15"
              fillOpacity="0.42"
            />
          </g>

          <g className="bg-float-a">
            <rect
              x="64"
              y="810"
              width="16"
              height="16"
              rx="4"
              transform="rotate(-14 64 810)"
              fill="#F97316"
              fillOpacity="0.22"
            />
          </g>

          <g className="bg-float-b">
            <circle
              cx="1335"
              cy="355"
              r="9"
              stroke="#F97316"
              strokeOpacity="0.3"
              strokeWidth="2"
            />
          </g>

          <g className="bg-float-a">
            <rect
              x="1305"
              y="605"
              width="20"
              height="20"
              rx="6"
              transform="rotate(24 1305 605)"
              stroke="#FACC15"
              strokeOpacity="0.45"
              strokeWidth="2.25"
            />
          </g>

          <g className="bg-float-b">
            <circle
              cx="1255"
              cy="875"
              r="6"
              fill="#DC2626"
              fillOpacity="0.24"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
