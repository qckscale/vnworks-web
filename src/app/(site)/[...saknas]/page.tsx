import { notFound } from "next/navigation";

// Fångar alla okända adresser, så att 404-sidan får sidhuvud och sidfot.
export default function UnknownPage() {
  notFound();
}
