export type Service = {
  slug:
    | "wooden-doors"
    | "pergolas"
    | "cabinets"
    | "wardrobes"
    | "tv-walls"
    | "majlis"
    | "wall-cladding"
    | "meeting-tables"
    | "office-furniture";
  title: string;
  shortDescription: string;
  seoDescription: string;
  heroImage: string;
  previewImage?: string;
  sourceFolder:
    | "Doors"
    | "Peragola"
    | "Cabnit"
    | "wardrobe"
    | "TV"
    | "Majlis"
    | "Wall"
    | "Meeting Table";
};

export const services: Service[] = [
  {
    slug: "wooden-doors",
    title: "Wooden Doors",
    shortDescription:
      "Custom solid-wood doors made to match the character of your space. Designed and built in our Musaffah workshop for residential and commercial properties across the UAE, with custom doors UAE clients often specifying tailored profiles, hardware, and finish depth.",
    seoDescription: "Wooden Doors by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/wooden-doors/wooden-door432432.png",
    previewImage: "/images/services/home/wooden-door-service.png",
    sourceFolder: "Doors",
  },
  {
    slug: "pergolas",
    title: "Pergolas",
    shortDescription:
      "Outdoor pergolas designed for shade, style, and long-term durability in Abu Dhabi's climate. Handcrafted from treated timber for private villas, gardens, and terraces across the UAE, including pergola UAE projects that need durable outdoor detailing and measured proportions.",
    seoDescription: "Pergolas by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/pergolas/cover.webp",
    previewImage: "/images/services/home/pergola-service.png",
    sourceFolder: "Peragola",
  },
  {
    slug: "cabinets",
    title: "Cabinets",
    shortDescription:
      "Premium kitchen and storage cabinetry with clean lines, strong joinery, and refined finishes. Custom-built in Abu Dhabi to fit your exact dimensions and interior style, with kitchen cabinets UAE projects produced for both private homes and commercial interiors.",
    seoDescription: "Cabinets by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/cabinets/cover.webp",
    sourceFolder: "Cabnit",
  },
  {
    slug: "wardrobes",
    title: "Wardrobes",
    shortDescription:
      "Built-in wardrobes tailored to your layout, storage needs, and style preferences. Fitted precisely to your space by our craftsmen in Musaffah, Abu Dhabi, including wardrobes UAE and built-in wardrobes UAE projects designed around exact room dimensions.",
    seoDescription: "Wardrobes by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/wardrobes/wardrobe-sp.png",
    previewImage: "/images/services/home/wardrobe-service.png",
    sourceFolder: "wardrobe",
  },
  {
    slug: "tv-walls",
    title: "TV Walls",
    shortDescription:
      "Custom TV wall units and feature walls that transform your living space. Designed and installed across Abu Dhabi with concealed cable management as standard, with each TV wall unit UAE layout resolved around storage, wiring, and viewing distance.",
    seoDescription: "TV Walls by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/tv-walls/TVwall-sp.png",
    previewImage: "/images/services/home/tv-service.png",
    sourceFolder: "TV",
  },
  {
    slug: "majlis",
    title: "Majlis",
    shortDescription:
      "Custom majlis woodwork crafted with the warmth and detail this space deserves. Built for Emirati and Gulf homes across Abu Dhabi and the UAE since 1990, with majlis furniture UAE briefs shaped around hospitality, comfort, and architectural balance.",
    seoDescription: "Majlis by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/majlis/cover.webp",
    sourceFolder: "Majlis",
  },
  {
    slug: "wall-cladding",
    title: "Wall Cladding",
    shortDescription:
      "Wooden wall cladding that turns a plain surface into an architectural feature. Installed across homes, offices, and commercial spaces in Abu Dhabi and the UAE, with wall cladding UAE projects tailored to material warmth, scale, and finish continuity.",
    seoDescription: "Wall Cladding by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/wall-cladding/cover.webp",
    previewImage: "/images/services/home/wall-cladding12345.png",
    sourceFolder: "Wall",
  },
  {
    slug: "meeting-tables",
    title: "Meeting Tables",
    shortDescription:
      "Custom conference and meeting tables built to your boardroom dimensions — including signature single-piece designs up to 10 metres. Supplied to offices across Abu Dhabi, with conference table UAE and office furniture UAE projects made for executive spaces and large-scale meetings.",
    seoDescription: "Meeting Tables by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/meeting-tables/cover.webp",
    sourceFolder: "Meeting Table",
  },
  {
    slug: "office-furniture",
    title: "Office Furniture",
    shortDescription:
      "Custom office furniture built for executive rooms, boardrooms, reception areas, and daily workspaces. Produced in our Musaffah workshop for commercial carpentry UAE projects that need durable detailing, coordinated finishes, and a clean professional presence.",
    seoDescription: "Office Furniture by Al Khazna Carpentry, Musaffah Abu Dhabi",
    heroImage: "/images/services/meeting-tables/office-work.png",
    previewImage: "/images/services/home/office-work.png",
    sourceFolder: "Meeting Table",
  },
];
