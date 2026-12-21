"use client";

import { useEffect, useRef } from "react";
import { d } from "@/app/components/ui";

/* Maquette 3D du hero : le site d'un client (ordinateur + mobile), aux
   couleurs de l'agence, qui se construit, apparaît dans une recherche et
   reçoit une demande de devis. Tout est en HTML/CSS (texte net, léger) ;
   ce composant ne fait qu'incliner la scène selon la souris et le
   défilement. Décoratif. */
export default function HeroScene() {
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
      <div className="scene-stage">
        <div className="scene-glow" />
        <div className="scene-rig">
          {/* ── Ordinateur ── */}
          <div className="scene-layer layer-browser">
            <div className="scene-in" style={d(0)}>
              <div className="scene-float float-a">
                <div className="m-browser">
                  <div className="m-bar">
                    <span className="m-dots"><i /><i /><i /></span>
                    <span className="m-url"><LockIcon />votre-entreprise.fr</span>
                  </div>
                  <div className="m-page">
                    <div className="m-nav b" style={d(420)}>
                      <span className="m-logo">Votre entreprise<em>.</em></span>
                      <span className="m-links"><span>Services</span><span>Réalisations</span><span>Contact</span></span>
                      <span className="m-btn m-btn-sm">Devis gratuit</span>
                    </div>
                    <div className="m-hero">
                      <div className="m-photo b" style={d(560)}><i /><i /></div>
                      <div className="m-hero-text">
                        <span className="m-kicker b" style={d(620)}>Artisan · Votre ville</span>
                        <span className="m-title b" style={d(700)}>Votre savoir-faire, enfin visible <em>en ligne.</em></span>
                        <span className="m-lines b" style={d(800)}><i /><i /><i /></span>
                        <span className="m-actions b" style={d(900)}>
                          <span className="m-btn">Demander un devis</span>
                          <span className="m-btn m-btn-ghost">Nos services</span>
                        </span>
                      </div>
                    </div>
                    <div className="m-cards">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="m-card b" style={d(1000 + i * 90)}>
                          <i className="m-icon" />
                          <span className="m-lines"><i /><i /></span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Mobile ── */}
          <div className="scene-layer layer-phone">
            <div className="scene-in" style={d(650)}>
              <div className="scene-float float-b">
                <div className="m-phone">
                  <div className="m-screen">
                    <div className="m-status"><span>9:41</span><i /></div>
                    <div className="m-pnav"><span className="m-logo">Votre entreprise<em>.</em></span><span className="m-burger" /></div>
                    <div className="m-photo"><i /><i /></div>
                    <span className="m-title">Votre savoir-faire, enfin visible <em>en ligne.</em></span>
                    <span className="m-lines"><i /><i /></span>
                    <span className="m-btn m-btn-block">Demander un devis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Résultat de recherche ── */}
          <div className="scene-layer layer-search">
            <div className="scene-in" style={d(1350)}>
              <div className="scene-float float-c">
                <div className="m-float m-search">
                  <div className="m-searchbar"><SearchIcon />votre métier + votre ville</div>
                  <div className="m-result">
                    <span className="m-site"><i />votre-entreprise.fr</span>
                    <span className="m-rtitle"><em>Votre entreprise</em> · Artisan à votre ville</span>
                    <span className="m-lines"><i /><i /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Demande de devis reçue ── */}
          <div className="scene-layer layer-notif">
            <div className="scene-in scene-pop" style={d(1950)}>
              <div className="scene-float float-d">
                <div className="m-float m-notif">
                  <span className="m-notif-icon"><MailIcon /></span>
                  <span className="m-notif-text">
                    <b>Nouvelle demande de devis</b>
                    <span>via votre-entreprise.fr · à l&apos;instant</span>
                  </span>
                  <span className="m-notif-dot" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
