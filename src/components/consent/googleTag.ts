import { adsId, conversionTarget, isAdsEnabled } from "@/lib/ads";
import { getConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

let isLoaded = false;

// Google läser bara anrop som ligger i kön som `arguments`, inte som en vanlig lista.
function gtag(...args: unknown[]): void;
function gtag() {
  (window.dataLayer ??= []).push(arguments);
}

const consentFor = (measurement: "granted" | "denied") => ({
  ad_storage: measurement,
  ad_user_data: measurement,
  // Vi mäter bara förfrågningar. Ingen annonsering riktas mot den som har besökt sidan.
  ad_personalization: "denied",
  analytics_storage: "denied",
});

/** Hämtar taggen från Google. Får bara anropas när besökaren har sagt ja. */
export function startMeasuring() {
  if (isLoaded) return gtag("consent", "update", consentFor("granted"));
  isLoaded = true;

  gtag("consent", "default", consentFor("granted"));
  gtag("js", new Date());
  gtag("config", adsId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(adsId)}`;
  document.head.append(script);
}

/** Besökaren har sagt nej. Tar även bort kakor från ett tidigare ja. */
export function stopMeasuring() {
  if (isLoaded) gtag("consent", "update", consentFor("denied"));

  const names = document.cookie.split("; ").map((cookie) => cookie.split("=")[0]);
  for (const name of names.filter((name) => name.startsWith("_gcl_"))) {
    // Google sätter kakorna på huvuddomänen, med punkt före.
    for (const domain of ["", `; domain=.${location.hostname}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

/** Räknar en skickad förfrågan. Inget av det besökaren skrev följer med. */
export function trackRequest() {
  if (!isAdsEnabled || getConsent().choice !== "yes") return;
  gtag("event", "conversion", { send_to: conversionTarget });
}
