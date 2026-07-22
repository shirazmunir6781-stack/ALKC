import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured Project",
      type: "boolean",
      description: "Show in the Featured Projects section at the top of the Projects page",
      initialValue: false,
    }),
    defineField({
      name: "prestigious",
      title: "Prestigious Project",
      type: "boolean",
      description: "Show gold badge — use only for top projects like UAE Embassy",
      initialValue: false,
    }),
    defineField({
      name: "client",
      title: "Client Name",
      type: "string",
    }),
    defineField({
      name: "projectType",
      title: "Project Type",
      type: "string",
      options: {
        list: [
          { title: "Private Villa", value: "Private Villa" },
          { title: "Villa Complex", value: "Villa Complex" },
          { title: "Commercial Building", value: "Commercial Building" },
          { title: "Government / PWD", value: "Government / PWD" },
          { title: "Royal Residence", value: "Royal Residence" },
          { title: "International Commission", value: "International Commission" },
          { title: "Educational Institution", value: "Educational Institution" },
          { title: "Mosque", value: "Mosque" },
          { title: "Retail / Commercial", value: "Retail / Commercial" },
          { title: "Other", value: "Other" },
        ],
      },
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      placeholder: "e.g. Khalifa City, Abu Dhabi",
    }),
    defineField({
      name: "year",
      title: "Year Completed",
      type: "string",
      placeholder: "e.g. 2023 or 2023/2024",
    }),
    defineField({
      name: "contractor",
      title: "Contractor",
      type: "string",
    }),
    defineField({
      name: "consultant",
      title: "Consultant",
      type: "string",
    }),
    defineField({
      name: "scope",
      title: "Scope of Work",
      type: "text",
      rows: 3,
      description: "What work was done on this project",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 4,
      description: "Short summary shown on the website project cards",
    }),
    defineField({
      name: "mainImage",
      title: "Main Project Photo",
      type: "image",
      options: { hotspot: true },
      description: "Hero photo shown large at the top of the project display",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const featured = (context.document as { featured?: boolean } | undefined)?.featured;
          if (featured && !value) {
            return "Main photo is required for featured projects";
          }
          return true;
        }),
    }),
    defineField({
      name: "gallery",
      title: "Additional Project Photos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Alt Text (SEO)",
              type: "string",
              description: "Describe what is shown in this photo",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
      description: "Upload additional photos — shown in the photo strip below the main photo",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower number = shown first in featured projects list",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "location",
      media: "mainImage",
      year: "year",
      featured: "featured",
    },
    prepare({ title, subtitle, media, year, featured }) {
      return {
        title: `${featured ? "⭐ " : ""}${title ?? "Untitled"}`,
        subtitle: `${year ? `${year} · ` : ""}${subtitle || ""}`,
        media,
      };
    },
  },
  orderings: [
    {
      title: "Year (Newest First)",
      name: "yearDesc",
      by: [{ field: "year", direction: "desc" }],
    },
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
