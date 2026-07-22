import {
  galleryCategories,
  galleryImages as localGalleryImages,
  type GalleryCategory,
  type GalleryImage,
} from "@/content/gallery";
import { client, isSanityConfigured, sanityFetchOptions } from "@/lib/sanity/client";
import { mapSanityGalleryImage, type SanityGalleryImage } from "@/lib/sanity/mappers";
import { FEATURED_GALLERY_QUERY, GALLERY_QUERY } from "@/lib/sanity/queries";

export function getGalleryCategories(): GalleryCategory[] {
  return galleryCategories;
}

function mergeGalleryImages(sanityImages: GalleryImage[], localImages: GalleryImage[]): GalleryImage[] {
  const seen = new Set(sanityImages.map((image) => image.id));
  const locals = localImages.filter((image) => !seen.has(image.id));
  // Keep existing site photos, and put newly added Sanity photos first.
  return [...sanityImages, ...locals];
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  if (!isSanityConfigured) {
    return localGalleryImages;
  }

  try {
    const docs = await client.fetch<SanityGalleryImage[]>(GALLERY_QUERY, {}, sanityFetchOptions);
    const mapped = docs
      .map(mapSanityGalleryImage)
      .filter((image): image is GalleryImage => Boolean(image));
    return mergeGalleryImages(mapped, localGalleryImages);
  } catch {
    return localGalleryImages;
  }
}

export async function getFeaturedGalleryImages(): Promise<GalleryImage[]> {
  if (!isSanityConfigured) {
    return localGalleryImages.slice(0, 8);
  }

  try {
    const docs = await client.fetch<SanityGalleryImage[]>(FEATURED_GALLERY_QUERY, {}, sanityFetchOptions);
    const mapped = docs
      .map(mapSanityGalleryImage)
      .filter((image): image is GalleryImage => Boolean(image));
    return mergeGalleryImages(mapped, localGalleryImages).slice(0, 12);
  } catch {
    return localGalleryImages.slice(0, 8);
  }
}
