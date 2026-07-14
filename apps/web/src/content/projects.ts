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

type ProjectSeed = Omit<Project, "coverImage" | "images">;

const projectImagePools: Record<ProjectCategory, string[]> = {
  "wooden-doors": [
    "/images/projects/solid-wood-entrance-door/cover.webp",
    "/images/projects/solid-wood-entrance-door/01.webp",
    "/images/projects/solid-wood-entrance-door/02.webp",
    "/images/gallery/wooden-doors/01.webp",
    "/images/gallery/wooden-doors/02.webp",
    "/images/gallery/wooden-doors/03.webp",
    "/images/gallery/wooden-doors/04.webp",
    "/images/gallery/wooden-doors/05.webp",
    "/images/gallery/wooden-doors/06.webp",
    "/images/services/wooden-doors/cover.webp",
    "/images/services/wooden-doors/alkc-abu-dhabi-custom-wooden-doors-01.webp",
    "/images/services/wooden-doors/alkc-abu-dhabi-custom-wooden-doors-02.webp",
  ],
  pergolas: [
    "/images/projects/outdoor-pergola/cover.webp",
    "/images/projects/outdoor-pergola/01.webp",
    "/images/projects/outdoor-pergola/02.webp",
    "/images/gallery/pergolas/01.webp",
    "/images/gallery/pergolas/02.webp",
    "/images/gallery/pergolas/03.webp",
    "/images/services/pergolas/cover.webp",
    "/images/services/pergolas/alkc-abu-dhabi-pergola-design-01.webp",
    "/images/services/pergolas/alkc-abu-dhabi-pergola-design-02.webp",
  ],
  cabinets: [
    "/images/projects/custom-cabinet-system/cover.webp",
    "/images/projects/custom-cabinet-system/01.webp",
    "/images/projects/custom-cabinet-system/02.webp",
    "/images/gallery/cabinets/01.webp",
    "/images/gallery/cabinets/02.webp",
    "/images/gallery/cabinets/03.webp",
    "/images/gallery/cabinets/04.webp",
    "/images/gallery/cabinets/05.webp",
    "/images/gallery/cabinets/06.webp",
    "/images/services/cabinets/cover.webp",
    "/images/services/cabinets/alkc-abu-dhabi-custom-cabinets-01.webp",
    "/images/services/cabinets/alkc-abu-dhabi-custom-cabinets-02.webp",
    "/images/services/cabinets/alkc-abu-dhabi-custom-cabinets-03.webp",
  ],
  wardrobes: [
    "/images/projects/built-in-wardrobe-fit-out/cover.webp",
    "/images/projects/built-in-wardrobe-fit-out/01.webp",
    "/images/projects/built-in-wardrobe-fit-out/02.webp",
    "/images/gallery/wardrobes/01.webp",
    "/images/gallery/wardrobes/02.webp",
    "/images/gallery/wardrobes/03.webp",
    "/images/gallery/wardrobes/04.webp",
    "/images/gallery/wardrobes/05.webp",
    "/images/gallery/wardrobes/wardrobe1234.png",
    "/images/services/wardrobes/cover.webp",
    "/images/services/wardrobes/alkc-abu-dhabi-built-in-wardrobes-01.webp",
    "/images/services/wardrobes/alkc-abu-dhabi-built-in-wardrobes-02.webp",
    "/images/services/wardrobes/wardrobe-sp.png",
  ],
  "tv-walls": [
    "/images/projects/tv-wall-with-storage/cover.webp",
    "/images/projects/tv-wall-with-storage/01.webp",
    "/images/projects/tv-wall-with-storage/02.webp",
    "/images/gallery/tv-walls/01.webp",
    "/images/gallery/tv-walls/02.webp",
    "/images/gallery/tv-walls/03.webp",
    "/images/gallery/tv-walls/04.webp",
    "/images/services/tv-walls/cover.webp",
    "/images/services/tv-walls/alkc-abu-dhabi-tv-wall-units-01.webp",
    "/images/services/tv-walls/TVwall-sp.png",
  ],
  majlis: [
    "/images/projects/majlis-seating/cover.webp",
    "/images/projects/majlis-seating/01.webp",
    "/images/projects/majlis-seating/02.webp",
    "/images/gallery/majlis/01.webp",
    "/images/gallery/majlis/02.webp",
    "/images/services/majlis/cover.webp",
    "/images/services/majlis/alkc-abu-dhabi-majlis-carpentry-01.webp",
    "/images/services/majlis/alkc-abu-dhabi-majlis-carpentry-02.webp",
  ],
  "wall-cladding": [
    "/images/projects/wood-wall-cladding/cover.webp",
    "/images/projects/wood-wall-cladding/01.webp",
    "/images/projects/wood-wall-cladding/02.webp",
    "/images/gallery/wall-cladding/01.webp",
    "/images/gallery/wall-cladding/02.webp",
    "/images/gallery/wall-cladding/wal-cladding12345.png",
    "/images/gallery/wall-cladding/wall-caldding123.png",
    "/images/services/wall-cladding/cover.webp",
    "/images/services/wall-cladding/alkc-abu-dhabi-wood-wall-cladding-01.webp",
    "/images/services/wall-cladding/alkc-abu-dhabi-wood-wall-cladding-02.webp",
  ],
  "meeting-tables": [
    "/images/projects/signature-meeting-table/cover.webp",
    "/images/projects/signature-meeting-table/01.webp",
    "/images/projects/signature-meeting-table/02.webp",
    "/images/gallery/meeting-tables/01.webp",
    "/images/gallery/meeting-tables/02.webp",
    "/images/services/meeting-tables/cover.webp",
    "/images/services/meeting-tables/alkc-abu-dhabi-meeting-tables-01.webp",
    "/images/services/meeting-tables/alkc-abu-dhabi-meeting-tables-02.webp",
    "/images/services/meeting-tables/office-work.png",
  ],
  "office-furniture": [
    "/images/services/meeting-tables/office-work.png",
    "/images/projects/signature-meeting-table/cover.webp",
    "/images/projects/signature-meeting-table/01.webp",
    "/images/gallery/meeting-tables/01.webp",
    "/images/gallery/meeting-tables/02.webp",
  ],
};

