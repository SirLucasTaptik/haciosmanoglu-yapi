import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog Yazısı",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Başlık", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      description: "Örnek: bakirkoy-kentsel-donusum-kira-yardimi",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Kısa özet",
      description: "Listede ve Google açıklamasında görünür (en fazla 160 karakter).",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: "coverImage",
      title: "Kapak görseli",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alternatif metin", type: "string" })],
    }),
    defineField({
      name: "publishedAt",
      title: "Yayın tarihi",
      type: "date",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "İçerik",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Paragraf", value: "normal" },
            { title: "Ara başlık", value: "h2" },
            { title: "Küçük başlık", value: "h3" },
          ],
          lists: [
            { title: "Madde işaretli", value: "bullet" },
            { title: "Numaralı", value: "number" },
          ],
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    { title: "Yayın tarihi (yeni)", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "coverImage" } },
});
