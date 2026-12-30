// Besökarens val om annonskakor. Själva valet är nödvändigt att spara och kräver inget samtycke.
export type Choice = "yes" | "no";

type State = {
  choice: Choice | null;
  /** Besökaren har öppnat valet igen från sidfoten. */
  reopened: boolean;
};

const STORAGE_KEY = "vnworks-annonskakor";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // Fråga igen efter ett år.

let state: State | null = null;
const listeners = new Set<() => void>();

function readStored(): Choice | null {
  try {
    const { choice, savedAt } = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") ?? {};
    const isValid = (choice === "yes" || choice === "no") && Date.now() - savedAt < MAX_AGE_MS;
    return isValid ? choice : null;
  } catch {
    return null;
  }
}

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

export const getConsent = () => (state ??= { choice: readStored(), reopened: false });

/** På servern är valet okänt, så då visas ingen banner. */
export const getServerConsent = () => null;

export function subscribe(listener: () => void) {
  // Ett ändrat val i en flik ska gälla i alla.
  const onStorage = ({ key }: StorageEvent) => {
    if (key === STORAGE_KEY || key === null) setState({ choice: readStored(), reopened: false });
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function choose(choice: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, savedAt: Date.now() }));
  } catch {
    // Går det inte att spara gäller valet tills sidan laddas om.
  }
  setState({ choice, reopened: false });
}

export const reopen = () => setState({ ...getConsent(), reopened: true });
