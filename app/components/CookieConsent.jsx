"use client";

import { useEffect, useState } from "react";

const CONSENT_KEY = "viroslabs-cookie-consent";
const OPEN_EVENT = "viroslabs-open-cookie-settings";

function loadGoogleAnalytics(measurementId) {
  if (!measurementId || document.getElementById("viros-google-analytics")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.id = "viros-google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    const consent = window.localStorage.getItem(CONSENT_KEY);
    const frameId = window.requestAnimationFrame(() => {
      setVisible(consent !== "accepted" && consent !== "rejected");
    });

    if (consent === "accepted") {
      loadGoogleAnalytics(measurementId);
    }

    const openSettings = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, openSettings);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(OPEN_EVENT, openSettings);
    };
  }, [measurementId]);

  function saveConsent(value) {
    window.localStorage.setItem(CONSENT_KEY, value);
    if (value === "accepted") {
      loadGoogleAnalytics(measurementId);
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 text-brand-dark shadow-2xl sm:p-6"
    >
      <h2 id="cookie-consent-title" className="text-lg font-bold">
        Privacidade e cookies
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Usamos cookies opcionais do Google Analytics para compreender o uso do
        site e melhorar a experiência. Sem o seu consentimento, o analytics não
        será carregado.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => saveConsent("rejected")}
          className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Apenas necessários
        </button>
        <button
          type="button"
          onClick={() => saveConsent("accepted")}
          className="rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Aceitar cookies
        </button>
      </div>
    </aside>
  );
}
