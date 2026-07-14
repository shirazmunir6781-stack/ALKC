import { galleryCategories, galleryImages, type GalleryCategory, type GalleryImage } from "@/content/gallery";

export function getGalleryCategories(): GalleryCategory[] {
  return galleryCategories;
}

export function getGalleryImages(): GalleryImage[] {
  return galleryImages;
}

