import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "btbr4cu2";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

export const CMS_LIST_QUERY = `{
  "services": *[_type == "service"] | order(order asc) {
    _id, title, "slug": slug.current, description, active, order
  },
  "projects": *[_type == "project"] | order(order asc) {
    _id, title, featured, prestigious, client, location, year, summary, projectType
  },
  "testimonials": *[_type == "testimonial"] | order(order asc) {
    _id, clientName, location, service, quote, rating, active, order
  },
  "gallery": *[_type == "galleryImage"] | order(order asc) {
    _id, alt, category, featured, active, order
  }
}`;

export const SERVICE_BY_ID_QUERY = `*[_type == "service" && _id == $id][0]{
  _id, title, "slug": slug.current, description, longDescription, ctaText, active, order,
  mainImage
}`;

export const PROJECT_BY_ID_QUERY = `*[_type == "project" && _id == $id][0]{
  _id, title, featured, prestigious, client, projectType, location, year,
  contractor, consultant, scope, summary, order, mainImage,
  gallery[]{
    _key,
    "url": asset->url
  }
}`;

export const TESTIMONIAL_BY_ID_QUERY = `*[_type == "testimonial" && _id == $id][0]{
  _id, clientName, location, service, quote, rating, active, order
}`;

export const GALLERY_BY_ID_QUERY = `*[_type == "galleryImage" && _id == $id][0]{
  _id, alt, category, featured, active, order, image
}`;

export type CmsDocType = "service" | "project" | "testimonial" | "galleryImage";
