import type { Metadata } from "next";
import { ArbeteList } from "@/components/arbeten/ArbeteList";
import { getArbeten, listMetadata } from "@/content/arbeten";

const lead = "Duschväggar, glasväggar, speglar och bastuglas som vi har mätt, beställt och monterat.";

export async function generateMetadata(): Promise<Metadata> {
  return listMetadata({
    title: "Arbeten: duschväggar, glasväggar och speglar efter mått | VNWorks",
    description: `${lead} Se bilderna och begär offert.`,
    path: "/arbeten",
    arbeten: await getArbeten(),
  });
}

export default async function ArbetenPage() {
  return <ArbeteList heading="Arbeten i glas efter mått" lead={lead} arbeten={await getArbeten()} />;
}
