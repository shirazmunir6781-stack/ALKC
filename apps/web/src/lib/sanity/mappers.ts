import type { GalleryImage } from "@/content/gallery";
import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";
import type { Testimonial } from "@/content/testimonials";
import { urlFor } from "@/lib/sanity/client";

export type SanityImage = {
  _type?: string;
  asset?: { _ref?: string; _type?: string };
  alt?: string;
};

export type SanityService = {
  _id: string;
  title: string;
  slug?: { current?: string } | string;
  description?: string;
  longDescription?: string;
  mainImage?: SanityImage;
  ctaText?: string;
  order?: number;
};

export type SanityProject = {
  _id: string;
  title: string;
  featured?: boolean;
  prestigious?: boolean;
  client?: string;
  projectType?: string;
  location?: string;
  year?: string;
  contractor?: string;
  consultant?: string;
  scope?: string;
  summary?: string;
  mainImage?: SanityImage;
  gallery?: Array<SanityImage & { alt?: string }>;
  order?: number;
};

export type SanityGalleryImage = {
  _id: string;
  image?: SanityImage;
  alt?: string;
  category?: string;
  featured?: boolean;
  order?: number;
};

export type SanityTestimonial = {
  _id: string;
  clientName: string;
  location?: string;
  service?: string;
  quote: string;
  rating?: number;
  order?: number;
};

const galleryCategoryMap: Record<string, GalleryImage["category"]> = {
  doors: "wooden-doors",
  pergolas: "pergolas",
  cabinets: "cabinets",
  wardrobes: "wardrobes",
  tvwalls: "tv-walls",
  majlis: "majlis",
  cladding: "wall-cladding",
  tables: "meeting-tables",
};

function imageUrl(source: SanityImage | undefined, width = 1200, height = 900): string {
  if (!source?.asset) return "";
  return urlFor(source).width(width).height(height).format("webp").quality(85).url();
}

function slugValue(slug: SanityService["slug"]): string {
  if (!slug) return "";
  return typeof slug === "string" ? slug : (slug.current ?? "");
}

export function mapSanityService(doc: SanityService): Service | null {
  const slug = slugValue(doc.slug) as Service["slug"];
  if (!slug || !doc.title) return null;

  const heroImage = imageUrl(doc.mainImage, 1200, 1500);
  if (!heroImage) return null;

  return {
    slug,
    title: doc.title,
    shortDescription: doc.description ?? "",
    seoDescription: doc.longDescription ?? `${doc.title} by Al Khazna Carpentry, Musaffah Abu Dhabi`,
    heroImage,
    previewImage: heroImage,
    sourceFolder: "Doors" as Service["sourceFolder"],
  };
}

export function mapSanityProject(doc: SanityProject): Project {
  const coverImage = imageUrl(doc.mainImage, 1400, 1000);
  const images = (doc.gallery ?? [])
    .map((image) => imageUrl(image, 1200, 900))
    .filter(Boolean);

  const yearNumber = Number.parseInt(String(doc.year ?? "").slice(0, 4), 10);

  return {
    id: doc._id,
    title: doc.title,
    category: "wooden-doors",
    summary: doc.summary ?? doc.scope ?? "",
    location: doc.location ?? "Abu Dhabi, UAE",
    finish: doc.scope ?? "",
    coverImage,
    images,
    featured: Boolean(doc.featured),
    year: Number.isFinite(yearNumber) ? yearNumber : 0,
    client: doc.client,
    contractor: doc.contractor,
    consultant: doc.consultant,
    type: doc.projectType,
    scope: doc.scope,
    note: doc.prestigious ? "ALKC's most prestigious project" : undefined,
  };
}

export function mapSanityGalleryImage(doc: SanityGalleryImage): GalleryImage | null {
  const src = imageUrl(doc.image, 1200, 900);
  const category = galleryCategoryMap[doc.category ?? ""];
  if (!src || !category) return null;

  return {
    id: doc._id,
    category,
    src,
    alt: doc.alt ?? "Al Khazna Carpentry project photo",
  };
}

export function mapSanityTestimonial(doc: SanityTestimonial): Testimonial {
  const location = doc.location?.trim();
  const context = location || "Abu Dhabi, UAE";

  return {
    id: doc._id,
    name: doc.clientName,
    context,
    quote: doc.quote,
    rating: 5,
  };
}

