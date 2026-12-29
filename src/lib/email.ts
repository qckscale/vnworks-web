import { createHash } from "node:crypto";
import { Resend } from "resend";

type TextEmail = { subject: string; text: string; replyTo?: string };

const TIMEOUT_MS = 8000;

/**
 * Skickar ett textmejl till VNWorks. Svarar true bara när Resend har tagit emot det.
 * Loggar aldrig innehåll eller Resends feltext, eftersom de kan innehålla personuppgifter.
 */
export async function sendToVNWorks({ subject, text, replyTo }: TextEmail): Promise<boolean> {
  const env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY?.trim(),
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL?.trim(),
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL?.trim(),
  };
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env;

  if (!key || !to || !from) {
    const missing = Object.entries(env).flatMap(([name, value]) => (value ? [] : [name]));
    console.error(`[kontakt] Mejlet skickades inte. Miljövariabler saknas: ${missing.join(", ")}`);
    return false;
  }

  const email = { from, to, subject, text, ...(replyTo && { replyTo }) };

  try {
    const { data, error } = await new Resend(key).emails.send(email, {
      // Samma innehåll ger samma nyckel. Ett nytt försök efter en timeout blir alltså inte två mejl.
      idempotencyKey: createHash("sha256").update(JSON.stringify(email)).digest("hex"),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (data?.id) return true;
    console.error(
      `[kontakt] Mejlet skickades inte. Resend: ${error?.name ?? "svar utan id"} (${error?.statusCode ?? "ingen statuskod"})`,
    );
  } catch (error) {
    console.error(
      `[kontakt] Mejlet skickades inte: ${error instanceof Error ? error.name : "okänt fel"}`,
    );
  }
  return false;
}
