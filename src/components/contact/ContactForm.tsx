"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { trackRequest } from "@/components/consent/googleTag";
import type { HomeContent } from "@/content/home";
import type { SiteSettings } from "@/content/settings";
import { requestQuote } from "./actions";
import { ELAPSED_FIELD, initialState, TRAP_FIELD, type ContactState } from "./state";
import styles from "./ContactForm.module.scss";

type Props = {
  content: HomeContent["contact"]["form"];
  settings: Pick<SiteSettings, "phone" | "email">;
  mailto: string;
};

// Tappad uppkoppling eller en ny version av sidan kastar ett fel i stället för att svara.
// Utan det här skulle hela sidan bytas mot en felsida och texten försvinna.
async function requestQuoteSafely(previous: ContactState, formData: FormData) {
  try {
    return await requestQuote(previous, formData);
  } catch {
    const read = (name: string) => String(formData.get(name) ?? "");
    return {
      status: "failed",
      values: {
        message: read("message"),
        name: read("name"),
        phone: read("phone"),
        email: read("email"),
      },
      errors: {},
    } satisfies ContactState;
  }
}

// Servern måste få själva Server Action, annars fungerar inte formuläret utan JavaScript.
const action = typeof window === "undefined" ? requestQuote : requestQuoteSafely;

export function ContactForm({ content, settings, mailto }: Props) {
  // Utan JavaScript laddas sidan om. Adressen gör att besökaren hamnar vid svaret.
  const [state, formAction, pending] = useActionState(action, initialState, "/#offert");
  const { status, values, errors } = state;

  const rootRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef<number>(null);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  useEffect(() => {
    if (state.status === "idle") return;
    if (state.status === "sent") trackRequest();
    const target = state.status === "invalid" ? "[aria-invalid=true]" : "[data-notice]";
    rootRef.current?.querySelector<HTMLElement>(target)?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent) {
    if (pending) return event.preventDefault();
    if (elapsedRef.current && startedAt.current !== null) {
      elapsedRef.current.value = String(Math.round(performance.now() - startedAt.current));
    }
  }

  const phoneLink = <a href={settings.phone.href}>{settings.phone.display}</a>;
  const mailLink = <a href={mailto}>{settings.email}</a>;

  if (status === "sent") {
    const sentCheck =
      values.phone && values.email
        ? "Stämmer inte uppgifterna?"
        : values.email
          ? "Stämmer inte adressen?"
          : "Stämmer inte numret?";

    return (
      <div id="offert" ref={rootRef} className={styles.root}>
        <div className={styles.sent} data-notice tabIndex={-1}>
          <h3>{content.sentTitle}</h3>
          <p>
            Vi svarar dig på{" "}
            <strong>{[values.phone, values.email].filter(Boolean).join(" eller ")}</strong>.{" "}
            {sentCheck} Ring {phoneLink}.
          </p>
          <p>
            Har du bilder eller en ritning? Mejla dem till {mailLink} och skriv ditt namn i mejlet.
          </p>
        </div>
      </div>
    );
  }

  const contactHint = "kontakt-hint";

  return (
    <div id="offert" ref={rootRef} className={styles.root}>
      {status === "invalid" && (
        <p className={styles.summary}>Förfrågan är inte skickad än. Rätta det som är markerat.</p>
      )}
      {status === "stopped" && (
        <Notice title="Förfrågan är inte skickad än">
          Vårt spamskydd stoppade den. Tryck på Begär offert en gång till. Fungerar det inte, ring{" "}
          {phoneLink} eller mejla {mailLink}.
        </Notice>
      )}
      {status === "failed" && (
        <Notice title="Det gick inte att skicka förfrågan">
          Ring {phoneLink} eller mejla {mailLink} i stället. Det du skrev finns kvar här, så du kan
          också försöka igen om en stund.
        </Notice>
      )}

      <form
        action={formAction}
        onSubmit={handleSubmit}
        className={styles.form}
        aria-label="Begär offert"
        noValidate
      >
        <Field id="kontakt-meddelande" label="Meddelande" error={errors.message}>
          {(aria) => (
            <textarea {...aria} name="message" rows={5} required defaultValue={values.message} />
          )}
        </Field>

        <Field id="kontakt-namn" label="Namn" error={errors.name}>
          {(aria) => (
            <input
              {...aria}
              name="name"
              type="text"
              autoComplete="name"
              autoCapitalize="words"
              required
              defaultValue={values.name}
            />
          )}
        </Field>

        <div className={styles.pair}>
          <Field
            id="kontakt-telefon"
            label="Telefon"
            error={errors.phone}
            describedBy={contactHint}
            invalid={Boolean(errors.contact)}
          >
            {(aria) => (
              <input
                {...aria}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                defaultValue={values.phone}
              />
            )}
          </Field>
          <Field
            id="kontakt-epost"
            label="E-post"
            error={errors.email}
            describedBy={contactHint}
            invalid={Boolean(errors.contact)}
          >
            {(aria) => (
              <input
                {...aria}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                defaultValue={values.email}
              />
            )}
          </Field>
          <p id={contactHint} className={errors.contact ? styles.error : styles.hint}>
            {errors.contact ?? "Det räcker med ett av dem."}
          </p>
        </div>

        <div className={styles.trap} aria-hidden="true">
          <label htmlFor="kontakt-hemsida">Lämna det här fältet tomt</label>
          <input id="kontakt-hemsida" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
        </div>
        <input ref={elapsedRef} type="hidden" name={ELAPSED_FIELD} />

        <div className={styles.submit}>
          <button type="submit" aria-disabled={pending}>
            {pending ? "Skickar …" : "Begär offert"}
          </button>
          <p className={styles.hint}>
            {content.privacy} Läs mer i vår{" "}
            {/* Ny flik, så att det som är ifyllt i formuläret finns kvar. */}
            <Link href="/integritetspolicy" target="_blank">
              integritetspolicy
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.notice} data-notice tabIndex={-1}>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

type FieldAria = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  /** Text utanför fältet som också hör till det. */
  describedBy?: string;
  /** Felet står i texten som `describedBy` pekar på. */
  invalid?: boolean;
  children: (aria: FieldAria) => ReactNode;
};

function Field({ id, label, error, describedBy, invalid, children }: FieldProps) {
  const errorId = `${id}-fel`;

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        "aria-invalid": error || invalid ? true : undefined,
        "aria-describedby": [error && errorId, describedBy].filter(Boolean).join(" ") || undefined,
      })}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
