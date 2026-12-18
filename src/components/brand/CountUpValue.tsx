import React, { useEffect, useRef, useState } from "react";

interface CountUpValueProps {
  target?: number;
  suffix?: string;
  fallback: string;
  className?: string;
}

export const CountUpValue: React.FC<CountUpValueProps> = ({
  target,
  suffix = "",
  fallback,
  className = "",
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(fallback);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (target === undefined || !ref.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(fallback);
      return;
    }

    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const duration = 900;
            const start = performance.now();

            const tick = (now: number) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // Ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(eased * target);
              setDisplay(`${current.toLocaleString("en-IN")}${suffix}`);
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplay(fallback);
              }
            };
            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, fallback]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};
