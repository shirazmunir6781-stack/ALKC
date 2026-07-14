import type { Service } from "@/content/services";

export type GalleryCategory = {
  slug: Service["slug"] | "all";
  label: string;
};

export type GalleryImage = {
  id: string;
  category: Service["slug"];
  src: string;
  alt: string;
};

export const galleryCategories: GalleryCategory[] = [
  { slug: "all", label: "All" },
  { slug: "wooden-doors", label: "Wooden Doors" },
  { slug: "pergolas", label: "Pergolas" },
  { slug: "cabinets", label: "Cabinets" },
  { slug: "wardrobes", label: "Wardrobes" },
  { slug: "tv-walls", label: "TV Walls" },
  { slug: "majlis", label: "Majlis" },
  { slug: "wall-cladding", label: "Wall Cladding" },
  { slug: "meeting-tables", label: "Meeting Tables" },
];

const gallerySeeds: Array<{ category: Service["slug"]; count: number; altBase: string }> = [
  {
    category: "wooden-doors",
    count: 6,
    altBase: "Custom wooden door by Al Khazna Carpentry Abu Dhabi",
  },
  {
    category: "pergolas",
    count: 3,
    altBase: "Handcrafted pergola — ALKC, Musaffah Abu Dhabi",
  },
  {
    category: "cabinets",
    count: 6,
    altBase: "Built-in kitchen cabinets Abu Dhabi — Al Khazna Carpentry",
  },
  {
    category: "wardrobes",
    count: 5,
    altBase: "Custom wardrobe Abu Dhabi — Al Khazna Carpentry",
  },
  {
    category: "tv-walls",
    count: 6,
    altBase: "TV wall unit Abu Dhabi — Al Khazna Carpentry ALKC",
  },
  {
    category: "majlis",
    count: 2,
    altBase: "Majlis woodwork Abu Dhabi — Al Khazna Carpentry",
  },
  {
    category: "wall-cladding",
    count: 2,
    altBase: "Wooden wall cladding Abu Dhabi — ALKC",
  },
  {
    category: "meeting-tables",
    count: 2,
    altBase: "Conference table Abu Dhabi — Al Khazna Carpentry",
  },
];

const extraGalleryImages: GalleryImage[] = [
  {
    id: "g-wardrobes-wardrobe1234",
    category: "wardrobes",
    src: "/images/gallery/wardrobes/wardrobe1234.png",
    alt: "Custom wardrobe 1234 — Al Khazna Carpentry Abu Dhabi",
  },
  {
    id: "g-wall-cladding-wal-cladding12345",
    category: "wall-cladding",
    src: "/images/gallery/wall-cladding/wal-cladding12345.png",
    alt: "Wooden wall cladding 12345 — Al Khazna Carpentry Abu Dhabi",
  },
  {
    id: "g-wall-cladding-wall-caldding123",
    category: "wall-cladding",
    src: "/images/gallery/wall-cladding/wall-caldding123.png",
    alt: "Wooden wall cladding 123 — Al Khazna Carpentry Abu Dhabi",
  },
];

export const galleryImages: GalleryImage[] = [
  ...gallerySeeds.flatMap((seed) =>
    Array.from({ length: seed.count }, (_, index) => ({
      id: `g-${seed.category}-${String(index + 1).padStart(2, "0")}`,
      category: seed.category,
      src: `/images/gallery/${seed.category}/${String(index + 1).padStart(2, "0")}.webp`,
      alt: `${seed.altBase} ${index + 1}`,
    })),
  ),
  ...extraGalleryImages,
];
