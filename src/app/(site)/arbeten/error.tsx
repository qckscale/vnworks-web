"use client";

import { Message } from "@/components/arbeten/Message";

export default function ArbetenError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Message
      title="Arbetena gick inte att hämta"
      text="Försök igen om en stund, eller ring oss så berättar vi om liknande jobb."
    >
      <button type="button" onClick={() => retry()}>
        Försök igen
      </button>
    </Message>
  );
}
