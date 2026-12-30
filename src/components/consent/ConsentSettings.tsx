"use client";

import { reopen } from "./consent";

export function ConsentSettings({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={reopen}>
      Ändra val om kakor
    </button>
  );
}
