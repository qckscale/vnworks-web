"use server";

import { sendToVNWorks } from "@/lib/email";
import { readValues, toEmail, validate } from "./request";
import { ELAPSED_FIELD, TRAP_FIELD, type ContactState } from "./state";

const MIN_ELAPSED_MS = 3000;

// Utan JavaScript finns ingen tid att kontrollera. Då gäller bara fältet som ska vara tomt.
function looksAutomated(formData: FormData) {
  const elapsed = formData.get(ELAPSED_FIELD);
  return Boolean(formData.get(TRAP_FIELD)) || (Boolean(elapsed) && !(Number(elapsed) >= MIN_ELAPSED_MS));
}

export async function requestQuote(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = readValues(formData);
  const errors = validate(values);

  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  if (looksAutomated(formData)) {
    console.warn("[kontakt] En förfrågan stoppades av spamskyddet.");
    return { status: "stopped", values, errors };
  }

  const sent = await sendToVNWorks(toEmail(values));
  return { status: sent ? "sent" : "failed", values, errors };
}
