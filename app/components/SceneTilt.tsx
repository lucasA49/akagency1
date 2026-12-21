"use client";

import { useEffect, useRef } from "react";

/* Incline la maquette du hero selon la souris et le défilement.
   C'est la seule partie de la maquette qui a besoin de JavaScript : le décor
   (HeroScene) est rendu côté serveur et passé en children, il n'est donc pas
   envoyé une seconde fois dans le JS de la page. */
export default function SceneTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    const rig = scene?.querySelector<HTMLElement>(".scene-rig");
    const hero = scene?.closest<HTMLElement>(".hero");
    if (!scene || !rig || !hero) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let visible = true;

    const tick = () => {
      frame = 0;
      x += (targetX - x) * 0.07;
      y += (targetY - y) * 0.07;
      rig.style.setProperty("--tx", x.toFixed(4));
      rig.style.setProperty("--ty", y.toFixed(4));
      const progress = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
      rig.style.setProperty("--sp", progress.toFixed(4));
      if (Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001) {
        frame = requestAnimationFrame(tick);
      }
    };
    const request = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      request();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    io.observe(scene);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", request, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="scene" aria-hidden="true" data-nosnippet>
      {children}
    </div>
  );
}