const fallbackProjectImages = projectImagePools["wooden-doors"];

const projectSeeds: ProjectSeed[] = [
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
  },
  {
    id: "sheikh-hazza-bin-zayed-palace",
    title: "H.E. Sheikh Hazza Bin Zayed Palace",
    category: "majlis",
    summary:
      "Extensive palace joinery and fit-out work delivered for the basement, service wing, and teacher accommodation areas of a high-profile royal residence.",
    location: "Abu Dhabi, UAE",
    finish: "Custom palace-grade woodwork and interior fit-out",
    featured: true,
    year: 2000,
    client: "Royal Residence, Abu Dhabi",
    consultant: "GEC / Target Engineers",
    type: "Palace — basement, service wing and teacher accommodation",
  },
  {
    id: "heritage-club-abu-dhabi",
    title: "Heritage Club Abu Dhabi",
    category: "wall-cladding",
    summary:
      "Premium leisure-facility carpentry and interior woodwork completed for one of Abu Dhabi's notable hospitality and recreation environments.",
    location: "Abu Dhabi, UAE",
    finish: "Premium leisure-facility wood finishes",
    featured: true,
    year: 2000,
    contractor: "Amana Steel / PWD",
    type: "Premium leisure facility",
  },
  {
    id: "lulu-hypermarket-baniyas",
    title: "Lulu Hypermarket Baniyas",
    category: "cabinets",
    summary:
      "Commercial retail joinery package completed for Lulu Hypermarket in Baniyas, delivered within contractor-led commercial program constraints.",
    location: "Baniyas, Abu Dhabi, UAE",
    finish: "Commercial-grade joinery and display finishes",
    featured: true,
    year: 2000,
    client: "Commercial Retail",
    contractor: "Al Haddi Contracting LLC Abu Dhabi",
    type: "Commercial Retail",
  },
  {
    id: "shopping-mall-madinat-zayed-city",
    title: "Shopping Mall — Madinat-l-Zayed City",
    category: "wall-cladding",
    summary:
      "Retail carpentry and fit-out works delivered for a shopping mall project in Madinat-l-Zayed City as part of a wider commercial package.",
    location: "Madinat Zayed, Abu Dhabi, UAE",
    finish: "Commercial mall joinery package",
    featured: false,
    year: 2000,
    contractor: "Al Haddi Contracting Co. LLC",
    type: "Commercial Retail",
  },
  {
    id: "al-khawarizmi-international-college",
    title: "Al Khawarizmi International College",
    category: "cabinets",
    summary:
      "Educational interior decor work carried out for Al Khawarizmi International College, coordinated with the appointed consultant team.",
    location: "Abu Dhabi, UAE",
    finish: "Institutional decor and joinery finishes",
    featured: false,
    year: 2000,
    consultant: "Bairut Engineering & Consultancy",
    type: "Educational Institution Decor Work",
  },
  {
    id: "40-villas-sweihan-pwd",
    title: "40 Villas — Sweihan (PWD)",
    category: "wardrobes",
    summary:
      "Large-scale government residential complex package covering documented villa joinery works in Sweihan under PWD-related delivery.",
    location: "Sweihan, Abu Dhabi, UAE",
    finish: "Government residential joinery package",
    featured: false,
    year: 2000,
    consultant: "Al Jazeera Consultant",
    type: "Large Government Residential Complex",
  },
  {
    id: "30-villas-shahama-pwd",
    title: "30 Villas — Shahama (PWD)",
    category: "wardrobes",
    summary:
      "Documented residential joinery works for a 30-villa government housing complex in Shahama, coordinated with the named consultant.",
    location: "Shahama, Abu Dhabi, UAE",
    finish: "Government residential joinery package",
    featured: false,
    year: 2000,
    consultant: "Al Khaleej Consultant",
    type: "Government Residential Complex",
  },
];

