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
  if (!visible) return <ManageCookiesLink />;

  return (
    <>
      <div
        className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-[200] glass rounded-2xl p-5 shadow-2xl"
        style={{ background: "var(--surface)" }}
        role="dialog"
        aria-label="Consentement cookies"
      >
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          On utilise un identifiant anonyme pour mesurer le nombre de visiteurs uniques du site (statistiques internes uniquement — pas de publicité, pas de partage avec des tiers). Vous pouvez refuser sans que cela affecte votre navigation.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              setConsent("refused");
              setReopened(false);
            }}
            className="flex-1 text-sm font-semibold glass text-slate-300 hover:text-slate-100 px-4 py-2.5 rounded-xl transition-colors duration-200 cursor-pointer"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => {
              setConsent("accepted");
              setReopened(false);
            }}
            className="flex-1 text-sm font-semibold bg-gradient-to-r from-blue-500 to-violet-500 text-white px-4 py-2.5 rounded-xl hover:opacity-85 transition-opacity duration-200 cursor-pointer"
          >
            Accepter
          </button>
        </div>
      </div>
    </>
  );
}

function ManageCookiesLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("ak-open-consent"))}
      className="fixed bottom-3 left-3 z-[200] text-[11px] text-slate-600 hover:text-slate-400 underline underline-offset-2 transition-colors duration-200 cursor-pointer"
    >
      Cookies
    </button>
  );
}
