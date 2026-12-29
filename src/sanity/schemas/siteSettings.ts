import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Inställningar",
  type: "document",
  fields: [
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      title: "E-post",
      type: "string",
      validation: (rule) => rule.required().email(),
    }),
    defineField({ name: "orgNumber", title: "Organisationsnummer", type: "string" }),
    defineField({ name: "area", title: "Arbetsområde", type: "string" }),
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
    }),
    defineField({ name: "seo", title: "SEO för startsidan", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Inställningar" }) },
});
