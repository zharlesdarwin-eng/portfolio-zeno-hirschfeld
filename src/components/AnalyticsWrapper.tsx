/**
 * @file AnalyticsWrapper.tsx
 * @description Consent-afhankelijke wrapper voor Vercel Web Analytics en Speed Insights.
 * 
 * @layer Analytics / Compliance
 * @architecture Client Component ("use client") die Vercel Analytics uitsluitend initialiseert
 *              wanneer de bezoeker hiervoor expliciet toestemming heeft gegeven (`zh_cookie_consent === "accepted"`).
 */

"use client";

import React, { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { COOKIE_CONSENT_KEY } from "@/components/CookieConsent";

export default function AnalyticsWrapper() {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    // 1. Controleer initiële toestemmingsstatus
    const current = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (current === "accepted") {
      setHasConsent(true);
    }

    // 2. Luister naar realtime toestemmingswijzigingen (zonder pagina-herlaad)
    const handleConsentChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === "accepted") {
        setHasConsent(true);
      } else {
        setHasConsent(false);
      }
    };

    window.addEventListener("cookie-consent-changed", handleConsentChange);
    return () => window.removeEventListener("cookie-consent-changed", handleConsentChange);
  }, []);

  // Rendert uitsluitend analytics wanneer er expliciet akkoord is gegeven
  if (!hasConsent) {
    return null;
  }

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
