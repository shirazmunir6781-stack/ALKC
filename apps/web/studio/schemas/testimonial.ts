import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({
      name: "clientName",
      title: "Client Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Client Location",
      type: "string",
      placeholder: "e.g. Abu Dhabi, UAE",
    }),
    defineField({
      name: "service",
      title: "Service Used",
      type: "string",
      options: {
        list: [
          "Wooden Doors",
          "Pergola",
          "Kitchen Cabinets",
          "Wardrobes",
          "TV Wall Unit",
          "Majlis Woodwork",
          "Wall Cladding",
          "Meeting Table",
          "Multiple Services",
        ],
      },
    }),
    defineField({
      name: "quote",
      title: "Testimonial",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "rating",
      title: "Star Rating",
      type: "number",
      options: {
        list: [
          { title: "⭐⭐⭐⭐⭐ 5 Stars", value: 5 },
          { title: "⭐⭐⭐⭐ 4 Stars", value: 4 },
          { title: "⭐⭐⭐ 3 Stars", value: 3 },
        ],
      },
      initialValue: 5,
    }),
    defineField({
      name: "active",
      title: "Show on Website",
      type: "boolean",
      initialValue: true,
      description: "Toggle off to hide without deleting",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower number = shown first",
    }),
  ],
  preview: {
    select: {
      title: "clientName",
      subtitle: "quote",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? `${subtitle.substring(0, 60)}...` : "",
      };
    },
  },
});
