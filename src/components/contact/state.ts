export type ContactValues = { message: string; name: string; phone: string; email: string };

/** `contact` gäller telefon och e-post tillsammans, när båda är tomma. */
export type ContactErrors = Partial<Record<keyof ContactValues | "contact", string>>;

export type ContactState = {
  /**
   * invalid: fält att rätta. stopped: spamskyddet slog till, ett nytt försök går igenom.
   * failed: mejlet kom inte iväg. sent: Resend har tagit emot mejlet.
   */
  status: "idle" | "invalid" | "stopped" | "failed" | "sent";
  values: ContactValues;
  errors: ContactErrors;
};

export const initialState: ContactState = {
  status: "idle",
  values: { message: "", name: "", phone: "", email: "" },
  errors: {},
};

/** Fält för spamskyddet. */
export const TRAP_FIELD = "hemsida";
export const ELAPSED_FIELD = "elapsed";