const categoryProjectCounts: Record<string, number> = {};

projectSeeds.forEach((project) => {
  categoryProjectCounts[project.category] =
    (categoryProjectCounts[project.category] ?? 0) + 1;
});

const categoryProjectIndex: Record<string, number> = {};

const usedImagesByCategory: Record<string, Set<string>> = {};

function hashString(value: string): number {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
}

function buildProjectGallery(
  projectId: string,
  category: ProjectCategory,
  projectIdx: number
): string[] {
  const pool = [...new Set(projectImagePools[category] ?? fallbackProjectImages)];

  if (pool.length === 0) {
    return fallbackProjectImages.slice(0, 3);
  }

  if (!usedImagesByCategory[category]) {
    usedImagesByCategory[category] = new Set();
  }
  const used = usedImagesByCategory[category];

  const available = pool.filter((img) => !used.has(img));

  let selected: string[];
  if (available.length >= 3) {
    const startIndex = projectIdx % available.length;
    selected = available.slice(startIndex, startIndex + 3);
    if (selected.length < 3) {
      selected = selected.concat(available.slice(0, 3 - selected.length));
    }
  } else {
    const poolSize = pool.length;
    const step = Math.ceil(poolSize / 3);
    selected = [];
    for (let i = 0; i < 3; i += 1) {
      selected.push(pool[(projectIdx + i * step) % poolSize]);
    }
    selected = [...new Set(selected)];
    while (selected.length < 3) {
      const nextIdx = (selected.length + projectIdx) % poolSize;
      const candidate = pool[nextIdx];
      if (!selected.includes(candidate)) {
        selected.push(candidate);
      }
    }
  }

  selected.forEach((img) => used.add(img));

  return selected;
}

export const projects: Project[] = projectSeeds.map((project) => {
  const currentCategory = project.category;
  const currentIdx = categoryProjectIndex[currentCategory] ?? 0;
  categoryProjectIndex[currentCategory] = currentIdx + 1;

  const [coverImage, ...images] = buildProjectGallery(
    project.id,
    currentCategory,
    currentIdx
  );

  return {
    ...project,
    coverImage,
    images,
  };
});
