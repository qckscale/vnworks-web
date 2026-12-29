import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Sidtitel i Google",
      description: "Lämna tomt för att använda titeln.",
      type: "string",
      validation: (rule) => rule.max(60).warning("Google kapar ofta titlar över 60 tecken."),
    }),
    defineField({
      name: "description",
      title: "Beskrivning i Google",
      description: "Lämna tomt för att använda den korta beskrivningen.",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(155).warning("Google kapar ofta texter över 155 tecken."),
    }),
  ],
});
