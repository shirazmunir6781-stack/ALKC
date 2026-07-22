import { defineField, defineType } from "sanity";

export default defineType({
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Service Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Service Description",
      type: "text",
      rows: 4,
      description: "Short description shown on the services page",
    }),
    defineField({
      name: "longDescription",
      title: "Full Description",
      type: "text",
      rows: 8,
      description: "Detailed description with keywords for SEO",
    }),
    defineField({
      name: "mainImage",
      title: "Service Photo",
      type: "image",
      options: { hotspot: true },
      description: "Main photo shown on the services card",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
      placeholder: "e.g. Get a Quote for Wooden Doors →",
      initialValue: "Get a Free Quote →",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower number = shown first. 1 = first service shown.",
    }),
    defineField({
      name: "active",
      title: "Show on Website",
      type: "boolean",
      initialValue: true,
      description: "Toggle off to hide this service without deleting it",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      order: "order",
    },
    prepare({ title, media, order }) {
      return {
        title: `${order ?? ""}. ${title ?? "Untitled"}`.replace(/^\. /, ""),
        media,
      };
    },
  },
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
