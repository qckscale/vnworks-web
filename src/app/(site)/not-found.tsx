import Link from "next/link";
import { Message } from "@/components/arbeten/Message";

export default function NotFound() {
  return (
    <Message title="Sidan finns inte" text="Adressen kan vara felskriven eller ha ändrats.">
      <Link href="/">Till startsidan</Link>
    </Message>
  );
}
