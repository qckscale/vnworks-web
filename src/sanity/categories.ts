export const categories = [
  { value: "dusch", title: "Dusch" },
  { value: "glasvagg", title: "Glasvägg och glasparti" },
  { value: "spegel", title: "Spegel" },
  { value: "bastu", title: "Bastu" },
  { value: "ovrigt", title: "Övrigt" },
] as const;

export type Category = (typeof categories)[number]["value"];
