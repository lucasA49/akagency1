"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getStoredConsent, CONSENT_EVENT } from "@/app/components/CookieConsent";

const TOKEN_KEY = "ak_visitor_token";

function getVisitorToken(): string | null {
  if (getStoredConsent() !== "accepted") return null;
  try {
    let token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      token = crypto.randomUUID();
      localStorage.setItem(TOKEN_KEY, token);
    }
    return token;
  } catch {
    return null;
  }
}

function ping(pathname: string) {
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path: pathname, token: getVisitorToken() }),
    keepalive: true,
  }).catch(() => {});
}

export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    ping(pathname);
  }, [pathname]);

  // If the visitor accepts consent after the initial page load, re-send a
  // ping for the current page so it counts toward unique visitors too.
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const onConsentChange = () => {
      if (getStoredConsent() === "accepted") ping(pathname);
    };
    window.addEventListener(CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT, onConsentChange);
  }, [pathname]);

  return null;
}
