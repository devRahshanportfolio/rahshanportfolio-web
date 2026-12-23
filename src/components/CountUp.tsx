"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp<T extends HTMLElement = HTMLDivElement>(
  target: number,
  decimals: number,
  duration = 1400
) {
  const ref = useRef<T>(null);
  const [displayValue, setDisplayValue] = useState<string>(() =>
    (0).toFixed(decimals)
  );
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(target.toFixed(decimals));
      return;
    }

    let rafId = 0;

    const startAnimation = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;

      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        setDisplayValue(
          progress >= 1 ? target.toFixed(decimals) : current.toFixed(decimals)
        );

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, decimals, duration]);

  return { ref, displayValue };
}

export function AnimatedRating({
  rating,
  className = "",
}: {
  rating: string;
  className?: string;
}) {
  const numeric = parseFloat(rating);
  const isValid = !Number.isNaN(numeric);
  const decimalPart = rating.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;

  const { ref, displayValue } = useCountUp(isValid ? numeric : 0, decimals, 1500);

  return (
    <div ref={ref} className={className}>
      {isValid ? `${displayValue}/5` : `${rating}/5`}
    </div>
  );
}
