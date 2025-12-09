import { defineField, defineType } from "sanity";

const homePage = defineType({
  name: "homePage",
  title: "Startseite",
  type: "document",
  fields: [
    defineField({
      name: "heroTitle",
      title: "Hero Titel",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Untertitel",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "heroCtaText",
      title: "CTA Text",
      type: "string",
      initialValue: "Entdecken Sie unsere Bereiche",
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
    defineField({
      name: "segments",
      title: "Segmente",
      type: "array",
      of: [{ type: "reference", to: [{ type: "segment" }] }],
      validation: (Rule) => Rule.min(1).error("Mindestens ein Segment auswählen."),
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Startseite",
      };
    },
  },
});

export default homePage;
