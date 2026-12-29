import Link from "next/link";
import { Message } from "@/components/arbeten/Message";

export default function NotFound() {
  return (
    <Message title="Arbetet finns inte" text="Det kan ha tagits bort eller fått en ny adress.">
      <Link href="/arbeten">Se alla arbeten</Link>
    </Message>
  );
}
