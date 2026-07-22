import { defineField, defineType } from "sanity";

export default defineType({
  name: "galleryImage",
  title: "Gallery",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt Text (SEO — Required)",
      type: "string",
      description: "Example: Custom wooden door by Al Khazna Carpentry Abu Dhabi",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Wooden Doors", value: "doors" },
          { title: "Pergolas", value: "pergolas" },
          { title: "Cabinets", value: "cabinets" },
          { title: "Wardrobes", value: "wardrobes" },
          { title: "TV Walls", value: "tvwalls" },
          { title: "Majlis", value: "majlis" },
          { title: "Wall Cladding", value: "cladding" },
          { title: "Meeting Tables", value: "tables" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Feature on Homepage",
      type: "boolean",
      initialValue: false,
      description: "Show this photo in the homepage gallery teaser",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower number = shown first",
    }),
    defineField({
      name: "active",
      title: "Show in Gallery",
      type: "boolean",
      initialValue: true,
      description: "Toggle off to hide without deleting",
    }),
  ],
  preview: {
    select: {
      media: "image",
      category: "category",
      alt: "alt",
    },
    prepare({ media, category, alt }) {
      return {
        title: alt || "No alt text",
        subtitle: category,
        media,
      };
    },
  },
  orderings: [
    {
      title: "Category",
      name: "categoryAsc",
      by: [{ field: "category", direction: "asc" }],
    },
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
