import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Müşteri Yorumu",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Müşteri Adı",
      description: "Örn. Ayşe K. — tam soyadı yazmak zorunda değilsiniz.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      title: "Yorum",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "rating",
      title: "Yıldız (1–5)",
      type: "number",
      initialValue: 5,
      validation: (rule) => rule.required().min(1).max(5).integer(),
    }),
    defineField({
      name: "project",
      title: "Proje / Semt (isteğe bağlı)",
      description: "Örn. Kartaltepe Mah. projesi",
      type: "string",
    }),
    defineField({
      name: "source",
      title: "Kaynak",
      type: "string",
      options: {
        list: [
          { title: "Google", value: "google" },
          { title: "Diğer", value: "other" },
        ],
        layout: "radio",
      },
      initialValue: "google",
    }),
    defineField({
      name: "order",
      title: "Sıra",
      description: "Küçük sayı önce gösterilir.",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "text", rating: "rating" },
    prepare: ({ title, subtitle, rating }) => ({
      title: `${title} — ${"★".repeat(rating ?? 0)}`,
      subtitle,
    }),
  },
});
