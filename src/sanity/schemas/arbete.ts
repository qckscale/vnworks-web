import { defineArrayMember, defineField, defineType } from "sanity";
import { categories } from "../categories";

export const arbete = defineType({
  name: "arbete",
  title: "Arbete",
  type: "document",
  groups: [
    { name: "content", title: "Innehåll", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      description: 'Beskriv jobbet, t.ex. "Måttbeställd dusch under snedtak".',
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Webbadress",
      description: 'Klicka på "Generate". Ändra helst inte efter publicering.',
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      group: "content",
      options: { list: categories.map(({ title, value }) => ({ title, value })), layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "area",
      title: "Område",
      description: "T.ex. Södermalm eller Nacka. Skriv aldrig kundens adress.",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "excerpt",
      title: "Kort beskrivning",
      description: "En eller två meningar. Visas i listan och i Google.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) => [
        rule.required(),
        rule.max(200).warning("Håll den gärna under 200 tecken."),
      ],
    }),
    defineField({
      name: "images",
      title: "Bilder",
      description: "Den första bilden blir omslag. Dra för att ändra ordning.",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Beskriv bilden",
              description: "Läses upp för den som inte ser bilden och används av Google.",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "body",
      title: "Om jobbet",
      description: "Vad ville kunden ha, vad var klurigt och hur löste ni det?",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Text", value: "normal" },
            { title: "Rubrik", value: "h2" },
          ],
        }),
      ],
    }),
    defineField({
      name: "featured",
      title: "Visa på startsidan",
      type: "boolean",
      group: "content",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Datum",
      description: "Nyast visas först.",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
  orderings: [
    { title: "Nyast först", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", category: "category", area: "area", media: "images.0" },
    prepare: ({ title, category, area, media }) => ({
      title,
      subtitle: [categories.find((c) => c.value === category)?.title, area].filter(Boolean).join(", "),
      media,
    }),
  },
});
