import { domainToASCII } from "node:url";
import type { ContactErrors, ContactValues } from "./state";

const MAX = { message: 4000, name: 100, phone: 40, email: 254 };

const EMAIL_LOCAL = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const EMAIL_DOMAIN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z0-9-]{2,}$/i;
const PHONE = /^[\d\s+()./\u2010-\u2013-]+$/;

function read(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

// En rad utan styrtecken eller osynliga tecken, så att texten är säker i ett mejlhuvud.
// Osynliga tecken följer ofta med när man kopierar ett telefonnummer på iPhone.
function singleLine(value: string) {
  return value.replace(/\p{Cf}/gu, "").replace(/[\p{Cc}\s]+/gu, " ").trim();
}

// Webbläsaren skickar radbrytningar som CRLF. Utan det här räknas varje rad ett tecken för långt.
function multiLine(value: string) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[^\P{Cc}\n\t]/gu, "")
    .trim();
}

// Ger adressen med domänen i ASCII (åäö blir punycode), eller null om den inte går att svara på.
function normalizeEmail(value: string) {
  const at = value.lastIndexOf("@");
  const local = value.slice(0, at);
  const domain = domainToASCII(value.slice(at + 1));
  const valid = at > 0 && at <= 64 && EMAIL_LOCAL.test(local) && EMAIL_DOMAIN.test(domain);
  return valid ? `${local}@${domain}` : null;
}

export function readValues(formData: FormData): ContactValues {
  return {
    message: multiLine(read(formData, "message")),
    name: singleLine(read(formData, "name")),
    phone: singleLine(read(formData, "phone")),
    email: singleLine(read(formData, "email")),
  };
}

export function validate({ message, name, phone, email }: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!message) {
    errors.message = "Skriv några ord om vad du vill ha gjort.";
  } else if (message.length > MAX.message) {
    errors.message = `Korta ned meddelandet. Det är ${message.length} tecken, och högst ${MAX.message} får plats.`;
  }

  if (!name) {
    errors.name = "Fyll i ditt namn.";
  } else if (name.length > MAX.name) {
    errors.name = `Korta ned namnet till högst ${MAX.name} tecken.`;
  }

  if (!phone && !email) {
    errors.contact = "Fyll i telefon eller e-post, så att vi kan svara dig.";
  }

  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (phone.length > MAX.phone || !PHONE.test(phone) || digits < 7 || digits > 15) {
      errors.phone = "Kontrollera numret. Skriv det med siffror, till exempel 070-174 06 05.";
    }
  }

  if (email && (email.length > MAX.email || !normalizeEmail(email))) {
    errors.email = "Kontrollera adressen. Den ska se ut som namn@exempel.se.";
  }

  return errors;
}

/** Tar emot värden som har passerat `validate`. */
export function toEmail({ message, name, phone, email }: ContactValues) {
  const replyTo = (email && normalizeEmail(email)) || undefined;

  return {
    replyTo,
    subject: `Offertförfrågan från ${name}`,
    text: [
      replyTo
        ? "Svara på det här mejlet, så går svaret till kunden."
        : "Kunden har inte lämnat någon e-post. Ring i stället för att svara på mejlet.",
      "",
      `Namn: ${name}`,
      `Telefon: ${phone || "inte ifyllt"}`,
      `E-post: ${replyTo ?? "inte ifyllt"}`,
      "",
      "Meddelande:",
      message,
      "",
      "Skickat från formuläret på vnworks.se.",
    ].join("\n"),
  };
}
