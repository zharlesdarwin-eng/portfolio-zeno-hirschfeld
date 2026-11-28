/**
 * @file CookieConsent.tsx
 * @description AVG / GDPR-conforme cookie-toestemmingsbanner met ondersteuning voor
 *              functionele en privacyvriendelijke analytische cookies (Vercel Analytics).
 * 
 * @layer Components / Compliance & Privacy
 * @architecture Client Component ("use client") met localStorage-persistentie en een
 *              event-gestuurde heropeningsfunctie ("open-cookie-settings").
 */

"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Cookie, X } from "lucide-react";

export const COOKIE_CONSENT_KEY = "zh_cookie_consent";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Controleer of de bezoeker al een keuze heeft gemaakt
    const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!savedConsent) {
      // Toon de banner met een korte vloeiende vertraging
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // Luister naar handmatige heropenings-verzoeken vanuit de footer / instellingen
  useEffect(() => {
    const handleOpenSettings = () => {
      setIsVisible(true);
    };

    window.addEventListener("open-cookie-settings", handleOpenSettings);
    return () => window.removeEventListener("open-cookie-settings", handleOpenSettings);
  }, []);

  /**
   * Slaat de keuze van de bezoeker op en verzendt een window-event
   */
  const handleConsent = (choice: "accepted" | "declined") => {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    window.dispatchEvent(new CustomEvent("cookie-consent-changed", { detail: choice }));
    setIsVisible(false);
  };

  if (!mounted || !isVisible) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Cookie- en privacyvoorkeuren"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[90] bg-white/95 dark:bg-[#11161d]/95 backdrop-blur-md border border-[#D3DCE1] dark:border-slate-800 shadow-2xl rounded-2xl p-5 text-slate-800 dark:text-slate-200 animate-in slide-in-from-bottom-5 fade-in duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#287094]/10 dark:bg-cyan-500/15 text-[#287094] dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
            <Cookie className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold font-heading text-[#287094] dark:text-cyan-400">
            Privacy &amp; Cookies
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-md transition-colors"
          aria-label="Sluit cookiebanner tijdelijk"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Toelichtingstekst */}
      <p className="text-xs text-slate-600 dark:text-slate-300 my-3.5 leading-relaxed">
        Deze website maakt gebruik van privacyvriendelijke analytische cookies (via Vercel Analytics) om geanonimiseerde bezoekstatistieken te verzamelen. Er worden <span className="font-semibold text-slate-800 dark:text-white">geen</span> persoonsgegevens of tracking-cookies van derden ingezet.
      </p>

      {/* Actieknoppen */}
      <div className="flex items-center justify-end gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => handleConsent("declined")}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          Alleen noodzakelijk
        </button>
        <button
          type="button"
          onClick={() => handleConsent("accepted")}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-[#287094] hover:bg-[#1f5977] dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#287094]"
        >
          Accepteren
        </button>
      </div>
    </aside>
  );
}
