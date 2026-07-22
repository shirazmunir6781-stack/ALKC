type ProjectCategory =
  | "wooden-doors"
  | "pergolas"
  | "cabinets"
  | "wardrobes"
  | "tv-walls"
  | "majlis"
  | "wall-cladding"
  | "meeting-tables"
  | "office-furniture";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  location: string;
  finish: string;
  coverImage: string;
  images: string[];
  featured: boolean;
  year: number;
  client?: string;
  contractor?: string;
  consultant?: string;
  type?: string;
  scope?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    id: "uae-embassy-washington-dc",
    title: "UAE Embassy — Washington DC, USA",
    category: "meeting-tables",
    summary:
      "ALKC's most prestigious documented commission: custom mahogany furniture for the UAE Embassy in Washington DC, produced to international government standards.",
    location: "Washington DC, USA",
    finish: "Mahogany with PU lacquer finish",
    featured: true,
    year: 2000,
    client: "Ministry of Foreign Affairs, Abu Dhabi",
    type: "International Government Commission",
    scope: "Custom mahogany wooden furniture including office tables, meeting tables, and cupboards with PU lacquer finish",
    note: "ALKC's most prestigious project",
    coverImage: "/images/projects/uae-embassy/01.png",
    images: [
      "/images/projects/uae-embassy/02.png",
      "/images/projects/uae-embassy/cover.png",
      "/images/projects/uae-embassy/03.png",
      "/images/projects/uae-embassy/04.png",
    ],
  },
  {
    id: "villa-qais-musa-sultan-al-junaibi",
    title: "Villa Qais Musa Sultan Al Junaibi",
    category: "wooden-doors",
    summary:
      "Full villa joinery and fit-out work delivered across entrance doors, living areas, hallways, and bedroom units for a private residence.",
    location: "Abu Dhabi, UAE",
    finish: "Full villa joinery and fit-out",
    featured: true,
    year: 2015,
    client: "Qais Musa Sultan Al Junaibi",
    type: "Villa — full joinery and fit-out",
    scope: "Al Khazna Carpentry",
    coverImage: "/images/projects/villa-qais/01.png",
    images: [
      "/images/projects/villa-qais/02.png",
      "/images/projects/villa-qais/cover.png",
      "/images/projects/villa-qais/03.png",
      "/images/projects/villa-qais/04.png",
    ],
  },
];
