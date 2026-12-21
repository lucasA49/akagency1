"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/* Expose la progression du défilement à travers l'élément dans la variable CSS --p (0 → 1).
   --p vaut 0 quand le haut de l'élément atteint `start` (fraction de la hauteur d'écran)
   et 1 quand son bas atteint `end`. Le CSS fait le reste. */
export default function ScrollProgress({
  className,
  style,
  start = 0.85,
  end = 0.5,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  start?: number;
  end?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (start * vh - r.top) / (start * vh - end * vh + r.height);
      el.style.setProperty("--p", Math.min(Math.max(p, 0), 1).toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [start, end]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
