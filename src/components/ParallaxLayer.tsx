"use client";

import { useEffect, useRef, useState } from "react";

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
  const [mobileRevealed, setMobileRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setMobileRevealed(true);
      return;
    }

    const isMobile = () => window.innerWidth < 768;

    // On mobile (< 768px): clean, smooth one-shot entrance animation with ZERO blur
    let io: IntersectionObserver | null = null;
    if (isMobile()) {
      el.style.filter = "none";
      el.style.transform = "";
      el.style.opacity = "";

      io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setMobileRevealed(true);
            io?.disconnect();
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
      );
      io.observe(el);
    } else {
      setMobileRevealed(true);
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;

      // Never apply blur or scroll-fade on mobile viewports
      if (isMobile()) {
        node.style.filter = "none";
        node.style.transform = "";
        node.style.opacity = "";
        return;
      }

      const vh = window.innerHeight || 800;
      const rect = node.getBoundingClientRect();
      const centerY = rect.top + rect.height * 0.5;

      const norm = (centerY - vh * 0.5) / (vh * 0.65);
      const clamped = Math.max(-1.4, Math.min(1.4, norm));

      const deadzone = 0.44;
      const absNorm = Math.abs(clamped);
      const sign = clamped < 0 ? -1 : 1;

      const transitionRaw =
        absNorm <= deadzone ? 0 : Math.min(1, (absNorm - deadzone) / 0.85);
      const eased = transitionRaw * transitionRaw * (3 - 2 * transitionRaw);

      const yOffset =
        eased === 0
          ? 0
          : Math.max(-28, Math.min(28, sign * eased * vh * 0.16 * speed * 4));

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

    const onResize = () => {
      if (isMobile()) {
        setMobileRevealed(true);
      }
      onScroll();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [speed, direction, blurTransition, fadeAway]);

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity] max-md:transition-[transform,opacity] max-md:duration-500 max-md:ease-[cubic-bezier(0.22,1,0.36,1)] ${
        mobileRevealed
          ? "max-md:translate-y-0 max-md:scale-100 max-md:opacity-100"
          : "max-md:translate-y-5 max-md:scale-[0.985] max-md:opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
