import { defineField, defineType } from "sanity";

const segment = defineType({
  name: "segment",
  title: "Segment",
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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Untertitel",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Kurzbeschreibung (Grid)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "description",
      title: "Beschreibung",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "icon",
      title: "Icon/Emoji",
      type: "string",
      description: "Emoji oder kurzer Text für die Box",
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero Video URL (extern)",
      type: "url",
    }),
    defineField({
      name: "heroVideoFile",
      title: "Hero Video Datei (Upload)",
      type: "file",
      options: { accept: "video/*" },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "slug.current",
      media: "heroVideoFile",
    },
  },
});

export default segment;
