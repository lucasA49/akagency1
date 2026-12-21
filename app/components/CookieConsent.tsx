"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

export const CONSENT_KEY = "ak_consent";
export const CONSENT_EVENT = "ak-consent-changed";
const REOPEN_EVENT = "ak-open-consent";

export type Consent = "accepted" | "refused";

export function getStoredConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "refused" ? value : null;
  } catch {
    return null;
  }
}

function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
    if (value === "refused") {
      localStorage.removeItem("ak_visitor_token");
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
  } catch {
    // localStorage unavailable (private mode, etc.) — nothing we can do.
  }
}

function subscribeToConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  return () => window.removeEventListener(CONSENT_EVENT, callback);
}

// Consent lives in localStorage, outside React — useSyncExternalStore reads
// it without the hydration mismatch a useState+useEffect mirror would cause
// (server never knows the client's stored consent).
function useConsent(): Consent | null {
  return useSyncExternalStore(subscribeToConsent, getStoredConsent, () => null);
}

export default function CookieConsent() {
  const pathname = usePathname();
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);

  const visible = reopened || consent === null;

  if (pathname.startsWith("/admin")) return null;
  if (!visible) return null;

  return (
    <div className="cookie-banner theme-white" role="dialog" aria-label="Consentement cookies">
      <p className="text-[13px] leading-snug sm:text-sm sm:leading-relaxed muted mb-3.5 sm:mb-4">
        On utilise un identifiant anonyme pour mesurer le nombre de visiteurs uniques du site (statistiques internes uniquement — pas de publicité, pas de partage avec des tiers). Vous pouvez refuser sans que cela affecte votre navigation.
      </p>
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => {
            setConsent("refused");
            setReopened(false);
          }}
          className="btn btn-line btn-sm flex-1"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => {
            setConsent("accepted");
            setReopened(false);
          }}
          className="btn btn-ink btn-sm flex-1"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}

/** Rouvre le bandeau de consentement (lien « Gérer les cookies » du pied de page). */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(REOPEN_EVENT))}
      className={className}
    >
      Gérer les cookies
    </button>
  );
}
