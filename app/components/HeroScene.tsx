"use client";

import { useEffect, useRef } from "react";
import { cssVars, d } from "@/app/components/ui";

/* Tranches du contour du téléphone, de l'avant vers l'arrière : l'arête polie
   qui accroche la lumière, le titane brossé, puis l'arrière plus sombre. */
const PHONE_EDGE = ["#b3b9c2", "#7a818c", "#5f6570", "#565c66", "#50565f", "#4b5059", "#464b53", "#40454c", "#393d44", "#2a2d33"];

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

          {/* ── Mobile : un iPhone en volume (tranche en titane, verre, Dynamic Island) ── */}
          <div className="scene-layer layer-phone">
            <div className="scene-in" style={d(650)}>
              <div className="m-phone-shadow" />
              <div className="scene-float float-b">
                <div className="m-phone">
                  {PHONE_EDGE.map((color, i) => (
                    <i
                      key={color + i}
                      className={`m-phone-slice${i >= 3 && i <= 6 ? " has-btn" : ""}${i === PHONE_EDGE.length - 1 ? " m-phone-back" : ""}`}
                      style={cssVars({ "--i": i + 1, "--c": color })}
                    />
                  ))}
                  <div className="m-phone-front">
                    <div className="m-bezel">
                      <div className="m-screen">
                        <div className="m-status"><span>9:41</span><i className="m-island" /><StatusIcons /></div>
                        <div className="m-pnav"><span className="m-logo">Votre entreprise<em>.</em></span><span className="m-burger" /></div>
                        <div className="m-photo"><i /><i /></div>
                        <span className="m-title">Votre savoir-faire, enfin visible <em>en ligne.</em></span>
                        <span className="m-lines"><i /><i /></span>
                        <span className="m-btn m-btn-block">Demander un devis</span>
                        <span className="m-safari"><LockIcon />votre-entreprise.fr</span>
                        <i className="m-home" />
                      </div>
                    </div>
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

/* Barre d'état de l'iPhone : réseau, Wi-Fi, batterie */
function StatusIcons() {
  return (
    <svg className="m-status-icons" viewBox="0 0 66 12" fill="currentColor">
      <rect x="0" y="7.6" width="3" height="3.9" rx="0.9" />
      <rect x="4.6" y="5.4" width="3" height="6.1" rx="0.9" />
      <rect x="9.2" y="3" width="3" height="8.5" rx="0.9" />
      <rect x="13.8" y="0.6" width="3" height="10.9" rx="0.9" />
      <path d="M22.6 4.7a9.2 9.2 0 0 1 13 0M25.3 7.4a5.4 5.4 0 0 1 7.6 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M29.1 11.4 27.2 9.5a2.7 2.7 0 0 1 3.8 0Z" />
      <rect x="40.5" y="0.9" width="21.5" height="10.4" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="42.4" y="2.8" width="17.7" height="6.6" rx="1.6" />
      <path d="M63.4 4.4v3.4a1.9 1.9 0 0 0 0-3.4Z" fillOpacity="0.4" />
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
