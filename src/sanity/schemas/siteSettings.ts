import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Inställningar",
  type: "document",
  fields: [
    defineField({
      name: "phone",
      title: "Telefon",
      description: "Skriv numret som det ska visas på sidan, t.ex. 070-123 45 67.",
      type: "string",
      validation: (rule) =>
        rule.required().regex(/^\+?[\d\s()-]{7,20}$/, { name: "telefonnummer" }),
    }),
    defineField({
      name: "email",
      title: "E-post",
      type: "string",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "orgNumber",
      title: "Organisationsnummer",
      description: "Visas i sidfoten när det är ifyllt.",
      type: "string",
    }),
    defineField({
      name: "area",
      title: "Arbetsområde",
      description: "Visas i sidfoten.",
      type: "string",
    }),
    defineField({
      name: "faq",
      title: "Vanliga frågor",
      type: "array",
      of: [
        defineArrayMember({
          name: "faqItem",
          title: "Fråga",
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Fråga",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Svar",
              type: "text",
              rows: 4,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "seo", title: "SEO för startsidan", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Inställningar" }) },
});
