"use client";

import { useEffect, useRef } from "react";

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "up" | "left" | "right";
  blurTransition?: boolean;
  fadeAway?: boolean;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 0.05,
  direction = "up",
  blurTransition = false,
  fadeAway = false,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;

      const vh = window.innerHeight || 800;
      const rect = node.getBoundingClientRect();
      const centerY = rect.top + rect.height * 0.5;

      // Normalized position relative to viewport center:
      // 0 = centered in viewport, negative = exiting top, positive = entering bottom
      const norm = (centerY - vh * 0.5) / (vh * 0.65);
      const clamped = Math.max(-1.4, Math.min(1.4, norm));

      // Deadzone in the central reading zone: stays 100% locked, sharp & aligned while reading
      const deadzone = 0.44;
      const absNorm = Math.abs(clamped);
      const sign = clamped < 0 ? -1 : 1;

      // Smooth 0..1 progress ONLY outside the reading deadzone (when transitioning between sections)
      const transitionRaw =
        absNorm <= deadzone ? 0 : Math.min(1, (absNorm - deadzone) / 0.85);
      const eased = transitionRaw * transitionRaw * (3 - 2 * transitionRaw); // smoothstep

      const yOffset =
        eased === 0
          ? 0
          : Math.max(-28, Math.min(28, sign * eased * vh * 0.16 * speed * 4));

      // Text drifts horizontally ONLY when transitioning out to/from the next section
      let xOffset = 0;
      if (eased > 0) {
        if (direction === "left") {
          xOffset = sign * eased * 44;
        } else if (direction === "right") {
          xOffset = -sign * eased * 44;
        }
      }

      let blurPx = 0;
      let opacity = 1;
      let scale = 1;

      if (blurTransition && eased > 0) {
        blurPx = eased * 6.5;
        opacity = 1 - eased * 0.6;
        scale = 1 - eased * 0.025;
      } else if (fadeAway && eased > 0) {
        opacity = Math.max(0.15, 1 - eased * 0.85);
      }

      node.style.transform =
        xOffset === 0 && yOffset === 0 && scale === 1
          ? "none"
          : `translate3d(${xOffset.toFixed(1)}px, ${yOffset.toFixed(
              1
            )}px, 0) scale(${scale.toFixed(4)})`;
      node.style.opacity = opacity.toFixed(3);
      node.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none";
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, direction, blurTransition, fadeAway]);

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity,filter] ${className}`}
    >
      {children}
    </div>
  );
}
