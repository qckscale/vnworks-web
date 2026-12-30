"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { choose, getConsent, getServerConsent, subscribe, type Choice } from "./consent";
import { startMeasuring, stopMeasuring } from "./googleTag";
import styles from "./ConsentBanner.module.scss";

export function ConsentBanner() {
  const consent = useSyncExternalStore(subscribe, getConsent, getServerConsent);
  const choice = consent?.choice;
  const reopened = consent?.reopened ?? false;

  const titleRef = useRef<HTMLHeadingElement>(null);
  const returnTo = useRef<Element>(null);

  useEffect(() => {
    if (choice === "yes") startMeasuring();
    if (choice === "no") stopMeasuring();
  }, [choice]);

  // Den som öppnar valet från sidfoten flyttas hit, och tillbaka efteråt.
  useEffect(() => {
    if (!reopened) return;
    returnTo.current = document.activeElement;
    titleRef.current?.focus();
  }, [reopened]);

  if (!consent || (consent.choice && !consent.reopened)) return null;

  function answer(next: Choice) {
    choose(next);
    if (returnTo.current instanceof HTMLElement) returnTo.current.focus({ preventScroll: true });
    returnTo.current = null;
  }

  return (
    <section className={styles.banner} aria-labelledby="kakor-rubrik" data-consent-banner>
      <div className={styles.inner}>
        <div>
          <h2 id="kakor-rubrik" ref={titleRef} tabIndex={-1}>
            Får vi mäta våra annonser?
          </h2>
          <p>
            Säger du ja sätter Google kakor som visar om en annons ledde till en förfrågan. Sidan
            fungerar likadant om du säger nej.{" "}
            {/* Ny flik, så att det som är ifyllt i formuläret finns kvar. */}
            <Link href="/integritetspolicy#kakor" target="_blank">
              Läs mer om kakor
            </Link>
          </p>
          {choice && (
            <p>
              Ditt val just nu: <strong>{choice === "yes" ? "Ja" : "Nej"}</strong>
            </p>
          )}
        </div>
        <div className={styles.buttons}>
          <button type="button" onClick={() => answer("no")}>
            Nej
          </button>
          <button type="button" onClick={() => answer("yes")}>
            Ja
          </button>
        </div>
      </div>
    </section>
  );
}
