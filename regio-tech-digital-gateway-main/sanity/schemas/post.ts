import { defineField, defineType } from "sanity";

const post = defineType({
  name: "post",
  title: "Beitrag",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),
    defineField({
      name: "excerpt",
      title: "Kurzbeschreibung",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "content",
      title: "Inhalt",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
      ],
    }),
    defineField({
      name: "image",
      title: "Listing Bild",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Label",
      type: "string",
      initialValue: "Mehr erfahren",
    }),
    defineField({
      name: "ctaUrl",
      title: "CTA Ziel (URL)",
      type: "url",
    }),
    defineField({
      name: "segment",
      title: "Segment",
      type: "reference",
      to: [{ type: "segment" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Veröffentlichungsdatum",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "segment.title",
      media: "image",
    },
  },
});

export default post;
