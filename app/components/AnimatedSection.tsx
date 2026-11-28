"use client";

import { useRef, useEffect, useState, type ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-in" | "fade-left" | "fade-right" | "zoom-in";
  delay?: number;
  parallax?: number;
}

export default function AnimatedSection({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  parallax = 0,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  // Lightweight scroll parallax
  useEffect(() => {
    if (!parallax) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const elementCenter = rect.top + rect.height / 2;
        const delta = (elementCenter - viewportCenter) * parallax;
        setOffsetY(Math.max(-24, Math.min(24, delta)));
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [parallax]);

  const base =
    "transition-all duration-[1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]";

  const variants: Record<string, string> = {
    "fade-up": isVisible
      ? `${base} opacity-100 translate-y-0`
      : `${base} opacity-0 translate-y-8`,
    "fade-in": isVisible
      ? `${base} opacity-100`
      : `${base} opacity-0`,
    "fade-left": isVisible
      ? `${base} opacity-100 translate-x-0`
      : `${base} opacity-0 -translate-x-8`,
    "fade-right": isVisible
      ? `${base} opacity-100 translate-x-0`
      : `${base} opacity-0 translate-x-8`,
    "zoom-in": isVisible
      ? `${base} opacity-100 scale-100`
      : `${base} opacity-0 scale-[0.92]`,
  };

  return (
    <div ref={ref} className={`${variants[animation]} ${className}`}>
      {parallax ? (
        <div
          style={{
            transform: `translate3d(0, ${offsetY}px, 0)`,
            willChange: "transform",
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
